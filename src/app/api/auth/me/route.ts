import { NextResponse } from "next/server";
import { readSession } from "@/lib/auth/session";
import { getCurrentTeacher } from "@/lib/teacher";

/** Базата не отговаря в момента: клиентът опитва пак, вместо да покаже на учителя екрана за вход. */
const unavailable = () =>
  NextResponse.json({ error: "Профилът не може да се провери в момента. Опитайте пак след малко." }, { status: 503, headers: { "Retry-After": "2" } });

export async function GET() {
  try {
    if ((await readSession()).unavailable) return unavailable();
    const user = await getCurrentTeacher();
    return NextResponse.json({ user: user ?? null });
  } catch (error) {
    console.warn("[auth/me] неуспешно четене на профила:", error instanceof Error ? error.message : error);
    // Без база (напр. локално без DATABASE_URL) сайтът работи като за гост
    if (process.env.DATABASE_URL) return unavailable();
    return NextResponse.json({ user: null });
  }
}
