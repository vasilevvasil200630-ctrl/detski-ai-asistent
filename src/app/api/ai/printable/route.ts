import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth/session";
import { AUTH_REQUIRED } from "@/lib/teacher";
import { askGeminiJson, checkAiRateLimit, hasGeminiKey } from "@/lib/ai-route";
import {
  generateAiCustomColorCode,
  generateAiCustomConnectDots,
  generateAiCustomDrawing,
  generateAiCustomHalf,
} from "@/lib/ai-drawing";
import { extractJson } from "@/services/aiValidation";
import {
  COLOR_CODE_IDS,
  CONNECT_DOTS_IDS,
  HALF_SHAPE_IDS,
  SHAPE_FIND_IDS,
  matchColorCodeScene,
  matchConnectDotsShape,
  matchHalfShape,
} from "@/services/printables/drawings";
import { ILLUSTRATION_IDS, findExactIllustration, type IllustrationMeta } from "@/services/printables/illustrations";
import { buildDemoPrintable, buildPrintablePrompt, normalizePrintable, type PrintableRequest, type Worksheet } from "@/services/printables";
import { themeFor } from "@/services/printables/themes";

export const maxDuration = 60;

const AGE = z.enum(["1", "2", "3", "4"]);
const TOPIC = z.string().trim().max(120).default("");

const SHEET_KIND = z.enum([
  "count",
  "compare",
  "match",
  "shadow",
  "odd",
  "sequence",
  "trace",
  "sound",
  "draw",
  "maze",
  "differences",
  "half",
  "connect_dots",
  "color_code",
  "size_order",
  "shape_find",
]);

const WORKSHEET_PARAMS = z
  .object({
    halfShape: z.enum(HALF_SHAPE_IDS as [typeof HALF_SHAPE_IDS[number], ...typeof HALF_SHAPE_IDS[number][]]).optional(),
    connectShape: z.enum(CONNECT_DOTS_IDS as [typeof CONNECT_DOTS_IDS[number], ...typeof CONNECT_DOTS_IDS[number][]]).optional(),
    colorScene: z.enum(COLOR_CODE_IDS as [typeof COLOR_CODE_IDS[number], ...typeof COLOR_CODE_IDS[number][]]).optional(),
    sizeItem: z.enum(ILLUSTRATION_IDS as [typeof ILLUSTRATION_IDS[number], ...typeof ILLUSTRATION_IDS[number][]]).optional(),
    shapeScene: z.enum(SHAPE_FIND_IDS as [typeof SHAPE_FIND_IDS[number], ...typeof SHAPE_FIND_IDS[number][]]).optional(),
    customSubject: z.string().trim().max(100).optional(),
  })
  .optional();

const Params = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("worksheet"),
    ageGroup: AGE,
    direction: z.enum(["bel", "world", "math", "art", "music", "construct", "pe", "bdp"]),
    topic: TOPIC,
    style: z
      .enum(["mixed", "custom", "trace", "maze", "differences", "half", "connect_dots", "color_code", "shadow", "cut_sort"])
      .default("mixed"),
    kinds: z.array(SHEET_KIND).max(4).optional(),
    params: WORKSHEET_PARAMS,
  }),
  z.object({ type: z.literal("verses"), ageGroup: AGE, kind: z.enum(["poem", "riddles", "counting", "tongue"]), topic: TOPIC }),
  z.object({
    type: z.literal("letter"),
    ageGroup: AGE,
    kind: z.enum(["invitation", "notice", "thanks", "request"]),
    topic: TOPIC,
    date: z.string().trim().max(40).optional(),
    time: z.string().trim().max(20).optional(),
    place: z.string().trim().max(80).optional(),
    extra: z.string().trim().max(500).optional(),
    groupName: z.string().trim().max(80).optional(),
  }),
]);

