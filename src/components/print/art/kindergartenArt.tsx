import type { ArtRenderer } from "./types";

export const KINDERGARTEN_ART = {
  martenitsa: ({ f, ink, sw, out, sil, eye }) => (
    <>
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
  ),

  easter_egg: ({ f, ink, sw, out, sil }) => (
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
  ),

  cake: ({ f, ink, sw, out, sil }) => (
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
  ),

  star: ({ f, ink, sw, sil, eye }) => (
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
  ),

  ball: ({ f, ink, sw, out, sil }) => (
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
  ),

  backpack: ({ f, ink, sw, sil }) => (
    <>
      {/* Дръжка отгоре */}
      <path d="M46 28 C46 14 74 14 74 28" stroke={ink} strokeWidth={sw + 1} fill="none" />
      {/* Странични джобове */}
      <rect x="18" y="64" width="12" height="28" rx="5" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      <rect x="90" y="64" width="12" height="28" rx="5" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      {/* Основно тяло */}
      <path d="M28 52 C28 30 42 24 60 24 C78 24 92 30 92 52 L92 96 C92 102 86 104 78 104 L42 104 C34 104 28 102 28 96 Z" fill={f("#3b82f6")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <rect x="38" y="64" width="44" height="30" rx="7" fill={f("#ef4444")} stroke={ink} strokeWidth={2.4} />
          <line x1="42" y1="74" x2="78" y2="74" stroke={ink} strokeWidth={2.2} />
          <circle cx="60" cy="46" r="7" fill={f("#facc15")} stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  pencil: ({ f, ink, sw, sil }) => (
    <>
      <g transform="rotate(-38 60 60)">
        {/* Гумичка и метален пръстен */}
        <rect x="46" y="14" width="28" height="14" rx="5" fill={f("#f472b6")} stroke={ink} strokeWidth={sw} />
        <rect x="46" y="26" width="28" height="10" fill={f("#cbd5e1")} stroke={ink} strokeWidth={sw} />
        {/* Корпус */}
        <rect x="46" y="36" width="28" height="50" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
        {/* Подострен връх */}
        <polygon points="46,86 74,86 60,110" fill={f("#fde68a")} stroke={ink} strokeWidth={sw} />
        {!sil && (
          <>
            <polygon points="55,100 65,100 60,110" fill={ink} />
            <line x1="55" y1="36" x2="55" y2="86" stroke={ink} strokeWidth={2} />
            <line x1="65" y1="36" x2="65" y2="86" stroke={ink} strokeWidth={2} />
          </>
        )}
      </g>
    </>
  ),

  book: ({ f, ink, sw, sil }) => (
    <>
      {/* Корица */}
      <path d="M12 36 L60 44 L108 36 L108 92 L60 100 L12 92 Z" fill={f("#3b82f6")} stroke={ink} strokeWidth={sw} />
      {/* Отворени страници */}
      <path d="M18 30 C34 26 48 32 60 40 C72 32 86 26 102 30 L102 86 C86 82 72 88 60 94 C48 88 34 82 18 86 Z" fill={f("#ffffff")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <line x1="60" y1="40" x2="60" y2="94" stroke={ink} strokeWidth={sw} />
          <path d="M26 44 L50 48 M26 56 L50 60 M26 68 L48 71" stroke={ink} strokeWidth={2.2} />
          <path d="M70 48 L94 44 M70 60 L94 56 M72 71 L94 68" stroke={ink} strokeWidth={2.2} />
          <polygon points="82,86 82,106 88,100 94,106 94,86" fill={f("#ef4444")} stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  scissors: ({ f, ink, sw, sil }) => (
    <>
      {/* Остриета със заоблени детски върхове, свързани към дръжките */}
      <path d="M46 72 L24 22 C22 17 29 14 35 20 L66 56 L54 74 Z" fill={f("#cbd5e1")} stroke={ink} strokeWidth={sw} />
      <path d="M74 72 L96 22 C98 17 91 14 85 20 L54 56 L66 74 Z" fill={f("#e2e8f0")} stroke={ink} strokeWidth={sw} />
      {/* Дръжки */}
      <circle cx="40" cy="84" r="16" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
      <circle cx="80" cy="84" r="16" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <circle cx="40" cy="84" r="7" fill="#ffffff" stroke={ink} strokeWidth={2.4} />
          <circle cx="80" cy="84" r="7" fill="#ffffff" stroke={ink} strokeWidth={2.4} />
          <circle cx="60" cy="54" r="4" fill={f("#facc15")} stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  paintbrush: ({ f, ink, sw, sil }) => (
    <>
      {/* Палитра */}
      <path
        d="M58 24 C32 24 14 44 16 68 C18 90 38 102 60 100 C74 98 80 90 78 82 C76 74 86 72 94 70 C104 68 106 54 100 42 C92 30 76 24 58 24 Z"
        fill={f("#fde68a")}
        stroke={ink}
        strokeWidth={sw}
      />
      {/* Четка отгоре */}
      <path d="M70 86 L104 20" stroke={ink} strokeWidth={sw + 2.5} />
      <path d="M98 22 C102 12 112 12 110 22 C108 28 100 28 98 22 Z" fill={f("#ef4444")} stroke={ink} strokeWidth={2.2} />
      {!sil && (
        <>
          <circle cx="42" cy="44" r="6.5" fill={f("#ef4444")} stroke={ink} strokeWidth={2} />
          <circle cx="62" cy="38" r="6.5" fill={f("#facc15")} stroke={ink} strokeWidth={2} />
          <circle cx="32" cy="64" r="6.5" fill={f("#38bdf8")} stroke={ink} strokeWidth={2} />
          <circle cx="46" cy="80" r="6.5" fill={f("#22c55e")} stroke={ink} strokeWidth={2} />
          <circle cx="66" cy="80" r="5" fill="#ffffff" stroke={ink} strokeWidth={2.2} />
        </>
      )}
    </>
  ),

  kite: ({ f, ink, sw, sil }) => (
    <>
      <path d="M60 80 C56 92 72 94 64 108" stroke={ink} strokeWidth={sw} fill="none" />
      <polygon points="60,12 96,46 60,84 24,46" fill={f("#f43f5e")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <polygon points="60,12 96,46 60,46" fill={f("#facc15")} stroke={ink} strokeWidth={2} />
          <polygon points="24,46 60,46 60,84" fill={f("#38bdf8")} stroke={ink} strokeWidth={2} />
          <line x1="60" y1="12" x2="60" y2="84" stroke={ink} strokeWidth={2.4} />
          <line x1="24" y1="46" x2="96" y2="46" stroke={ink} strokeWidth={2.4} />
          <polygon points="54,94 66,94 60,99" fill={f("#22c55e")} stroke={ink} strokeWidth={1.6} />
          <polygon points="60,102 72,102 66,107" fill={f("#facc15")} stroke={ink} strokeWidth={1.6} />
        </>
      )}
    </>
  ),

  balloon: ({ f, ink, sw, sil }) => (
    <>
      <path d="M60 82 C54 92 68 96 58 110" stroke={ink} strokeWidth={sw} fill="none" />
      <polygon points="55,82 65,82 60,76" fill={f("#ef4444")} stroke={ink} strokeWidth={sw - 0.5} />
      <path d="M60 14 C36 14 26 34 28 52 C30 68 46 78 60 78 C74 78 90 68 92 52 C94 34 84 14 60 14 Z" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <path d="M42 32 C38 40 38 48 42 54" stroke="#ffffff" strokeWidth={3.2} />
      )}
    </>
  ),

  gift: ({ f, ink, sw, sil }) => (
    <>
      {/* Панделка отгоре */}
      <path d="M60 36 C46 16 28 24 38 36 Z" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
      <path d="M60 36 C74 16 92 24 82 36 Z" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
      {/* Кутия и капак */}
      <rect x="24" y="50" width="72" height="54" rx="4" fill={f("#38bdf8")} stroke={ink} strokeWidth={sw} />
      <rect x="18" y="36" width="84" height="16" rx="4" fill={f("#0ea5e9")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <rect x="53" y="36" width="14" height="68" fill={f("#ef4444")} stroke={ink} strokeWidth={2.2} />
          <rect x="24" y="70" width="72" height="12" fill={f("#ef4444")} stroke={ink} strokeWidth={2.2} />
        </>
      )}
    </>
  ),

  crown: ({ f, ink, sw, sil }) => (
    <>
      <path d="M18 90 L14 40 L42 62 L60 28 L78 62 L106 40 L102 90 Z" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      <circle cx="14" cy="36" r="5" fill={f("#f43f5e")} stroke={ink} strokeWidth={2.2} />
      <circle cx="60" cy="24" r="6" fill={f("#38bdf8")} stroke={ink} strokeWidth={2.2} />
      <circle cx="106" cy="36" r="5" fill={f("#f43f5e")} stroke={ink} strokeWidth={2.2} />
      {!sil && (
        <>
          <rect x="18" y="78" width="84" height="12" rx="3" fill={f("#f59e0b")} stroke={ink} strokeWidth={2.2} />
          <circle cx="40" cy="70" r="4" fill={f("#22c55e")} stroke={ink} strokeWidth={1.8} />
          <circle cx="60" cy="64" r="5" fill={f("#ef4444")} stroke={ink} strokeWidth={1.8} />
          <circle cx="80" cy="70" r="4" fill={f("#22c55e")} stroke={ink} strokeWidth={1.8} />
        </>
      )}
    </>
  ),

  drum: ({ f, ink, sw, sil }) => (
    <>
      {/* Палки */}
      <line x1="26" y1="20" x2="66" y2="48" stroke={ink} strokeWidth={sw + 0.8} />
      <line x1="94" y1="20" x2="54" y2="48" stroke={ink} strokeWidth={sw + 0.8} />
      <circle cx="24" cy="18" r="4.5" fill={f("#d97706")} stroke={ink} strokeWidth={2} />
      <circle cx="96" cy="18" r="4.5" fill={f("#d97706")} stroke={ink} strokeWidth={2} />
      {/* Тяло на барабана */}
      <path d="M22 50 L22 90 C22 100 98 100 98 90 L98 50 Z" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="60" cy="50" rx="38" ry="11" fill={f("#fef3c7")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <path d="M24 58 L38 92 L52 60 L66 94 L80 60 L94 90" stroke={ink} strokeWidth={2.4} fill="none" />
      )}
    </>
  ),

  guitar: ({ f, ink, sw, sil }) => (
    <>
      <g transform="rotate(-35 60 60)">
        {/* Гриф и глава */}
        <rect x="52" y="10" width="16" height="14" rx="3" fill={f("#92400e")} stroke={ink} strokeWidth={sw - 0.3} />
        <rect x="55" y="24" width="10" height="34" fill={f("#b45309")} stroke={ink} strokeWidth={sw - 0.3} />
        {/* Корпус */}
        <path
          d="M60 52 C44 52 38 62 42 72 C34 78 34 94 46 102 C54 106 66 106 74 102 C86 94 86 78 78 72 C82 62 76 52 60 52 Z"
          fill={f("#f59e0b")}
          stroke={ink}
          strokeWidth={sw}
        />
        {!sil && (
          <>
            <circle cx="60" cy="74" r="8" fill={f("#78350f")} stroke={ink} strokeWidth={2.2} />
            <rect x="50" y="90" width="20" height="5" rx="1.5" fill={f("#78350f")} stroke={ink} strokeWidth={1.8} />
            <line x1="58" y1="24" x2="58" y2="90" stroke={ink} strokeWidth={1.5} />
            <line x1="62" y1="24" x2="62" y2="90" stroke={ink} strokeWidth={1.5} />
          </>
        )}
      </g>
    </>
  ),

  bell: ({ f, ink, sw, sil }) => (
    <>
      <circle cx="60" cy="18" r="6" fill={f("#f59e0b")} stroke={ink} strokeWidth={sw} />
      <circle cx="60" cy="96" r="8" fill={f("#d97706")} stroke={ink} strokeWidth={sw} />
      <path d="M60 24 C38 24 30 44 28 68 C26 80 18 86 18 90 L102 90 C102 86 94 80 92 68 C90 44 82 24 60 24 Z" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <path d="M28 80 L92 80" stroke={ink} strokeWidth={2.2} />
          <path d="M16 48 Q10 56 16 64 M104 48 Q110 56 104 64" stroke={ink} strokeWidth={2.4} />
        </>
      )}
    </>
  ),
} satisfies Record<string, ArtRenderer>;
