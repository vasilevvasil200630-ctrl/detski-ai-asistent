"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronDown,
  Clock,
  Dices,
  Eye,
  Palette,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Sun,
  Users,
  Volume2,
  VolumeX,
} from "lucide-react";
import { KG_SIGNATURE } from "@/config/kindergarten";
import { IllustrationSvg } from "@/components/print/IllustrationSvg";
import { EmotionFaceSvg } from "@/components/print/VisualSheets";
import { SaveMaterialBar } from "@/components/SaveMaterialBar";
import { CloudSaveButton } from "@/components/CloudSaveButton";
import { speak, stopSpeaking } from "@/lib/speech";
import { AGE_SHORT, directionLabel } from "@/services/materialText";
import {
  CLASSROOM_ACTIVITIES,
  CLASSROOM_CATEGORY_LABELS,
  CLASSROOM_CATEGORY_ORDER,
  WHEEL_CHALLENGES,
  classroomActivityToText,
  type ClassroomActivity,
  type ClassroomCategory,
  type WheelChallenge,
} from "@/services/classroomWork";
import {
  ILLUSTRATIONS,
  ILLUSTRATION_CATEGORY_LABELS,
  ILLUSTRATION_CATEGORY_ORDER,
  type IllustrationCategory,
  type IllustrationId,
  type IllustrationMeta,
} from "@/services/printables/illustrations";
import type { AgeGroup, SessionTeacher } from "@/types";

type MainTab = "activities" | "live";
type NoiseLevel = "green" | "yellow" | "red";

const MAIN_TABS: { id: MainTab; label: string; icon: typeof Users }[] = [
  { id: "activities", label: `Дейности с децата (${CLASSROOM_ACTIVITIES.length})`, icon: Users },
  { id: "live", label: "На живо в групата (Кръг, Познай сянката, Таймер, Светофар)", icon: Sun },
];

const NOISE_LEVELS: Record<
  NoiseLevel,
  { title: string; subtitle: string; speech: string; lamp: string; ring: string; bg: string }
> = {
  green: {
    title: "Свободна игра и разговор",
    subtitle: "Говорим спокойно и весело, докато играем заедно.",
    speech: "Зелена светлина. Време е за свободна игра и спокоен разговор с приятелите.",
    lamp: "bg-emerald-500 shadow-[0_0_24px_rgba(16,185,129,0.65)]",
    ring: "border-emerald-300 bg-emerald-50/80 text-emerald-950",
    bg: "bg-emerald-500",
  },
  yellow: {
    title: "Тихи гласчета",
    subtitle: "Шепнем тихичко, за да чуваме приятелите до нас.",
    speech: "Жълта светлина. Говорим с тихи гласчета и шепнем в занималнята.",
    lamp: "bg-amber-400 shadow-[0_0_24px_rgba(251,191,36,0.65)]",
    ring: "border-amber-300 bg-amber-50/80 text-amber-950",
    bg: "bg-amber-400",
  },
  red: {
    title: "Слушаме внимателно",
    subtitle: "Пълна тишина с ушички — слушаме приказка или задача!",
    speech: "Червена светлина. Слушаме внимателно с ушички и пазим тишина.",
    lamp: "bg-rose-500 shadow-[0_0_24px_rgba(244,63,94,0.65)]",
    ring: "border-rose-300 bg-rose-50/80 text-rose-950",
    bg: "bg-rose-500",
  },
};

const WEEKDAYS = ["Понеделник", "Вторник", "Сряда", "Четвъртък", "Петък"];

const SEASONS: { id: string; label: string; icon: IllustrationId }[] = [
  { id: "spring", label: "Пролет", icon: "tulip" },
  { id: "summer", label: "Лято", icon: "boat" },
  { id: "autumn", label: "Есен", icon: "apple" },
  { id: "winter", label: "Зима", icon: "pine_tree" },
];

const WEATHER_OPTIONS: { id: string; label: string; icon: IllustrationId }[] = [
  { id: "sunny", label: "Слънчево", icon: "sun" },
  { id: "rainy", label: "Дъждовно", icon: "umbrella" },
  { id: "rainbow", label: "С дъга", icon: "rainbow" },
  { id: "snowy", label: "Снежно", icon: "snowman" },
  { id: "windy", label: "Ветровито", icon: "leaf" },
  { id: "warm", label: "Топло", icon: "butterfly" },
];

const MOOD_OPTIONS = [
  { id: "happy", label: "Радостни" },
  { id: "calm", label: "Спокойни" },
  { id: "surprised", label: "Любопитни" },
  { id: "sad", label: "Малко тъжни" },
  { id: "angry", label: "Изнервени" },
  { id: "shy", label: "Срамежливи" },
];

const TIMER_PRESETS = [1, 2, 3, 5, 10, 15];
const TIMER_PURPOSES = ["Прибираме играчките", "Време за творчество", "Тиха пауза", "Свободна игра"];

function defaultWeekday(): string {
  const day = new Date().getDay(); // 0 Sun .. 6 Sat
  if (day >= 1 && day <= 5) return WEEKDAYS[day - 1]!;
  return WEEKDAYS[0]!;
}

