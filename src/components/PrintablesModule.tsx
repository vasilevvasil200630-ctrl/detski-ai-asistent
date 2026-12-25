"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  Check,
  Download,
  FileText,
  HeartHandshake,
  Images,
  Loader2,
  Mail,
  Music,
  Palette,
  Printer,
  RefreshCw,
  Search,
  Shuffle,
  Sparkles,
  Wand2,
  X,
} from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { PARENT_DRAFT_KEY, type ParentDraft } from "./parents/ParentPostsModule";
import { SaveMaterialBar } from "./SaveMaterialBar";
import { CloudSaveButton } from "./CloudSaveButton";
import { toast } from "./Toaster";
import { VoiceMic } from "./VoiceMic";
import { PrintableSheet } from "./print/PrintableSheet";
import { PrintOptions } from "./print/PrintOptions";
import { IllustrationSvg } from "./print/IllustrationSvg";
import { CustomDrawingSvg } from "./print/CustomDrawingSvg";
import { CERTIFICATE_LABELS, CERTIFICATE_REASONS, CertificateSheet, type CertificateKind } from "./print/CertificateSheet";
import {
  LETTER_LABELS,
  SHEET_KIND_LABELS,
  SHEET_KIND_ORDER,
  VERSES_LABELS,
  WORKSHEET_STYLE_LABELS,
  buildDemoPrintable,
  printableToText,
  type ColorCodeSceneId,
  type ColoringSheet,
  type ConnectDotsShapeId,
  type HalfShapeId,
  type LetterKind,
  type PosterSheet,
  type Printable,
  type PrintableRequest,
  type ShapeFindSceneId,
  type SheetKind,
  type VersesKind,
  type VisualCardsSheet,
  type WorksheetParams,
  type WorksheetStyle,
} from "@/services/printables";
import {
  COLOR_CODE_IDS,
  COLOR_CODE_SCENES,
  CONNECT_DOTS_IDS,
  CONNECT_DOTS_SHAPES,
  HALF_SHAPES,
  HALF_SHAPE_IDS,
  SHAPE_FIND_IDS,
  SHAPE_FIND_SCENES,
  matchColorCodeScene,
  matchConnectDotsShape,
  matchHalfShape,
} from "@/services/printables/drawings";
import type { CustomDrawing } from "@/services/printables/customSvg";
import { QUICK_TOPICS, themeFor } from "@/services/printables/themes";
import {
  ILLUSTRATIONS,
  ILLUSTRATION_BY_ID,
  ILLUSTRATION_CATEGORY_LABELS,
  ILLUSTRATION_CATEGORY_ORDER,
  POSTERS,
  POSTER_BY_ID,
  THEMATIC_PACKS,
  findExactIllustration,
  illustrationsForTopic,
  isPosterId,
  type IllustrationCategory,
  type IllustrationId,
  type IllustrationMeta,
  type PosterId,
} from "@/services/printables/illustrations";
import type { AgeGroup, LessonDirection, SessionTeacher } from "@/types";

type Tab = "worksheet" | "coloring" | "visuals" | "verses" | "letter" | "certificate";
type VisualSubMode = "flashcards" | "memory" | "shadows" | "poster";

const TABS: { id: Tab; label: string; icon: typeof FileText }[] = [
  { id: "worksheet", label: "Работни листове", icon: FileText },
  { id: "coloring", label: "Картинки за оцветяване", icon: Palette },
  { id: "visuals", label: "Изображения и табла", icon: Images },
  { id: "verses", label: "Стихчета и гатанки", icon: Music },
  { id: "letter", label: "Писма до родители", icon: Mail },
  { id: "certificate", label: "Грамоти и дипломи", icon: Award },
];

const AGES: { id: AgeGroup; label: string }[] = [
  { id: "1", label: "I група" },
  { id: "2", label: "II група" },
  { id: "3", label: "III ПГ" },
  { id: "4", label: "IV ПГ" },
];

const DIRECTIONS: { id: LessonDirection; label: string }[] = [
  { id: "math", label: "Математика" },
  { id: "bel", label: "БЕЛ" },
  { id: "world", label: "Околен свят" },
  { id: "art", label: "Изобразително изкуство" },
  { id: "music", label: "Музика" },
  { id: "construct", label: "Конструиране и технологии" },
  { id: "pe", label: "Физическа култура" },
  { id: "bdp", label: "БДП" },
];

const chip = (active: boolean) =>
  `rounded-xl border px-3.5 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d7a0a] ${
    active ? "border-[#4d7a0a] bg-[#4d7a0a] text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
  }`;

const smallChip = (active: boolean) =>
  `rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d7a0a] ${
    active ? "border-[#4d7a0a] bg-[#4d7a0a] text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-[#fff6c7]"
  }`;

const LABEL = "mb-2 block text-sm font-semibold text-slate-800";

const STYLE_HINTS: Record<WorksheetStyle, string> = {
  mixed: "3–4 различни задачи по направлението и темата, съобразени с Наредба № 5.",
  custom: "Изберете сами до 4 вида задачи в точния ред, в който искате да се отпечатат.",
  trace: "Цял лист с 3–4 прогресивни пътечки за подготовка на ръката за писане.",
  maze: "Два лабиринта с картинки от темата — по-големи и по-сложни за по-големите деца.",
  differences: "Две двойки картинки с 2–5 разлики според групата. Отговорите са в бележката за учителя.",
  half: "Изберете точна форма от списъка или напишете своя (напр. „замък“, „динозавър“) — ще я нарисуваме симетрично!",
  connect_dots: "Изберете точна форма от списъка или напишете своя — ще създадем контур по точки до 10!",
  color_code: "Изберете сцена или напишете своя — ще създадем сцена за оцветяване по точки (I–II гр.) или числа (III–IV гр.)!",
  shadow: "Две задачи с векторни картинки за свързване с вярната им сянка.",
  cut_sort: "Изберете картинка или напишете своя (напр. „трактор“, „слон“) за изрязване и подреждане по големина!",
};

const INPUT =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-[#4d7a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d7a0a]/20";

const MAX_CUSTOM_KINDS = 4;

const hasExtraDrawingModifiers = (subject: string, exact?: IllustrationMeta | null) => {
  const norm = subject.trim().toLowerCase().replace(/ѝ/g, "и");
  if (exact && (norm === exact.label.toLowerCase() || exact.aliases.some((a) => a.toLowerCase() === norm))) {
    return false;
  }
  return /\s(?:с|със|в|във|на|до|под|над|от|зад|между)\s|,/.test(norm) || norm.split(/\s+/).length >= 4;
};

const matchesIllustrationQuery = (ill: IllustrationMeta, q: string) => {
  if (!q) return true;
  return (
    ill.label.toLowerCase().includes(q) ||
    ill.aliases.some((a) => a.toLowerCase().includes(q)) ||
    ill.keywords.some((k) => k.toLowerCase().includes(q))
  );
};

/** Сървърът (Gemini с проверка + AI рисуване по описание), а за всички вградени точни фигури — мигновено от двигателя. */
async function generatePrintable(
  req: PrintableRequest,
): Promise<{ item: Printable; source: "ai" | "demo" | "builtin"; notice?: string }> {
  let needsServer = req.type !== "worksheet" || !req.style || req.style === "mixed";

  if (
    !needsServer &&
    req.type === "worksheet" &&
    (req.style === "half" || req.style === "connect_dots" || req.style === "color_code" || req.style === "cut_sort")
  ) {
    const subject = req.params?.customSubject?.trim() || req.topic.trim();
    if (subject) {
      const exactIll = findExactIllustration(subject);
      const extra = hasExtraDrawingModifiers(subject, exactIll);
      const theme = themeFor(subject);
      if (req.style === "half" && !req.params?.halfShape) {
        needsServer = !matchHalfShape(subject, theme.focus) || extra;
      } else if (req.style === "connect_dots" && !req.params?.connectShape) {
        needsServer = !matchConnectDotsShape(subject, theme.focus) || extra;
      } else if (req.style === "color_code" && !req.params?.colorScene) {
        needsServer = !matchColorCodeScene(subject) || extra;
      } else if (req.style === "cut_sort" && !req.params?.sizeItem) {
        needsServer = !exactIll || extra;
      }
    }
  }

  if (!needsServer) {
    return { item: buildDemoPrintable(req), source: "builtin" };
  }

  const minWait = new Promise((r) => setTimeout(r, 350));
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 45000);
    const res = await fetch("/api/ai/printable", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { item: Printable; source: "ai" | "demo" | "builtin"; notice?: string };
    await minWait;
    return data;
  } catch {
    await minWait;
    return {
      item: buildDemoPrintable(req),
      source: "demo",
      notice: "Нямаше връзка със сървъра — показан е вграденият вариант по темата.",
    };
  }
}

function todayBg(): string {
  return new Date().toLocaleDateString("bg-BG", { day: "numeric", month: "long", year: "numeric" });
}

function randomPick<T>(arr: readonly T[], n: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy.slice(0, n);
}

