import { ILLUSTRATION_BY_ID, type IllustrationId } from "@/services/printables/illustrations";

export type IllustrationMode = "color" | "outline" | "silhouette";

/**
 * 32 оригинални векторни илюстрации за детската градина:
 * - color: цветни за нагледни карти, табла и сутрешен кръг
 * - outline: едър контур на бял фон — готови картинки за оцветяване (А4)
 * - silhouette: плътна черна сянка — за „Намери сянката“
 */
export function IllustrationSvg({
  id,
  mode = "color",
  className = "h-24 w-24",
  decorative = false,
  label,
}: {
  id: IllustrationId;
  mode?: IllustrationMode;
  className?: string;
  decorative?: boolean;
  label?: string;
}) {
  const out = mode === "outline";
  const sil = mode === "silhouette";
  const ink = sil ? "#0f172a" : out ? "#0f172a" : "#1e293b";
  const sw = sil ? 2.5 : out ? 3.2 : 2.6;
  const f = (color: string) => (sil ? "#0f172a" : out ? "#ffffff" : color);
  const eye = "#0f172a";
  const meta = ILLUSTRATION_BY_ID[id];
  const ariaProps = decorative
    ? { "aria-hidden": true as const }
    : { role: "img" as const, "aria-label": label ?? (sil ? `Сянка на ${meta.label.toLowerCase()}` : meta.label) };

  return (
    <svg
      viewBox="0 0 120 120"
      className={`print-illustration ${className}`}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...ariaProps}
    >
      {renderArt(id, { f, ink, sw, out, sil, eye })}
    </svg>
  );
}

type Ctx = {
  f: (color: string) => string;
  ink: string;
  sw: number;
  out: boolean;
  sil: boolean;
  eye: string;
};