function defaultSeason(): string {
  const m = new Date().getMonth(); // 0..11
  if (m >= 2 && m <= 4) return "spring";
  if (m >= 5 && m <= 7) return "summer";
  if (m >= 8 && m <= 10) return "autumn";
  return "winter";
}

/** Мек 3-тонов сигнал през Web Audio API (без външни звукови файлове). */
function playSoftChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const start = ctx.currentTime + idx * 0.18;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.18, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.5);
    });
    setTimeout(() => void ctx.close().catch(() => undefined), 1500);
  } catch {
    // браузърът не разрешава звук без действие
  }
}

export function ClassroomWorkModule({ teacher }: { teacher: SessionTeacher | null }) {
  const tabRefs = useRef<Record<MainTab, HTMLButtonElement | null>>({ activities: null, live: null });
  const [mainTab, setMainTab] = useState<MainTab>("activities");

  // Филтри за дейностите
  const [ageFilter, setAgeFilter] = useState<AgeGroup | "all">(teacher?.ageGroup ?? "all");
  const [catFilter, setCatFilter] = useState<ClassroomCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(CLASSROOM_ACTIVITIES[0]!.id);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [printActivity, setPrintActivity] = useState<ClassroomActivity | null>(null);

  // На живо в групата — Сутрешен кръг
  const [weekday, setWeekday] = useState<string>(defaultWeekday);
  const [seasonId, setSeasonId] = useState<string>(defaultSeason);
  const [weatherId, setWeatherId] = useState<string>("sunny");
  const [moodId, setMoodId] = useState<string>("happy");

  // На живо — Визуален таймер
  const [timerMinutes, setTimerMinutes] = useState(5);
  const [timerPurpose, setTimerPurpose] = useState(TIMER_PURPOSES[0]!);
  const [secondsLeft, setSecondsLeft] = useState(5 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [timerAnnouncement, setTimerAnnouncement] = useState("");

  // На живо — Въртележка
  const [wheelCurrent, setWheelCurrent] = useState<WheelChallenge>(WHEEL_CHALLENGES[0]!);
  const [wheelSpinning, setWheelSpinning] = useState(false);

  // На живо — Игра „Познай сянката!“ (със всички 132 векторни фигури)
  const [shadowCat, setShadowCat] = useState<IllustrationCategory | "all">("animals");
  const [shadowItem, setShadowItem] = useState<IllustrationMeta>(
    () => ILLUSTRATIONS.find((i) => i.id === "elephant") ?? ILLUSTRATIONS[0]!,
  );
  const [shadowRevealed, setShadowRevealed] = useState(false);
  const [shadowScore, setShadowScore] = useState(0);

  // На живо — Светофар на тишината
  const [noiseLevel, setNoiseLevel] = useState<NoiseLevel>("green");

  useEffect(() => () => stopSpeaking(), []);

  // Таймер: смята се по часовника, а не по броя тиктакания — на заден план браузърът ги разрежда
  // до едно в минута и броячът би изоставал. При връщане към страницата времето веднага е вярно.
  const timerEndRef = useRef(0);
  useEffect(() => {
    if (!timerRunning) return;
    const tick = () => {
      const left = Math.max(0, Math.ceil((timerEndRef.current - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left > 0) return;
      window.clearInterval(id);
      setTimerRunning(false);
      setTimerAnnouncement(`Времето за „${timerPurpose}“ приключи!`);
      if (soundEnabled) playSoftChime();
    };
    const id = window.setInterval(tick, 500);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [timerRunning, soundEnabled, timerPurpose]);

  // Печат на избрана карта с дейност
  useEffect(() => {
    if (!printActivity) return;
    const t = window.setTimeout(() => {
      window.print();
    }, 80);
    const onAfter = () => setPrintActivity(null);
    window.addEventListener("afterprint", onAfter);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("afterprint", onAfter);
    };
  }, [printActivity]);

  const filteredActivities = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CLASSROOM_ACTIVITIES.filter((a) => {
      if (ageFilter !== "all" && !a.ages.includes(ageFilter)) return false;
      if (catFilter !== "all" && a.category !== catFilter) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.core.toLowerCase().includes(q) ||
        a.materials.some((m) => m.toLowerCase().includes(q))
      );
    });
  }, [ageFilter, catFilter, query]);

  const selectMainTab = (next: MainTab) => {
    setMainTab(next);
    tabRefs.current[next]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const handleMainTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % MAIN_TABS.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + MAIN_TABS.length) % MAIN_TABS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = MAIN_TABS.length - 1;
    if (nextIdx === null) return;
    e.preventDefault();
    const next = MAIN_TABS[nextIdx]!.id;
    selectMainTab(next);
    tabRefs.current[next]?.focus();
  };

  const handleSpeak = async (id: string, text: string) => {
    if (speakingId === id) {
      stopSpeaking();
      setSpeakingId(null);
      return;
    }
    const ok = await speak(text, () => setSpeakingId((cur) => (cur === id ? null : cur)), 0.92);
    if (ok) setSpeakingId(id);
  };

  const choosePreset = (mins: number) => {
    setTimerRunning(false);
    setTimerMinutes(mins);
    setSecondsLeft(mins * 60);
    setTimerAnnouncement(`Таймерът е настроен на ${mins} ${mins === 1 ? "минута" : "минути"}.`);
  };

  const toggleTimer = () => {
    const next = !timerRunning;
    if (next) {
      const from = secondsLeft === 0 ? timerMinutes * 60 : secondsLeft;
      timerEndRef.current = Date.now() + from * 1000;
      setSecondsLeft(from);
    }
    setTimerRunning(next);
    setTimerAnnouncement(next ? `Старт на таймера за „${timerPurpose}“.` : "Таймерът е на пауза.");
  };

  const resetTimer = () => {
    setTimerRunning(false);
    setSecondsLeft(timerMinutes * 60);
    setTimerAnnouncement("Таймерът е нулиран.");
  };

  const spinWheel = () => {
    if (wheelSpinning) return;
    const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pickOther = (avoidId: string) => {
      const pool = WHEEL_CHALLENGES.filter((c) => c.id !== avoidId);
      return pool[Math.floor(Math.random() * pool.length)]!;
    };
    if (reduced) {
      setWheelCurrent(pickOther(wheelCurrent.id));
      return;
    }
    setWheelSpinning(true);
    let ticks = 0;
    const id = window.setInterval(() => {
      ticks++;
      setWheelCurrent(WHEEL_CHALLENGES[Math.floor(Math.random() * WHEEL_CHALLENGES.length)]!);
      if (ticks >= 8) {
        window.clearInterval(id);
        setWheelCurrent(pickOther(wheelCurrent.id));
        setWheelSpinning(false);
      }
    }, 90);
  };

  const totalSecs = timerMinutes * 60;
  const pct = totalSecs > 0 ? Math.max(0, Math.min(1, secondsLeft / totalSecs)) : 0;
  const ringR = 76;
  const ringCirc = 2 * Math.PI * ringR;
  const ringOffset = ringCirc * (1 - pct);
  const ringColor = pct > 0.45 ? "#4d7a0a" : pct > 0.2 ? "#eab308" : "#ea580c";
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  const pickNextShadow = (cat: IllustrationCategory | "all" = shadowCat) => {
    const pool = cat === "all" ? ILLUSTRATIONS : ILLUSTRATIONS.filter((i) => i.category === cat);
    const candidates = pool.filter((i) => i.id !== shadowItem.id);
    const next = (candidates.length ? candidates : pool)[Math.floor(Math.random() * (candidates.length || pool.length))]!;
    setShadowItem(next);
    setShadowRevealed(false);
  };

  const revealShadow = () => {
    if (shadowRevealed) return;
    setShadowRevealed(true);
    setShadowScore((s) => s + 1);
    if (soundEnabled) playSoftChime();
  };

  const selectNoiseLevel = (lvl: NoiseLevel) => {
    setNoiseLevel(lvl);
    if (soundEnabled) playSoftChime();
  };

  const activeSeason = SEASONS.find((s) => s.id === seasonId) ?? SEASONS[0]!;
  const activeWeather = WEATHER_OPTIONS.find((w) => w.id === weatherId) ?? WEATHER_OPTIONS[0]!;
  const activeMood = MOOD_OPTIONS.find((m) => m.id === moodId) ?? MOOD_OPTIONS[0]!;
  const activeNoise = NOISE_LEVELS[noiseLevel];

  return (
    <section className="space-y-6">
      <div className="no-print border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Работа с децата в детската градина</h1>
        <p className="mt-1 max-w-3xl text-slate-600">
          Готови идеи за сутрешния кръг, физминутки и пръстчета, творчески ателиета, безопасни опити и ролеви игри по Наредба № 5 —
          плюс живи инструменти за екрана в занималнята (календар, игра „Познай сянката!“ със {ILLUSTRATIONS.length} фигури, визуален таймер, светофар на тишината и въртележка).
        </p>
      </div>

      {/* Едноредов tablist с keyboard navigation и underline индикатор */}
      <div
        className="no-print no-scrollbar flex gap-1.5 overflow-x-auto border-b-2 border-slate-200 pb-2"
        role="tablist"
        aria-label="Раздели за работа с децата"
      >
        {MAIN_TABS.map(({ id, label, icon: Icon }, idx) => {
          const selected = mainTab === id;
          return (
            <button
              key={id}
              ref={(el) => {
                tabRefs.current[id] = el;
              }}
              id={`classroom-tab-${id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => selectMainTab(id)}
              onKeyDown={(e) => handleMainTabKeyDown(e, idx)}
              className={`relative inline-flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d7a0a] aria-selected:border-[#4d7a0a] aria-selected:bg-[#4d7a0a] aria-selected:text-white aria-selected:after:absolute aria-selected:after:inset-x-2 aria-selected:after:-bottom-[10px] aria-selected:after:border-b-[3px] aria-selected:after:border-[#c43d00] aria-selected:after:content-[''] ${
                selected ? "" : "border-slate-200 bg-white text-slate-700 hover:bg-[#fff6c7]"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* ─────────────────────── ТАБ 1: БИБЛИОТЕКА С 30 ДЕЙНОСТИ ─────────────────────── */}
      {mainTab === "activities" && (
        <div role="tabpanel" aria-labelledby="classroom-tab-activities" className="no-print space-y-5">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Филтър по възрастова група">
                <button
                  type="button"
                  aria-pressed={ageFilter === "all"}
                  onClick={() => setAgeFilter("all")}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                    ageFilter === "all" ? "border-[#4d7a0a] bg-[#4d7a0a] text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  Всички групи
                </button>
                {(["1", "2", "3", "4"] as AgeGroup[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    aria-pressed={ageFilter === g}
                    onClick={() => setAgeFilter(g)}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                      ageFilter === g ? "border-[#4d7a0a] bg-[#4d7a0a] text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {AGE_SHORT[g]}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <label htmlFor="classroom-search" className="sr-only">
                  Търси дейност с децата
                </label>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
                <input
                  id="classroom-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Търси (напр. опит, светофар, есен…)"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus-visible:border-[#4d7a0a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4d7a0a]/20"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Категория дейност">
              <button
                type="button"
                aria-pressed={catFilter === "all"}
                onClick={() => setCatFilter("all")}
                className={`rounded-xl border px-3.5 py-2 text-sm font-semibold ${
                  catFilter === "all" ? "border-[#4d7a0a] bg-[#4d7a0a] text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-[#fff6c7]"
                }`}
              >
                Всички ({CLASSROOM_ACTIVITIES.length})
              </button>
              {CLASSROOM_CATEGORY_ORDER.map((cat) => {
                const count = CLASSROOM_ACTIVITIES.filter((a) => a.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={catFilter === cat}
                    onClick={() => setCatFilter(cat)}
                    className={`rounded-xl border px-3.5 py-2 text-sm font-semibold ${
                      catFilter === cat ? "border-[#4d7a0a] bg-[#4d7a0a] text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-[#fff6c7]"
                    }`}
                  >
                    {CLASSROOM_CATEGORY_LABELS[cat].label} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {filteredActivities.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
              Няма дейности, които да отговарят на този филтър. Изчистете търсенето или сменете категорията.
            </p>
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {filteredActivities.map((act) => {
                const open = expandedId === act.id;
                const dirName = directionLabel(act.direction);
                const speakText = act.rhyme ? `${act.title}. ${act.rhyme.join(". ")}` : `${act.title}. ${act.steps.join(" ")}`;
                return (
                  <article key={act.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-2xs transition-shadow hover:shadow-sm">
                    <div className="flex items-start gap-4 p-4 sm:p-5">
                      <div className="shrink-0 rounded-2xl border border-[#e6cf67] bg-[#fffef4] p-2">
                        <IllustrationSvg id={act.illustration} mode="color" className="h-16 w-16" decorative />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
                          <span className="rounded-full bg-[#f4f9e8] px-2.5 py-0.5 text-[#355407]">
                            {CLASSROOM_CATEGORY_LABELS[act.category].label}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-slate-700">
                            <Clock className="h-3 w-3" aria-hidden /> {act.duration}
                          </span>
                          <span className="rounded-full bg-[#fff4b8] px-2.5 py-0.5 text-[#3d2f00]">
                            {act.ages.map((g) => `${g} гр.`).join(" · ")}
                          </span>
                        </div>
                        <h2 className="mt-1.5 text-lg font-bold leading-snug text-slate-900">{act.title}</h2>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">{act.summary}</p>
                        <p className="mt-1.5 text-xs text-slate-500">
                          {dirName} · Ядро „{act.core}“
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 bg-slate-50/70 px-4 py-2.5 sm:px-5">
                      <button
                        type="button"
                        aria-expanded={open}
                        onClick={() => setExpandedId(open ? null : act.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#4d7a0a] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#3d6108]"
                      >
                        {open ? "Скрий стъпките" : "Отвори насоките"}
                        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleSpeak(act.id, speakText)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold ${
                          speakingId === act.id
                            ? "border-[#c43d00] bg-[#fff3eb] text-[#c43d00]"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden />
                        {speakingId === act.id ? "Спри гласа" : "Прочети"}
                      </button>
                      <Link
                        href={act.printableLink.href}
                        className="ml-auto inline-flex items-center gap-1 rounded-lg border border-[#cfe69e] bg-[#f4f9e8] px-2.5 py-1.5 text-xs font-bold text-[#2b4406] hover:bg-[#e6f2cc]"
                      >
                        {act.printableLink.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                      </Link>
                    </div>

                    {open && (
                      <div className="space-y-4 border-t border-slate-200 bg-[#fffef9] p-4 text-sm sm:p-5">
                        {act.rhyme && act.rhyme.length > 0 && (
                          <div className="rounded-xl border border-[#e6cf67] bg-[#fffeea] p-3.5">
                            <p className="text-xs font-bold uppercase tracking-wide text-[#c43d00]">Стихче за начало</p>
                            <div className="mt-1.5 space-y-0.5 text-base font-medium italic text-slate-800">
                              {act.rhyme.map((line, i) => (
                                <p key={i}>{line}</p>
                              ))}
                            </div>
                          </div>
                        )}

                        <div>
                          <h3 className="font-bold text-slate-900">Необходими материали</h3>
                          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-slate-700">
                            {act.materials.map((m, i) => (
                              <li key={i}>{m}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="font-bold text-slate-900">Ход на дейността</h3>
                          <ol className="mt-1.5 list-decimal space-y-1.5 pl-5 leading-relaxed text-slate-800">
                            {act.steps.map((s, i) => (
                              <li key={i}>{s}</li>
                            ))}
                          </ol>
                        </div>

                        <div>
                          <h3 className="font-bold text-slate-900">Въпроси за разговор с децата</h3>
                          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-slate-700">
                            {act.questions.map((q, i) => (
                              <li key={i}>{q}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="grid gap-2.5 sm:grid-cols-2">
                          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs leading-relaxed text-emerald-950">
                            <p className="font-bold">Адаптация за дете със СОП:</p>
                            <p className="mt-0.5">{act.sopAdaptation}</p>
                          </div>
                          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs leading-relaxed text-amber-950">
                            <p className="font-bold">Съвет по възрасти:</p>
                            <p className="mt-0.5">{act.ageTip}</p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3">
                          <button
                            type="button"
                            onClick={() => setPrintActivity(act)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-800 hover:bg-slate-50"
                          >
                            <Printer className="h-3.5 w-3.5" aria-hidden /> Принтирай карта А4
                          </button>
                          <SaveMaterialBar
                            compact
                            material={{
                              kind: "MATERIAL",
                              title: act.title,
                              ageGroup: teacher?.ageGroup ?? act.ages[0] ?? "2",
                              direction: act.direction,
                              core: act.core,
                              holiday: null,
                              meta: { classroomCategory: act.category },
                              content: { text: classroomActivityToText(act) },
                            }}
                          />
                          <CloudSaveButton
                            source={{
                              source: "material",
                              kind: "MATERIAL",
                              title: act.title,
                              ageGroup: teacher?.ageGroup ?? act.ages[0] ?? "2",
                              direction: act.direction,
                              content: { text: classroomActivityToText(act) },
                            }}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-60"
                          />
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ─────────────────────── ТАБ 2: НА ЖИВО В ГРУПАТА ─────────────────────── */}
      {mainTab === "live" && (
        <div role="tabpanel" aria-labelledby="classroom-tab-live" className="no-print space-y-6">
          {/* 1. Интерактивен Сутрешен кръг */}
          <section className="space-y-5 rounded-2xl border-2 border-[#e6cf67] bg-[#fffef7] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f2dd77] pb-4">
              <div>
                <h2 className="font-hand text-3xl font-bold text-[#2b4406]">Интерактивен сутрешен кръг</h2>
                <p className="text-sm text-slate-600">Покажете на екрана пред децата — изберете заедно деня, сезона, времето и настроението.</p>
              </div>
              <Link
                href="/materials?tab=visuals&poster=weather"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#4d7a0a] bg-white px-3.5 py-2 text-xs font-bold text-[#4d7a0a] hover:bg-[#f4f9e8]"
              >
                <Printer className="h-4 w-4" aria-hidden /> Принтирай таблото за стената
              </Link>
            </div>

            {/* Обобщена табела „Днес в групата“ */}
            <div className="grid gap-3 rounded-2xl border-2 border-[#cfe69e] bg-white p-4 sm:grid-cols-4">
              <div className="flex flex-col items-center justify-center rounded-xl bg-[#fffeea] p-3 text-center">
                <span className="text-xs font-bold uppercase tracking-wide text-[#c43d00]">Ден</span>
                <span className="font-hand mt-1 text-3xl font-bold text-slate-900">{weekday}</span>
              </div>
              <div className="flex flex-col items-center justify-center rounded-xl bg-[#f4f9e8] p-3 text-center">
                <IllustrationSvg id={activeSeason.icon} mode="color" className="h-14 w-14" decorative />
                <span className="mt-1 text-sm font-bold text-slate-900">{activeSeason.label}</span>
              </div>
              <div className="flex flex-col items-center justify-center rounded-xl bg-[#eff6ff] p-3 text-center">
                <IllustrationSvg id={activeWeather.icon} mode="color" className="h-14 w-14" decorative />
                <span className="mt-1 text-sm font-bold text-slate-900">{activeWeather.label}</span>
              </div>
              <div className="flex flex-col items-center justify-center rounded-xl bg-[#fff3eb] p-3 text-center">
                <EmotionFaceSvg emotionId={activeMood.id} className="h-14 w-14" />
                <span className="mt-1 text-sm font-bold text-slate-900">{activeMood.label}</span>
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              <div className="space-y-4">
                <fieldset>
                  <legend className="mb-2 text-sm font-bold text-slate-800">Кой ден от седмицата е днес?</legend>
                  <div className="flex flex-wrap gap-2">
                    {WEEKDAYS.map((d) => (
                      <button
                        key={d}
                        type="button"
                        aria-pressed={weekday === d}
                        onClick={() => setWeekday(d)}
                        className={`rounded-xl border px-3.5 py-2 text-sm font-semibold ${
                          weekday === d ? "border-[#4d7a0a] bg-[#4d7a0a] text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-[#fff6c7]"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-2 text-sm font-bold text-slate-800">Кой сезон е?</legend>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {SEASONS.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        aria-pressed={seasonId === s.id}
                        onClick={() => setSeasonId(s.id)}
                        className={`flex flex-col items-center gap-1 rounded-xl border p-2.5 text-xs font-bold ${
                          seasonId === s.id ? "border-[#4d7a0a] bg-[#f4f9e8] ring-2 ring-[#4d7a0a]/30" : "border-slate-200 bg-white hover:bg-slate-50"
                        }`}
                      >
                        <IllustrationSvg id={s.icon} mode="color" className="h-11 w-11" decorative />
                        {s.label}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>

              <div className="space-y-4">
                <fieldset>
                  <legend className="mb-2 text-sm font-bold text-slate-800">Какво е времето навън?</legend>
                  <div className="grid grid-cols-3 gap-2">
                    {WEATHER_OPTIONS.map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        aria-pressed={weatherId === w.id}
                        onClick={() => setWeatherId(w.id)}
                        className={`flex flex-col items-center gap-1 rounded-xl border p-2 text-xs font-bold ${
                          weatherId === w.id ? "border-[#4d7a0a] bg-[#f4f9e8] ring-2 ring-[#4d7a0a]/30" : "border-slate-200 bg-white hover:bg-slate-50"
                        }`}
                      >
                        <IllustrationSvg id={w.icon} mode="color" className="h-10 w-10" decorative />
                        {w.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-2 text-sm font-bold text-slate-800">Как се чувства групата днес?</legend>
                  <div className="grid grid-cols-3 gap-2">
                    {MOOD_OPTIONS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        aria-pressed={moodId === m.id}
                        onClick={() => setMoodId(m.id)}
                        className={`flex flex-col items-center gap-1 rounded-xl border p-2 text-xs font-bold ${
                          moodId === m.id ? "border-[#4d7a0a] bg-[#f4f9e8] ring-2 ring-[#4d7a0a]/30" : "border-slate-200 bg-white hover:bg-slate-50"
                        }`}
                      >
                        <EmotionFaceSvg emotionId={m.id} className="h-10 w-10" />
                        {m.label}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>
            </div>
          </section>

          {/* 2. Визуален таймер + 3. Въртележка за групата */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Визуален таймер */}
            <section className="flex flex-col justify-between space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <div>
                <h2 className="font-hand text-3xl font-bold text-[#2b4406]">Визуален таймер за занималнята</h2>
                <p className="text-sm text-slate-600">Децата виждат цветния кръг и усещат спокойно колко време остава.</p>
              </div>

              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Повод за таймера">
                {TIMER_PURPOSES.map((p) => (
                  <button
                    key={p}
                    type="button"
                    aria-pressed={timerPurpose === p}
                    onClick={() => setTimerPurpose(p)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                      timerPurpose === p ? "border-[#c43d00] bg-[#fff3eb] text-[#c43d00]" : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>

              <div className="flex flex-col items-center py-2">
                <div className="relative grid h-48 w-48 place-items-center">
                  <svg viewBox="0 0 180 180" className="h-48 w-48 -rotate-90" aria-hidden>
                    <circle cx="90" cy="90" r={ringR} fill="none" stroke="#e2e8f0" strokeWidth={14} />
                    <circle
                      cx="90"
                      cy="90"
                      r={ringR}
                      fill="none"
                      stroke={ringColor}
                      strokeWidth={14}
                      strokeLinecap="round"
                      strokeDasharray={ringCirc}
                      strokeDashoffset={ringOffset}
                      className="transition-[stroke-dashoffset,stroke] duration-500"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-mono text-4xl font-black tracking-tight text-slate-900" aria-live="off">
                      {mm}:{ss}
                    </span>
                    <span className="mt-1 max-w-[125px] truncate text-xs font-semibold text-slate-600">{timerPurpose}</span>
                  </div>
                </div>
                {/* Известява екранните четци само при старт/пауза/край */}
                <p aria-live="polite" className="mt-2 min-h-5 text-xs font-semibold text-[#4d7a0a]">
                  {secondsLeft === 0 ? `Готово! Времето за „${timerPurpose}“ приключи.` : timerAnnouncement}
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap justify-center gap-1.5" role="group" aria-label="Избор на минути">
                  {TIMER_PRESETS.map((m) => (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={timerMinutes === m}
                      onClick={() => choosePreset(m)}
                      className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${
                        timerMinutes === m ? "border-[#4d7a0a] bg-[#4d7a0a] text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {m} мин
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={toggleTimer}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#4d7a0a] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#3d6108]"
                  >
                    {timerRunning ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
                    {timerRunning ? "Пауза" : secondsLeft === 0 ? "Пусни отново" : "Старт"}
                  </button>
                  <button
                    type="button"
                    onClick={resetTimer}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden /> Нулирай
                  </button>
                  <button
                    type="button"
                    aria-pressed={soundEnabled}
                    onClick={() => setSoundEnabled((s) => !s)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    {soundEnabled ? <Volume2 className="h-4 w-4 text-[#4d7a0a]" aria-hidden /> : <VolumeX className="h-4 w-4 text-slate-400" aria-hidden />}
                    {soundEnabled ? "Със звън" : "Без звук"}
                  </button>
                </div>
              </div>
            </section>

            {/* Въртележка „Бърза активност за групата“ */}
            <section className="flex flex-col justify-between space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <div>
                <h2 className="font-hand text-3xl font-bold text-[#c43d00]">Въртележка „Какво да направим?“</h2>
                <p className="text-sm text-slate-600">Завъртете, когато имате 2 свободни минутки или групата има нужда от весело раздвижване.</p>
              </div>

              <div
                aria-live="polite"
                className={`flex flex-1 flex-col items-center justify-center rounded-2xl border-2 border-[#e6cf67] bg-[#fffef4] p-6 text-center transition-opacity ${
                  wheelSpinning ? "opacity-75" : "opacity-100"
                }`}
              >
                <IllustrationSvg id={wheelCurrent.illustration} mode="color" className="h-28 w-28" decorative />
                <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#f4f9e8] px-3 py-0.5 text-xs font-bold text-[#355407]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden /> {wheelCurrent.duration}
                </span>
                <h3 className="mt-2 text-2xl font-bold text-slate-900">{wheelCurrent.title}</h3>
                <p className="mt-2 max-w-md text-base leading-relaxed text-slate-700">{wheelCurrent.action}</p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={spinWheel}
                  disabled={wheelSpinning}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#c43d00] px-6 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#a63400] disabled:opacity-60"
                >
                  <Dices className="h-4 w-4" aria-hidden />
                  {wheelSpinning ? "Избираме…" : "Избери нова задача"}
                </button>
                <button
                  type="button"
                  onClick={() => void handleSpeak("wheel", `${wheelCurrent.title}. ${wheelCurrent.action}`)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Volume2 className="h-4 w-4 text-[#4d7a0a]" aria-hidden />
                  {speakingId === "wheel" ? "Спри" : "Прочети на глас"}
                </button>
              </div>
            </section>
          </div>

          {/* 4. Игра на живо „Познай сянката!“ (132 фигури) + 5. Светофар на тишината */}
          <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
            {/* Познай сянката! */}
            <section className="flex flex-col justify-between space-y-4 rounded-2xl border-2 border-[#cfe69e] bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="font-hand text-3xl font-bold text-[#2b4406]">Игра на живо „Познай сянката!“</h2>
                  <p className="text-sm text-slate-600">
                    Децата гледат силуета на екрана и отгатват коя от {ILLUSTRATIONS.length}-те фигури се крие зад него.
                  </p>
                </div>
                <span className="rounded-full border border-[#cfe69e] bg-[#f4f9e8] px-3 py-1 text-xs font-bold text-[#2b4406]">
                  Познати: {shadowScore}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Тема за играта Познай сянката">
                <button
                  type="button"
                  aria-pressed={shadowCat === "all"}
                  onClick={() => {
                    setShadowCat("all");
                    pickNextShadow("all");
                  }}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                    shadowCat === "all" ? "border-[#4d7a0a] bg-[#4d7a0a] text-white" : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-[#fff6c7]"
                  }`}
                >
                  Всички ({ILLUSTRATIONS.length})
                </button>
                {ILLUSTRATION_CATEGORY_ORDER.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={shadowCat === cat}
                    onClick={() => {
                      setShadowCat(cat);
                      pickNextShadow(cat);
                    }}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                      shadowCat === cat ? "border-[#4d7a0a] bg-[#4d7a0a] text-white" : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-[#fff6c7]"
                    }`}
                  >
                    {ILLUSTRATION_CATEGORY_LABELS[cat]}
                  </button>
                ))}
              </div>

              <div
                aria-live="polite"
                className={`flex flex-1 flex-col items-center justify-center rounded-2xl border-2 p-6 text-center transition-colors ${
                  shadowRevealed ? "border-[#4d7a0a] bg-[#f4f9e8]/70" : "border-slate-200 bg-slate-50/80"
                }`}
              >
                <IllustrationSvg
                  id={shadowItem.id}
                  mode={shadowRevealed ? "color" : "silhouette"}
                  className="h-44 w-44 sm:h-52 sm:w-52"
                  label={shadowRevealed ? shadowItem.label : "Загадъчна сянка"}
                />
                {shadowRevealed ? (
                  <div className="mt-3 space-y-1">
                    <p className="font-hand text-4xl font-bold text-[#2b4406]">{shadowItem.label}!</p>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {ILLUSTRATION_CATEGORY_LABELS[shadowItem.category]}
                    </p>
                  </div>
                ) : (
                  <p className="mt-3 text-lg font-bold text-slate-700">Чия е тази сянка?</p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                {!shadowRevealed ? (
                  <button
                    type="button"
                    onClick={revealShadow}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#4d7a0a] px-6 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#3d6108]"
                  >
                    <Eye className="h-4 w-4" aria-hidden /> Разкрий картинката!
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => void handleSpeak("shadow", `Това е ${shadowItem.label}!`)}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[#cfe69e] bg-[#f4f9e8] px-4 py-2.5 text-sm font-bold text-[#2b4406] hover:bg-[#e5f3ca]"
                  >
                    <Volume2 className="h-4 w-4 text-[#4d7a0a]" aria-hidden />
                    {speakingId === "shadow" ? "Спри" : "Кажи думата"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => pickNextShadow()}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 hover:bg-[#fff6c7]"
                >
                  <Shuffle className="h-4 w-4" aria-hidden /> Следваща сянка
                </button>
                {shadowRevealed && (
                  <Link
                    href={`/materials?tab=coloring&topic=${encodeURIComponent(shadowItem.label)}`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#4d7a0a] hover:bg-[#f4f9e8]"
                  >
                    <Palette className="h-4 w-4" aria-hidden /> Оцвети я на А4
                  </Link>
                )}
              </div>
            </section>

            {/* Светофар на тишината */}
            <section className="flex flex-col justify-between space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <div>
                <h2 className="font-hand text-3xl font-bold text-[#c43d00]">Светофар на тишината</h2>
                <p className="text-sm text-slate-600">
                  Визуален знак за силата на гласа в групата — без повишаване на тон.
                </p>
              </div>

              <div className="flex flex-col items-center gap-4">
                <div
                  role="group"
                  aria-label="Избор на ниво на тишина"
                  className="flex flex-col items-center gap-3 rounded-3xl border-4 border-slate-800 bg-slate-900 px-5 py-4 shadow-sm"
                >
                  {(["red", "yellow", "green"] as NoiseLevel[]).map((lvl) => {
                    const active = noiseLevel === lvl;
                    const info = NOISE_LEVELS[lvl];
                    return (
                      <button
                        key={lvl}
                        type="button"
                        aria-pressed={active}
                        aria-label={info.title}
                        onClick={() => selectNoiseLevel(lvl)}
                        className={`h-14 w-14 rounded-full border-2 border-slate-700 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                          active ? `${info.lamp} scale-105` : `${info.bg} opacity-25 hover:opacity-50`
                        }`}
                      />
                    );
                  })}
                </div>

                <div
                  aria-live="polite"
                  className={`w-full rounded-2xl border-2 p-4 text-center transition-colors ${activeNoise.ring}`}
                >
                  <p className="text-lg font-bold">{activeNoise.title}</p>
                  <p className="mt-1 text-sm">{activeNoise.subtitle}</p>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {(["green", "yellow", "red"] as NoiseLevel[]).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    aria-pressed={noiseLevel === lvl}
                    onClick={() => selectNoiseLevel(lvl)}
                    className={`rounded-xl border px-3 py-2 text-xs font-bold ${
                      noiseLevel === lvl ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {lvl === "green" ? "Зелено" : lvl === "yellow" ? "Жълто" : "Червено"}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => void handleSpeak("noise", activeNoise.speech)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-[#4d7a0a] hover:bg-[#f4f9e8]"
                >
                  <Volume2 className="h-4 w-4" aria-hidden />
                  {speakingId === "noise" ? "Спри" : "Кажи на глас"}
                </button>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* Скрита А4 карта за печат на избраната дейност */}
      {printActivity && (
        <div className="hidden print:block">
          <article className="print-sheet mx-auto w-full max-w-[210mm] bg-white p-6 text-slate-900">
            <header className="flex items-start justify-between gap-4 border-b-2 border-slate-900 pb-3">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  {KG_SIGNATURE} · {CLASSROOM_CATEGORY_LABELS[printActivity.category].label} · {printActivity.duration}
                </p>
                <h2 className="mt-1 text-2xl font-bold">{printActivity.title}</h2>
                <p className="mt-1 text-sm text-slate-600">
                  {directionLabel(printActivity.direction)} · Ядро „{printActivity.core}“ · Групи:{" "}
                  {printActivity.ages.map((g) => AGE_SHORT[g]).join(", ")}
                </p>
              </div>
              <IllustrationSvg id={printActivity.illustration} mode="outline" className="h-20 w-20 shrink-0" decorative />
            </header>

            <p className="mt-4 text-base leading-relaxed">{printActivity.summary}</p>

            {printActivity.rhyme && printActivity.rhyme.length > 0 && (
              <section className="mt-4 rounded-xl border border-slate-300 p-4">
                <h3 className="font-bold">Стихче за начало</h3>
                <div className="mt-1.5 space-y-0.5 text-lg italic">
                  {printActivity.rhyme.map((l, i) => (
                    <p key={i}>{l}</p>
                  ))}
                </div>
              </section>
            )}

            <section className="mt-4">
              <h3 className="font-bold">Необходими материали</h3>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm">
                {printActivity.materials.map((m, i) => (
                  <li key={i}>{m}</li>
                ))}
              </ul>
            </section>

            <section className="mt-4">
              <h3 className="font-bold">Ход на дейността</h3>
              <ol className="mt-1.5 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed">
                {printActivity.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            </section>

            <section className="mt-4">
              <h3 className="font-bold">Въпроси за разговор с децата</h3>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm">
                {printActivity.questions.map((q, i) => (
                  <li key={i}>{q}</li>
                ))}
              </ul>
            </section>

            <section className="mt-4 space-y-1.5 border-t border-slate-200 pt-3 text-xs leading-relaxed text-slate-600">
              <p>
                <strong>Адаптация за дете със СОП:</strong> {printActivity.sopAdaptation}
              </p>
              <p>
                <strong>Съвет по възрасти:</strong> {printActivity.ageTip}
              </p>
            </section>
          </article>
        </div>
      )}
    </section>
  );
}