export function PrintablesModule({ teacher }: { teacher: SessionTeacher | null }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const previewRef = useRef<HTMLDivElement>(null);
  const [pngBusy, setPngBusy] = useState(false);
  const tabRefs = useRef<Record<Tab, HTMLButtonElement | null>>({
    worksheet: null,
    coloring: null,
    visuals: null,
    verses: null,
    letter: null,
    certificate: null,
  });

  const [tab, setTab] = useState<Tab>("worksheet");
  const [ageGroup, setAgeGroup] = useState<AgeGroup>(teacher?.ageGroup ?? "2");
  const [topic, setTopic] = useState("");
  const [direction, setDirection] = useState<LessonDirection>("math");
  const [style, setStyle] = useState<WorksheetStyle>("mixed");
  const [customKinds, setCustomKinds] = useState<SheetKind[]>(["count", "shadow", "connect_dots", "trace"]);

  // Изрични параметри за конкретна форма/сцена в работния лист
  const [halfShape, setHalfShape] = useState<HalfShapeId | "">("");
  const [connectShape, setConnectShape] = useState<ConnectDotsShapeId | "">("");
  const [colorScene, setColorScene] = useState<ColorCodeSceneId | "">("");
  const [sizeItem, setSizeItem] = useState<IllustrationId | "">("");
  const [sizePickerCategory, setSizePickerCategory] = useState<IllustrationCategory | "all">("all");
  const [sizePickerSearch, setSizePickerSearch] = useState("");
  const [shapeScene, setShapeScene] = useState<ShapeFindSceneId | "">("");
  const [customWorksheetSubject, setCustomWorksheetSubject] = useState("");

  const [versesKind, setVersesKind] = useState<VersesKind>("riddles");
  const [letterKind, setLetterKind] = useState<LetterKind>("invitation");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [place, setPlace] = useState("");
  const [extra, setExtra] = useState("");
  const [busy, setBusy] = useState(false);
  /** Номер на текущото създаване: закъснял отговор от друг раздел не бива да се показва тук */
  const generationRef = useRef(0);
  const [item, setItem] = useState<Printable | null>(null);
  const [genNotice, setGenNotice] = useState<string | null>(null);
  const [hideTeacherNote, setHideTeacherNote] = useState(false);

  // Картинки за оцветяване (132 вградени + AI рисуване по описание)
  const [coloringCategory, setColoringCategory] = useState<IllustrationCategory | "all">("all");
  const [coloringSearch, setColoringSearch] = useState("");
  const [coloringLayout, setColoringLayout] = useState<1 | 2 | 4>(1);
  const [coloringIds, setColoringIds] = useState<IllustrationId[]>(["butterfly", "tulip", "ladybug", "bee"]);
  const [customColorings, setCustomColorings] = useState<CustomDrawing[]>([]);
  const [aiColoringPrompt, setAiColoringPrompt] = useState("");
  const [aiColoringDetails, setAiColoringDetails] = useState("");
  const [aiColoringBusy, setAiColoringBusy] = useState(false);
  const [aiColoringError, setAiColoringError] = useState<string | null>(null);
  const [aiColoringInfo, setAiColoringInfo] = useState<string | null>(null);
  const [coloringLabels, setColoringLabels] = useState(true);
  const [coloringDashed, setColoringDashed] = useState(false);

  // Нагледни карти, мемори, сенки и табла (132 вградени + AI цветна карта по описание)
  const [visualSubMode, setVisualSubMode] = useState<VisualSubMode>("flashcards");
  const [visualCategory, setVisualCategory] = useState<IllustrationCategory | "all">("all");
  const [visualSearch, setVisualSearch] = useState("");
  const [visualPerPage, setVisualPerPage] = useState<4 | 6 | 8>(6);
  const [visualIds, setVisualIds] = useState<IllustrationId[]>(["apple", "mushroom", "hedgehog", "leaf", "owl", "umbrella"]);
  const [customVisualCards, setCustomVisualCards] = useState<CustomDrawing[]>([]);
  const [aiVisualPrompt, setAiVisualPrompt] = useState("");
  const [aiVisualBusy, setAiVisualBusy] = useState(false);
  const [aiVisualError, setAiVisualError] = useState<string | null>(null);
  const [aiVisualInfo, setAiVisualInfo] = useState<string | null>(null);
  const [visualLabels, setVisualLabels] = useState(true);
  const [posterId, setPosterId] = useState<PosterId>("emotions");

  // Грамоти: имената остават само в браузъра
  const [certKind, setCertKind] = useState<CertificateKind>("gramota");
  const [reason, setReason] = useState(CERTIFICATE_REASONS.gramota[0]!);
  const [names, setNames] = useState("");
  const [certDate, setCertDate] = useState(todayBg());
  const [teacherName, setTeacherName] = useState(teacher?.name ?? "");
  const [director, setDirector] = useState("");

  useEffect(() => {
    if (teacher) {
      setAgeGroup(teacher.ageGroup);
      setTeacherName((n) => n || teacher.name);
    }
  }, [teacher?.id, teacher?.ageGroup, teacher?.name]); // eslint-disable-line react-hooks/exhaustive-deps

  // Поддръжка на директни линкове от „Работа с децата“
  useEffect(() => {
    const qTab = searchParams.get("tab") as Tab | null;
    const qTopic = searchParams.get("topic");
    const qStyle = searchParams.get("style") as WorksheetStyle | null;
    const qPoster = searchParams.get("poster");
    const qMode = searchParams.get("mode") as VisualSubMode | null;

    if (qTopic) {
      setTopic(qTopic);
      const matched = illustrationsForTopic(qTopic, undefined, 8).map((i) => i.id);
      if (matched.length) {
        setColoringIds(matched.slice(0, 4));
        setVisualIds(matched.slice(0, 8));
      }
    }
    if (qStyle && qStyle in WORKSHEET_STYLE_LABELS) {
      setStyle(qStyle);
    }
    if (qPoster && isPosterId(qPoster)) {
      setPosterId(qPoster);
      setVisualSubMode("poster");
    } else if (qMode && ["flashcards", "memory", "shadows", "poster"].includes(qMode)) {
      setVisualSubMode(qMode);
    }
    if (qTab && TABS.some((t) => t.id === qTab)) {
      setTab(qTab);
    }
  }, [searchParams]);

  useEffect(() => {
    generationRef.current++;
    setBusy(false);
    if (tab === "worksheet" || tab === "verses" || tab === "letter") {
      setItem(null);
      setGenNotice(null);
    }
  }, [tab]);

  // Активен лист за печат: за coloring и visuals се обновява веднага на живо
  const liveColoringSheet = useMemo<ColoringSheet>(() => {
    const customSlice = customColorings.slice(0, coloringLayout);
    const remaining = Math.max(0, coloringLayout - customSlice.length);
    const builtinSlice = coloringIds.slice(0, remaining);
    const firstTitle =
      customSlice[0]?.label ?? (builtinSlice[0] ? ILLUSTRATION_BY_ID[builtinSlice[0]]?.label : "") ?? "";
    const total = customSlice.length + builtinSlice.length;
    const title =
      total === 1 ? `Картинка за оцветяване: ${firstTitle}` : `Картинки за оцветяване (${total} бр.)`;
    return {
      type: "coloring",
      title,
      ageGroup,
      layout: coloringLayout,
      items: builtinSlice,
      ...(customSlice.length ? { customDrawings: customSlice } : {}),
      showLabels: coloringLabels,
      dashedFrame: coloringDashed,
    };
  }, [ageGroup, customColorings, coloringIds, coloringLayout, coloringLabels, coloringDashed]);

  const liveVisualSheet = useMemo<VisualCardsSheet | PosterSheet>(() => {
    if (visualSubMode === "poster") {
      const meta = POSTER_BY_ID[posterId];
      return {
        type: "poster",
        posterId,
        title: meta.title,
        ageGroup,
        groupName: teacher?.groupName || undefined,
      };
    }
    const need = visualSubMode === "flashcards" ? visualPerPage : Math.max(2, Math.floor(visualPerPage / 2));
    const customSlice = customVisualCards.slice(0, need);
    const remaining = Math.max(0, need - customSlice.length);
    const chosen = visualIds.slice(0, remaining);
    const prefix =
      visualSubMode === "memory"
        ? "Игра „Мемори“"
        : visualSubMode === "shadows"
          ? "Карти и сенки"
          : "Нагледни карти";
    return {
      type: "cards",
      title: topic.trim() ? `${prefix}: ${topic.trim()}` : `${prefix} (${visualPerPage} карти)`,
      ageGroup,
      variant: visualSubMode,
      items: chosen,
      ...(customSlice.length ? { customDrawings: customSlice } : {}),
      showLabels: visualLabels,
      perPage: visualPerPage,
    };
  }, [visualSubMode, posterId, ageGroup, teacher?.groupName, visualPerPage, customVisualCards, visualIds, visualLabels, topic]);

  const activePrintable: Printable | null =
    tab === "coloring" ? liveColoringSheet : tab === "visuals" ? liveVisualSheet : item;

  const availableCustomKinds = useMemo(
    () => SHEET_KIND_ORDER.filter((k) => k !== "sound" || ageGroup === "4"),
    [ageGroup],
  );

  const toggleCustomKind = (k: SheetKind) => {
    setCustomKinds((prev) => {
      if (prev.includes(k)) return prev.filter((x) => x !== k);
      if (prev.length >= MAX_CUSTOM_KINDS) return prev;
      return [...prev, k];
    });
  };

  const supportsAiForm = style === "half" || style === "connect_dots" || style === "color_code" || style === "cut_sort";

  const worksheetParams = useMemo<WorksheetParams | undefined>(() => {
    const p: WorksheetParams = {};
    if (style === "half" && halfShape) p.halfShape = halfShape;
    if (style === "connect_dots" && connectShape) p.connectShape = connectShape;
    if (style === "color_code" && colorScene) p.colorScene = colorScene;
    if ((style === "cut_sort" || style === "shadow") && sizeItem) p.sizeItem = sizeItem;
    if (style === "cut_sort" && shapeScene) p.shapeScene = shapeScene;
    if (supportsAiForm && customWorksheetSubject.trim()) p.customSubject = customWorksheetSubject.trim();
    return Object.keys(p).length ? p : undefined;
  }, [style, supportsAiForm, halfShape, connectShape, colorScene, sizeItem, shapeScene, customWorksheetSubject]);

  const request = useMemo<PrintableRequest | null>(() => {
    if (tab === "worksheet") {
      return {
        type: "worksheet",
        ageGroup,
        direction,
        topic,
        style,
        ...(style === "custom" ? { kinds: customKinds.filter((k) => availableCustomKinds.includes(k)) } : {}),
        ...(worksheetParams ? { params: worksheetParams } : {}),
      };
    }
    if (tab === "verses") return { type: "verses", ageGroup, kind: versesKind, topic };
    if (tab === "letter") {
      return {
        type: "letter",
        ageGroup,
        kind: letterKind,
        topic,
        date,
        time,
        place,
        extra,
        groupName: teacher?.groupName || undefined,
      };
    }
    return null;
  }, [tab, ageGroup, direction, topic, style, customKinds, availableCustomKinds, worksheetParams, versesKind, letterKind, date, time, place, extra, teacher?.groupName]);

  async function generate() {
    if (!request) return;
    if (request.type === "worksheet" && request.style === "custom" && (!request.kinds || request.kinds.length === 0)) {
      return;
    }
    const run = ++generationRef.current;
    setBusy(true);
    setGenNotice(null);
    try {
      const res = await generatePrintable(request);
      if (run !== generationRef.current) return;
      setItem(res.item);
      if (res.notice) setGenNotice(res.notice);
    } finally {
      if (run === generationRef.current) setBusy(false);
    }
  }

  const categoryCounts = useMemo(() => {
    const counts = {} as Record<IllustrationCategory, number>;
    for (const c of ILLUSTRATION_CATEGORY_ORDER) counts[c] = 0;
    for (const ill of ILLUSTRATIONS) counts[ill.category] = (counts[ill.category] ?? 0) + 1;
    return counts;
  }, []);

  const exactColoringMatch = useMemo(() => findExactIllustration(aiColoringPrompt), [aiColoringPrompt]);
  const exactVisualMatch = useMemo(() => findExactIllustration(aiVisualPrompt), [aiVisualPrompt]);

  /** Преглед в реално време на точно разпознатата фигура/сцена преди генериране на работния лист */
  const worksheetLiveMatch = useMemo<{ kind: "builtin" | "ai"; label: string } | null>(() => {
    const subject = (supportsAiForm ? customWorksheetSubject.trim() : "") || topic.trim();
    if (style === "half") {
      if (halfShape) return { kind: "builtin", label: `Вградена симетрична фигура: „${HALF_SHAPES[halfShape].name}“` };
      if (!subject) return null;
      const exactIll = findExactIllustration(subject);
      const m = matchHalfShape(subject, themeFor(subject).focus);
      if (m && !hasExtraDrawingModifiers(subject, exactIll)) {
        return { kind: "builtin", label: `Точно съвпадение от 24-те симетрични фигури: „${HALF_SHAPES[m].name}“` };
      }
      return { kind: "ai", label: `Ще се нарисува симетрично по описанието: „${subject}“` };
    }
    if (style === "connect_dots") {
      if (connectShape) return { kind: "builtin", label: `Вградена фигура по точки: „${CONNECT_DOTS_SHAPES[connectShape].name}“` };
      if (!subject) return null;
      const exactIll = findExactIllustration(subject);
      const m = matchConnectDotsShape(subject, themeFor(subject).focus);
      if (m && !hasExtraDrawingModifiers(subject, exactIll)) {
        return { kind: "builtin", label: `Точно съвпадение от 20-те фигури по точки: „${CONNECT_DOTS_SHAPES[m].name}“` };
      }
      return { kind: "ai", label: `Ще се създаде контур по точки по описанието: „${subject}“` };
    }
    if (style === "color_code") {
      if (colorScene) return { kind: "builtin", label: `Вградена сцена по код: „${COLOR_CODE_SCENES[colorScene].title}“` };
      if (!subject) return null;
      const exactIll = findExactIllustration(subject);
      const m = matchColorCodeScene(subject);
      if (m && !hasExtraDrawingModifiers(subject, exactIll)) {
        return { kind: "builtin", label: `Точно съвпадение от 10-те сцени по код: „${COLOR_CODE_SCENES[m].title}“` };
      }
      return { kind: "ai", label: `Ще се нарисува сцена по код по описанието: „${subject}“` };
    }
    if (style === "cut_sort") {
      if (sizeItem) return { kind: "builtin", label: `Избрана фигура от 132-те: „${ILLUSTRATION_BY_ID[sizeItem].label}“` };
      if (!subject) return null;
      const exactIll = findExactIllustration(subject);
      if (exactIll && !hasExtraDrawingModifiers(subject, exactIll)) {
        return { kind: "builtin", label: `Точно съвпадение от 132-те фигури: „${exactIll.label}“` };
      }
      return { kind: "ai", label: `Ще се нарисува за изрязване по описанието: „${subject}“` };
    }
    if (style === "shadow") {
      if (sizeItem) return { kind: "builtin", label: `Включена точна фигура и сянка: „${ILLUSTRATION_BY_ID[sizeItem].label}“` };
      if (!subject) return null;
      const exactIll = findExactIllustration(subject);
      if (exactIll) {
        return { kind: "builtin", label: `Точно съвпадение сред сенките: „${exactIll.label}“` };
      }
      return null;
    }
    return null;
  }, [style, supportsAiForm, halfShape, connectShape, colorScene, sizeItem, customWorksheetSubject, topic]);

  const applyExactBuiltinColoring = (id: IllustrationId) => {
    const meta = ILLUSTRATION_BY_ID[id];
    setAiColoringError(null);
    if (coloringLayout === 1) {
      setCustomColorings([]);
      setColoringIds([id]);
    } else {
      setColoringIds((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, coloringLayout));
      setCustomColorings((prev) => prev.slice(0, Math.max(0, coloringLayout - 1)));
    }
    setAiColoringInfo(`Добавена е готовата прецизна фигура „${meta.label}“ от каталога от ${ILLUSTRATIONS.length} изображения.`);
  };

  const applyExactBuiltinVisual = (id: IllustrationId) => {
    const meta = ILLUSTRATION_BY_ID[id];
    const need = visualSubMode === "flashcards" ? visualPerPage : Math.max(2, Math.floor(visualPerPage / 2));
    setAiVisualError(null);
    setVisualIds((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, need));
    setCustomVisualCards((prev) => prev.slice(0, Math.max(0, need - 1)));
    setAiVisualInfo(`Добавена е готовата прецизна карта „${meta.label}“ от каталога от ${ILLUSTRATIONS.length} изображения.`);
  };

  /** Сваляне на текущата картинка/комплект (оцветяване или карти) като чист PNG файл с висока резолюция */
  async function exportSheetAsPng() {
    if (!previewRef.current || !activePrintable || pngBusy) return;
    const svgs = Array.from(previewRef.current.querySelectorAll<SVGSVGElement>("svg.print-illustration"));
    if (!svgs.length) return;
    setPngBusy(true);
    try {
      const serializer = new XMLSerializer();
      const loadSvgImg = (svg: SVGSVGElement) =>
        new Promise<HTMLImageElement>((resolve, reject) => {
          const clone = svg.cloneNode(true) as SVGSVGElement;
          clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
          if (!clone.getAttribute("width")) clone.setAttribute("width", "900");
          if (!clone.getAttribute("height")) clone.setAttribute("height", "900");
          const data = serializer.serializeToString(clone);
          const blob = new Blob([data], { type: "image/svg+xml;charset=utf-8" });
          const url = URL.createObjectURL(blob);
          const img = new Image();
          img.onload = () => {
            URL.revokeObjectURL(url);
            resolve(img);
          };
          img.onerror = (e) => {
            URL.revokeObjectURL(url);
            reject(e);
          };
          img.src = url;
        });

      const imgs = await Promise.all(svgs.map(loadSvgImg));
      const cols = imgs.length === 1 ? 1 : 2;
      const rows = Math.ceil(imgs.length / cols);
      const cell = imgs.length === 1 ? 1080 : 540;
      const pad = 60;
      const captionH = imgs.length === 1 && coloringLabels ? 90 : 0;

      const canvas = document.createElement("canvas");
      canvas.width = cols * cell + pad * 2;
      canvas.height = rows * cell + pad * 2 + captionH;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      imgs.forEach((img, idx) => {
        const c = idx % cols;
        const r = Math.floor(idx / cols);
        const x = pad + c * cell;
        const y = pad + r * cell;
        const inset = imgs.length === 1 ? 40 : 48;
        ctx.drawImage(img, x + inset, y + inset, cell - inset * 2, cell - inset * 2);
        if (imgs.length > 1) {
          ctx.strokeStyle = "#94a3b8";
          ctx.lineWidth = 3;
          ctx.setLineDash([12, 10]);
          ctx.strokeRect(x + 12, y + 12, cell - 24, cell - 24);
          ctx.setLineDash([]);
        }
      });

      if (captionH > 0) {
        const cleanTitle = activePrintable.title.replace(/^Картинка за оцветяване:\s*/i, "");
        ctx.fillStyle = "#0f172a";
        ctx.font = "700 44px system-ui, -apple-system, Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(cleanTitle.toUpperCase(), canvas.width / 2, rows * cell + pad + captionH / 2);
      }

      const link = document.createElement("a");
      const safeName = activePrintable.title
        .toLowerCase()
        .replace(/[^a-zа-я0-9]+/gi, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 50);
      link.download = `${safeName || "kartinka"}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (err) {
      console.warn("[png] картинката не се свали:", err);
      toast("Картинката не се свали. Опитайте пак или я запазете с „Принтирай А4“.", "error");
    } finally {
      setPngBusy(false);
    }
  }

  /** Генериране/избор на контурна картинка за оцветяване: 100% точно вградено съвпадение при наличност, иначе AI рисуване */
  async function generateAiColoring(forceAi = false) {
    const subject = aiColoringPrompt.trim();
    if (subject.length < 2 || aiColoringBusy) return;
    setAiColoringError(null);
    setAiColoringInfo(null);

    const exact = findExactIllustration(subject);
    if (!forceAi && exact && !aiColoringDetails.trim() && !hasExtraDrawingModifiers(subject, exact)) {
      applyExactBuiltinColoring(exact.id);
      return;
    }

    setAiColoringBusy(true);
    try {
      const res = await fetch("/api/ai/drawing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject,
          details: aiColoringDetails.trim() || undefined,
          ageGroup,
          mode: "coloring",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { drawing?: CustomDrawing; error?: string };
      if (!res.ok || !data.drawing) {
        setAiColoringError(data.error ?? "Не успях да нарисувам тази форма. Опитайте отново.");
        return;
      }
      setCustomColorings((prev) => {
        if (coloringLayout === 1) return [data.drawing!];
        return [data.drawing!, ...prev].slice(0, coloringLayout);
      });
      setAiColoringInfo(`Готово: „${data.drawing.label}“ е нарисувано по зададените параметри.`);
    } catch {
      setAiColoringError("Няма връзка със сървъра. Проверете интернет връзката и опитайте пак.");
    } finally {
      setAiColoringBusy(false);
    }
  }

  /** Генериране/избор на цветна карта за „Нагледни карти / Мемори / Сенки“ */
  async function generateAiVisualCard(forceAi = false) {
    const subject = aiVisualPrompt.trim();
    if (subject.length < 2 || aiVisualBusy) return;
    setAiVisualError(null);
    setAiVisualInfo(null);

    const exact = findExactIllustration(subject);
    if (!forceAi && exact && !hasExtraDrawingModifiers(subject, exact)) {
      applyExactBuiltinVisual(exact.id);
      setAiVisualPrompt("");
      return;
    }

    setAiVisualBusy(true);
    try {
      const res = await fetch("/api/ai/drawing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject,
          ageGroup,
          mode: "color",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { drawing?: CustomDrawing; error?: string };
      if (!res.ok || !data.drawing) {
        setAiVisualError(data.error ?? "Не успях да нарисувам тази карта. Опитайте отново.");
        return;
      }
      const need = visualSubMode === "flashcards" ? visualPerPage : Math.max(2, Math.floor(visualPerPage / 2));
      setCustomVisualCards((prev) => [data.drawing!, ...prev].slice(0, need));
      setAiVisualPrompt("");
      setAiVisualInfo(`Готово: цветната карта „${data.drawing.label}“ е нарисувана.`);
    } catch {
      setAiVisualError("Няма връзка със сървъра. Опитайте отново.");
    } finally {
      setAiVisualBusy(false);
    }
  }

  const selectTab = (next: Tab) => {
    setTab(next);
    const el = tabRefs.current[next];
    el?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % TABS.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + TABS.length) % TABS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = TABS.length - 1;
    if (nextIdx === null) return;
    e.preventDefault();
    const nextTab = TABS[nextIdx]!.id;
    selectTab(nextTab);
    tabRefs.current[nextTab]?.focus();
  };

  const filteredColoring = useMemo(() => {
    const q = coloringSearch.trim().toLowerCase();
    return ILLUSTRATIONS.filter((ill) => {
      if (coloringCategory !== "all" && ill.category !== coloringCategory) return false;
      return matchesIllustrationQuery(ill, q);
    });
  }, [coloringCategory, coloringSearch]);

  const filteredSizeItems = useMemo(() => {
    const q = sizePickerSearch.trim().toLowerCase();
    return ILLUSTRATIONS.filter((ill) => {
      if (sizePickerCategory !== "all" && ill.category !== sizePickerCategory) return false;
      return matchesIllustrationQuery(ill, q);
    });
  }, [sizePickerCategory, sizePickerSearch]);

  const toggleColoringId = (id: IllustrationId) => {
    // При 1 картинка на лист изборът от галерията замества предишната (вкл. AI рисунка)
    if (coloringLayout === 1) {
      setCustomColorings([]);
      setColoringIds([id]);
      return;
    }
    setColoringIds((prev) => {
      const slots = Math.max(1, coloringLayout - customColorings.length);
      if (prev.includes(id)) {
        return prev.length > 1 || customColorings.length > 0 ? prev.filter((x) => x !== id) : prev;
      }
      if (prev.length >= slots) {
        return [...prev.slice(0, slots - 1), id];
      }
      return [...prev, id];
    });
  };

  const filteredVisuals = useMemo(() => {
    const q = visualSearch.trim().toLowerCase();
    return ILLUSTRATIONS.filter((ill) => {
      if (visualCategory !== "all" && ill.category !== visualCategory) return false;
      return matchesIllustrationQuery(ill, q);
    });
  }, [visualCategory, visualSearch]);

  const visualNeedCount = visualSubMode === "flashcards" ? visualPerPage : Math.max(2, Math.floor(visualPerPage / 2));

  const toggleVisualId = (id: IllustrationId) => {
    const slots = Math.max(1, visualNeedCount - customVisualCards.length);
    setVisualIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 2 || customVisualCards.length > 0 ? prev.filter((x) => x !== id) : prev;
      }
      if (prev.length >= slots) {
        return [...prev.slice(0, slots - 1), id];
      }
      return [...prev, id];
    });
  };

  const changeColoringLayout = (next: 1 | 2 | 4) => {
    setColoringLayout(next);
    setCustomColorings((prev) => prev.slice(0, next));
    setColoringIds((prev) => {
      if (prev.length >= next) return prev.slice(0, next);
      const extraIds = ILLUSTRATIONS.map((i) => i.id).filter((id) => !prev.includes(id));
      return [...prev, ...extraIds].slice(0, next);
    });
  };

  const changeVisualPerPage = (next: 4 | 6 | 8) => {
    setVisualPerPage(next);
    const need = visualSubMode === "flashcards" ? next : Math.max(2, Math.floor(next / 2));
    setCustomVisualCards((prev) => prev.slice(0, need));
    setVisualIds((prev) => {
      if (prev.length >= need) return prev.slice(0, need);
      const extraIds = ILLUSTRATIONS.map((i) => i.id).filter((id) => !prev.includes(id));
      return [...prev, ...extraIds].slice(0, need);
    });
  };

  const certNames = names
    .split("\n")
    .map((n) => n.trim())
    .filter(Boolean);

  const saveDirection: LessonDirection | null = activePrintable?.type === "worksheet" ? activePrintable.direction : null;
  const customKindsMissing = tab === "worksheet" && style === "custom" && customKinds.filter((k) => availableCustomKinds.includes(k)).length === 0;

  return (
    <section className="space-y-6">
      <div className="no-print border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Материали за печат</h1>
        <p className="mt-1 max-w-3xl text-slate-600">
          Работни листове (10 вида и 16 задачи по Наредба № 5), <strong>{ILLUSTRATIONS.length} вградени прецизни векторни фигури</strong> +{" "}
          <strong>рисуване по ваше описание</strong> за картинки за оцветяване, нагледни карти, мемори, сенки, {POSTERS.length} образователни табла,
          стихчета, писма и грамоти — готови за А4 печат и PNG експорт.
        </p>
      </div>

      {/* Едноредов хоризонтално плъзгащ се tablist */}
      <div
        className="no-print no-scrollbar flex gap-1.5 overflow-x-auto border-b-2 border-slate-200 pb-2"
        role="tablist"
        aria-label="Вид материал за печат"
      >
        {TABS.map(({ id, label, icon: Icon }, idx) => {
          const selected = tab === id;
          return (
            <button
              key={id}
              ref={(el) => {
                tabRefs.current[id] = el;
              }}
              id={`printable-tab-${id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => selectTab(id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`relative inline-flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d7a0a] aria-selected:border-[#4d7a0a] aria-selected:bg-[#4d7a0a] aria-selected:text-white aria-selected:after:absolute aria-selected:after:inset-x-2 aria-selected:after:-bottom-[10px] aria-selected:after:border-b-[3px] aria-selected:after:border-[#c43d00] aria-selected:after:content-[''] ${
                selected ? "" : "border-slate-200 bg-white text-slate-700 hover:bg-[#fff6c7]"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" aria-labelledby={`printable-tab-${tab}`} className="space-y-6">
        {/* ─────────── ТАБОВЕ 1, 4, 5: Работни листове / Стихчета / Писма ─────────── */}
        {(tab === "worksheet" || tab === "verses" || tab === "letter") && (
          <div className="no-print space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <fieldset>
              <legend className={LABEL}>Група</legend>
              <div className="flex flex-wrap gap-2">
                {AGES.map((a) => (
                  <button key={a.id} type="button" aria-pressed={ageGroup === a.id} onClick={() => setAgeGroup(a.id)} className={chip(ageGroup === a.id)}>
                    {a.label}
                  </button>
                ))}
              </div>
            </fieldset>

            {tab === "worksheet" && (
              <fieldset>
                <legend className={LABEL}>Вид работен лист (10 варианта)</legend>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(WORKSHEET_STYLE_LABELS) as WorksheetStyle[]).map((k) => (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={style === k}
                      onClick={() => {
                        setStyle(k);
                        setGenNotice(null);
                      }}
                      className={chip(style === k)}
                    >
                      {WORKSHEET_STYLE_LABELS[k]}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-slate-600">{STYLE_HINTS[style]}</p>
              </fieldset>
            )}

            {/* Изричен избор на конкретна форма / сцена според избрания вид лист */}
            {tab === "worksheet" && style === "half" && (
              <fieldset className="rounded-xl border border-[#e6cf67] bg-[#fffef5] p-4">
                <legend className="px-1 text-sm font-bold text-[#2b4406]">Точна форма за „Дорисувай половината“</legend>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    aria-pressed={halfShape === ""}
                    onClick={() => setHalfShape("")}
                    className={smallChip(halfShape === "")}
                  >
                    По темата / по описание
                  </button>
                  {HALF_SHAPE_IDS.map((id) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={halfShape === id}
                      onClick={() => {
                        setHalfShape(id);
                        setCustomWorksheetSubject("");
                      }}
                      className={smallChip(halfShape === id)}
                    >
                      {HALF_SHAPES[id].name}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {tab === "worksheet" && style === "connect_dots" && (
              <fieldset className="rounded-xl border border-[#e6cf67] bg-[#fffef5] p-4">
                <legend className="px-1 text-sm font-bold text-[#2b4406]">Точна форма за „Свържи точките“</legend>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    aria-pressed={connectShape === ""}
                    onClick={() => setConnectShape("")}
                    className={smallChip(connectShape === "")}
                  >
                    По темата / по описание
                  </button>
                  {CONNECT_DOTS_IDS.map((id) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={connectShape === id}
                      onClick={() => {
                        setConnectShape(id);
                        setCustomWorksheetSubject("");
                      }}
                      className={smallChip(connectShape === id)}
                    >
                      {CONNECT_DOTS_SHAPES[id].name}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {tab === "worksheet" && style === "color_code" && (
              <fieldset className="rounded-xl border border-[#e6cf67] bg-[#fffef5] p-4">
                <legend className="px-1 text-sm font-bold text-[#2b4406]">Точна сцена за „Оцвети по код“</legend>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    aria-pressed={colorScene === ""}
                    onClick={() => setColorScene("")}
                    className={smallChip(colorScene === "")}
                  >
                    По темата / по описание
                  </button>
                  {COLOR_CODE_IDS.map((id) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={colorScene === id}
                      onClick={() => {
                        setColorScene(id);
                        setCustomWorksheetSubject("");
                      }}
                      className={smallChip(colorScene === id)}
                    >
                      {COLOR_CODE_SCENES[id].title}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {tab === "worksheet" && (style === "cut_sort" || style === "shadow") && (
              <div className="space-y-3 rounded-xl border border-[#e6cf67] bg-[#fffef5] p-4">
                <fieldset>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <legend className="text-sm font-bold text-[#2b4406]">
                      {style === "cut_sort"
                        ? `Картинка за изрязване по големина (избор от всички ${ILLUSTRATIONS.length} фигури)`
                        : `Задължителна картинка сред сенките (избор от всички ${ILLUSTRATIONS.length} фигури)`}
                    </legend>
                    <div className="relative w-full sm:w-52">
                      <label htmlFor="ws-size-picker-search" className="sr-only">
                        Търси фигура за работния лист
                      </label>
                      <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" aria-hidden />
                      <input
                        id="ws-size-picker-search"
                        type="search"
                        value={sizePickerSearch}
                        onChange={(e) => setSizePickerSearch(e.target.value)}
                        placeholder="Търси фигура (напр. трактор)…"
                        className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-8 pr-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus-visible:border-[#4d7a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d7a0a]/20"
                      />
                    </div>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    <button
                      type="button"
                      aria-pressed={sizePickerCategory === "all"}
                      onClick={() => setSizePickerCategory("all")}
                      className={smallChip(sizePickerCategory === "all")}
                    >
                      Всички ({ILLUSTRATIONS.length})
                    </button>
                    {ILLUSTRATION_CATEGORY_ORDER.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        aria-pressed={sizePickerCategory === cat}
                        onClick={() => setSizePickerCategory(cat)}
                        className={smallChip(sizePickerCategory === cat)}
                      >
                        {ILLUSTRATION_CATEGORY_LABELS[cat]} ({categoryCounts[cat]})
                      </button>
                    ))}
                  </div>
                  <div className="mt-2 flex max-h-40 flex-wrap gap-1.5 overflow-y-auto rounded-lg border border-[#f2dd77]/70 bg-white/80 p-2">
                    <button
                      type="button"
                      aria-pressed={sizeItem === ""}
                      onClick={() => setSizeItem("")}
                      className={smallChip(sizeItem === "")}
                    >
                      По темата / по описание
                    </button>
                    {filteredSizeItems.map((ill) => (
                      <button
                        key={ill.id}
                        type="button"
                        aria-pressed={sizeItem === ill.id}
                        onClick={() => {
                          setSizeItem(ill.id);
                          setCustomWorksheetSubject("");
                        }}
                        className={smallChip(sizeItem === ill.id)}
                      >
                        {ill.label}
                      </button>
                    ))}
                  </div>
                </fieldset>
                {style === "cut_sort" && (
                  <fieldset className="border-t border-[#f2dd77] pt-3">
                    <legend className="text-xs font-bold text-slate-700">Горна задача „Геометрични фигури“ (по избор)</legend>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      <button type="button" aria-pressed={shapeScene === ""} onClick={() => setShapeScene("")} className={smallChip(shapeScene === "")}>
                        Автоматично
                      </button>
                      {SHAPE_FIND_IDS.map((id) => (
                        <button key={id} type="button" aria-pressed={shapeScene === id} onClick={() => setShapeScene(id)} className={smallChip(shapeScene === id)}>
                          {SHAPE_FIND_SCENES[id].title}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                )}
              </div>
            )}

            {/* Поле за собствена форма за AI рисуване при half / connect_dots / color_code / cut_sort */}
            {tab === "worksheet" && supportsAiForm && (
              <div className="rounded-xl border border-[#cfe69e] bg-[#f4f9e8]/70 p-4">
                <label htmlFor="ws-custom-subject" className="mb-1 flex items-center gap-1.5 text-sm font-bold text-[#2b4406]">
                  <Wand2 className="h-4 w-4 text-[#4d7a0a]" aria-hidden />
                  Или напиши точна фигура / форма <span className="font-normal text-slate-600">(132 вградени + рисуване по описание)</span>
                </label>
                <p id="ws-custom-subject-hint" className="mb-2 text-xs text-slate-600">
                  Например: „трактор“, „динозавър“, „пожарна кола“, „замък“, „морско конче“, „жираф“ или произволна нова форма —
                  вградените се рисуват мигновено и 100% точно, а останалите — по описанието.
                </p>
                <div className="flex items-center gap-2">
                  <input
                    id="ws-custom-subject"
                    type="text"
                    aria-describedby="ws-custom-subject-hint"
                    value={customWorksheetSubject}
                    onChange={(e) => {
                      setCustomWorksheetSubject(e.target.value);
                      if (e.target.value.trim()) {
                        setHalfShape("");
                        setConnectShape("");
                        setColorScene("");
                        setSizeItem("");
                      }
                    }}
                    maxLength={100}
                    placeholder="напр. Динозавър, Замък, Трактор, Пожарна кола, Еднорог…"
                    className={`${INPUT} min-w-0 flex-1`}
                  />
                  <VoiceMic onTranscript={setCustomWorksheetSubject} />
                </div>
              </div>
            )}

            {tab === "worksheet" && worksheetLiveMatch && (
              <p
                role="status"
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold ${
                  worksheetLiveMatch.kind === "builtin"
                    ? "border-[#cfe69e] bg-[#f4f9e8] text-[#2b4406]"
                    : "border-sky-200 bg-sky-50 text-sky-900"
                }`}
              >
                {worksheetLiveMatch.kind === "builtin" ? (
                  <Check className="h-4 w-4 shrink-0 text-[#4d7a0a]" aria-hidden />
                ) : (
                  <Sparkles className="h-4 w-4 shrink-0 text-sky-600" aria-hidden />
                )}
                <span>{worksheetLiveMatch.label}</span>
              </p>
            )}

            {tab === "worksheet" && style === "custom" && (
              <fieldset className="rounded-xl border border-[#cfe69e] bg-[#f4f9e8]/60 p-4">
                <legend className="px-1 text-sm font-bold text-[#2b4406]">
                  Сглоби своя работен лист <span className="font-normal text-slate-600">(избери от 1 до {MAX_CUSTOM_KINDS} задачи в желания ред)</span>
                </legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {availableCustomKinds.map((k) => {
                    const idx = customKinds.indexOf(k);
                    const on = idx >= 0;
                    const disabled = !on && customKinds.length >= MAX_CUSTOM_KINDS;
                    return (
                      <button
                        key={k}
                        type="button"
                        aria-pressed={on}
                        disabled={disabled}
                        onClick={() => toggleCustomKind(k)}
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                          on ? "border-[#4d7a0a] bg-[#4d7a0a] text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {on && (
                          <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-xs font-bold text-[#4d7a0a]">
                            {idx + 1}
                          </span>
                        )}
                        {SHEET_KIND_LABELS[k]}
                      </button>
                    );
                  })}
                </div>
                {customKindsMissing && (
                  <p role="alert" className="mt-2 text-xs font-semibold text-amber-800">
                    Изберете поне един вид задача, за да създадете работния лист.
                  </p>
                )}
              </fieldset>
            )}

            {tab === "worksheet" && (
              <fieldset>
                <legend className={LABEL}>Направление (Наредба № 5)</legend>
                <div className="flex flex-wrap gap-2">
                  {DIRECTIONS.map((d) => (
                    <button key={d.id} type="button" aria-pressed={direction === d.id} onClick={() => setDirection(d.id)} className={chip(direction === d.id)}>
                      {d.label}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {tab === "verses" && (
              <fieldset>
                <legend className={LABEL}>Какво да има</legend>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(VERSES_LABELS) as VersesKind[]).map((k) => (
                    <button key={k} type="button" aria-pressed={versesKind === k} onClick={() => setVersesKind(k)} className={chip(versesKind === k)}>
                      {VERSES_LABELS[k]}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {tab === "letter" && (
              <fieldset>
                <legend className={LABEL}>Вид писмо</legend>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(LETTER_LABELS) as LetterKind[]).map((k) => (
                    <button key={k} type="button" aria-pressed={letterKind === k} onClick={() => setLetterKind(k)} className={chip(letterKind === k)}>
                      {LETTER_LABELS[k]}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            <div>
              <label htmlFor="printable-topic" className={LABEL}>
                {tab === "letter" ? "Повод" : "Тема, която сте взели"}
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="printable-topic"
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  maxLength={120}
                  placeholder={tab === "letter" ? "напр. Коледно тържество, Родителска среща, Есенна разходка" : "напр. Есен в гората, Домашни животни, Светофар"}
                  className={`${INPUT} min-w-0 flex-1`}
                />
                <VoiceMic onTranscript={setTopic} />
              </div>
              {tab !== "letter" && (
                <div className="mt-2.5 flex flex-wrap gap-1.5" aria-label="Бърз избор на тема">
                  {QUICK_TOPICS.map((qt) => (
                    <button
                      key={qt}
                      type="button"
                      onClick={() => setTopic(qt)}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                        topic.toLowerCase() === qt.toLowerCase()
                          ? "border-[#4d7a0a] bg-[#f4f9e8] font-bold text-[#2b4406]"
                          : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-[#fff6c7]"
                      }`}
                    >
                      {qt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {tab === "letter" && (
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="letter-date" className={LABEL}>Дата</label>
                  <input id="letter-date" value={date} onChange={(e) => setDate(e.target.value)} placeholder="18 декември" className={INPUT} />
                </div>
                <div>
                  <label htmlFor="letter-time" className={LABEL}>Час</label>
                  <input id="letter-time" value={time} onChange={(e) => setTime(e.target.value)} placeholder="10:30 ч." className={INPUT} />
                </div>
                <div>
                  <label htmlFor="letter-place" className={LABEL}>Място</label>
                  <input id="letter-place" value={place} onChange={(e) => setPlace(e.target.value)} placeholder="Физкултурния салон" className={INPUT} />
                </div>
                <div className="sm:col-span-3">
                  <label htmlFor="letter-extra" className={LABEL}>Какво още да пише (по желание)</label>
                  <textarea
                    id="letter-extra"
                    value={extra}
                    onChange={(e) => setExtra(e.target.value)}
                    rows={2}
                    maxLength={500}
                    placeholder="напр. Моля, облечете децата в бяло; донесете по една кутия от яйца."
                    className={INPUT}
                  />
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={generate}
                disabled={busy || customKindsMissing}
                className="inline-flex items-center gap-2 rounded-xl bg-[#4d7a0a] px-6 py-3 font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#3d6108] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d7a0a] focus-visible:ring-offset-2 disabled:opacity-60"
              >
                {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : item ? <RefreshCw className="h-4 w-4" aria-hidden /> : <Sparkles className="h-4 w-4" aria-hidden />}
                {busy ? "Създаване…" : item ? "Нов вариант" : "Създай"}
              </button>
            </div>
          </div>
        )}

        {/* ─────────── ТАБ 2: Картинки за оцветяване (132 вградени + AI по описание) ─────────── */}
        {tab === "coloring" && (
          <div className="no-print space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            {/* Блок за точно намиране от 132-те фигури или AI рисуване по описание */}
            <div className="space-y-3 rounded-2xl border-2 border-[#cfe69e] bg-[#f4f9e8]/75 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 text-base font-bold text-[#2b4406]">
                  <Wand2 className="h-5 w-5 text-[#4d7a0a]" aria-hidden />
                  Създай картинка за оцветяване по точно описание ({ILLUSTRATIONS.length} готови + нови)
                </h2>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-[#4d7a0a] ring-1 ring-[#cfe69e]">
                  Съобразено с {AGES.find((a) => a.id === ageGroup)?.label}
                </span>
              </div>
              <p id="ai-coloring-hint" className="text-xs text-slate-600">
                Напиши точно каква фигура искаш (напр. „трактор“, „пожарна кола“, „динозавър“, „морско конче“, „замък“ или „еднорог с дъга“).
                За всички {ILLUSTRATIONS.length} фигури в каталога веднага се зарежда 100% точната векторна рисунка, а новите композиции се рисуват по описанието.
              </p>

              <div className="grid gap-3 md:grid-cols-2">
                <div>
                  <label htmlFor="ai-coloring-subject" className="mb-1 block text-xs font-bold text-slate-800">
                    Какво да нарисувам?
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      id="ai-coloring-subject"
                      type="text"
                      aria-describedby="ai-coloring-hint"
                      value={aiColoringPrompt}
                      onChange={(e) => {
                        setAiColoringPrompt(e.target.value);
                        setAiColoringInfo(null);
                      }}
                      onKeyDown={(e) => e.key === "Enter" && void generateAiColoring(false)}
                      maxLength={100}
                      placeholder="напр. Трактор, Динозавър, Пожарна кола, Замък, Еднорог…"
                      className={`${INPUT} py-2.5`}
                    />
                    <VoiceMic onTranscript={setAiColoringPrompt} />
                  </div>
                </div>
                <div>
                  <label htmlFor="ai-coloring-details" className="mb-1 block text-xs font-bold text-slate-800">
                    Допълнителни детайли / сцена <span className="font-normal text-slate-500">(за нова рисунка)</span>
                  </label>
                  <input
                    id="ai-coloring-details"
                    type="text"
                    value={aiColoringDetails}
                    onChange={(e) => setAiColoringDetails(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && void generateAiColoring(false)}
                    maxLength={200}
                    placeholder="напр. със слънце, триъгълен покрив, кръгли прозорци…"
                    className={`${INPUT} py-2.5`}
                  />
                </div>
              </div>

              {exactColoringMatch && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#4d7a0a]/40 bg-white px-3.5 py-2.5">
                  <div className="flex items-center gap-3">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg border border-slate-200 bg-slate-50 p-1">
                      <IllustrationSvg id={exactColoringMatch.id} mode="outline" className="h-10 w-10" decorative />
                    </div>
                    <div className="text-xs">
                      <p className="font-bold text-[#2b4406]">
                        Намерена готова прецизна фигура: „{exactColoringMatch.label}“
                      </p>
                      <p className="text-slate-600">
                        100% точен контур за оцветяване — мигновено, без изкривяване.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => applyExactBuiltinColoring(exactColoringMatch.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#4d7a0a] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#3d6108]"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden /> Добави веднага
                    </button>
                    <button
                      type="button"
                      onClick={() => void generateAiColoring(true)}
                      disabled={aiColoringBusy}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#cfe69e] bg-[#f4f9e8] px-3 py-2 text-xs font-semibold text-[#2b4406] hover:bg-[#e8f4d0] disabled:opacity-55"
                    >
                      <Wand2 className="h-3.5 w-3.5" aria-hidden /> Нарисувай наново
                    </button>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => void generateAiColoring(false)}
                  disabled={aiColoringBusy || aiColoringPrompt.trim().length < 2}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#4d7a0a] px-5 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#3d6108] disabled:opacity-55"
                >
                  {aiColoringBusy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Wand2 className="h-4 w-4" aria-hidden />}
                  {aiColoringBusy
                    ? "Рисувам формата…"
                    : exactColoringMatch && !aiColoringDetails.trim() && !hasExtraDrawingModifiers(aiColoringPrompt, exactColoringMatch)
                      ? `Покажи „${exactColoringMatch.label}“`
                      : "Нарисувай по описанието"}
                </button>
                {["Трактор", "Динозавър", "Пожарна кола", "Жираф", "Замък", "Морско конче", "Слонче", "Хеликоптер"].map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    onClick={() => {
                      setAiColoringPrompt(ex);
                      setAiColoringInfo(null);
                    }}
                    className="rounded-lg border border-[#cfe69e] bg-white px-2.5 py-1 text-xs font-medium text-[#2b4406] hover:bg-[#fff6c7]"
                  >
                    {ex}
                  </button>
                ))}
              </div>

              {aiColoringInfo && (
                <p role="status" className="rounded-xl border border-[#cfe69e] bg-white px-3 py-2 text-xs font-semibold text-[#2b4406]">
                  {aiColoringInfo}
                </p>
              )}

              {aiColoringError && (
                <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-800">
                  {aiColoringError}
                </p>
              )}

              {customColorings.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 border-t border-[#cfe69e] pt-3">
                  <span className="text-xs font-bold text-[#2b4406]">Добавени рисунки на листа:</span>
                  {customColorings.map((d, idx) => (
                    <span
                      key={`${d.label}-${idx}`}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#4d7a0a] bg-white py-1 pl-2 pr-1.5 text-xs font-bold text-slate-800"
                    >
                      <CustomDrawingSvg drawing={d} mode="outline" className="h-7 w-7" decorative />
                      <span>{d.label}</span>
                      <button
                        type="button"
                        onClick={() => setCustomColorings((prev) => prev.filter((_, i) => i !== idx))}
                        aria-label={`Премахни ${d.label}`}
                        className="rounded-md p-0.5 text-slate-500 hover:bg-rose-50 hover:text-rose-700"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <fieldset>
                <legend className={LABEL}>Група</legend>
                <div className="flex flex-wrap gap-2">
                  {AGES.map((a) => (
                    <button key={a.id} type="button" aria-pressed={ageGroup === a.id} onClick={() => setAgeGroup(a.id)} className={chip(ageGroup === a.id)}>
                      {a.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className={LABEL}>Колко картинки на страница А4</legend>
                <div className="flex flex-wrap gap-2">
                  {([
                    { n: 1 as const, label: "1 голяма (цял А4)" },
                    { n: 2 as const, label: "2 на лист" },
                    { n: 4 as const, label: "4 малки карти" },
                  ]).map((opt) => (
                    <button key={opt.n} type="button" aria-pressed={coloringLayout === opt.n} onClick={() => changeColoringLayout(opt.n)} className={chip(coloringLayout === opt.n)}>
                      {opt.label}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <input type="checkbox" checked={coloringLabels} onChange={(e) => setColoringLabels(e.target.checked)} className="h-4 w-4 accent-[#4d7a0a]" />
                Едър надпис под картинката
              </label>
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <input type="checkbox" checked={coloringDashed} onChange={(e) => setColoringDashed(e.target.checked)} className="h-4 w-4 accent-[#4d7a0a]" />
                Пунктирана рамка за изрязване
              </label>
              <button
                type="button"
                onClick={() => {
                  setCustomColorings([]);
                  setColoringIds(randomPick(ILLUSTRATIONS.map((i) => i.id), coloringLayout));
                }}
                className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-[#fff6c7]"
              >
                <Shuffle className="h-4 w-4" aria-hidden /> Случайни готови
              </button>
            </div>

            {/* 12 готови тематични комплекта с 1 клик */}
            <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2.5">
              <span className="mr-1 text-xs font-bold text-slate-700">Тематичен комплект (1 клик):</span>
              {THEMATIC_PACKS.map((pack) => (
                <button
                  key={pack.id}
                  type="button"
                  onClick={() => {
                    setCustomColorings([]);
                    setColoringIds(pack.items.slice(0, coloringLayout));
                    setAiColoringInfo(`Зареден е комплект „${pack.label}“ (${Math.min(coloringLayout, pack.items.length)} бр.).`);
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:border-[#4d7a0a] hover:bg-[#f4f9e8] hover:text-[#2b4406]"
                >
                  {pack.label}
                </button>
              ))}
            </div>

            {/* Готова галерия от 132 векторни илюстрации */}
            <div className="space-y-3 border-t border-slate-100 pt-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    aria-pressed={coloringCategory === "all"}
                    onClick={() => setColoringCategory("all")}
                    className={smallChip(coloringCategory === "all")}
                  >
                    Всички готови ({ILLUSTRATIONS.length})
                  </button>
                  {ILLUSTRATION_CATEGORY_ORDER.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={coloringCategory === cat}
                      onClick={() => setColoringCategory(cat)}
                      className={smallChip(coloringCategory === cat)}
                    >
                      {ILLUSTRATION_CATEGORY_LABELS[cat]} ({categoryCounts[cat]})
                    </button>
                  ))}
                </div>
                <div className="relative w-full sm:w-56">
                  <label htmlFor="coloring-search" className="sr-only">
                    Търси готова картинка за оцветяване
                  </label>
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
                  <input
                    id="coloring-search"
                    type="search"
                    value={coloringSearch}
                    onChange={(e) => setColoringSearch(e.target.value)}
                    placeholder={`Търси сред ${ILLUSTRATIONS.length} готови…`}
                    className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus-visible:border-[#4d7a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d7a0a]/20"
                  />
                </div>
              </div>

              <div className="grid max-h-[420px] grid-cols-3 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
                {filteredColoring.map((ill) => {
                  const builtinSlots = Math.max(0, coloringLayout - customColorings.length);
                  const active = coloringIds.slice(0, builtinSlots).includes(ill.id);
                  return (
                    <button
                      key={ill.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleColoringId(ill.id)}
                      className={`relative flex flex-col items-center gap-1 rounded-xl border p-2 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d7a0a] ${
                        active ? "border-[#4d7a0a] bg-[#f4f9e8] ring-2 ring-[#4d7a0a]/30" : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      {active && (
                        <span className="absolute right-1.5 top-1.5 grid h-4 w-4 place-items-center rounded-full bg-[#4d7a0a] text-white" aria-hidden>
                          <Check className="h-3 w-3" />
                        </span>
                      )}
                      <IllustrationSvg id={ill.id} mode="outline" className="h-14 w-14" decorative />
                      <span className="line-clamp-1 text-[11px] font-semibold text-slate-800">{ill.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ─────────── ТАБ 3: Изображения, нагледни карти и табла за групата ─────────── */}
        {tab === "visuals" && (
          <div className="no-print space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <fieldset>
              <legend className={LABEL}>Какъв нагледен материал?</legend>
              <div className="flex flex-wrap gap-2">
                {([
                  { id: "flashcards" as const, label: "Нагледни карти (цветни)" },
                  { id: "memory" as const, label: "Игра „Мемори“ (по 2 карти)" },
                  { id: "shadows" as const, label: "Карти + Сенки за масата" },
                  { id: "poster" as const, label: `Табла за стената (${POSTERS.length} плаката А4)` },
                ]).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={visualSubMode === opt.id}
                    onClick={() => setVisualSubMode(opt.id)}
                    className={chip(visualSubMode === opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </fieldset>

            {visualSubMode === "poster" ? (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {POSTERS.map((p) => {
                  const active = posterId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setPosterId(p.id)}
                      className={`flex flex-col rounded-2xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d7a0a] ${
                        active ? "border-[#4d7a0a] bg-[#f4f9e8] ring-2 ring-[#4d7a0a]/25" : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <span className="inline-flex w-fit rounded-full bg-[#fff4b8] px-2.5 py-0.5 text-xs font-bold text-[#3d2f00]">
                        {p.badge}
                      </span>
                      <span className="mt-2 text-base font-bold text-slate-900">{p.title}</span>
                      <span className="mt-1 text-xs leading-relaxed text-slate-600">{p.description}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-4">
                {/* Точно намиране от 132-те цветни карти или AI рисуване по описание */}
                <div className="space-y-2.5 rounded-xl border border-[#cfe69e] bg-[#f4f9e8]/75 p-4">
                  <label htmlFor="ai-visual-subject" className="flex items-center gap-1.5 text-sm font-bold text-[#2b4406]">
                    <Wand2 className="h-4 w-4 text-[#4d7a0a]" aria-hidden />
                    Добави цветна карта по точно име или описание ({ILLUSTRATIONS.length} готови + нови)
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      id="ai-visual-subject"
                      type="text"
                      value={aiVisualPrompt}
                      onChange={(e) => {
                        setAiVisualPrompt(e.target.value);
                        setAiVisualInfo(null);
                      }}
                      onKeyDown={(e) => e.key === "Enter" && void generateAiVisualCard(false)}
                      maxLength={100}
                      placeholder="напр. Жираф, Трактор, Пожарна кола, Динозавър, Самолет, Кокиче…"
                      className={`${INPUT} min-w-[200px] flex-1 py-2`}
                    />
                    <VoiceMic onTranscript={setAiVisualPrompt} />
                    <button
                      type="button"
                      onClick={() => void generateAiVisualCard(false)}
                      disabled={aiVisualBusy || aiVisualPrompt.trim().length < 2}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#4d7a0a] px-4 py-2 text-sm font-bold text-white hover:bg-[#3d6108] disabled:opacity-55"
                    >
                      {aiVisualBusy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Wand2 className="h-4 w-4" aria-hidden />}
                      {aiVisualBusy
                        ? "Рисувам…"
                        : exactVisualMatch && !hasExtraDrawingModifiers(aiVisualPrompt, exactVisualMatch)
                          ? `Добави „${exactVisualMatch.label}“`
                          : "Нарисувай карта"}
                    </button>
                  </div>
                  {exactVisualMatch && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#4d7a0a]/40 bg-white px-3 py-2">
                      <div className="flex items-center gap-2.5 text-xs">
                        <IllustrationSvg id={exactVisualMatch.id} mode="color" className="h-10 w-10 shrink-0" decorative />
                        <div>
                          <p className="font-bold text-[#2b4406]">Готова прецизна карта: „{exactVisualMatch.label}“</p>
                          <p className="text-slate-600">100% точно цветно изображение (и точна сянка при „Карти + Сенки“).</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            applyExactBuiltinVisual(exactVisualMatch.id);
                            setAiVisualPrompt("");
                          }}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#4d7a0a] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#3d6108]"
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden /> Добави веднага
                        </button>
                        <button
                          type="button"
                          onClick={() => void generateAiVisualCard(true)}
                          disabled={aiVisualBusy}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#cfe69e] bg-[#f4f9e8] px-2.5 py-1.5 text-xs font-semibold text-[#2b4406] hover:bg-[#e8f4d0] disabled:opacity-55"
                        >
                          <Wand2 className="h-3.5 w-3.5" aria-hidden /> Нов вариант
                        </button>
                      </div>
                    </div>
                  )}
                  {aiVisualInfo && (
                    <p role="status" className="text-xs font-semibold text-[#2b4406]">
                      {aiVisualInfo}
                    </p>
                  )}
                  {aiVisualError && (
                    <p role="alert" className="text-xs font-semibold text-rose-700">
                      {aiVisualError}
                    </p>
                  )}
                  {customVisualCards.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <span className="text-xs font-bold text-[#2b4406]">Добавени карти в комплекта:</span>
                      {customVisualCards.map((d, idx) => (
                        <span
                          key={`${d.label}-${idx}`}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-[#4d7a0a] bg-white py-1 pl-2 pr-1.5 text-xs font-bold text-slate-800"
                        >
                          <CustomDrawingSvg drawing={d} mode="color" className="h-6 w-6" decorative />
                          <span>{d.label}</span>
                          <button
                            type="button"
                            onClick={() => setCustomVisualCards((prev) => prev.filter((_, i) => i !== idx))}
                            aria-label={`Премахни ${d.label}`}
                            className="rounded-md p-0.5 text-slate-500 hover:bg-rose-50 hover:text-rose-700"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-700">Карти на лист:</span>
                    {([4, 6, 8] as const).map((n) => (
                      <button key={n} type="button" aria-pressed={visualPerPage === n} onClick={() => changeVisualPerPage(n)} className={chip(visualPerPage === n)}>
                        {n}
                      </button>
                    ))}
                  </div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <input type="checkbox" checked={visualLabels} onChange={(e) => setVisualLabels(e.target.checked)} className="h-4 w-4 accent-[#4d7a0a]" />
                    Едър надпис под картинката
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setCustomVisualCards([]);
                      setVisualIds(randomPick(ILLUSTRATIONS.map((i) => i.id), visualNeedCount));
                    }}
                    className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-[#fff6c7]"
                  >
                    <Shuffle className="h-4 w-4" aria-hidden /> Случаен комплект
                  </button>
                </div>

                {/* 12 готови тематични комплекта за карти / мемори / сенки */}
                <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2.5">
                  <span className="mr-1 text-xs font-bold text-slate-700">Готов тематичен комплект:</span>
                  {THEMATIC_PACKS.map((pack) => (
                    <button
                      key={pack.id}
                      type="button"
                      onClick={() => {
                        setCustomVisualCards([]);
                        setVisualIds(pack.items.slice(0, visualNeedCount));
                        setTopic(pack.label);
                        setAiVisualInfo(`Зареден е комплект „${pack.label}“ (${Math.min(visualNeedCount, pack.items.length)} карти).`);
                      }}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:border-[#4d7a0a] hover:bg-[#f4f9e8] hover:text-[#2b4406]"
                    >
                      {pack.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    <button type="button" aria-pressed={visualCategory === "all"} onClick={() => setVisualCategory("all")} className={smallChip(visualCategory === "all")}>
                      Всички ({ILLUSTRATIONS.length})
                    </button>
                    {ILLUSTRATION_CATEGORY_ORDER.map((cat) => (
                      <button key={cat} type="button" aria-pressed={visualCategory === cat} onClick={() => setVisualCategory(cat)} className={smallChip(visualCategory === cat)}>
                        {ILLUSTRATION_CATEGORY_LABELS[cat]} ({categoryCounts[cat]})
                      </button>
                    ))}
                  </div>
                  <div className="relative w-full sm:w-56">
                    <label htmlFor="visual-search" className="sr-only">
                      Търси готова цветна карта
                    </label>
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
                    <input
                      id="visual-search"
                      type="search"
                      value={visualSearch}
                      onChange={(e) => setVisualSearch(e.target.value)}
                      placeholder={`Търси сред ${ILLUSTRATIONS.length} готови…`}
                      className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus-visible:border-[#4d7a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d7a0a]/20"
                    />
                  </div>
                </div>

                <p className="text-xs text-slate-600">
                  Избрани картинки: <strong>{Math.min(visualNeedCount, customVisualCards.length + visualIds.slice(0, Math.max(0, visualNeedCount - customVisualCards.length)).length)} / {visualNeedCount}</strong>
                  {visualSubMode === "memory" && " (всяка се печата по 2 пъти за мемори двойки)"}
                  {visualSubMode === "shadows" && " (всяка се печата в цвят + като черна сянка)"}
                </p>

                <div className="grid max-h-[420px] grid-cols-3 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
                  {filteredVisuals.map((ill) => {
                    const builtinSlots = Math.max(0, visualNeedCount - customVisualCards.length);
                    const active = visualIds.slice(0, builtinSlots).includes(ill.id);
                    return (
                      <button
                        key={ill.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleVisualId(ill.id)}
                        className={`relative flex flex-col items-center gap-1 rounded-xl border p-2 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d7a0a] ${
                          active ? "border-[#4d7a0a] bg-[#f4f9e8] ring-2 ring-[#4d7a0a]/30" : "border-slate-200 bg-white hover:bg-slate-50"
                        }`}
                      >
                        {active && (
                          <span className="absolute right-1.5 top-1.5 grid h-4 w-4 place-items-center rounded-full bg-[#4d7a0a] text-white" aria-hidden>
                            <Check className="h-3 w-3" />
                          </span>
                        )}
                        <IllustrationSvg id={ill.id} mode="color" className="h-14 w-14" decorative />
                        <span className="line-clamp-1 text-[11px] font-semibold text-slate-800">{ill.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ─────────── ТАБ 6: Грамоти и дипломи ─────────── */}
        {tab === "certificate" && (
          <div className="no-print space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <fieldset>
              <legend className={LABEL}>Вид</legend>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(CERTIFICATE_LABELS) as CertificateKind[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={certKind === k}
                    onClick={() => {
                      setCertKind(k);
                      setReason(CERTIFICATE_REASONS[k][0]!);
                    }}
                    className={chip(certKind === k)}
                  >
                    {CERTIFICATE_LABELS[k].title}
                  </button>
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor="cert-reason" className={LABEL}>Повод</label>
              <input id="cert-reason" list="cert-reasons" value={reason} onChange={(e) => setReason(e.target.value)} maxLength={160} className={INPUT} />
              <datalist id="cert-reasons">
                {CERTIFICATE_REASONS[certKind].map((r) => (
                  <option key={r} value={r} />
                ))}
              </datalist>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {CERTIFICATE_REASONS[certKind].map((r) => (
                  <button key={r} type="button" onClick={() => setReason(r)} className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs text-slate-600 hover:bg-slate-50">
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="cert-names" className={LABEL}>
                Имена на децата — по едно на ред <span className="font-normal text-slate-500">(остават само на това устройство)</span>
              </label>
              <textarea id="cert-names" value={names} onChange={(e) => setNames(e.target.value)} rows={5} placeholder={"Мария\nГеорги\nВиктория"} className={INPUT} />
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="cert-date" className={LABEL}>Дата</label>
                <input id="cert-date" value={certDate} onChange={(e) => setCertDate(e.target.value)} className={INPUT} />
              </div>
              <div>
                <label htmlFor="cert-teacher" className={LABEL}>Учител</label>
                <input id="cert-teacher" value={teacherName} onChange={(e) => setTeacherName(e.target.value)} className={INPUT} />
              </div>
              <div>
                <label htmlFor="cert-director" className={LABEL}>Директор</label>
                <input id="cert-director" value={director} onChange={(e) => setDirector(e.target.value)} placeholder="Име на директора" className={INPUT} />
              </div>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl bg-[#4d7a0a] px-6 py-3 font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#3d6108] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d7a0a] focus-visible:ring-offset-2"
            >
              <Printer className="h-4 w-4" aria-hidden />
              {certNames.length > 1 ? `Принтирай всички (${certNames.length})` : "Принтирай"}
            </button>
            <PrintOptions />
            <p className="text-xs text-slate-500">Без имена се печата празна грамота — името се попълва на ръка.</p>
          </div>
        )}

        {/* ─────────── ПРЕГЛЕД И ПЕЧАТ А4 ─────────── */}
        {tab === "certificate" ? (
          <div className="print-area space-y-6">
            {(certNames.length ? certNames : [""]).map((n, i) => (
              <CertificateSheet key={i} kind={certKind} childName={n} reason={reason} date={certDate} teacher={teacherName} director={director} />
            ))}
          </div>
        ) : activePrintable ? (
          <div className="space-y-4">
            {genNotice && (
              <p role="status" className="no-print rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-medium text-amber-900">
                {genNotice}
              </p>
            )}
            <div className="no-print flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl bg-[#4d7a0a] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#3d6108] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d7a0a]"
              >
                <Printer className="h-4 w-4" aria-hidden /> Принтирай А4
              </button>
              {(activePrintable.type === "coloring" || activePrintable.type === "cards") && (
                <button
                  type="button"
                  onClick={() => void exportSheetAsPng()}
                  disabled={pngBusy}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#cfe69e] bg-[#f4f9e8] px-3.5 py-2 text-sm font-semibold text-[#2b4406] transition-colors hover:bg-[#e5f3ca] disabled:opacity-60"
                >
                  {pngBusy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Download className="h-4 w-4" aria-hidden />}
                  Свали PNG
                </button>
              )}
              {(activePrintable.type === "worksheet" || activePrintable.type === "verses" || activePrintable.type === "coloring") && (
                <label className="flex items-center gap-2 text-sm text-slate-600">
                  <input type="checkbox" checked={hideTeacherNote} onChange={(e) => setHideTeacherNote(e.target.checked)} className="h-4 w-4 accent-[#4d7a0a]" />
                  Без бележката за учителя при печат
                </label>
              )}
              <PrintOptions />
              <SaveMaterialBar
                key={activePrintable.title + activePrintable.type + JSON.stringify(activePrintable).length}
                compact
                material={{
                  kind: "MATERIAL",
                  title: activePrintable.title,
                  ageGroup,
                  direction: saveDirection,
                  holiday: null,
                  meta: { printable: activePrintable.type, topic: topic || undefined },
                  content: { text: printableToText(activePrintable), printable: activePrintable },
                }}
              />
              <CloudSaveButton
                key={`cloud-${activePrintable.title}-${JSON.stringify(activePrintable).length}`}
                source={{
                  source: "material",
                  kind: "MATERIAL",
                  title: activePrintable.title,
                  ageGroup,
                  direction: saveDirection,
                  content: { text: printableToText(activePrintable), printable: activePrintable },
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-60"
              />
              {(activePrintable.type === "letter" || activePrintable.type === "verses") && (
                <button
                  type="button"
                  onClick={() => {
                    const draft: ParentDraft = {
                      kind: activePrintable.type === "letter" ? "LETTER" : "VERSES",
                      title: activePrintable.title,
                      body: printableToText(activePrintable),
                      printable: activePrintable,
                    };
                    try {
                      sessionStorage.setItem(PARENT_DRAFT_KEY, JSON.stringify(draft));
                    } catch {
                      // без памет в браузъра
                    }
                    router.push("/za-roditelite");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-900 hover:bg-emerald-100"
                  title="Изпрати на директора за страницата на групата"
                >
                  <HeartHandshake className="h-3.5 w-3.5" aria-hidden /> Покажи на родителите
                </button>
              )}
            </div>
            <div ref={previewRef} className={`print-area ${hideTeacherNote ? "print-hide-teacher" : ""}`}>
              <PrintableSheet item={activePrintable} />
            </div>
          </div>
        ) : (
          <p className="no-print rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
            Изберете група, вид лист, форма/тема и натиснете „Създай“.
          </p>
        )}
      </div>
    </section>
  );
}
