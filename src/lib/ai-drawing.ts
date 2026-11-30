import "server-only";
import { askGeminiJson } from "@/lib/ai-route";
import { extractJson } from "@/services/aiValidation";
import {
  sanitizeCustomColorCode,
  sanitizeCustomConnectDots,
  sanitizeCustomDrawing,
  sanitizeCustomHalf,
  type CustomColorCodeScene,
  type CustomConnectDotsShape,
  type CustomDrawing,
  type CustomHalfShape,
} from "@/services/printables/customSvg";
import { AGE_GROUP_STANDARDS } from "@/services/naredba5";
import type { AgeGroup } from "@/types";

function parseJsonResponse(raw: unknown): unknown {
  if (typeof raw !== "string") return raw;
  try {
    return extractJson(raw);
  } catch {
    return null;
  }
}

/**
 * Генерира чиста векторна рисунка (картинка за оцветяване или цветна карта)
 * строго по зададените от учителя форма, описание и възрастова група.
 */
export async function generateAiCustomDrawing(opts: {
  subject: string;
  mode: "coloring" | "color";
  ageGroup: AgeGroup;
  details?: string;
}): Promise<CustomDrawing | null> {
  const g = AGE_GROUP_STANDARDS[opts.ageGroup];
  const young = opts.ageGroup === "1" || opts.ageGroup === "2";
  const styleRule =
    opts.mode === "coloring"
      ? `РЕЖИМ: КАРТИНКА ЗА ОЦВЕТЯВАНЕ (черно-бял контур).
- Всички големи фигури имат "fill": "#ffffff", "stroke": "#0f172a", "strokeWidth": ${young ? 4 : 3.4}.
- Само малките зеници на очи (r <= 5) могат да имат "fill": "#0f172a".
- НИКАКВИ цветни запълвания, НИКАКВИ текстове.`
      : `РЕЖИМ: ЦВЕТНА ИЛЮСТРАЦИЯ за нагледна карта в детската градина.
- Използвай топли, чисти детски цветове (напр. #ef4444, #facc15, #22c55e, #38bdf8, #fb923c, #f472b6, #a855f7, #fde68a, #b45309) и тъмен контур "stroke": "#1e293b", "strokeWidth": 3.
- НИКАКВИ текстове вътре в рисунката.`;

  const prompt = `Ти си илюстратор на детски книжки за българска детска градина (${g.name}, ${g.ageRange}).
Нарисувай ТОЧНО следната форма/обект: „${opts.subject}“.${opts.details ? `\nДопълнителни изисквания на учителя (СПАЗИ ГИ ТОЧНО): ${opts.details}` : ""}

${styleRule}

ИЗИСКВАНИЯ ЗА КАЧЕСТВО И ТОЧНОСТ:
- Платното е viewBox [240, 240]. Разположи рисунката центрирано и едро между координати 24 и 216 (да заема ~75% от платното, без да се реже по краищата).
- Формата трябва да е ВЕДНАГА разпознаваема за дете на ${g.ageRange} — с ясен, симпатичен детски силует (напр. за животно — глава, тяло, уши/крачета/опашка/очички/усмивка; за превозно средство — корпус, прозорци, колела; за геометрична форма/предмет — точната поискана форма и детайли).
- ${young ? "За I–II група: 7–16 по-едри, заоблени, изчистени елемента — лесни за оцветяване." : "За III–IV група: 10–26 изразителни, чисти елемента с ясни детайли."}
- Подреди елементите отзад напред (първо задните/големи части, после предните детайли и очичките).
- Позволени тагове (поле "tag"): "path" (с "d"), "circle" (cx, cy, r), "ellipse" (cx, cy, rx, ry), "rect" (x, y, width, height, rx), "polygon" (points), "polyline" (points), "line" (x1, y1, x2, y2).
- Всички координати да са числа в [10, 230].

Върни САМО валиден JSON (без markdown):
{"label":"${opts.subject.slice(0, 60)}","viewBox":[240,240],"elements":[{"tag":"path","d":"M...","fill":"#ffffff","stroke":"#0f172a","strokeWidth":3.5}]}`;

  const raw = await askGeminiJson(prompt, 4500);
  const parsed = parseJsonResponse(raw);
  return sanitizeCustomDrawing(parsed, opts.subject, opts.mode === "coloring");
}