const hasExtraDrawingModifiers = (subject: string, exact?: IllustrationMeta | null) => {
  const norm = subject.trim().toLowerCase().replace(/ѝ/g, "и");
  if (exact && (norm === exact.label.toLowerCase() || exact.aliases.some((a) => a.toLowerCase() === norm))) {
    return false;
  }
  return /\s(?:с|със|в|във|на|до|под|над|от|зад|между)\s|,/.test(norm) || norm.split(/\s+/).length >= 4;
};

/** Проверява дали зададената дума/описание има точно съвпадение вградено в каталога (132 фигури / 24 половини / 20 точки / 10 сцени). */
function needsCustomAiDrawing(req: Extract<PrintableRequest, { type: "worksheet" }>): { subject: string; kind: "half" | "connect_dots" | "color_code" | "size_order" } | null {
  const customSubject = req.params?.customSubject?.trim() || "";
  const topic = req.topic.trim();
  const subject = customSubject || topic;
  if (!subject) return null;

  const theme = themeFor(subject);
  const exactIll = findExactIllustration(subject);
  const extraModifiers = hasExtraDrawingModifiers(subject, exactIll);

  if (req.style === "half" && !req.params?.halfShape) {
    if (!matchHalfShape(subject, theme.focus) || extraModifiers) {
      return { subject, kind: "half" };
    }
  }
  if (req.style === "connect_dots" && !req.params?.connectShape) {
    if (!matchConnectDotsShape(subject, theme.focus) || extraModifiers) {
      return { subject, kind: "connect_dots" };
    }
  }
  if (req.style === "color_code" && !req.params?.colorScene) {
    if (!matchColorCodeScene(subject) || extraModifiers) {
      return { subject, kind: "color_code" };
    }
  }
  if (req.style === "cut_sort" && !req.params?.sizeItem) {
    if (!exactIll || extraModifiers) {
      return { subject, kind: "size_order" };
    }
  }
  return null;
}

