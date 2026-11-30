import { KG_SIGNATURE } from "@/config/kindergarten";
import { IllustrationSvg } from "./IllustrationSvg";
import { CustomDrawingSvg } from "./CustomDrawingSvg";
import { ILLUSTRATION_BY_ID, POSTER_BY_ID, type IllustrationId } from "@/services/printables/illustrations";
import type { CustomDrawing } from "@/services/printables/customSvg";
import { AGE_SHORT } from "@/services/materialText";
import type { ColoringSheet, PosterSheet, VisualCardsSheet } from "@/services/printables/types";

/* ───────────────────────── Картинки за оцветяване (А4) ───────────────────────── */

type ColoringEntry =
  | { kind: "custom"; drawing: CustomDrawing }
  | { kind: "builtin"; id: IllustrationId };

export function ColoringSheetView({ sheet }: { sheet: ColoringSheet }) {
  const entries: ColoringEntry[] = [
    ...(sheet.customDrawings ?? []).map((drawing) => ({ kind: "custom" as const, drawing })),
    ...sheet.items.map((id) => ({ kind: "builtin" as const, id })),
  ].slice(0, sheet.layout);
  const gridClass =
    sheet.layout === 1
      ? "grid-cols-1"
      : sheet.layout === 2
        ? "grid-cols-1 gap-5"
        : "grid-cols-2 gap-4";
  const boxHeight = sheet.layout === 1 ? "min-h-[195mm]" : sheet.layout === 2 ? "min-h-[100mm]" : "min-h-[96mm]";
  const svgSize = sheet.layout === 1 ? "h-80 w-80 sm:h-96 sm:w-96" : sheet.layout === 2 ? "h-56 w-56" : "h-44 w-44";

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-slate-900 pb-3">
        <div>
          <p className="text-xs font-semibold text-slate-500">
            {KG_SIGNATURE} · {AGE_SHORT[sheet.ageGroup]}
          </p>
          <h2 className="mt-1 text-2xl font-bold">{sheet.title}</h2>
          {sheet.subtitle && <p className="mt-0.5 text-sm text-slate-600">{sheet.subtitle}</p>}
        </div>
        <div className="space-y-1 text-sm">
          <p>Име: ______________________</p>
          <p>Дата: _____________</p>
        </div>
      </header>

      <div className={`mt-5 grid ${gridClass}`}>
        {entries.map((entry, idx) => {
          const label = entry.kind === "custom" ? entry.drawing.label : ILLUSTRATION_BY_ID[entry.id].label;
          return (
            <figure
              key={`${entry.kind === "custom" ? entry.drawing.label : entry.id}-${idx}`}
              className={`break-inside-avoid flex flex-col items-center justify-center rounded-2xl p-4 ${boxHeight} ${
                sheet.dashedFrame ? "border-2 border-dashed border-slate-400" : "border-2 border-slate-300"
              }`}
            >
              {entry.kind === "custom" ? (
                <CustomDrawingSvg drawing={entry.drawing} mode="outline" className={svgSize} label={`${label} — картинка за оцветяване`} />
              ) : (
                <IllustrationSvg id={entry.id} mode="outline" className={svgSize} label={`${label} — картинка за оцветяване`} />
              )}
              {sheet.showLabels && (
                <figcaption className="mt-4 text-center text-2xl font-bold uppercase tracking-[0.14em] text-slate-800">
                  {label}
                </figcaption>
              )}
            </figure>
          );
        })}
      </div>

      <p className="print-teacher-note mt-4 border-t border-slate-200 pt-2.5 text-xs text-slate-500">
        Съвет: Картинките са с едър чист контур — подходящи за цветни моливи, пастели, флумастери и водни бои.
      </p>
    </>
  );
}

/* ───────────────────────── Нагледни карти, Мемори и Сенки ───────────────────────── */

type CardSource = { kind: "custom"; drawing: CustomDrawing } | { kind: "builtin"; id: IllustrationId };
type CardTile = { source: CardSource; mode: "color" | "silhouette"; showLabel: boolean };

