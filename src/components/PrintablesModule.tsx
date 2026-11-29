"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  Check,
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
} from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { PARENT_DRAFT_KEY, type ParentDraft } from "./parents/ParentPostsModule";
import { SaveMaterialBar } from "./SaveMaterialBar";
import { CloudSaveButton } from "./CloudSaveButton";
import { VoiceMic } from "./VoiceMic";
import { PrintableSheet } from "./print/PrintableSheet";
import { PrintOptions } from "./print/PrintOptions";
import { IllustrationSvg } from "./print/IllustrationSvg";
import { CERTIFICATE_LABELS, CERTIFICATE_REASONS, CertificateSheet, type CertificateKind } from "./print/CertificateSheet";
import {
  LETTER_LABELS,
  SHEET_KIND_LABELS,
  SHEET_KIND_ORDER,
  VERSES_LABELS,
  WORKSHEET_STYLE_LABELS,
  buildDemoPrintable,
  printableToText,
  type ColoringSheet,
  type LetterKind,
  type PosterSheet,
  type Printable,
  type PrintableRequest,
  type SheetKind,
  type VersesKind,
  type VisualCardsSheet,
  type WorksheetStyle,
} from "@/services/printables";
import { QUICK_TOPICS } from "@/services/printables/themes";
import {
  ILLUSTRATIONS,
  ILLUSTRATION_BY_ID,
  ILLUSTRATION_CATEGORY_LABELS,
  ILLUSTRATION_CATEGORY_ORDER,
  POSTERS,
  POSTER_BY_ID,
  illustrationsForTopic,
  isPosterId,
  type IllustrationCategory,
  type IllustrationId,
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

const LABEL = "mb-2 block text-sm font-semibold text-slate-800";

const STYLE_HINTS: Record<WorksheetStyle, string> = {
  mixed: "3–4 различни задачи по направлението и темата, съобразени с Наредба № 5.",
  custom: "Изберете сами до 4 вида задачи в точния ред, в който искате да се отпечатат.",
  trace: "Цял лист с 3–4 прогресивни пътечки за подготовка на ръката за писане.",
  maze: "Два лабиринта с картинки от темата — по-големи и по-сложни за по-големите деца.",
  differences: "Две двойки картинки с 2–5 разлики според групата. Отговорите са в бележката за учителя.",
  half: "16 симетрични рисунки: по пунктира за I–II група, по точките в мрежа за III–IV група.",
  connect_dots: "Две рисунки за свързване по точки и оцветяване (с пунктир за I–II гр., с числа за III–IV гр.).",
  color_code: "Голяма сцена за оцветяване по точки (I–II гр.) или по числа (III–IV гр.) с цветна легенда.",
  shadow: "Две задачи с векторни картинки за свързване с вярната им сянка.",
  cut_sort: "Задача за сравняване/фигури + лента с ножичка за изрязване и подреждане по големина.",
};

const INPUT =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-[#4d7a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d7a0a]/20";

const MAX_CUSTOM_KINDS = 4;

/** Сървърът (Gemini с проверка), а без връзка или за рисувани стилове — вграденият двигател. */
async function generatePrintable(req: PrintableRequest): Promise<{ item: Printable; source: "ai" | "demo" | "builtin" }> {
  // Рисуваните стилове и „По мой избор“ се строят мигновено и точно в браузъра
  if (req.type === "worksheet" && req.style && req.style !== "mixed") {
    return { item: buildDemoPrintable(req), source: "builtin" };
  }
  const minWait = new Promise((r) => setTimeout(r, 500));
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 40000);
    const res = await fetch("/api/ai/printable", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { item: Printable; source: "ai" | "demo" | "builtin" };
    await minWait;
    return data;
  } catch {
    await minWait;
    return { item: buildDemoPrintable(req), source: "demo" };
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
  const [versesKind, setVersesKind] = useState<VersesKind>("riddles");
  const [letterKind, setLetterKind] = useState<LetterKind>("invitation");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [place, setPlace] = useState("");
  const [extra, setExtra] = useState("");
  const [busy, setBusy] = useState(false);
  const [item, setItem] = useState<Printable | null>(null);
  const [hideTeacherNote, setHideTeacherNote] = useState(false);

  // Картинки за оцветяване
  const [coloringCategory, setColoringCategory] = useState<IllustrationCategory | "all">("all");
  const [coloringSearch, setColoringSearch] = useState("");
  const [coloringLayout, setColoringLayout] = useState<1 | 2 | 4>(1);
  const [coloringIds, setColoringIds] = useState<IllustrationId[]>(["butterfly", "tulip", "ladybug", "bee"]);
  const [coloringLabels, setColoringLabels] = useState(true);
  const [coloringDashed, setColoringDashed] = useState(false);

  // Нагледни карти, мемори, сенки и табла
  const [visualSubMode, setVisualSubMode] = useState<VisualSubMode>("flashcards");
  const [visualCategory, setVisualCategory] = useState<IllustrationCategory | "all">("all");
  const [visualPerPage, setVisualPerPage] = useState<4 | 6 | 8>(6);
  const [visualIds, setVisualIds] = useState<IllustrationId[]>(["apple", "mushroom", "hedgehog", "leaf", "owl", "umbrella"]);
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

  // Поддръжка на директни линкове от „Работа с децата“ (?tab=coloring&topic=... / ?tab=visuals&poster=... / ?tab=worksheet&style=...)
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
    if (tab === "worksheet" || tab === "verses" || tab === "letter") {
      setItem(null);
    }
  }, [tab]);

  // Активен списък за печат: за coloring и visuals се изгражда мигновено на живо
  const liveColoringSheet = useMemo<ColoringSheet>(() => {
    const chosen = coloringIds.slice(0, coloringLayout);
    const title =
      chosen.length === 1
        ? `Картинка за оцветяване: ${ILLUSTRATION_BY_ID[chosen[0]!]?.label ?? ""}`
        : `Картинки за оцветяване (${chosen.length} бр.)`;
    return {
      type: "coloring",
      title,
      ageGroup,
      layout: coloringLayout,
      items: chosen,
      showLabels: coloringLabels,
      dashedFrame: coloringDashed,
    };
  }, [ageGroup, coloringIds, coloringLayout, coloringLabels, coloringDashed]);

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
    const chosen = visualIds.slice(0, need);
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
      showLabels: visualLabels,
      perPage: visualPerPage,
    };
  }, [visualSubMode, posterId, ageGroup, teacher?.groupName, visualPerPage, visualIds, visualLabels, topic]);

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

  const request = useMemo<PrintableRequest | null>(() => {
    if (tab === "worksheet") {
      return {
        type: "worksheet",
        ageGroup,
        direction,
        topic,
        style,
        ...(style === "custom" ? { kinds: customKinds.filter((k) => availableCustomKinds.includes(k)) } : {}),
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
  }, [tab, ageGroup, direction, topic, style, customKinds, availableCustomKinds, versesKind, letterKind, date, time, place, extra, teacher?.groupName]);

  async function generate() {
    if (!request) return;
    if (request.type === "worksheet" && request.style === "custom" && (!request.kinds || request.kinds.length === 0)) {
      return;
    }
    setBusy(true);
    try {
      const res = await generatePrintable(request);
      setItem(res.item);
    } finally {
      setBusy(false);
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

  // Филтрирани илюстрации за „Картинки за оцветяване“
  const filteredColoring = useMemo(() => {
    const q = coloringSearch.trim().toLowerCase();
    return ILLUSTRATIONS.filter((ill) => {
      if (coloringCategory !== "all" && ill.category !== coloringCategory) return false;
      if (!q) return true;
      return ill.label.toLowerCase().includes(q) || ill.keywords.some((k) => k.includes(q));
    });
  }, [coloringCategory, coloringSearch]);

  const toggleColoringId = (id: IllustrationId) => {
    setColoringIds((prev) => {
      if (coloringLayout === 1) return [id];
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((x) => x !== id) : prev;
      }
      if (prev.length >= coloringLayout) {
        return [...prev.slice(0, coloringLayout - 1), id];
      }
      return [...prev, id];
    });
  };

  // Филтрирани илюстрации за „Изображения и табла“
  const filteredVisuals = useMemo(
    () => ILLUSTRATIONS.filter((ill) => visualCategory === "all" || ill.category === visualCategory),
    [visualCategory],
  );

  const visualNeedCount = visualSubMode === "flashcards" ? visualPerPage : Math.max(2, Math.floor(visualPerPage / 2));

  const toggleVisualId = (id: IllustrationId) => {
    setVisualIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 2 ? prev.filter((x) => x !== id) : prev;
      }
      if (prev.length >= visualNeedCount) {
        return [...prev.slice(0, visualNeedCount - 1), id];
      }
      return [...prev, id];
    });
  };

  // При смяна на layout / perPage гарантираме достатъчно избрани картинки
  const changeColoringLayout = (next: 1 | 2 | 4) => {
    setColoringLayout(next);
    setColoringIds((prev) => {
      if (prev.length >= next) return prev.slice(0, next);
      const extraIds = ILLUSTRATIONS.map((i) => i.id).filter((id) => !prev.includes(id));
      return [...prev, ...extraIds].slice(0, next);
    });
  };

  const changeVisualPerPage = (next: 4 | 6 | 8) => {
    setVisualPerPage(next);
    const need = visualSubMode === "flashcards" ? next : Math.max(2, Math.floor(next / 2));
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
          Богат избор от работни листове (10 вида и 16 задачи по Наредба № 5), 32 векторни картинки за оцветяване,
          нагледни карти, мемори, сенки, 6 образователни табла, стихчета, писма и грамоти — готови за А4 печат.
        </p>
      </div>

      {/* Едноредов хоризонтално плъзгащ се tablist (без пренасяне на редове, с underline индикатор и стрелки) */}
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
                    <button key={k} type="button" aria-pressed={style === k} onClick={() => setStyle(k)} className={chip(style === k)}>
                      {WORKSHEET_STYLE_LABELS[k]}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-slate-600">{STYLE_HINTS[style]}</p>
              </fieldset>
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

        {/* ─────────── ТАБ 2: Картинки за оцветяване (32 векторни илюстрации) ─────────── */}
        {tab === "coloring" && (
          <div className="no-print space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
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
                onClick={() => setColoringIds(randomPick(ILLUSTRATIONS.map((i) => i.id), coloringLayout))}
                className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-[#fff6c7]"
              >
                <Shuffle className="h-4 w-4" aria-hidden /> Случайни картинки
              </button>
            </div>

            {/* Категории и търсене */}
            <div className="space-y-3 border-t border-slate-100 pt-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    aria-pressed={coloringCategory === "all"}
                    onClick={() => setColoringCategory("all")}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      coloringCategory === "all" ? "border-[#4d7a0a] bg-[#4d7a0a] text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    Всички ({ILLUSTRATIONS.length})
                  </button>
                  {ILLUSTRATION_CATEGORY_ORDER.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={coloringCategory === cat}
                      onClick={() => setColoringCategory(cat)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                        coloringCategory === cat ? "border-[#4d7a0a] bg-[#4d7a0a] text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {ILLUSTRATION_CATEGORY_LABELS[cat]}
                    </button>
                  ))}
                </div>
                <div className="relative w-full sm:w-56">
                  <label htmlFor="coloring-search" className="sr-only">
                    Търси картинка за оцветяване
                  </label>
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
                  <input
                    id="coloring-search"
                    type="search"
                    value={coloringSearch}
                    onChange={(e) => setColoringSearch(e.target.value)}
                    placeholder="Търси (напр. зайче, кола…)"
                    className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus-visible:border-[#4d7a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d7a0a]/20"
                  />
                </div>
              </div>

              <p className="text-xs text-slate-600">
                Избрани: <strong>{coloringIds.slice(0, coloringLayout).length} / {coloringLayout}</strong> — кликнете върху картинка, за да я добавите на листа А4 долу.
              </p>

              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
                {filteredColoring.map((ill) => {
                  const active = coloringIds.slice(0, coloringLayout).includes(ill.id);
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
                  { id: "poster" as const, label: "Табла за стената (6 плаката А4)" },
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
                    onClick={() => setVisualIds(randomPick(ILLUSTRATIONS.map((i) => i.id), visualNeedCount))}
                    className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-[#fff6c7]"
                  >
                    <Shuffle className="h-4 w-4" aria-hidden /> Случаен комплект
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    aria-pressed={visualCategory === "all"}
                    onClick={() => setVisualCategory("all")}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      visualCategory === "all" ? "border-[#4d7a0a] bg-[#4d7a0a] text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    Всички
                  </button>
                  {ILLUSTRATION_CATEGORY_ORDER.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={visualCategory === cat}
                      onClick={() => setVisualCategory(cat)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                        visualCategory === cat ? "border-[#4d7a0a] bg-[#4d7a0a] text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {ILLUSTRATION_CATEGORY_LABELS[cat]}
                    </button>
                  ))}
                </div>

                <p className="text-xs text-slate-600">
                  Избрани картинки: <strong>{visualIds.slice(0, visualNeedCount).length} / {visualNeedCount}</strong>
                  {visualSubMode === "memory" && " (всяка се печата по 2 пъти за мемори двойки)"}
                  {visualSubMode === "shadows" && " (всяка се печата в цвят + като черна сянка)"}
                </p>

                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
                  {filteredVisuals.map((ill) => {
                    const active = visualIds.slice(0, visualNeedCount).includes(ill.id);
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
            <div className="no-print flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl bg-[#4d7a0a] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#3d6108] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d7a0a]"
              >
                <Printer className="h-4 w-4" aria-hidden /> Принтирай А4
              </button>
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
            <div className={`print-area ${hideTeacherNote ? "print-hide-teacher" : ""}`}>
              <PrintableSheet item={activePrintable} />
            </div>
          </div>
        ) : (
          <p className="no-print rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
            Изберете група, вид лист и тема и натиснете „Създай“. Всяко натискане на „Нов вариант“ дава различен материал.
          </p>
        )}
      </div>
    </section>
  );
}
