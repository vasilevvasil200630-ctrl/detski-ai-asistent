import { Scissors } from "lucide-react";
import { IllustrationSvg } from "./IllustrationSvg";
import { CustomDrawingSvg, renderSvgPrimitive } from "./CustomDrawingSvg";
import {
  COLOR_CODE_SCENES,
  CONNECT_DOTS_SHAPES,
  SHAPE_FIND_SCENES,
  type GeoKind,
} from "@/services/printables/drawings";
import { ILLUSTRATION_BY_ID } from "@/services/printables/illustrations";
import type { ColorCodeSceneId, WorksheetTask } from "@/services/printables/types";

const INK = "#0f172a";
const SOFT = "#64748b";

/* ───────────────────────── Повече или по-малко ───────────────────────── */

export function CompareView({
  task,
  compact,
}: {
  task: Extract<WorksheetTask, { kind: "compare" }>;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "space-y-2.5" : "space-y-3.5"}>
      {task.rows.map((row, idx) => (
        <div key={idx} className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <div className={`flex min-h-14 flex-wrap items-center justify-center gap-1 rounded-2xl border-2 border-slate-300 px-2.5 ${compact ? "py-1.5" : "py-2.5"}`}>
            {Array.from({ length: row.left }, (_, k) => (
              <span key={k} role="img" aria-label={row.pic.w} className={`print-emoji ${compact ? "text-2xl" : "text-3xl"} leading-none`}>
                {row.pic.e}
              </span>
            ))}
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">или</span>
          <div className={`flex min-h-14 flex-wrap items-center justify-center gap-1 rounded-2xl border-2 border-slate-300 px-2.5 ${compact ? "py-1.5" : "py-2.5"}`}>
            {Array.from({ length: row.right }, (_, k) => (
              <span key={k} role="img" aria-label={row.pic.w} className={`print-emoji ${compact ? "text-2xl" : "text-3xl"} leading-none`}>
                {row.pic.e}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ───────────────────────── Намери сянката ───────────────────────── */

export function ShadowView({
  task,
  compact,
}: {
  task: Extract<WorksheetTask, { kind: "shadow" }>;
  compact?: boolean;
}) {
  const iconSize = compact ? "h-14 w-14" : "h-20 w-20";
  return (
    <div className={`grid grid-cols-2 gap-x-20 ${compact ? "gap-y-2" : "gap-y-3"}`}>
      {task.left.map((leftId, i) => {
        const rightId = task.right[i]!;
        return (
          <div key={i} className="contents">
            <div className="flex items-center justify-end gap-3">
              <div className="rounded-xl border border-slate-200 bg-white p-1.5">
                <IllustrationSvg id={leftId} mode="color" className={iconSize} />
              </div>
              <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-slate-900" aria-hidden />
            </div>
            <div className="flex items-center gap-3">
              <span className="h-3.5 w-3.5 shrink-0 rounded-full bg-slate-900" aria-hidden />
              <div className="rounded-xl border border-slate-200 bg-white p-1.5">
                <IllustrationSvg id={rightId} mode="silhouette" className={iconSize} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ───────────────────────── Свържи точките ───────────────────────── */

export function ConnectDotsView({
  task,
  compact,
}: {
  task: Extract<WorksheetTask, { kind: "connect_dots" }>;
  compact?: boolean;
}) {
  const def = task.customDots ?? CONNECT_DOTS_SHAPES[task.shape];
  const pts = def.points;
  const poly = pts.map(([x, y]) => `${x},${y}`).join(" ");
  const closedPoly = def.closed ? `${poly} ${pts[0]![0]},${pts[0]![1]}` : poly;

  return (
    <svg
      viewBox="0 0 100 100"
      className="mx-auto block h-auto w-full"
      style={{ maxHeight: compact ? "52mm" : "86mm" }}
      role="img"
      aria-label={`Свържи точките: ${def.name}`}
    >
      {/* Допълнителни елементи (око, стъбло, прозорче) */}
      <g fill="none" stroke={INK} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        {def.extras.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>

      {/* За I–II група (без цифри): лек направляващ пунктир между точките */}
      {!task.numbered && (
        <polyline
          points={closedPoly}
          fill="none"
          stroke="#94a3b8"
          strokeWidth={1.2}
          strokeDasharray="2.2 2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Начална отсечка (1 → 2), за да е ясна посоката */}
      {pts.length >= 2 && (
        <line
          x1={pts[0]![0]}
          y1={pts[0]![1]}
          x2={pts[1]![0]}
          y2={pts[1]![1]}
          stroke={INK}
          strokeWidth={1.3}
          strokeDasharray="1.8 1.8"
        />
      )}

      {/* Точките и номерата */}
      {pts.map(([x, y], i) => {
        // Леко отместване на числото навън от центъра (50, 50)
        const dx = x - 50;
        const dy = y - 50;
        const len = Math.hypot(dx, dy) || 1;
        const lx = Math.max(6, Math.min(94, x + (dx / len) * 6.5));
        const ly = Math.max(7, Math.min(95, y + (dy / len) * 6.5));
        const first = i === 0;
        return (
          <g key={i}>
            {first && !task.numbered ? (
              <text x={x} y={y} fontSize={7.5} textAnchor="middle" dominantBaseline="central" fill={INK}>
                ★
              </text>
            ) : (
              <circle cx={x} cy={y} r={first ? 2.4 : 1.9} fill={first ? "#4d7a0a" : INK} />
            )}
            {task.numbered && (
              <text x={lx} y={ly} fontSize={5.4} fontWeight={700} fill={INK} textAnchor="middle" dominantBaseline="central">
                {i + 1}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* ───────────────────────── Оцвети по код ───────────────────────── */

function CodeBadge({ x, y, code, dots }: { x: number; y: number; code: number; dots: boolean }) {
  if (!dots) {
    return (
      <text x={x} y={y} fontSize={12} fontWeight={700} fill={INK} textAnchor="middle" dominantBaseline="central">
        {code}
      </text>
    );
  }
  const offsets: Record<number, [number, number][]> = {
    1: [[0, 0]],
    2: [[-4, 0], [4, 0]],
    3: [[-5, 2], [0, -4], [5, 2]],
    4: [[-4, -4], [4, -4], [-4, 4], [4, 4]],
  };
  const pts = offsets[code] ?? offsets[1]!;
  return (
    <g>
      {pts.map(([dx, dy], i) => (
        <circle key={i} cx={x + dx} cy={y + dy} r={2.3} fill={INK} />
      ))}
    </g>
  );
}

function ColorCodeArt({ scene, dots }: { scene: ColorCodeSceneId; dots: boolean }) {
  const S = { fill: "#ffffff", stroke: INK, strokeWidth: 2.8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  switch (scene) {
    case "house_sun":
      return (
        <>
          {/* Небе (4) */}
          <rect x="6" y="6" width="248" height="126" rx="8" {...S} />
          <CodeBadge x={28} y={28} code={4} dots={dots} />
          {/* Слънце (2) */}
          <circle cx="218" cy="36" r="22" {...S} />
          <CodeBadge x={218} y={36} code={2} dots={dots} />
          {/* Поляна (3) */}
          <path d="M6 124 Q130 112 254 124 L254 164 L6 164 Z" {...S} />
          <CodeBadge x={42} y={144} code={3} dots={dots} />
          {/* Стени (2) */}
          <rect x="74" y="72" width="104" height="68" {...S} />
          <CodeBadge x={94} y={120} code={2} dots={dots} />
          {/* Покрив (1) */}
          <polygon points="60,74 126,24 192,74" {...S} />
          <CodeBadge x={126} y={54} code={1} dots={dots} />
          {/* Врата (1) и прозорци (4) */}
          <rect x="114" y="98" width="26" height="42" {...S} />
          <CodeBadge x={127} y={120} code={1} dots={dots} />
          <rect x="84" y="84" width="22" height="22" {...S} />
          <CodeBadge x={95} y={95} code={4} dots={dots} />
          <rect x="148" y="84" width="22" height="22" {...S} />
          <CodeBadge x={159} y={95} code={4} dots={dots} />
          {/* Храст (3) */}
          <path d="M196 138 C196 112 238 112 238 138 Z" {...S} />
          <CodeBadge x={217} y={128} code={3} dots={dots} />
        </>
      );

    case "butterfly_flower":
      return (
        <>
          {/* Горни крила (1) */}
          <path d="M96 68 C66 20 18 24 26 68 C30 88 64 90 96 80 Z" {...S} />
          <CodeBadge x={56} y={56} code={1} dots={dots} />
          <path d="M108 68 C138 20 186 24 178 68 C174 88 140 90 108 80 Z" {...S} />
          <CodeBadge x={148} y={56} code={1} dots={dots} />
          {/* Долни крила (4) */}
          <path d="M96 80 C62 88 42 122 62 138 C78 150 96 126 96 100 Z" {...S} />
          <CodeBadge x={72} y={114} code={4} dots={dots} />
          <path d="M108 80 C142 88 162 122 142 138 C126 150 108 126 108 100 Z" {...S} />
          <CodeBadge x={132} y={114} code={4} dots={dots} />
          {/* Тяло (2) */}
          <ellipse cx="102" cy="84" rx="10" ry="38" {...S} />
          <CodeBadge x={102} y={84} code={2} dots={dots} />
          {/* Цвете вдясно */}
          <path d="M214 94 V156" stroke={INK} strokeWidth={4} />
          <path d="M214 140 C190 132 184 118 192 114 C204 116 210 128 214 138 Z" {...S} />
          <CodeBadge x={198} y={128} code={3} dots={dots} />
          <circle cx="214" cy="54" r="14" {...S} />
          <CodeBadge x={214} y={54} code={1} dots={dots} />
          <circle cx="234" cy="70" r="14" {...S} />
          <CodeBadge x={234} y={70} code={1} dots={dots} />
          <circle cx="214" cy="88" r="14" {...S} />
          <CodeBadge x={214} y={88} code={1} dots={dots} />
          <circle cx="194" cy="70" r="14" {...S} />
          <CodeBadge x={194} y={70} code={1} dots={dots} />
          <circle cx="214" cy="71" r="13" {...S} />
          <CodeBadge x={214} y={71} code={2} dots={dots} />
        </>
      );

    case "rocket_space":
      return (
        <>
          <rect x="6" y="6" width="248" height="158" rx="8" {...S} />
          <CodeBadge x={26} y={26} code={3} dots={dots} />
          {/* Планета (4) и звезда (2) */}
          <circle cx="46" cy="116" r="22" {...S} />
          <CodeBadge x={46} y={116} code={4} dots={dots} />
          <polygon points="214,26 221,42 238,44 225,55 229,72 214,62 199,72 203,55 190,44 207,42" {...S} />
          <CodeBadge x={214} y={51} code={2} dots={dots} />
          {/* Пламък (4) */}
          <polygon points="114,130 130,158 146,130" {...S} />
          <CodeBadge x={130} y={142} code={4} dots={dots} />
          {/* Странични крила (1) */}
          <polygon points="104,96 76,128 104,124" {...S} />
          <CodeBadge x={94} y={116} code={1} dots={dots} />
          <polygon points="156,96 184,128 156,124" {...S} />
          <CodeBadge x={166} y={116} code={1} dots={dots} />
          {/* Тяло на ракетата (2) */}
          <rect x="104" y="48" width="52" height="82" rx="4" {...S} />
          <CodeBadge x={130} y={110} code={2} dots={dots} />
          {/* Нос (1) */}
          <polygon points="104,48 130,14 156,48" {...S} />
          <CodeBadge x={130} y={36} code={1} dots={dots} />
          {/* Илюминатор (3) */}
          <circle cx="130" cy="76" r="16" {...S} />
          <CodeBadge x={130} y={76} code={3} dots={dots} />
        </>
      );

    case "boat_sea":
      return (
        <>
          {/* Море (4) */}
          <path d="M6 122 Q40 112 72 122 T138 122 T204 122 T254 122 L254 164 L6 164 Z" {...S} />
          <CodeBadge x={44} y={144} code={4} dots={dots} />
          <CodeBadge x={214} y={144} code={4} dots={dots} />
          {/* Слънце (2) */}
          <circle cx="218" cy="34" r="20" {...S} />
          <CodeBadge x={218} y={34} code={2} dots={dots} />
          {/* Мачта и платна (1, 2) */}
          <line x1="126" y1="18" x2="126" y2="104" stroke={INK} strokeWidth={4} />
          <polygon points="124,22 64,96 124,96" {...S} />
          <CodeBadge x={104} y={74} code={1} dots={dots} />
          <polygon points="128,32 184,96 128,96" {...S} />
          <CodeBadge x={148} y={76} code={2} dots={dots} />
          {/* Корпус на корабчето (3) */}
          <polygon points="52,100 202,100 182,132 72,132" {...S} />
          <CodeBadge x={126} y={116} code={3} dots={dots} />
        </>
      );

    case "apple_tree":
      return (
        <>
          {/* Поляна (2) */}
          <path d="M6 138 Q130 126 254 138 L254 164 L6 164 Z" {...S} />
          <CodeBadge x={44} y={150} code={2} dots={dots} />
          {/* Слънце (4) */}
          <circle cx="220" cy="34" r="20" {...S} />
          <CodeBadge x={220} y={34} code={4} dots={dots} />
          {/* Ствол (3) */}
          <rect x="110" y="92" width="36" height="54" {...S} />
          <CodeBadge x={128} y={120} code={3} dots={dots} />
          {/* Корона (2) */}
          <path d="M64 96 C44 96 38 64 62 54 C64 26 102 14 128 24 C154 14 192 26 194 54 C218 64 212 96 192 96 Z" {...S} />
          <CodeBadge x={128} y={42} code={2} dots={dots} />
          {/* Ябълки (1) */}
          <circle cx="84" cy="70" r="14" {...S} />
          <CodeBadge x={84} y={70} code={1} dots={dots} />
          <circle cx="128" cy="76" r="14" {...S} />
          <CodeBadge x={128} y={76} code={1} dots={dots} />
          <circle cx="172" cy="70" r="14" {...S} />
          <CodeBadge x={172} y={70} code={1} dots={dots} />
        </>
      );

    case "snowman_winter":
      return (
        <>
          {/* Небе (3) */}
          <rect x="6" y="6" width="248" height="158" rx="8" {...S} />
          <CodeBadge x={26} y={26} code={3} dots={dots} />
          {/* Елха вдясно (2) */}
          <polygon points="204,34 164,132 244,132" {...S} />
          <CodeBadge x={204} y={96} code={2} dots={dots} />
          <rect x="194" y="132" width="20" height="24" {...S} />
          {/* Снежен човек */}
          <circle cx="96" cy="126" r="30" {...S} />
          <circle cx="96" cy="80" r="22" {...S} />
          <circle cx="96" cy="46" r="16" {...S} />
          {/* Шапка (1) */}
          <rect x="78" y="16" width="36" height="18" rx="3" {...S} />
          <CodeBadge x={96} y={25} code={1} dots={dots} />
          {/* Шал (1) */}
          <rect x="76" y="59" width="40" height="11" rx="4" {...S} />
          <CodeBadge x={96} y={64} code={1} dots={dots} />
          {/* Нос морков (4) */}
          <polygon points="96,44 128,49 96,53" {...S} />
          <CodeBadge x={118} y={36} code={4} dots={dots} />
          {/* Копчета (3) */}
          <circle cx="96" cy="84" r="6" {...S} />
          <circle cx="96" cy="122" r="7" {...S} />
          <CodeBadge x={96} y={122} code={3} dots={dots} />
        </>
      );

    case "train_track":
      return (
        <>
          {/* Комин (3) */}
          <rect x="44" y="34" width="22" height="32" {...S} />
          <CodeBadge x={55} y={50} code={3} dots={dots} />
          {/* Кабина (2) */}
          <rect x="114" y="42" width="58" height="72" rx="4" {...S} />
          <CodeBadge x={143} y={98} code={2} dots={dots} />
          <rect x="126" y="54" width="34" height="28" {...S} />
          <CodeBadge x={143} y={68} code={3} dots={dots} />
          {/* Котел (1) */}
          <rect x="34" y="66" width="80" height="48" rx="4" {...S} />
          <CodeBadge x={74} y={90} code={1} dots={dots} />
          {/* Вагон (4) */}
          <rect x="180" y="68" width="64" height="46" rx="4" {...S} />
          <CodeBadge x={212} y={91} code={4} dots={dots} />
          {/* Колела (3) */}
          <circle cx="58" cy="126" r="18" {...S} />
          <CodeBadge x={58} y={126} code={3} dots={dots} />
          <circle cx="136" cy="126" r="18" {...S} />
          <CodeBadge x={136} y={126} code={3} dots={dots} />
          <circle cx="212" cy="126" r="18" {...S} />
          <CodeBadge x={212} y={126} code={3} dots={dots} />
        </>
      );

    case "mushroom_forest":
      return (
        <>
          {/* Небе (4) */}
          <rect x="6" y="6" width="248" height="122" rx="8" {...S} />
          <CodeBadge x={28} y={26} code={4} dots={dots} />
          {/* Трева (3) */}
          <path d="M6 126 Q130 116 254 126 L254 164 L6 164 Z" {...S} />
          <CodeBadge x={48} y={146} code={3} dots={dots} />
          {/* Пънче (2) */}
          <path d="M104 92 L98 144 C98 152 162 152 162 144 L156 92 Z" {...S} />
          <CodeBadge x={130} y={124} code={2} dots={dots} />
          {/* Шапчица (1) */}
          <path d="M52 94 C52 30 92 16 130 16 C168 16 208 30 208 94 C174 102 86 102 52 94 Z" {...S} />
          <CodeBadge x={130} y={76} code={1} dots={dots} />
          {/* Точки по шапчицата (2) */}
          <circle cx="94" cy="54" r="15" {...S} />
          <CodeBadge x={94} y={54} code={2} dots={dots} />
          <circle cx="164" cy="52" r="15" {...S} />
          <CodeBadge x={164} y={52} code={2} dots={dots} />
        </>
      );

    case "castle_kingdom":
      return (
        <>
          {/* Небе (3) */}
          <rect x="6" y="6" width="248" height="122" rx="8" {...S} />
          <CodeBadge x={26} y={26} code={3} dots={dots} />
          {/* Слънце (2) */}
          <circle cx="222" cy="30" r="18" {...S} />
          <CodeBadge x={222} y={30} code={2} dots={dots} />
          {/* Поляна (4) */}
          <path d="M6 128 Q130 118 254 128 L254 164 L6 164 Z" {...S} />
          <CodeBadge x={40} y={146} code={4} dots={dots} />
          {/* Странични кули (2) и покриви (1) */}
          <rect x="54" y="64" width="38" height="72" {...S} />
          <CodeBadge x={73} y={102} code={2} dots={dots} />
          <polygon points="48,64 73,28 98,64" {...S} />
          <CodeBadge x={73} y={50} code={1} dots={dots} />
          <rect x="168" y="64" width="38" height="72" {...S} />
          <CodeBadge x={187} y={102} code={2} dots={dots} />
          <polygon points="162,64 187,28 212,64" {...S} />
          <CodeBadge x={187} y={50} code={1} dots={dots} />
          {/* Централна стена (2) и покрив (1) */}
          <rect x="92" y="52" width="76" height="84" {...S} />
          <CodeBadge x={130} y={76} code={2} dots={dots} />
          <polygon points="86,52 130,16 174,52" {...S} />
          <CodeBadge x={130} y={38} code={1} dots={dots} />
          {/* Аркова порта (1) */}
          <path d="M112 136 L112 102 C112 90 148 90 148 102 L148 136 Z" {...S} />
          <CodeBadge x={130} y={118} code={1} dots={dots} />
        </>
      );

    case "tractor_farm":
      return (
        <>
          {/* Небе (4) */}
          <rect x="6" y="6" width="248" height="122" rx="8" {...S} />
          <CodeBadge x={26} y={26} code={4} dots={dots} />
          {/* Слънце (2) */}
          <circle cx="222" cy="30" r="18" {...S} />
          <CodeBadge x={222} y={30} code={2} dots={dots} />
          {/* Поле (1) */}
          <path d="M6 126 Q130 118 254 126 L254 164 L6 164 Z" {...S} />
          <CodeBadge x={40} y={146} code={1} dots={dots} />
          {/* Кабина (3) и прозорец (4) */}
          <rect x="64" y="34" width="66" height="54" rx="4" {...S} />
          <rect x="74" y="42" width="46" height="32" rx="3" {...S} />
          <CodeBadge x={97} y={58} code={4} dots={dots} />
          {/* Корпус на трактора (3) */}
          <path d="M64 82 L196 82 C204 82 208 88 208 98 L208 118 L64 118 Z" {...S} />
          <CodeBadge x={154} y={100} code={3} dots={dots} />
          {/* Комин (3) */}
          <rect x="174" y="54" width="14" height="28" rx="2" {...S} />
          <CodeBadge x={181} y={68} code={3} dots={dots} />
          {/* Колела (2) */}
          <circle cx="88" cy="118" r="30" {...S} />
          <CodeBadge x={88} y={118} code={2} dots={dots} />
          <circle cx="184" cy="126" r="20" {...S} />
          <CodeBadge x={184} y={126} code={2} dots={dots} />
        </>
      );
  }
}

export function ColorCodeView({
  task,
  compact,
}: {
  task: Extract<WorksheetTask, { kind: "color_code" }>;
  compact?: boolean;
}) {
  const custom = task.customScene;
  const meta = custom ?? COLOR_CODE_SCENES[task.scene];
  return (
    <div className="space-y-4">
      <svg
        viewBox="0 0 260 170"
        className="mx-auto block h-auto w-full"
        style={{ maxHeight: compact ? "58mm" : "125mm" }}
        role="img"
        aria-label={`Сцена за оцветяване по код: ${meta.title}`}
      >
        {custom ? (
          <g strokeLinecap="round" strokeLinejoin="round">
            {custom.regions.map((r, i) => (
              <g key={i}>
                {renderSvgPrimitive(r.shape, `r-${i}`, "outline")}
                <CodeBadge x={r.lx} y={r.ly} code={r.code} dots={task.dots} />
              </g>
            ))}
          </g>
        ) : (
          <ColorCodeArt scene={task.scene} dots={task.dots} />
        )}
      </svg>
      <div className="flex flex-wrap items-center justify-center gap-3 rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2.5">
        {meta.legend.map((item) => (
          <div key={item.code} className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-bold">
            {task.dots ? (
              <span className="flex items-center gap-0.5" aria-label={`${item.code} точки`}>
                {Array.from({ length: item.code }, (_, i) => (
                  <span key={i} className="inline-block h-2 w-2 rounded-full bg-slate-900" aria-hidden />
                ))}
              </span>
            ) : (
              <span className="grid h-6 w-6 place-items-center rounded-full border-2 border-slate-900 text-xs">{item.code}</span>
            )}
            <span>=</span>
            <span className="inline-block h-4 w-4 rounded-full border border-slate-500" style={{ backgroundColor: item.hex }} aria-hidden />
            <span className="capitalize">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── Изрежи и подреди по големина ───────────────────────── */

export function SizeOrderView({
  task,
  compact,
}: {
  task: Extract<WorksheetTask, { kind: "size_order" }>;
  compact?: boolean;
}) {
  const n = task.order.length;
  const label = task.customDrawing?.label ?? ILLUSTRATION_BY_ID[task.item].label;
  const scaleFor = (rank: number) => {
    const t = n <= 1 ? 1 : (rank - 1) / (n - 1);
    return 0.45 + t * 0.55;
  };
  return (
    <div className={compact ? "space-y-3" : "space-y-5"}>
      {/* Кутийки за залепване */}
      <div>
        <div className="mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-wide text-slate-600">
          <span>{task.direction === "asc" ? "Най-малко" : "Най-голямо"}</span>
          <span>─────────▶</span>
          <span>{task.direction === "asc" ? "Най-голямо" : "Най-малко"}</span>
        </div>
        <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {Array.from({ length: n }, (_, i) => (
            <div key={i} className={`flex flex-col items-center justify-end rounded-2xl border-2 border-slate-400 bg-white pb-2 ${compact ? "h-24" : "h-32"}`}>
              <span className="text-xs font-bold text-slate-400">{i + 1}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Пунктирана линия с ножичка */}
      <div className="flex items-center gap-2 text-slate-500" aria-hidden>
        <Scissors className="h-4 w-4 shrink-0" />
        <div className="h-0 flex-1 border-t-2 border-dashed border-slate-400" />
        <span className="text-[11px] font-semibold uppercase tracking-wide">Изрежи по пунктира</span>
        <div className="h-0 flex-1 border-t-2 border-dashed border-slate-400" />
      </div>

      {/* Картинки за изрязване в разбъркан ред */}
      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {task.order.map((rank, i) => {
          const scale = scaleFor(rank);
          const px = Math.round((compact ? 68 : 88) * scale);
          return (
            <div
              key={i}
              className={`grid place-items-center rounded-xl border-2 border-dashed border-slate-400 bg-white p-2 ${compact ? "h-24" : "h-32"}`}
            >
              <div style={{ width: px, height: px }}>
                {task.customDrawing ? (
                  <CustomDrawingSvg drawing={task.customDrawing} mode="outline" className="h-full w-full" label={`${label} — размер ${rank}`} />
                ) : (
                  <IllustrationSvg id={task.item} mode="outline" className="h-full w-full" label={`${label} — размер ${rank}`} />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────────────────── Геометрични фигури ───────────────────────── */

const GEO_LEGEND: { kind: GeoKind; label: string; colorName: string; hex: string }[] = [
  { kind: "circle", label: "Кръг", colorName: "червено", hex: "#ef4444" },
  { kind: "square", label: "Квадрат", colorName: "синьо", hex: "#38bdf8" },
  { kind: "triangle", label: "Триъгълник", colorName: "зелено", hex: "#22c55e" },
  { kind: "rect", label: "Правоъгълник", colorName: "жълто", hex: "#facc15" },
];

function GeoIcon({ kind, hex }: { kind: GeoKind; hex: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden>
      {kind === "circle" && <circle cx="12" cy="12" r="9" fill={hex} stroke={INK} strokeWidth={2} />}
      {kind === "square" && <rect x="4" y="4" width="16" height="16" fill={hex} stroke={INK} strokeWidth={2} />}
      {kind === "triangle" && <polygon points="12,3 21,20 3,20" fill={hex} stroke={INK} strokeWidth={2} />}
      {kind === "rect" && <rect x="2" y="6" width="20" height="12" fill={hex} stroke={INK} strokeWidth={2} />}
    </svg>
  );
}

export function ShapeFindView({
  task,
  compact,
}: {
  task: Extract<WorksheetTask, { kind: "shape_find" }>;
  compact?: boolean;
}) {
  const scene = SHAPE_FIND_SCENES[task.scene];
  const legend = task.includeRect ? GEO_LEGEND : GEO_LEGEND.filter((g) => g.kind !== "rect");

  return (
    <div className="space-y-3">
      <svg
        viewBox="0 0 260 154"
        className="mx-auto block h-auto w-full rounded-xl border border-slate-200 bg-white"
        style={{ maxHeight: compact ? "52mm" : "80mm" }}
        role="img"
        aria-label={`Геометрична рисунка: ${scene.title}`}
      >
        {scene.pieces.map((p, i) => {
          const stroke = p.kind === "rect" && !task.includeRect ? SOFT : INK;
          if (p.kind === "circle") {
            return <circle key={i} cx={p.x + p.w / 2} cy={p.y + p.h / 2} r={p.w / 2} fill="#ffffff" stroke={stroke} strokeWidth={2.4} />;
          }
          if (p.kind === "triangle") {
            return (
              <polygon
                key={i}
                points={`${p.x + p.w / 2},${p.y} ${p.x + p.w},${p.y + p.h} ${p.x},${p.y + p.h}`}
                fill="#ffffff"
                stroke={stroke}
                strokeWidth={2.4}
                strokeLinejoin="round"
              />
            );
          }
          return <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} fill="#ffffff" stroke={stroke} strokeWidth={2.4} />;
        })}
      </svg>

      <div className="flex flex-wrap items-center justify-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2">
        {legend.map((g) => (
          <div key={g.kind} className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold">
            <GeoIcon kind={g.kind} hex={g.hex} />
            <span>
              {g.label} <span className="font-normal text-slate-600">({g.colorName})</span>
            </span>
            {task.countBox && <span className="ml-1 inline-block h-7 w-7 rounded-lg border-2 border-slate-400 bg-white" aria-label="място за брой" />}
          </div>
        ))}
      </div>
    </div>
  );
}