function buildCardTiles(sheet: VisualCardsSheet): CardTile[] {
  const allSources: CardSource[] = [
    ...(sheet.customDrawings ?? []).map((drawing) => ({ kind: "custom" as const, drawing })),
    ...sheet.items.map((id) => ({ kind: "builtin" as const, id })),
  ];
  const half = Math.max(2, Math.floor(sheet.perPage / 2));
  if (sheet.variant === "memory") {
    const base = allSources.slice(0, half);
    return base.flatMap((source) => [
      { source, mode: "color" as const, showLabel: sheet.showLabels },
      { source, mode: "color" as const, showLabel: sheet.showLabels },
    ]);
  }
  if (sheet.variant === "shadows") {
    const base = allSources.slice(0, half);
    return [
      ...base.map((source) => ({ source, mode: "color" as const, showLabel: sheet.showLabels })),
      ...base.map((source) => ({ source, mode: "silhouette" as const, showLabel: false })),
    ];
  }
  return allSources.slice(0, sheet.perPage).map((source) => ({ source, mode: "color" as const, showLabel: sheet.showLabels }));
}

export function VisualCardsSheetView({ sheet }: { sheet: VisualCardsSheet }) {
  const tiles = buildCardTiles(sheet);
  const cols = "grid-cols-2";
  const tileSize = sheet.perPage === 4 ? "aspect-[4/3] p-5" : sheet.perPage === 6 ? "aspect-[3/2] p-4" : "aspect-[16/10] p-3";
  const svgSize = sheet.perPage === 4 ? "h-40 w-40" : sheet.perPage === 6 ? "h-32 w-32" : "h-24 w-24";
  const subtitle =
    sheet.variant === "memory"
      ? "Игра „Мемори“ — изрежете по пунктира и обърнете с лице надолу"
      : sheet.variant === "shadows"
        ? "Изрежете по пунктира — децата поставят всяка картинка върху нейната сянка"
        : "Нагледни карти — изрежете по пунктира (по желание ламинирайте)";

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-slate-900 pb-3">
        <div>
          <p className="text-xs font-semibold text-slate-500">
            {KG_SIGNATURE} · {AGE_SHORT[sheet.ageGroup]}
          </p>
          <h2 className="mt-1 text-xl font-bold">{sheet.title}</h2>
        </div>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </header>

      <div className={`mt-5 grid ${cols} gap-0`}>
        {tiles.map((tile, i) => {
          const label = tile.source.kind === "custom" ? tile.source.drawing.label : ILLUSTRATION_BY_ID[tile.source.id].label;
          return (
            <div
              key={`${label}-${tile.mode}-${i}`}
              className={`break-inside-avoid flex flex-col items-center justify-center gap-2 border-2 border-dashed border-slate-400 ${tileSize}`}
            >
              {tile.source.kind === "custom" ? (
                <CustomDrawingSvg drawing={tile.source.drawing} mode={tile.mode} className={svgSize} />
              ) : (
                <IllustrationSvg id={tile.source.id} mode={tile.mode} className={svgSize} />
              )}
              {tile.showLabel && (
                <span className="text-center text-lg font-bold uppercase tracking-wide text-slate-900">{label}</span>
              )}
              {tile.mode === "silhouette" && <span className="text-xs font-semibold text-slate-500">Сянка</span>}
            </div>
          );
        })}
      </div>
    </>
  );
}

/* ───────────────────────── Образователни табла за групата (А4) ───────────────────────── */

const EMOTIONS_DATA = [
  { id: "happy", label: "Радостен", bg: "#fef9c3", color: "#facc15", mouth: "M34 62 Q50 78 66 62", eyes: "normal" as const },
  { id: "calm", label: "Спокоен", bg: "#dcfce7", color: "#4ade80", mouth: "M38 64 Q50 71 62 64", eyes: "closed" as const },
  { id: "surprised", label: "Изненадан", bg: "#e0f2fe", color: "#38bdf8", mouth: "O", eyes: "wide" as const },
  { id: "sad", label: "Тъжен", bg: "#ede9fe", color: "#a78bfa", mouth: "M36 72 Q50 58 64 72", eyes: "tear" as const },
  { id: "angry", label: "Ядосан", bg: "#fee2e2", color: "#f87171", mouth: "M36 70 Q50 60 64 70", eyes: "angry" as const },
  { id: "shy", label: "Срамежлив", bg: "#fce7f3", color: "#f472b6", mouth: "M42 66 Q50 71 58 66", eyes: "blush" as const },
];