/** Генерира симетрична лява половина върху мрежа за „Дорисувай половината“. */
export async function generateAiCustomHalf(opts: {
  subject: string;
  ageGroup: AgeGroup;
}): Promise<CustomHalfShape | null> {
  const prompt = `Създай симетрична рисунка върху квадратна мрежа 8×10 за детска задача „Дорисувай половината“ на тема/форма: „${opts.subject}“.
- Мрежата има ширина w=8 (ос на симетрията е точно x=4) и височина h=10 (y от 0 до 10).
- Подаваш САМО ЛЯВАТА ПОЛОВИНА (всички x са между 0 и 4, през 0.5 или цели числа). Дясната ще се огледа автоматично!
- "outline" е списък от 6 до 14 точки [x, y], започващ на оста [4, y_top] и завършващ на оста [4, y_bottom], очертаващ ясно и разпознаваемо лявата половина на „${opts.subject}“.
- "lines" са 0 до 3 вътрешни детайла от лявата страна (напр. око, прозорче, крилце, дръжка), всяко като масив от точки [x, y] с x в [0..4].
- "name" е думата в ед.ч. (напр. "замък"), "the" е членуваната форма (напр. "замъка").

Върни САМО валиден JSON (без markdown):
{"name":"...","the":"...","w":8,"h":10,"outline":[[4,1],[2,2],[0,5],[2,9],[4,9]],"lines":[[[2,4],[3,4],[3,5],[2,5],[2,4]]]}`;

  const raw = await askGeminiJson(prompt, 2500);
  const parsed = parseJsonResponse(raw);
  return sanitizeCustomHalf(parsed, opts.subject);
}

/** Генерира контур по точки (6–10 точки, в обхвата до 10 по Наредба № 5) за „Свържи точките“. */
export async function generateAiCustomConnectDots(opts: {
  subject: string;
  ageGroup: AgeGroup;
}): Promise<CustomConnectDotsShape | null> {
  const countHint = opts.ageGroup === "1" || opts.ageGroup === "2" ? "6–7" : "8–10";
  const prompt = `Създай задача „Свържи точките“ за детска градина, която ясно изобразява: „${opts.subject}“.
- Координатна система 0..100 по X и 0..100 по Y (всички точки да са в [14, 86]).
- "points": точно ${countHint} точки [x, y] по часовниковата стрелка, които при свързване по ред образуват разпознаваемия контур на „${opts.subject}“.
- Точките да са добре раздалечени (поне на 12 единици една от друга), за да не се застъпват числата.
- "closed": true, ако последната точка се затваря с първата.
- "extras": 1–4 кратки SVG path низа (напр. око, усмивка, колело, прозорче, стъбло), които се показват готови на листа.
- "name" е думата (напр. "динозавър"), "the" е членуваната форма (напр. "динозавъра").

Върни САМО валиден JSON (без markdown):
{"name":"...","the":"...","closed":true,"points":[[50,15],[75,35],[80,75],[20,75],[25,35]],"extras":["M38 42 A3 3 0 1 0 44 42 A3 3 0 1 0 38 42"]}`;

  const raw = await askGeminiJson(prompt, 2500);
  const parsed = parseJsonResponse(raw);
  return sanitizeCustomConnectDots(parsed, opts.subject);
}

/** Генерира сцена за „Оцвети по код“ (viewBox 260×170, 3–4 цвята и 5–10 ясно разделени зони). */
export async function generateAiCustomColorCode(opts: {
  subject: string;
  ageGroup: AgeGroup;
}): Promise<CustomColorCodeScene | null> {
  const prompt = `Създай детска сцена „Оцвети по код“ на тема/форма: „${opts.subject}“ за платно 260×170 (x в [10..250], y в [10..160]).
- "legend": точно 4 цвята с български имена (напр. червено #ef4444, жълто #facc15, зелено #22c55e, синьо #38bdf8, оранжево #fb923c, кафяво #b45309, розово #f472b6).
- "regions": 5 до 10 големи, ясни, незастъпващи се геометрични части, които заедно рисуват „${opts.subject}“ (напр. небе/фон, основно тяло, детайли, земя/слънце).
- Всяка зона има "shape" (валиден SVG примитив: tag path/circle/ellipse/rect/polygon, fill "#ffffff", stroke "#0f172a", strokeWidth 2.8), "code" (число от 1 до 4 от легендата), и "lx", "ly" — координатите ВЪТРЕ в самата зона, където да стои числото/точките.

Върни САМО валиден JSON (без markdown):
{"title":"${opts.subject.slice(0, 60)}","legend":[{"code":1,"name":"червено","hex":"#ef4444"},{"code":2,"name":"жълто","hex":"#facc15"},{"code":3,"name":"зелено","hex":"#22c55e"},{"code":4,"name":"синьо","hex":"#38bdf8"}],"regions":[{"shape":{"tag":"rect","x":60,"y":60,"width":100,"height":80},"code":2,"lx":110,"ly":100}]}`;

  const raw = await askGeminiJson(prompt, 4500);
  const parsed = parseJsonResponse(raw);
  return sanitizeCustomColorCode(parsed, opts.subject);
}
