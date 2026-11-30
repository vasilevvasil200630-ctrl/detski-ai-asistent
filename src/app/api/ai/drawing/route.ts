import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth/session";
import { AUTH_REQUIRED } from "@/lib/teacher";
import { checkAiRateLimit, hasGeminiKey } from "@/lib/ai-route";
import { generateAiCustomDrawing } from "@/lib/ai-drawing";

export const maxDuration = 60;

const Body = z.object({
  subject: z.string().trim().min(2, "Напишете каква картинка искате (поне 2 букви).").max(100),
  mode: z.enum(["coloring", "color"]).default("coloring"),
  ageGroup: z.enum(["1", "2", "3", "4"]).default("2"),
  details: z.string().trim().max(220).optional(),
});

/**
 * Генерира персонализирана векторна картинка (за оцветяване или цветна карта)
 * строго по зададената от учителя форма/описание чрез наличния GEMINI_API_KEY.
 */
export async function POST(request: Request) {
  if (!(await getSession())) return NextResponse.json(AUTH_REQUIRED, { status: 401 });
  const parsed = Body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Невалидно описание." }, { status: 400 });
  }
  if (!hasGeminiKey()) {
    return NextResponse.json(
      { error: "Сървърът няма конфигуриран AI ключ. Изберете картинка от вградената галерия." },
      { status: 503 },
    );
  }
  const rate = await checkAiRateLimit(request);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Твърде много заявки за минута. Изчакайте малко и опитайте пак." }, { status: 429 });
  }

  try {
    const drawing = await generateAiCustomDrawing(parsed.data);
    if (!drawing) {
      return NextResponse.json(
        { error: "Не успях да нарисувам точно тази форма от първия опит. Опитайте с по-просто описание (напр. „весел динозавър“ или „голям трактор“)." },
        { status: 422 },
      );
    }
    return NextResponse.json({ drawing, source: "ai" });
  } catch (error) {
    console.warn("[ai/drawing] failed:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: "Временна грешка при връзката с AI. Опитайте отново след няколко секунди." },
      { status: 502 },
    );
  }
}