function renderArt(id: IllustrationId, { f, ink, sw, out, sil, eye }: Ctx) {
  switch (id) {
    case "apple":
      return (
        <>
          <path d="M60 32 C60 20 65 14 70 12" stroke={ink} strokeWidth={sw + 1.2} />
          <path d="M62 24 C74 14 90 16 90 28 C78 32 68 30 62 24 Z" fill={f("#65a30d")} stroke={ink} strokeWidth={sw} />
          <path
            d="M60 36 C45 26 20 34 20 62 C20 90 38 106 52 104 C56 103 58 101 60 101 C62 101 64 103 68 104 C82 106 100 90 100 62 C100 34 75 26 60 36 Z"
            fill={f("#ef4444")}
            stroke={ink}
            strokeWidth={sw}
          />
          {!sil && <path d="M34 52 C32 60 33 70 38 78" stroke={out ? "#94a3b8" : "#fecaca"} strokeWidth={3} />}
        </>
      );

    case "mushroom":
      return (
        <>
          <path d="M44 62 L40 96 C40 102 48 106 60 106 C72 106 80 102 80 96 L76 62 Z" fill={f("#fef3c7")} stroke={ink} strokeWidth={sw} />
          <path d="M16 66 C16 30 36 16 60 16 C84 16 104 30 104 66 C86 72 34 72 16 66 Z" fill={f("#dc2626")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <circle cx="42" cy="40" r="8" fill="#ffffff" stroke={ink} strokeWidth={sw - 0.4} />
              <circle cx="76" cy="36" r="7" fill="#ffffff" stroke={ink} strokeWidth={sw - 0.4} />
              <circle cx="60" cy="52" r="6" fill="#ffffff" stroke={ink} strokeWidth={sw - 0.4} />
              <circle cx="29" cy="54" r="5" fill="#ffffff" stroke={ink} strokeWidth={sw - 0.4} />
              <circle cx="89" cy="54" r="5" fill="#ffffff" stroke={ink} strokeWidth={sw - 0.4} />
              <path d="M24 106 Q32 94 38 106 M82 106 Q88 94 96 106" stroke={ink} strokeWidth={sw - 0.4} />
            </>
          )}
        </>
      );

    case "leaf":
      return (
        <>
          <path
            d="M60 12 L72 34 L94 26 L84 50 L106 60 L82 72 L90 90 L66 84 L60 94 L54 84 L30 90 L38 72 L14 60 L36 50 L26 26 L48 34 Z"
            fill={f("#f97316")}
            stroke={ink}
            strokeWidth={sw}
          />
          <path d="M60 94 L60 110" stroke={ink} strokeWidth={sw + 1} />
          {!sil && (
            <>
              <path d="M60 28 L60 88" stroke={ink} strokeWidth={2.2} />
              <path d="M60 56 L84 48 M60 56 L36 48 M60 72 L80 74 M60 72 L40 74" stroke={ink} strokeWidth={2} />
            </>
          )}
        </>
      );

    case "snowman":
      return (
        <>
          <circle cx="60" cy="86" r="24" fill={f("#f8fafc")} stroke={ink} strokeWidth={sw} />
          <circle cx="60" cy="54" r="17" fill={f("#f8fafc")} stroke={ink} strokeWidth={sw} />
          <circle cx="60" cy="30" r="12" fill={f("#f8fafc")} stroke={ink} strokeWidth={sw} />
          <path d="M44 22 L76 22 L72 10 L48 10 Z" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
          <line x1="38" y1="22" x2="82" y2="22" stroke={ink} strokeWidth={sw + 0.5} />
          <path d="M43 54 L20 44 M77 54 L100 44" stroke={ink} strokeWidth={sw} />
          <path d="M46 41 Q60 47 74 41 L74 47 Q60 53 46 47 Z" fill={f("#ef4444")} stroke={ink} strokeWidth={sw - 0.4} />
          <path d="M66 44 L73 61 L65 62 L61 46 Z" fill={f("#ef4444")} stroke={ink} strokeWidth={sw - 0.4} />
          {!sil && (
            <>
              <circle cx="55" cy="27" r="2" fill={eye} />
              <circle cx="65" cy="27" r="2" fill={eye} />
              <polygon points="60,30 74,33 60,35" fill={f("#f97316")} stroke={ink} strokeWidth={1.8} />
              <circle cx="60" cy="56" r="2.4" fill={eye} />
              <circle cx="60" cy="64" r="2.4" fill={eye} />
              <circle cx="60" cy="82" r="2.6" fill={eye} />
            </>
          )}
        </>
      );

    case "pine_tree":
      return (
        <>
          <rect x="51" y="92" width="18" height="18" rx="2" fill={f("#92400e")} stroke={ink} strokeWidth={sw} />
          <polygon points="60,44 20,94 100,94" fill={f("#16a34a")} stroke={ink} strokeWidth={sw} />
          <polygon points="60,28 28,68 92,68" fill={f("#22c55e")} stroke={ink} strokeWidth={sw} />
          <polygon points="60,16 38,46 82,46" fill={f("#4ade80")} stroke={ink} strokeWidth={sw} />
          <polygon points="60,6 63,13 71,13 65,18 67,25 60,21 53,25 55,18 49,13 57,13" fill={f("#facc15")} stroke={ink} strokeWidth={2} />
          {!sil && (
            <>
              <circle cx="52" cy="56" r="4.5" fill={f("#ef4444")} stroke={ink} strokeWidth={2} />
              <circle cx="71" cy="60" r="4.5" fill={f("#facc15")} stroke={ink} strokeWidth={2} />
              <circle cx="44" cy="82" r="4.5" fill={f("#38bdf8")} stroke={ink} strokeWidth={2} />
              <circle cx="64" cy="80" r="4.5" fill={f("#f43f5e")} stroke={ink} strokeWidth={2} />
              <circle cx="80" cy="85" r="4.5" fill={f("#facc15")} stroke={ink} strokeWidth={2} />
            </>
          )}
        </>
      );

    case "tulip":
      return (
        <>
          <path d="M60 64 L60 108" stroke={ink} strokeWidth={sw + 1} />
          <path d="M60 102 C36 96 28 78 32 68 C46 72 56 84 60 98 Z" fill={f("#65a30d")} stroke={ink} strokeWidth={sw} />
          <path d="M60 102 C84 96 92 78 88 68 C74 72 64 84 60 98 Z" fill={f("#65a30d")} stroke={ink} strokeWidth={sw} />
          <path
            d="M34 32 C34 56 46 66 60 66 C74 66 86 56 86 32 L74 42 L60 18 L46 42 Z"
            fill={f("#f43f5e")}
            stroke={ink}
            strokeWidth={sw}
          />
          {!sil && <path d="M46 42 C48 56 54 64 60 66 M74 42 C72 56 66 64 60 66" stroke={ink} strokeWidth={2} />}
        </>
      );

    case "sun":
      return (
        <>
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const r1 = 36;
            const r2 = idx % 2 === 0 ? 52 : 45;
            return (
              <line
                key={deg}
                x1={60 + Math.cos(rad) * r1}
                y1={60 + Math.sin(rad) * r1}
                x2={60 + Math.cos(rad) * r2}
                y2={60 + Math.sin(rad) * r2}
                stroke={sil ? ink : out ? ink : "#f59e0b"}
                strokeWidth={sw + 1.4}
              />
            );
          })}
          <circle cx="60" cy="60" r="29" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <circle cx="50" cy="54" r="3" fill={eye} />
              <circle cx="70" cy="54" r="3" fill={eye} />
              <path d="M48 68 Q60 79 72 68" stroke={ink} strokeWidth={2.8} />
            </>
          )}
        </>
      );

    case "rainbow":
      return (
        <>
          <path d="M18 82 A42 42 0 0 1 102 82" stroke={sil ? ink : out ? ink : "#ef4444"} strokeWidth={sil ? 24 : 11} />
          {!sil && (
            <>
              <path d="M18 82 A42 42 0 0 1 102 82" stroke={out ? "#ffffff" : "#ef4444"} strokeWidth={7} />
              <path d="M27 82 A33 33 0 0 1 93 82" stroke={out ? ink : "#facc15"} strokeWidth={11} />
              {out && <path d="M27 82 A33 33 0 0 1 93 82" stroke="#ffffff" strokeWidth={7} />}
              <path d="M36 82 A24 24 0 0 1 84 82" stroke={out ? ink : "#22c55e"} strokeWidth={11} />
              {out && <path d="M36 82 A24 24 0 0 1 84 82" stroke="#ffffff" strokeWidth={7} />}
              <path d="M45 82 A15 15 0 0 1 75 82" stroke={out ? ink : "#38bdf8"} strokeWidth={10} />
              {out && <path d="M45 82 A15 15 0 0 1 75 82" stroke="#ffffff" strokeWidth={6} />}
            </>
          )}
          <path d="M12 88 C12 78 22 74 28 78 C34 72 46 76 46 86 C46 94 40 96 32 96 L18 96 C14 96 12 92 12 88 Z" fill={f("#f8fafc")} stroke={ink} strokeWidth={sw} />
          <path d="M74 88 C74 78 84 74 90 78 C96 72 108 76 108 86 C108 94 102 96 94 96 L80 96 C76 96 74 92 74 88 Z" fill={f("#f8fafc")} stroke={ink} strokeWidth={sw} />
        </>
      );

    case "umbrella":
      return (
        <>
          <path d="M60 16 L60 94 C60 104 46 104 46 94" stroke={ink} strokeWidth={sw + 1} />
          <path
            d="M16 62 C16 32 36 22 60 22 C84 22 104 32 104 62 Q92 52 82 62 Q71 52 60 62 Q49 52 38 62 Q27 52 16 62 Z"
            fill={f("#38bdf8")}
            stroke={ink}
            strokeWidth={sw}
          />
          {!sil && (
            <>
              <path d="M60 22 C48 34 42 46 38 62 M60 22 C72 34 78 46 82 62" stroke={ink} strokeWidth={2.2} />
              <path d="M24 82 Q24 90 28 90 Q32 90 32 82 Q28 76 24 82 Z" fill={f("#0ea5e9")} stroke={ink} strokeWidth={2} />
              <path d="M88 80 Q88 88 92 88 Q96 88 96 80 Q92 74 88 80 Z" fill={f("#0ea5e9")} stroke={ink} strokeWidth={2} />
              <path d="M76 96 Q76 104 80 104 Q84 104 84 96 Q80 90 76 96 Z" fill={f("#0ea5e9")} stroke={ink} strokeWidth={2} />
            </>
          )}
        </>
      );

    case "hedgehog":
      return (
        <>
          {/* Бодли — без ябълка на гърба */}
          <path
            d="M22 76 L14 64 L24 56 L18 44 L32 42 L32 28 L46 34 L54 22 L64 32 L76 24 L80 38 L92 38 L86 52 C88 68 80 86 58 88 L26 88 Z"
            fill={f("#92400e")}
            stroke={ink}
            strokeWidth={sw}
          />
          <path d="M62 56 C78 52 96 60 106 72 C98 84 82 88 62 88 C58 76 58 64 62 56 Z" fill={f("#fde68a")} stroke={ink} strokeWidth={sw} />
          <ellipse cx="40" cy="90" rx="8" ry="5" fill={f("#d97706")} stroke={ink} strokeWidth={sw} />
          <ellipse cx="72" cy="90" rx="8" ry="5" fill={f("#d97706")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <circle cx="105" cy="72" r="4.5" fill={eye} />
              <circle cx="82" cy="67" r="3" fill={eye} />
              <circle cx="67" cy="60" r="5" fill={f("#fde68a")} stroke={ink} strokeWidth={2} />
              <path d="M84 78 Q91 81 96 77" stroke={ink} strokeWidth={2.2} />
            </>
          )}
        </>
      );

    case "bunny":
      return (
        <>
          <ellipse cx="46" cy="30" rx="9" ry="22" transform="rotate(-8 46 30)" fill={f("#f1f5f9")} stroke={ink} strokeWidth={sw} />
          <ellipse cx="74" cy="30" rx="9" ry="22" transform="rotate(8 74 30)" fill={f("#f1f5f9")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <ellipse cx="46" cy="30" rx="4.5" ry="14" transform="rotate(-8 46 30)" fill={f("#fbcfe8")} stroke={ink} strokeWidth={1.6} />
              <ellipse cx="74" cy="30" rx="4.5" ry="14" transform="rotate(8 74 30)" fill={f("#fbcfe8")} stroke={ink} strokeWidth={1.6} />
            </>
          )}
          <ellipse cx="60" cy="90" rx="22" ry="18" fill={f("#f1f5f9")} stroke={ink} strokeWidth={sw} />
          <circle cx="60" cy="60" r="22" fill={f("#f1f5f9")} stroke={ink} strokeWidth={sw} />
          <circle cx="85" cy="94" r="7" fill={f("#ffffff")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <circle cx="51" cy="57" r="3" fill={eye} />
              <circle cx="69" cy="57" r="3" fill={eye} />
              <ellipse cx="60" cy="64" rx="4" ry="3" fill={f("#f472b6")} stroke={ink} strokeWidth={1.8} />
              <path d="M54 71 Q60 75 66 71" stroke={ink} strokeWidth={2.2} />
              <path d="M36 62 L46 64 M36 68 L46 67 M74 64 L84 62 M74 67 L84 68" stroke={ink} strokeWidth={1.8} />
            </>
          )}
        </>
      );

    case "cat":
      return (
        <>
          <path d="M84 96 C104 96 106 72 94 64" stroke={ink} strokeWidth={sw + 2.2} />
          <ellipse cx="58" cy="86" rx="22" ry="20" fill={f("#fb923c")} stroke={ink} strokeWidth={sw} />
          <polygon points="36,46 34,20 54,36" fill={f("#fb923c")} stroke={ink} strokeWidth={sw} />
          <polygon points="80,46 82,20 62,36" fill={f("#fb923c")} stroke={ink} strokeWidth={sw} />
          <circle cx="58" cy="52" r="22" fill={f("#fb923c")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <circle cx="50" cy="49" r="3" fill={eye} />
              <circle cx="66" cy="49" r="3" fill={eye} />
              <polygon points="58,54 54,59 62,59" fill={f("#fda4af")} stroke={ink} strokeWidth={1.8} />
              <path d="M51 64 Q58 68 65 64" stroke={ink} strokeWidth={2.2} />
              <path d="M30 53 L43 55 M30 60 L43 59 M73 55 L86 53 M73 59 L86 60" stroke={ink} strokeWidth={1.8} />
            </>
          )}
        </>
      );

    case "dog":
      return (
        <>
          <path d="M82 90 Q100 80 96 68" stroke={ink} strokeWidth={sw + 2} />
          <ellipse cx="58" cy="86" rx="22" ry="19" fill={f("#d97706")} stroke={ink} strokeWidth={sw} />
          <ellipse cx="32" cy="56" rx="10" ry="20" transform="rotate(14 32 56)" fill={f("#92400e")} stroke={ink} strokeWidth={sw} />
          <ellipse cx="84" cy="56" rx="10" ry="20" transform="rotate(-14 84 56)" fill={f("#92400e")} stroke={ink} strokeWidth={sw} />
          <circle cx="58" cy="48" r="22" fill={f("#f59e0b")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <ellipse cx="58" cy="56" rx="11" ry="9" fill={f("#fef3c7")} stroke={ink} strokeWidth={2} />
              <circle cx="49" cy="43" r="3" fill={eye} />
              <circle cx="67" cy="43" r="3" fill={eye} />
              <ellipse cx="58" cy="53" rx="4.5" ry="3.5" fill={eye} />
              <path d="M52 61 Q58 65 64 61" stroke={ink} strokeWidth={2.2} />
              <rect x="44" y="68" width="28" height="6" rx="3" fill={f("#ef4444")} stroke={ink} strokeWidth={2} />
            </>
          )}
        </>
      );

    case "bear":
      return (
        <>
          <circle cx="36" cy="30" r="11" fill={f("#b45309")} stroke={ink} strokeWidth={sw} />
          <circle cx="84" cy="30" r="11" fill={f("#b45309")} stroke={ink} strokeWidth={sw} />
          <ellipse cx="60" cy="86" rx="26" ry="22" fill={f("#b45309")} stroke={ink} strokeWidth={sw} />
          <circle cx="60" cy="48" r="24" fill={f("#b45309")} stroke={ink} strokeWidth={sw} />
          <ellipse cx="38" cy="96" rx="10" ry="8" fill={f("#d97706")} stroke={ink} strokeWidth={sw} />
          <ellipse cx="82" cy="96" rx="10" ry="8" fill={f("#d97706")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <circle cx="36" cy="30" r="5" fill={f("#fde68a")} stroke={ink} strokeWidth={1.8} />
              <circle cx="84" cy="30" r="5" fill={f("#fde68a")} stroke={ink} strokeWidth={1.8} />
              <ellipse cx="60" cy="86" rx="14" ry="12" fill={f("#fde68a")} stroke={ink} strokeWidth={2} />
              <ellipse cx="60" cy="56" rx="11" ry="8.5" fill={f("#fde68a")} stroke={ink} strokeWidth={2} />
              <circle cx="50" cy="44" r="3" fill={eye} />
              <circle cx="70" cy="44" r="3" fill={eye} />
              <ellipse cx="60" cy="53" rx="4.5" ry="3.2" fill={eye} />
              <path d="M54 61 Q60 65 66 61" stroke={ink} strokeWidth={2} />
            </>
          )}
        </>
      );

    case "owl":
      return (
        <>
          <path d="M36 32 L30 16 L48 26 L72 26 L90 16 L84 32 C94 46 96 72 86 92 C78 102 42 102 34 92 C24 72 26 46 36 32 Z" fill={f("#a16207")} stroke={ink} strokeWidth={sw} />
          <path d="M44 102 L40 109 M48 102 L48 109 M72 102 L72 109 M76 102 L80 109" stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <ellipse cx="60" cy="78" rx="18" ry="18" fill={f("#fef3c7")} stroke={ink} strokeWidth={2.2} />
              <circle cx="47" cy="46" r="12" fill="#ffffff" stroke={ink} strokeWidth={sw - 0.3} />
              <circle cx="73" cy="46" r="12" fill="#ffffff" stroke={ink} strokeWidth={sw - 0.3} />
              <circle cx="48" cy="46" r="5" fill={eye} />
              <circle cx="72" cy="46" r="5" fill={eye} />
              <polygon points="60,52 54,62 66,62" fill={f("#f97316")} stroke={ink} strokeWidth={2} />
              <path d="M48 75 Q52 79 56 75 M64 75 Q68 79 72 75 M56 84 Q60 88 64 84" stroke={ink} strokeWidth={2} />
            </>
          )}
        </>
      );

    case "butterfly":
      return (
        <>
          <path d="M56 54 C36 22 10 24 14 52 C16 68 38 72 56 64 Z" fill={f("#f472b6")} stroke={ink} strokeWidth={sw} />
          <path d="M64 54 C84 22 110 24 106 52 C104 68 82 72 64 64 Z" fill={f("#f472b6")} stroke={ink} strokeWidth={sw} />
          <path d="M56 64 C32 68 18 88 30 98 C42 106 56 90 56 76 Z" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
          <path d="M64 64 C88 68 102 88 90 98 C78 106 64 90 64 76 Z" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
          <ellipse cx="60" cy="64" rx="6" ry="26" fill={f("#475569")} stroke={ink} strokeWidth={sw} />
          <path d="M56 38 C52 24 44 20 40 24 M64 38 C68 24 76 20 80 24" stroke={ink} strokeWidth={sw - 0.2} />
          {!sil && (
            <>
              <circle cx="32" cy="48" r="8" fill={f("#fef08a")} stroke={ink} strokeWidth={2} />
              <circle cx="88" cy="48" r="8" fill={f("#fef08a")} stroke={ink} strokeWidth={2} />
              <circle cx="38" cy="84" r="5" fill={f("#fbcfe8")} stroke={ink} strokeWidth={2} />
              <circle cx="82" cy="84" r="5" fill={f("#fbcfe8")} stroke={ink} strokeWidth={2} />
            </>
          )}
        </>
      );

    case "ladybug":
      return (
        <>
          <path d="M30 56 L18 50 M28 72 L16 74 M34 88 L22 96 M90 56 L102 50 M92 72 L104 74 M86 88 L98 96" stroke={ink} strokeWidth={sw} />
          <circle cx="60" cy="36" r="16" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
          <path d="M52 22 L44 12 M68 22 L76 12" stroke={ink} strokeWidth={sw} />
          <ellipse cx="60" cy="70" rx="30" ry="32" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <line x1="60" y1="38" x2="60" y2="102" stroke={ink} strokeWidth={sw} />
              <circle cx="44" cy="58" r="5.5" fill={out ? "#ffffff" : eye} stroke={ink} strokeWidth={2.2} />
              <circle cx="76" cy="58" r="5.5" fill={out ? "#ffffff" : eye} stroke={ink} strokeWidth={2.2} />
              <circle cx="42" cy="78" r="5.5" fill={out ? "#ffffff" : eye} stroke={ink} strokeWidth={2.2} />
              <circle cx="78" cy="78" r="5.5" fill={out ? "#ffffff" : eye} stroke={ink} strokeWidth={2.2} />
              <circle cx="54" cy="32" r="2.2" fill="#ffffff" />
              <circle cx="66" cy="32" r="2.2" fill="#ffffff" />
            </>
          )}
        </>
      );

    case "bee":
      return (
        <>
          <ellipse cx="52" cy="34" rx="12" ry="18" transform="rotate(-18 52 34)" fill={f("#e0f2fe")} stroke={ink} strokeWidth={sw} />
          <ellipse cx="72" cy="34" rx="12" ry="18" transform="rotate(18 72 34)" fill={f("#e0f2fe")} stroke={ink} strokeWidth={sw} />
          <polygon points="94,68 106,68 94,74" fill={ink} />
          <ellipse cx="60" cy="70" rx="34" ry="22" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
          <path d="M36 52 L28 38 M44 49 L42 36" stroke={ink} strokeWidth={sw - 0.3} />
          {!sil && (
            <>
              <path d="M54 49 L54 91 M68 49 L68 91 M81 53 L81 87" stroke={ink} strokeWidth={out ? 3.5 : 5} />
              <circle cx="38" cy="66" r="3" fill={eye} />
              <path d="M33 75 Q38 80 44 76" stroke={ink} strokeWidth={2.2} />
            </>
          )}
        </>
      );

    case "fish":
      return (
        <>
          <polygon points="82,60 108,36 102,60 108,84" fill={f("#38bdf8")} stroke={ink} strokeWidth={sw} />
          <path d="M46 38 Q62 22 72 40" fill={f("#0ea5e9")} stroke={ink} strokeWidth={sw} />
          <path d="M52 82 Q64 96 74 80" fill={f("#0ea5e9")} stroke={ink} strokeWidth={sw} />
          <ellipse cx="52" cy="60" rx="34" ry="24" fill={f("#38bdf8")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <circle cx="32" cy="54" r="4" fill="#ffffff" stroke={ink} strokeWidth={2} />
              <circle cx="31" cy="54" r="2" fill={eye} />
              <path d="M22 66 Q28 70 34 66" stroke={ink} strokeWidth={2.2} />
              <path d="M46 42 Q40 60 46 78" stroke={ink} strokeWidth={2.2} />
              <path d="M56 50 Q62 54 56 58 M66 56 Q72 60 66 64 M56 64 Q62 68 56 72" stroke={ink} strokeWidth={2} />
              <circle cx="14" cy="40" r="4" fill={f("#bae6fd")} stroke={ink} strokeWidth={2} />
              <circle cx="18" cy="26" r="2.8" fill={f("#bae6fd")} stroke={ink} strokeWidth={1.8} />
            </>
          )}
        </>
      );

    case "snail":
      return (
        <>
          <path d="M22 92 C24 80 44 82 68 82 C84 82 94 68 98 62 C104 62 106 72 102 84 C96 96 76 98 22 98 Z" fill={f("#fde68a")} stroke={ink} strokeWidth={sw} />
          <path d="M96 62 L92 44 M102 64 L106 46" stroke={ink} strokeWidth={sw - 0.3} />
          <circle cx="91" cy="42" r="3.5" fill={f("#ffffff")} stroke={ink} strokeWidth={2} />
          <circle cx="106" cy="44" r="3.5" fill={f("#ffffff")} stroke={ink} strokeWidth={2} />
          <circle cx="54" cy="62" r="26" fill={f("#fb923c")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <path d="M54 62 C54 54 64 54 64 62 C64 74 44 74 44 60 C44 44 70 44 72 62" stroke={ink} strokeWidth={2.6} />
          )}
        </>
      );

    case "turtle":
      return (
        <>
          <ellipse cx="96" cy="66" rx="13" ry="11" fill={f("#84cc16")} stroke={ink} strokeWidth={sw} />
          <rect x="34" y="80" width="14" height="16" rx="6" fill={f("#84cc16")} stroke={ink} strokeWidth={sw} />
          <rect x="66" y="80" width="14" height="16" rx="6" fill={f("#84cc16")} stroke={ink} strokeWidth={sw} />
          <polygon points="24,78 14,74 24,84" fill={f("#84cc16")} stroke={ink} strokeWidth={sw - 0.4} />
          <path d="M24 80 C24 44 42 34 58 34 C74 34 88 46 88 80 Z" fill={f("#16a34a")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <polygon points="56,46 68,54 64,68 48,68 44,54" fill={f("#4ade80")} stroke={ink} strokeWidth={2.2} />
              <line x1="24" y1="80" x2="88" y2="80" stroke={ink} strokeWidth={sw} />
              <circle cx="100" cy="63" r="2.5" fill={eye} />
              <path d="M96 71 Q102 74 106 70" stroke={ink} strokeWidth={2} />
            </>
          )}
        </>
      );

    case "house":
      return (
        <>
          <rect x="78" y="20" width="12" height="24" fill={f("#b45309")} stroke={ink} strokeWidth={sw} />
          <rect x="26" y="54" width="68" height="52" fill={f("#fef3c7")} stroke={ink} strokeWidth={sw} />
          <polygon points="14,56 60,16 106,56" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <rect x="52" y="72" width="18" height="34" rx="2" fill={f("#b45309")} stroke={ink} strokeWidth={sw - 0.3} />
              <circle cx="66" cy="90" r="2" fill={f("#facc15")} />
              <rect x="33" y="64" width="14" height="14" fill={f("#bae6fd")} stroke={ink} strokeWidth={2.2} />
              <line x1="40" y1="64" x2="40" y2="78" stroke={ink} strokeWidth={1.8} />
              <line x1="33" y1="71" x2="47" y2="71" stroke={ink} strokeWidth={1.8} />
              <rect x="75" y="64" width="14" height="14" fill={f("#bae6fd")} stroke={ink} strokeWidth={2.2} />
              <line x1="82" y1="64" x2="82" y2="78" stroke={ink} strokeWidth={1.8} />
              <line x1="75" y1="71" x2="89" y2="71" stroke={ink} strokeWidth={1.8} />
            </>
          )}
        </>
      );

    case "traffic_light":
      return (
        <>
          <rect x="55" y="88" width="10" height="22" fill={f("#64748b")} stroke={ink} strokeWidth={sw} />
          <rect x="42" y="106" width="36" height="6" rx="3" fill={f("#475569")} stroke={ink} strokeWidth={sw - 0.5} />
          <rect x="38" y="12" width="44" height="78" rx="14" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <circle cx="60" cy="30" r="10" fill={f("#ef4444")} stroke={ink} strokeWidth={2.4} />
              <circle cx="60" cy="52" r="10" fill={f("#facc15")} stroke={ink} strokeWidth={2.4} />
              <circle cx="60" cy="74" r="10" fill={f("#22c55e")} stroke={ink} strokeWidth={2.4} />
            </>
          )}
        </>
      );

    case "car":
      return (
        <>
          <path d="M16 78 L16 62 C16 56 22 52 30 52 L40 34 C44 28 50 26 60 26 L76 26 C84 26 90 32 94 44 L104 52 C108 56 108 64 108 78 Z" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
          <circle cx="36" cy="82" r="13" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
          <circle cx="86" cy="82" r="13" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <polygon points="44,34 62,34 62,52 34,52" fill={f("#bae6fd")} stroke={ink} strokeWidth={2.2} />
              <polygon points="68,34 82,34 90,52 68,52" fill={f("#bae6fd")} stroke={ink} strokeWidth={2.2} />
              <circle cx="36" cy="82" r="5.5" fill={f("#e2e8f0")} stroke={ink} strokeWidth={2} />
              <circle cx="86" cy="82" r="5.5" fill={f("#e2e8f0")} stroke={ink} strokeWidth={2} />
              <circle cx="102" cy="64" r="4" fill={f("#fde047")} stroke={ink} strokeWidth={1.8} />
            </>
          )}
        </>
      );

    case "train":
      return (
        <>
          <rect x="26" y="28" width="14" height="24" rx="2" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <circle cx="32" cy="18" r="6" fill={f("#e2e8f0")} stroke={ink} strokeWidth={2} />
              <circle cx="44" cy="14" r="5" fill={f("#e2e8f0")} stroke={ink} strokeWidth={2} />
            </>
          )}
          <rect x="64" y="34" width="36" height="48" rx="4" fill={f("#3b82f6")} stroke={ink} strokeWidth={sw} />
          <rect x="58" y="28" width="46" height="8" rx="3" fill={f("#1d4ed8")} stroke={ink} strokeWidth={sw} />
          <rect x="22" y="50" width="44" height="32" rx="4" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
          <polygon points="22,82 10,82 22,68" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
          <circle cx="34" cy="88" r="10" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
          <circle cx="58" cy="88" r="10" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
          <circle cx="86" cy="86" r="12" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <rect x="72" y="42" width="20" height="16" rx="2" fill={f("#bae6fd")} stroke={ink} strokeWidth={2.2} />
              <circle cx="34" cy="88" r="4" fill={f("#fde047")} stroke={ink} strokeWidth={1.8} />
              <circle cx="58" cy="88" r="4" fill={f("#fde047")} stroke={ink} strokeWidth={1.8} />
              <circle cx="86" cy="86" r="5" fill={f("#fde047")} stroke={ink} strokeWidth={1.8} />
            </>
          )}
        </>
      );

    case "boat":
      return (
        <>
          <line x1="58" y1="16" x2="58" y2="76" stroke={ink} strokeWidth={sw + 1} />
          <polygon points="58,20 22,70 58,70" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
          <polygon points="58,26 96,70 58,70" fill={f("#f43f5e")} stroke={ink} strokeWidth={sw} />
          <polygon points="58,14 74,19 58,24" fill={f("#38bdf8")} stroke={ink} strokeWidth={2} />
          <path d="M16 74 L104 74 L90 98 L30 98 Z" fill={f("#b45309")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <circle cx="44" cy="86" r="4.5" fill={f("#bae6fd")} stroke={ink} strokeWidth={2} />
              <circle cx="60" cy="86" r="4.5" fill={f("#bae6fd")} stroke={ink} strokeWidth={2} />
              <circle cx="76" cy="86" r="4.5" fill={f("#bae6fd")} stroke={ink} strokeWidth={2} />
              <path d="M14 106 Q26 100 38 106 T62 106 T86 106 T106 106" stroke={out ? ink : "#0ea5e9"} strokeWidth={sw} />
            </>
          )}
        </>
      );

    case "rocket":
      return (
        <>
          <path d="M40 70 L22 92 L40 88 Z" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
          <path d="M80 70 L98 92 L80 88 Z" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
          <path d="M50 92 Q60 112 70 92 Z" fill={f("#f97316")} stroke={ink} strokeWidth={sw} />
          <path d="M60 12 C42 28 38 54 42 90 L78 90 C82 54 78 28 60 12 Z" fill={f("#f8fafc")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <path d="M48 28 Q60 34 72 28" stroke={ink} strokeWidth={sw} />
              <circle cx="60" cy="52" r="11" fill={f("#38bdf8")} stroke={ink} strokeWidth={sw} />
              <rect x="46" y="76" width="28" height="7" fill={f("#ef4444")} stroke={ink} strokeWidth={2} />
            </>
          )}
        </>
      );

    case "martenitsa":
      return (
        <>
          {/* Извит усукан шнур */}
          <path d="M36 32 C36 12 84 12 84 32" stroke={sil ? ink : out ? ink : "#dc2626"} strokeWidth={sw + 2} />
          {!sil && !out && <path d="M36 32 C36 12 84 12 84 32" stroke="#ffffff" strokeWidth={3} strokeDasharray="5 5" />}
          {/* Пижо (бял) */}
          <circle cx="38" cy="46" r="12" fill={f("#ffffff")} stroke={ink} strokeWidth={sw} />
          <path d="M26 62 L50 62 L54 102 L42 102 L38 84 L34 102 L22 102 Z" fill={f("#ffffff")} stroke={ink} strokeWidth={sw} />
          {/* Пенда (червена) */}
          <circle cx="82" cy="46" r="12" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
          <path d="M70 62 L94 62 L102 102 L62 102 Z" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <circle cx="34" cy="44" r="2" fill={eye} />
              <circle cx="42" cy="44" r="2" fill={eye} />
              <path d="M34 51 Q38 54 42 51" stroke={ink} strokeWidth={1.8} />
              <circle cx="78" cy="44" r="2" fill={out ? eye : "#ffffff"} />
              <circle cx="86" cy="44" r="2" fill={out ? eye : "#ffffff"} />
              <path d="M78 51 Q82 54 86 51" stroke={out ? ink : "#ffffff"} strokeWidth={1.8} />
              <line x1="27" y1="68" x2="49" y2="68" stroke={out ? ink : "#dc2626"} strokeWidth={2.5} />
              <line x1="70" y1="68" x2="94" y2="68" stroke={out ? ink : "#ffffff"} strokeWidth={2.5} />
            </>
          )}
        </>
      );

    case "easter_egg":
      return (
        <>
          <path d="M60 12 C34 12 22 48 22 72 C22 96 38 108 60 108 C82 108 98 96 98 72 C98 48 86 12 60 12 Z" fill={f("#fef08a")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <path d="M31 44 L41 36 L51 44 L61 36 L71 44 L81 36 L89 44" stroke={out ? ink : "#ef4444"} strokeWidth={sw + 0.5} />
              <path d="M23 64 L97 64 M23 80 L97 80" stroke={out ? ink : "#22c55e"} strokeWidth={sw} />
              <circle cx="36" cy="72" r="4.5" fill={f("#f43f5e")} stroke={ink} strokeWidth={2} />
              <circle cx="52" cy="72" r="4.5" fill={f("#38bdf8")} stroke={ink} strokeWidth={2} />
              <circle cx="68" cy="72" r="4.5" fill={f("#f43f5e")} stroke={ink} strokeWidth={2} />
              <circle cx="84" cy="72" r="4.5" fill={f("#38bdf8")} stroke={ink} strokeWidth={2} />
              <path d="M36 94 Q48 88 60 94 T84 94" stroke={out ? ink : "#a855f7"} strokeWidth={sw} />
            </>
          )}
        </>
      );

    case "cake":
      return (
        <>
          <rect x="20" y="68" width="80" height="36" rx="6" fill={f("#fde68a")} stroke={ink} strokeWidth={sw} />
          <rect x="32" y="42" width="56" height="26" rx="5" fill={f("#fbcfe8")} stroke={ink} strokeWidth={sw} />
          <rect x="44" y="24" width="6" height="18" fill={f("#38bdf8")} stroke={ink} strokeWidth={2.2} />
          <rect x="57" y="20" width="6" height="22" fill={f("#4ade80")} stroke={ink} strokeWidth={2.2} />
          <rect x="70" y="24" width="6" height="18" fill={f("#facc15")} stroke={ink} strokeWidth={2.2} />
          <path d="M47 12 Q51 18 47 22 Q43 18 47 12 Z" fill={f("#f97316")} stroke={ink} strokeWidth={1.8} />
          <path d="M60 8 Q64 14 60 18 Q56 14 60 8 Z" fill={f("#f97316")} stroke={ink} strokeWidth={1.8} />
          <path d="M73 12 Q77 18 73 22 Q69 18 73 12 Z" fill={f("#f97316")} stroke={ink} strokeWidth={1.8} />
          {!sil && (
            <>
              <path d="M20 76 Q30 84 40 76 T60 76 T80 76 T100 76" stroke={out ? ink : "#f43f5e"} strokeWidth={sw} />
              <circle cx="38" cy="92" r="4" fill={f("#f43f5e")} stroke={ink} strokeWidth={1.8} />
              <circle cx="60" cy="92" r="4" fill={f("#38bdf8")} stroke={ink} strokeWidth={1.8} />
              <circle cx="82" cy="92" r="4" fill={f("#f43f5e")} stroke={ink} strokeWidth={1.8} />
            </>
          )}
        </>
      );

    case "star":
      return (
        <>
          <polygon
            points="60,12 73,42 106,45 81,67 89,100 60,82 31,100 39,67 14,45 47,42"
            fill={f("#facc15")}
            stroke={ink}
            strokeWidth={sw}
          />
          {!sil && (
            <>
              <circle cx="51" cy="56" r="3" fill={eye} />
              <circle cx="69" cy="56" r="3" fill={eye} />
              <path d="M51 67 Q60 75 69 67" stroke={ink} strokeWidth={2.5} />
            </>
          )}
        </>
      );

    case "ball":
      return (
        <>
          <circle cx="60" cy="60" r="44" fill={f("#ffffff")} stroke={ink} strokeWidth={sw} />
          {!sil && (
            <>
              <path d="M60 16 C40 34 40 86 60 104" stroke={ink} strokeWidth={sw} />
              <path d="M60 16 C80 34 80 86 60 104" stroke={ink} strokeWidth={sw} />
              <path d="M16 60 C34 48 86 48 104 60" stroke={ink} strokeWidth={sw} />
              {!out && (
                <>
                  <path d="M60 16 C40 34 40 52 46 54 C54 52 66 52 74 54 C80 52 80 34 60 16 Z" fill="#ef4444" opacity={0.85} />
                  <path d="M16 60 A44 44 0 0 0 60 104 C44 88 42 70 46 54 C32 54 22 57 16 60 Z" fill="#38bdf8" opacity={0.85} />
                  <path d="M104 60 A44 44 0 0 1 60 104 C76 88 78 70 74 54 C88 54 98 57 104 60 Z" fill="#facc15" opacity={0.9} />
                </>
              )}
              <circle cx="60" cy="60" r="44" fill="none" stroke={ink} strokeWidth={sw} />
            </>
          )}
        </>
      );
  }
}
