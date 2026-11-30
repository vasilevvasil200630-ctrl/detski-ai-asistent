import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hasGeminiKey } from "@/lib/ai-route";

export const dynamic = "force-dynamic";

/**
 * Технически здравен адрес за мониторинг на продукцията (Uptime / Vercel).
 * Проверява реално връзката с Postgres (`SELECT 1`) и наличието на ключовите услуги,
 * без да разкрива никакви тайни, адреси на бази или вътрешни грешки.
 */
export async function GET() {
  const started = Date.now();
  let db: "ok" | "unconfigured" | "error" = "unconfigured";
  let dbLatencyMs: number | null = null;

  if (process.env.DATABASE_URL) {
    try {
      await prisma.$queryRaw`SELECT 1`;
      db = "ok";
      dbLatencyMs = Date.now() - started;
    } catch (err) {
      db = "error";
      dbLatencyMs = Date.now() - started;
      console.error("[health] Postgres check failed:", err instanceof Error ? err.message : err);
    }
  }

  const healthy = db === "ok" || (db === "unconfigured" && process.env.NODE_ENV !== "production");

  return NextResponse.json(
    {
      status: healthy ? "ok" : "degraded",
      timestamp: new Date().toISOString(),
      db,
      dbLatencyMs,
      services: {
        ai: hasGeminiKey(),
        email: Boolean(process.env.RESEND_API_KEY?.trim()),
        blob: Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim()),
        redis: Boolean(process.env.UPSTASH_REDIS_REST_URL?.trim() && process.env.UPSTASH_REDIS_REST_TOKEN?.trim()),
      },
    },
    {
      status: healthy ? 200 : 503,
      headers: { "Cache-Control": "no-store, private" },
    },
  );
}