/** Материал за печат: работен лист, стихчета/гатанки/броилки или писмо до родителите. */
export async function POST(request: Request) {
  if (!(await getSession())) return NextResponse.json(AUTH_REQUIRED, { status: 401 });
  const parsed = Params.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Невалидни параметри." }, { status: 400 });
  const req = parsed.data as PrintableRequest;
  const demo = buildDemoPrintable(req);

  // Специализираните рисувани стилове: проверяваме дали формата е вградена или иска AI рисуване по описание
  if (req.type === "worksheet" && req.style && req.style !== "mixed") {
    const aiNeed = needsCustomAiDrawing(req);
    if (!aiNeed) {
      return NextResponse.json({ item: demo, source: "builtin" });
    }
    if (!hasGeminiKey()) {
      return NextResponse.json({
        item: demo,
        source: "builtin",
        notice: `Няма налична AI връзка за рисуване на „${aiNeed.subject}“ — показана е най-близката вградена форма.`,
      });
    }
    const rate = await checkAiRateLimit(request);
    if (!rate.allowed) {
      return NextResponse.json({
        item: demo,
        source: "builtin",
        limited: true,
        notice: "Твърде много AI заявки за минута — показана е вградена форма.",
      });
    }

    try {
      const ws = structuredClone(demo) as Worksheet;
      if (aiNeed.kind === "half") {
        const customHalf = await generateAiCustomHalf({ subject: aiNeed.subject, ageGroup: req.ageGroup });
        if (customHalf) {
          const mode = req.ageGroup === "1" || req.ageGroup === "2" ? "trace" : "grid";
          ws.tasks = [
            {
              kind: "half",
              shape: "house",
              mode,
              customHalf,
              prompt:
                mode === "trace"
                  ? `Дорисувай другата половина на ${customHalf.the} по пунктира. После я оцвети.`
                  : `Дорисувай другата половина на ${customHalf.the} по точките — като в огледало. После я оцвети.`,
            },
          ];
          ws.title = `Дорисувай половината: ${aiNeed.subject}`;
          return NextResponse.json({ item: ws, source: "ai" });
        }
      } else if (aiNeed.kind === "connect_dots") {
        const customDots = await generateAiCustomConnectDots({ subject: aiNeed.subject, ageGroup: req.ageGroup });
        if (customDots) {
          const numbered = req.ageGroup === "3" || req.ageGroup === "4";
          ws.tasks = [
            {
              kind: "connect_dots",
              shape: "house",
              numbered,
              customDots,
              prompt: numbered
                ? `Свържи точките по ред от 1 до ${customDots.points.length}, за да нарисуваш ${customDots.the}. После оцвети!`
                : `Тръгни от звездичката и свържи точките по пунктира, за да нарисуваш ${customDots.the}. После оцвети!`,
            },
          ];
          ws.title = `Свържи точките: ${aiNeed.subject}`;
          return NextResponse.json({ item: ws, source: "ai" });
        }
      } else if (aiNeed.kind === "color_code") {
        const customScene = await generateAiCustomColorCode({ subject: aiNeed.subject, ageGroup: req.ageGroup });
        if (customScene) {
          const dots = req.ageGroup === "1" || req.ageGroup === "2";
          ws.tasks = [
            {
              kind: "color_code",
              scene: "house_sun",
              dots,
              customScene,
              prompt: dots
                ? "Преброй точките във всяка част и я оцвети в цвета от легендата."
                : "Погледни числото във всяка част и я оцвети в съответния цвят от легендата.",
            },
          ];
          ws.title = `Оцвети по код: ${aiNeed.subject}`;
          return NextResponse.json({ item: ws, source: "ai" });
        }
      } else if (aiNeed.kind === "size_order") {
        const customDrawing = await generateAiCustomDrawing({ subject: aiNeed.subject, mode: "coloring", ageGroup: req.ageGroup });
        if (customDrawing) {
          const sizeTask = ws.tasks.find((t) => t.kind === "size_order");
          if (sizeTask && sizeTask.kind === "size_order") {
            sizeTask.customDrawing = customDrawing;
            sizeTask.prompt =
              sizeTask.direction === "asc"
                ? `Изрежи картинките (${customDrawing.label.toLowerCase()}) по пунктира и ги залепи в кутийките от НАЙ-МАЛКАТА към НАЙ-ГОЛЯМАТА.`
                : `Изрежи картинките (${customDrawing.label.toLowerCase()}) по пунктира и ги залепи в кутийките от НАЙ-ГОЛЯМАТА към НАЙ-МАЛКАТА.`;
          }
          ws.title = `Изрежи и подреди: ${aiNeed.subject}`;
          return NextResponse.json({ item: ws, source: "ai" });
        }
      }
      return NextResponse.json({
        item: demo,
        source: "builtin",
        notice: `AI не успя да изчертае „${aiNeed.subject}“ в този формат — показана е най-близката вградена форма. Можете да опитате пак или да изберете форма от списъка.`,
      });
    } catch (error) {
      console.warn("[ai/printable] custom drawing fallback:", error instanceof Error ? error.message : error);
      return NextResponse.json({
        item: demo,
        source: "builtin",
        notice: `Временна грешка при рисуването на „${aiNeed.subject}“ — показана е вградена форма.`,
      });
    }
  }

  if (!hasGeminiKey()) return NextResponse.json({ item: demo, source: "demo" });
  const rate = await checkAiRateLimit(request);
  if (!rate.allowed) return NextResponse.json({ item: demo, source: "demo", limited: true });

  try {
    const raw = await askGeminiJson(buildPrintablePrompt(req), 5000);
    const item = normalizePrintable(typeof raw === "string" ? extractJson(raw) : raw, req, demo);
    return NextResponse.json({ item, source: "ai" });
  } catch (error) {
    console.warn("[ai/printable] fallback to demo:", error instanceof Error ? error.message : error);
    return NextResponse.json({ item: demo, source: "demo" });
  }
}
