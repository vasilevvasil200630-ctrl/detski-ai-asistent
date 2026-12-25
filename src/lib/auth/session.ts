import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "crypto";
import { SignJWT, jwtVerify } from "jose";

// Копирано от МатураПлюс (src/lib/auth/session.ts): подписана JWT бисквитка (jose, HS256),
// отпечатък на паролата (pv) за анулиране на стари сесии и проверка срещу базата при всяко четене.
// Разлика: без NextAuth/Google и без ролите ученик/родител.

const SESSION_COOKIE = "detski_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

export type SessionPayload = {
  userId: string;
  email: string;
  name?: string | null;
  /** Отпечатък на паролата към момента на входа (виж passwordVersion). */
  pv?: string | null;
};

function getSecret(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error(
      "SESSION_SECRET липсва или е под 32 символа. Генерирай с: openssl rand -base64 32",
    );
  }
  return new TextEncoder().encode(secret);
}

/**
 * Кратък отпечатък на паролата (HMAC, не самият хеш). Записва се в сесията при вход;
 * смяна на паролата го променя и всички стари сесии спират да важат.
 */
export function passwordVersion(passwordHash: string | null | undefined): string {
  return createHmac("sha256", process.env.SESSION_SECRET ?? "")
    .update(`detski-pv:v1:${passwordHash ?? ""}`)
    .digest("base64url")
    .slice(0, 16);
}

export async function encryptSession(payload: SessionPayload): Promise<string> {
  return new SignJWT({
    userId: payload.userId,
    email: payload.email,
    name: payload.name ?? null,
    ...(payload.pv ? { pv: payload.pv } : {}),
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(getSecret());
}

export async function decryptSession(
  token: string | undefined,
): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecret(), {
      algorithms: ["HS256"],
    });
    if (typeof payload.userId !== "string" || typeof payload.email !== "string") {
      return null;
    }
    return {
      userId: payload.userId,
      email: payload.email,
      name: (payload.name as string) || null,
      pv: typeof payload.pv === "string" ? payload.pv : null,
    };
  } catch {
    return null;
  }
}

export async function createSession(
  payload: SessionPayload,
  options: { persistent?: boolean } = {},
): Promise<void> {
  const token = await encryptSession(payload);
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    // „Запомни ме“ изключено → бисквитка до затваряне на браузъра
    ...(options.persistent === false ? {} : { maxAge: SESSION_MAX_AGE_SECONDS }),
    path: "/",
  });
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

/** Проверката на сесията срещу базата: изтрит/премахнат профил или сменена парола → сесията вече не важи. */
async function verifyAgainstDb(decrypted: SessionPayload): Promise<SessionPayload | null> {
  const { prisma } = await import("@/lib/prisma");
  const dbUser = await prisma.user.findUnique({
    where: { id: decrypted.userId },
    select: { email: true, name: true, passwordHash: true, kgRole: true, kindergartenId: true, removedAt: true },
  });
  if (!dbUser || dbUser.removedAt) return null;
  if (!decrypted.pv || !safeEqual(decrypted.pv, passwordVersion(dbUser.passwordHash))) return null;
  // Директорът е махнал имейла от списъка с разрешени → сесията спира веднага
  const { userHasAccess } = await import("@/lib/allowed-emails");
  if (!(await userHasAccess(dbUser))) return null;
  return { userId: decrypted.userId, email: dbUser.email, name: dbUser.name };
}

/** Пауза преди втория опит — кратко прекъсване на връзката с базата не бива да „изважда“ учителя. */
const DB_RETRY_DELAY_MS = 250;

/**
 * Сесията и дали проверката изобщо е станала. `unavailable` = има валидна бисквитка, но базата не
 * отговаря: достъп не се дава, но и учителят не е „гост“ — /api/auth/me връща 503, а не празен профил.
 * Обвита е в React `cache()`, така че многократни извиквания в рамките на една заявка
 * (напр. `generateMetadata` + страницата) правят само една проверка към Postgres.
 */
export const readSession = cache(async (): Promise<{ session: SessionPayload | null; unavailable: boolean }> => {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  const decrypted = await decryptSession(token);
  if (!decrypted) return { session: null, unavailable: false };

  try {
    return { session: await verifyAgainstDb(decrypted), unavailable: false };
  } catch {
    await new Promise((r) => setTimeout(r, DB_RETRY_DELAY_MS));
  }
  try {
    return { session: await verifyAgainstDb(decrypted), unavailable: false };
  } catch (err) {
    // В production не допускаме fail-open, за да не остане влязъл премахнат или блокиран профил
    if (process.env.NODE_ENV === "production") {
      console.error("[auth] getSession DB verification failed:", err instanceof Error ? err.message : err);
      return { session: null, unavailable: true };
    }
    return { session: decrypted, unavailable: false };
  }
});

/** Активната сесия, проверена срещу базата, или null за гост. */
export async function getSession(): Promise<SessionPayload | null> {
  return (await readSession()).session;
}

export async function deleteSession(): Promise<void> {
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
}