export function EmotionFaceSvg({
  emotionId,
  className = "h-24 w-24",
}: {
  emotionId: string;
  className?: string;
}) {
  const e = EMOTIONS_DATA.find((x) => x.id === emotionId) ?? EMOTIONS_DATA[0]!;
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={e.label}>
      <circle cx="50" cy="50" r="42" fill={e.color} stroke="#1e293b" strokeWidth={3.2} />
      {e.eyes === "closed" ? (
        <>
          <path d="M30 44 Q36 38 42 44" fill="none" stroke="#1e293b" strokeWidth={3.2} strokeLinecap="round" />
          <path d="M58 44 Q64 38 70 44" fill="none" stroke="#1e293b" strokeWidth={3.2} strokeLinecap="round" />
        </>
      ) : e.eyes === "angry" ? (
        <>
          <line x1="28" y1="34" x2="43" y2="41" stroke="#1e293b" strokeWidth={3.5} strokeLinecap="round" />
          <line x1="72" y1="34" x2="57" y2="41" stroke="#1e293b" strokeWidth={3.5} strokeLinecap="round" />
          <circle cx="36" cy="46" r="4" fill="#1e293b" />
          <circle cx="64" cy="46" r="4" fill="#1e293b" />
        </>
      ) : e.eyes === "wide" ? (
        <>
          <circle cx="35" cy="42" r="7" fill="#ffffff" stroke="#1e293b" strokeWidth={2.5} />
          <circle cx="35" cy="42" r="3" fill="#1e293b" />
          <circle cx="65" cy="42" r="7" fill="#ffffff" stroke="#1e293b" strokeWidth={2.5} />
          <circle cx="65" cy="42" r="3" fill="#1e293b" />
        </>
      ) : (
        <>
          <circle cx="36" cy="43" r="4.5" fill="#1e293b" />
          <circle cx="64" cy="43" r="4.5" fill="#1e293b" />
          {e.eyes === "tear" && <path d="M68 50 Q72 58 68 62 Q64 58 68 50 Z" fill="#38bdf8" stroke="#1e293b" strokeWidth={1.6} />}
          {e.eyes === "blush" && (
            <>
              <circle cx="28" cy="56" r="6" fill="#fb7185" opacity={0.55} />
              <circle cx="72" cy="56" r="6" fill="#fb7185" opacity={0.55} />
            </>
          )}
        </>
      )}
      {e.mouth === "O" ? (
        <ellipse cx="50" cy="68" rx="8" ry="10" fill="#1e293b" />
      ) : (
        <path d={e.mouth} fill="none" stroke="#1e293b" strokeWidth={3.5} strokeLinecap="round" />
      )}
    </svg>
  );
}

const RULES_DATA = [
  { num: 1, title: "Слушаме с ушички", hint: "Когато някой говори, слушаме спокойно.", icon: "owl" as IllustrationId },
  { num: 2, title: "Споделяме с приятели", hint: "Играем заедно и си подаваме ръка.", icon: "ball" as IllustrationId },
  { num: 3, title: "Прибираме играчките", hint: "Всяка играчка има своето място.", icon: "bear" as IllustrationId },
  { num: 4, title: "Говорим с вълшебни думи", hint: "„Моля“, „Благодаря“, „Извинявай“.", icon: "heart" as const },
  { num: 5, title: "Пазим природата", hint: "Грижим се за цветята и животните.", icon: "tulip" as IllustrationId },
  { num: 6, title: "Движим се спокойно", hint: "В занималнята ходим, на двора тичаме.", icon: "turtle" as IllustrationId },
];

export function PosterSheetView({ poster }: { poster: PosterSheet }) {
  const meta = POSTER_BY_ID[poster.posterId];
  return (
    <div className="flex min-h-[250mm] flex-col rounded-3xl border-4 border-[#4d7a0a] p-5 sm:p-7">
      <header className="border-b-2 border-[#faca04] pb-3 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-[#4d7a0a]">
          {KG_SIGNATURE}
          {poster.groupName ? ` · ${poster.groupName}` : ` · ${AGE_SHORT[poster.ageGroup]}`}
        </p>
        <h2 className="font-hand mt-1 text-4xl font-bold text-[#2b4406] sm:text-5xl">{poster.title}</h2>
        <p className="mt-1 text-sm font-medium text-slate-600">{meta.subtitle}</p>
      </header>

      <div className="mt-6 flex-1">
        {poster.posterId === "emotions" && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {EMOTIONS_DATA.map((em) => (
              <div
                key={em.id}
                className="flex flex-col items-center justify-center rounded-2xl border-2 border-slate-300 p-5 text-center"
                style={{ backgroundColor: em.bg }}
              >
                <EmotionFaceSvg emotionId={em.id} className="h-28 w-28" />
                <p className="mt-3 text-xl font-bold text-slate-900">{em.label}</p>
              </div>
            ))}
          </div>
        )}

        {poster.posterId === "rules" && (
          <div className="grid grid-cols-2 gap-4">
            {RULES_DATA.map((rule) => (
              <div key={rule.num} className="flex items-center gap-4 rounded-2xl border-2 border-[#cfe69e] bg-[#fffef6] p-4">
                {rule.icon === "heart" ? (
                  <svg viewBox="0 0 120 120" className="h-20 w-20 shrink-0" role="img" aria-label="Сърце">
                    <path d="M60 100 C20 72 14 48 24 32 C34 18 52 22 60 36 C68 22 86 18 96 32 C106 48 100 72 60 100 Z" fill="#f43f5e" stroke="#1e293b" strokeWidth={3} />
                  </svg>
                ) : (
                  <IllustrationSvg id={rule.icon} mode="color" className="h-20 w-20 shrink-0" />
                )}
                <div>
                  <p className="text-xs font-bold uppercase text-[#4d7a0a]">Правило {rule.num}</p>
                  <p className="text-lg font-bold leading-snug text-slate-900">{rule.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{rule.hint}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {poster.posterId === "weather" && (
          <div className="space-y-6">
            <div>
              <h3 className="mb-3 text-center text-lg font-bold uppercase tracking-wide text-[#4d7a0a]">Времето днес</h3>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Слънчево", id: "sun" as IllustrationId },
                  { label: "Дъждовно", id: "umbrella" as IllustrationId },
                  { label: "С дъга", id: "rainbow" as IllustrationId },
                  { label: "Снежно", id: "snowman" as IllustrationId },
                  { label: "Ветровито", id: "leaf" as IllustrationId },
                  { label: "Топло", id: "butterfly" as IllustrationId },
                ].map((w) => (
                  <div key={w.label} className="flex flex-col items-center rounded-2xl border-2 border-slate-300 bg-white p-3">
                    <IllustrationSvg id={w.id} mode="color" className="h-24 w-24" />
                    <span className="mt-2 text-lg font-bold text-slate-900">{w.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-3 text-center text-lg font-bold uppercase tracking-wide text-[#c43d00]">Четирите сезона</h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { name: "Пролет", id: "tulip" as IllustrationId, bg: "#f4f9e8" },
                  { name: "Лято", id: "boat" as IllustrationId, bg: "#fffeea" },
                  { name: "Есен", id: "apple" as IllustrationId, bg: "#fff3eb" },
                  { name: "Зима", id: "pine_tree" as IllustrationId, bg: "#eff6ff" },
                ].map((s) => (
                  <div key={s.name} className="flex flex-col items-center rounded-2xl border-2 border-slate-300 p-3" style={{ backgroundColor: s.bg }}>
                    <IllustrationSvg id={s.id} mode="color" className="h-20 w-20" />
                    <span className="mt-1.5 text-lg font-bold text-slate-900">{s.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {poster.posterId === "traffic" && (
          <div className="space-y-6">
            <div className="grid grid-cols-[auto_1fr] items-center gap-6 rounded-2xl border-2 border-slate-300 bg-[#fffef6] p-5">
              <IllustrationSvg id="traffic_light" mode="color" className="h-44 w-44" />
              <div className="space-y-4">
                <div className="flex items-center gap-3 rounded-xl border-2 border-red-300 bg-red-50 p-3">
                  <span className="h-8 w-8 shrink-0 rounded-full bg-red-500 ring-2 ring-slate-800" aria-hidden />
                  <div>
                    <p className="text-lg font-bold text-red-900">ЧЕРВЕНО — СТОЙ!</p>
                    <p className="text-sm text-slate-700">Спираме на тротоара и чакаме спокойно.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border-2 border-amber-300 bg-amber-50 p-3">
                  <span className="h-8 w-8 shrink-0 rounded-full bg-amber-400 ring-2 ring-slate-800" aria-hidden />
                  <div>
                    <p className="text-lg font-bold text-amber-900">ЖЪЛТО — ИЗЧАКАЙ!</p>
                    <p className="text-sm text-slate-700">На жълто не пресичаме — чакаме зелената светлина.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border-2 border-emerald-300 bg-emerald-50 p-3">
                  <span className="h-8 w-8 shrink-0 rounded-full bg-emerald-500 ring-2 ring-slate-800" aria-hidden />
                  <div>
                    <p className="text-lg font-bold text-emerald-900">ЗЕЛЕНО — ОГЛЕДАЙ СЕ И ПРЕМИНИ!</p>
                    <p className="text-sm text-slate-700">Поглеждаме наляво, надясно и пак наляво, хванати за ръка.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="rounded-2xl border-2 border-slate-300 bg-white p-4">
                <p className="text-3xl font-black text-slate-900">1</p>
                <p className="mt-1 font-bold text-slate-900">Само по пешеходна пътека</p>
                <p className="mt-1 text-xs text-slate-600">Пресичаме по белите ивици („зебра“) с възрастен.</p>
              </div>
              <div className="rounded-2xl border-2 border-slate-300 bg-white p-4">
                <p className="text-3xl font-black text-slate-900">2</p>
                <p className="mt-1 font-bold text-slate-900">Играем далеч от колите</p>
                <p className="mt-1 text-xs text-slate-600">Мястото за игра е на площадката и в двора.</p>
              </div>
              <div className="rounded-2xl border-2 border-slate-300 bg-white p-4">
                <p className="text-3xl font-black text-slate-900">3</p>
                <p className="mt-1 font-bold text-slate-900">Столче и колан в колата</p>
                <p className="mt-1 text-xs text-slate-600">Винаги пътуваме закопчани на задната седалка.</p>
              </div>
            </div>
          </div>
        )}

        {poster.posterId === "numbers" && (
          <div className="grid grid-cols-2 gap-3.5">
            {([
              { n: 1, word: "едно", id: "sun" },
              { n: 2, word: "две", id: "apple" },
              { n: 3, word: "три", id: "tulip" },
              { n: 4, word: "четири", id: "butterfly" },
              { n: 5, word: "пет", id: "star" },
              { n: 6, word: "шест", id: "ladybug" },
              { n: 7, word: "седем", id: "mushroom" },
              { n: 8, word: "осем", id: "bee" },
              { n: 9, word: "девет", id: "fish" },
              { n: 10, word: "десет", id: "balloon" },
            ] as { n: number; word: string; id: IllustrationId }[]).map((row) => (
              <div key={row.n} className="flex items-center gap-3 rounded-2xl border-2 border-slate-300 bg-white px-4 py-2.5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#4d7a0a] text-3xl font-black text-white">
                  {row.n}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold uppercase tracking-wide text-slate-700">{row.word}</p>
                  <div className="mt-1 flex flex-wrap gap-1" aria-label={`${row.n} точки`}>
                    {Array.from({ length: row.n }, (_, i) => (
                      <span key={i} className="h-2.5 w-2.5 rounded-full bg-slate-800" aria-hidden />
                    ))}
                  </div>
                </div>
                <IllustrationSvg id={row.id} mode="color" className="h-12 w-12 shrink-0" decorative />
              </div>
            ))}
          </div>
        )}

        {poster.posterId === "shapes" && (
          <div className="grid grid-cols-2 gap-5">
            {[
              {
                name: "Кръг",
                examples: "Слънце, топка, колело, часовник",
                svg: <circle cx="60" cy="60" r="44" fill="#ef4444" stroke="#1e293b" strokeWidth={4} />,
              },
              {
                name: "Квадрат",
                examples: "Прозорче, кубче, кърпичка, картина",
                svg: <rect x="18" y="18" width="84" height="84" fill="#38bdf8" stroke="#1e293b" strokeWidth={4} />,
              },
              {
                name: "Триъгълник",
                examples: "Покрив на къща, елхичка, платно на лодка",
                svg: <polygon points="60,14 106,102 14,102" fill="#22c55e" stroke="#1e293b" strokeWidth={4} strokeLinejoin="round" />,
              },
              {
                name: "Правоъгълник",
                examples: "Врата, книжка, маса, вагонче (III–IV гр.)",
                svg: <rect x="10" y="30" width="100" height="60" fill="#facc15" stroke="#1e293b" strokeWidth={4} />,
              },
            ].map((sh) => (
              <div key={sh.name} className="flex flex-col items-center rounded-2xl border-2 border-slate-300 bg-white p-6 text-center">
                <svg viewBox="0 0 120 120" className="h-36 w-36" role="img" aria-label={sh.name}>
                  {sh.svg}
                </svg>
                <h3 className="mt-4 text-2xl font-bold text-slate-900">{sh.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{sh.examples}</p>
              </div>
            ))}
          </div>
        )}

        {poster.posterId === "hygiene" && (
          <div className="grid grid-cols-2 gap-4">
            {([
              { step: 1, title: "Намокряме ръцете", hint: "Пускаме хладка чиста водичка преди сапуна.", id: "raindrop", bg: "#eff6ff" },
              { step: 2, title: "Сапунисваме добре", hint: "Търкаме длани, пръстчета и палци с пяна.", id: "soap", bg: "#fdf2f8" },
              { step: 3, title: "Изплакваме и подсушаваме", hint: "Винаги преди хранене и след игра навън.", id: "cup", bg: "#f0fdf4" },
              { step: 4, title: "Мием зъбките редовно", hint: "Сутрин и вечер с четка и паста за зъби.", id: "toothbrush", bg: "#ecfeff" },
              { step: 5, title: "Пазим здравата усмивка", hint: "Чистите зъбки блестят и не болят.", id: "tooth", bg: "#fefce8" },
              { step: 6, title: "Хапваме витамини", hint: "Всеки ден — измити плодове и зеленчуци.", id: "apple", bg: "#fff7ed" },
            ] as { step: number; title: string; hint: string; id: IllustrationId; bg: string }[]).map((h) => (
              <div
                key={h.step}
                className="flex items-center gap-4 rounded-2xl border-2 border-slate-300 p-4"
                style={{ backgroundColor: h.bg }}
              >
                <IllustrationSvg id={h.id} mode="color" className="h-20 w-20 shrink-0" decorative />
                <div>
                  <p className="text-xs font-bold uppercase text-[#4d7a0a]">Стъпка {h.step}</p>
                  <p className="text-lg font-bold leading-snug text-slate-900">{h.title}</p>
                  <p className="mt-1 text-sm text-slate-600">{h.hint}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {poster.posterId === "seasons_clothes" && (
          <div className="grid grid-cols-2 gap-4">
            {([
              {
                name: "Пролет",
                hint: "Топло е, но духа лек ветрец — носим блузка и леко яке.",
                bg: "#f4f9e8",
                border: "#86efac",
                icons: ["tulip", "tshirt", "umbrella"],
              },
              {
                name: "Лято",
                hint: "Слънцето грее силно — носим рокличка, тениска и слънчеви очила.",
                bg: "#fffeea",
                border: "#fde047",
                icons: ["sun", "dress", "glasses"],
              },
              {
                name: "Есен",
                hint: "Често вали дъжд — обуваме ботушки и носим чадър.",
                bg: "#fff3eb",
                border: "#fdba74",
                icons: ["leaf", "boot", "umbrella"],
              },
              {
                name: "Зима",
                hint: "Студено е и вали сняг — слагаме топла шапка, ръкавички и ботуши.",
                bg: "#eff6ff",
                border: "#93c5fd",
                icons: ["snowman", "winter_hat", "mitten"],
              },
            ] as { name: string; hint: string; bg: string; border: string; icons: IllustrationId[] }[]).map((s) => (
              <div
                key={s.name}
                className="flex flex-col justify-between rounded-2xl border-2 p-4 text-center"
                style={{ backgroundColor: s.bg, borderColor: s.border }}
              >
                <h3 className="text-2xl font-bold text-slate-900">{s.name}</h3>
                <div className="my-3 flex items-center justify-center gap-3">
                  {s.icons.map((id, idx) => (
                    <div key={`${id}-${idx}`} className="rounded-xl border border-slate-200 bg-white p-2">
                      <IllustrationSvg id={id} mode="color" className="h-16 w-16" decorative />
                    </div>
                  ))}
                </div>
                <p className="text-sm leading-snug text-slate-700">{s.hint}</p>
              </div>
            ))}
          </div>
        )}

        {poster.posterId === "animals_home" && (
          <div className="grid grid-cols-2 gap-5">
            <div className="rounded-2xl border-2 border-[#facc15] bg-[#fffef5] p-4">
              <h3 className="mb-3 text-center text-xl font-bold text-[#92400e]">Домашни животни (във фермата)</h3>
              <div className="grid grid-cols-2 gap-3">
                {(["cow", "pig", "sheep", "rooster", "horse", "cat"] as IllustrationId[]).map((id) => (
                  <div key={id} className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-2.5 text-center">
                    <IllustrationSvg id={id} mode="color" className="h-16 w-16" decorative />
                    <span className="mt-1 text-sm font-bold text-slate-900">{ILLUSTRATION_BY_ID[id].label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border-2 border-[#4d7a0a] bg-[#f4f9e8] p-4">
              <h3 className="mb-3 text-center text-xl font-bold text-[#2b4406]">Горски животни (в гората)</h3>
              <div className="grid grid-cols-2 gap-3">
                {(["bear", "fox", "squirrel", "deer", "hedgehog", "owl"] as IllustrationId[]).map((id) => (
                  <div key={id} className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-2.5 text-center">
                    <IllustrationSvg id={id} mode="color" className="h-16 w-16" decorative />
                    <span className="mt-1 text-sm font-bold text-slate-900">{ILLUSTRATION_BY_ID[id].label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {poster.posterId === "transport_world" && (
          <div className="space-y-4">
            {([
              { title: "Наземен транспорт", bg: "#fffef5", border: "#facc15", ids: ["car", "bus", "train", "bicycle"] },
              { title: "Специални превозни средства", bg: "#fff5f5", border: "#fca5a5", ids: ["firetruck", "ambulance", "police_car", "tractor"] },
              { title: "По въздух и по вода", bg: "#eff6ff", border: "#93c5fd", ids: ["airplane", "helicopter", "hot_air_balloon", "boat"] },
            ] as { title: string; bg: string; border: string; ids: IllustrationId[] }[]).map((band) => (
              <div key={band.title} className="rounded-2xl border-2 p-3.5" style={{ backgroundColor: band.bg, borderColor: band.border }}>
                <h3 className="mb-2.5 text-center text-base font-bold uppercase tracking-wide text-slate-800">{band.title}</h3>
                <div className="grid grid-cols-4 gap-3">
                  {band.ids.map((id) => (
                    <div key={id} className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-2 text-center">
                      <IllustrationSvg id={id} mode="color" className="h-16 w-16" decorative />
                      <span className="mt-1 text-xs font-bold text-slate-900">{ILLUSTRATION_BY_ID[id].label}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <footer className="mt-5 border-t border-slate-200 pt-2 text-center text-xs font-medium text-slate-500">
        {KG_SIGNATURE} · Образователно табло за занималнята
      </footer>
    </div>
  );
}
