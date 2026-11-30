import type { ArtRenderer } from "./types";

export const WORLD_DAILY_ART = {
  /* ──────────────── СВЯТ, ДОМ И КОСМОС (11) ──────────────── */
  house: ({ f, ink, sw, sil }) => (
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
  ),

  castle: ({ f, ink, sw, sil }) => (
    <>
      {/* Знаменца */}
      <line x1="28" y1="20" x2="28" y2="34" stroke={ink} strokeWidth={2.2} />
      <polygon points="28,20 38,24 28,28" fill={f("#f43f5e")} stroke={ink} strokeWidth={1.6} />
      <line x1="60" y1="8" x2="60" y2="22" stroke={ink} strokeWidth={2.2} />
      <polygon points="60,8 72,12 60,16" fill={f("#facc15")} stroke={ink} strokeWidth={1.6} />
      <line x1="92" y1="20" x2="92" y2="34" stroke={ink} strokeWidth={2.2} />
      <polygon points="92,20 102,24 92,28" fill={f("#f43f5e")} stroke={ink} strokeWidth={1.6} />
      {/* Покриви на кулите */}
      <polygon points="16,52 28,30 40,52" fill={f("#3b82f6")} stroke={ink} strokeWidth={sw} />
      <polygon points="46,44 60,18 74,44" fill={f("#2563eb")} stroke={ink} strokeWidth={sw} />
      <polygon points="80,52 92,30 104,52" fill={f("#3b82f6")} stroke={ink} strokeWidth={sw} />
      {/* Стени и кули */}
      <rect x="18" y="52" width="20" height="54" fill={f("#e2e8f0")} stroke={ink} strokeWidth={sw} />
      <rect x="82" y="52" width="20" height="54" fill={f("#e2e8f0")} stroke={ink} strokeWidth={sw} />
      <rect x="38" y="44" width="44" height="62" fill={f("#f1f5f9")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          {/* Аркова порта */}
          <path d="M50 106 L50 82 C50 74 70 74 70 82 L70 106 Z" fill={f("#92400e")} stroke={ink} strokeWidth={sw - 0.3} />
          <line x1="60" y1="76" x2="60" y2="106" stroke={ink} strokeWidth={2} />
          <rect x="24" y="64" width="8" height="12" rx="4" fill={f("#bae6fd")} stroke={ink} strokeWidth={2} />
          <rect x="88" y="64" width="8" height="12" rx="4" fill={f("#bae6fd")} stroke={ink} strokeWidth={2} />
          <rect x="55" y="54" width="10" height="14" rx="5" fill={f("#bae6fd")} stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  tent: ({ f, ink, sw, sil }) => (
    <>
      <polygon points="60,22 14,98 106,98" fill={f("#f97316")} stroke={ink} strokeWidth={sw} />
      <line x1="60" y1="12" x2="60" y2="24" stroke={ink} strokeWidth={sw} />
      <polygon points="60,12 74,17 60,22" fill={f("#facc15")} stroke={ink} strokeWidth={1.8} />
      {!sil && (
        <>
          <polygon points="60,54 44,98 76,98" fill={f("#334155")} stroke={ink} strokeWidth={sw - 0.3} />
          <polygon points="60,54 44,98 34,90" fill={f("#fde68a")} stroke={ink} strokeWidth={2} />
          <polygon points="60,54 76,98 86,90" fill={f("#fde68a")} stroke={ink} strokeWidth={2} />
          <path d="M12 104 L108 104" stroke={ink} strokeWidth={2.2} />
        </>
      )}
    </>
  ),

  windmill: ({ f, ink, sw, sil }) => (
    <>
      {/* Кула */}
      <path d="M44 46 L34 104 L86 104 L76 46 Z" fill={f("#fef3c7")} stroke={ink} strokeWidth={sw} />
      <path d="M42 46 C42 30 78 30 78 46 Z" fill={f("#dc2626")} stroke={ink} strokeWidth={sw} />
      {/* 4 крила */}
      <g stroke={ink} strokeWidth={sw - 0.3}>
        <polygon points="60,44 20,16 14,24 56,48" fill={f("#fde68a")} />
        <polygon points="60,44 100,16 106,24 64,48" fill={f("#fde68a")} />
        <polygon points="60,48 20,76 14,68 56,44" fill={f("#fde68a")} />
        <polygon points="60,48 100,76 106,68 64,44" fill={f("#fde68a")} />
      </g>
      <circle cx="60" cy="46" r="6" fill={f("#b45309")} stroke={ink} strokeWidth={sw - 0.4} />
      {!sil && (
        <>
          <path d="M52 104 L52 84 C52 78 68 78 68 84 L68 104 Z" fill={f("#92400e")} stroke={ink} strokeWidth={2.2} />
          <circle cx="60" cy="64" r="5" fill={f("#bae6fd")} stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  bridge: ({ f, ink, sw, out, sil }) => (
    <>
      <path d="M12 58 Q60 36 108 58 L108 92 L90 92 C90 70 30 70 30 92 L12 92 Z" fill={f("#d97706")} stroke={ink} strokeWidth={sw} />
      {/* Парапет */}
      <path d="M12 46 Q60 24 108 46" stroke={ink} strokeWidth={sw} />
      <path d="M22 42 L22 54 M40 36 L40 48 M60 34 L60 46 M80 36 L80 48 M98 42 L98 54" stroke={ink} strokeWidth={sw - 0.4} />
      {!sil && (
        <path d="M12 102 Q24 96 36 102 T60 102 T84 102 T108 102" stroke={out ? ink : "#0ea5e9"} strokeWidth={sw + 0.4} />
      )}
    </>
  ),

  moon: ({ f, ink, sw, sil, eye }) => (
    <>
      <path
        d="M78 18 C46 18 24 40 24 66 C24 92 48 106 76 102 C86 100 94 94 98 86 C76 90 56 76 56 54 C56 38 66 26 78 18 Z"
        fill={f("#facc15")}
        stroke={ink}
        strokeWidth={sw}
      />
      {!sil && (
        <>
          <circle cx="44" cy="58" r="2.6" fill={eye} />
          <path d="M40 70 Q46 76 52 72" stroke={ink} strokeWidth={2.2} />
          <polygon points="88,28 91,34 97,35 92,39 94,45 88,42 82,45 84,39 79,35 85,34" fill={f("#fde047")} stroke={ink} strokeWidth={1.8} />
          <circle cx="96" cy="58" r="3" fill={f("#fde047")} stroke={ink} strokeWidth={1.6} />
        </>
      )}
    </>
  ),

  planet: ({ f, ink, sw, sil }) => (
    <>
      {/* Задна дъга на пръстена */}
      <path d="M14 70 C8 58 32 42 64 38 C94 34 114 44 108 56" stroke={ink} strokeWidth={sw + 2} fill="none" />
      <circle cx="60" cy="60" r="28" fill={f("#f59e0b")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <path d="M36 52 Q60 46 84 52" stroke={ink} strokeWidth={2} />
          <path d="M34 68 Q60 74 86 68" stroke={ink} strokeWidth={2} />
        </>
      )}
      {/* Предна дъга на пръстена */}
      <path d="M14 70 C20 82 48 80 78 72 C98 66 112 60 108 56" stroke={sil ? ink : f("#fde047")} strokeWidth={sil ? 6 : 8} fill="none" />
      <path d="M14 70 C20 82 48 80 78 72 C98 66 112 60 108 56" stroke={ink} strokeWidth={sw} fill="none" />
    </>
  ),

  earth: ({ f, ink, sw, sil }) => (
    <>
      <circle cx="60" cy="60" r="44" fill={f("#38bdf8")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          {/* Континенти */}
          <path d="M36 28 C46 24 58 28 56 40 C54 48 44 54 38 62 C32 70 24 62 24 48 C24 38 28 32 36 28 Z" fill={f("#22c55e")} stroke={ink} strokeWidth={2.2} />
          <path d="M68 32 C80 30 92 40 94 52 C92 64 80 68 72 60 C66 54 62 40 68 32 Z" fill={f("#22c55e")} stroke={ink} strokeWidth={2.2} />
          <path d="M56 72 C68 68 82 74 80 86 C76 96 60 98 54 90 C48 84 50 76 56 72 Z" fill={f("#22c55e")} stroke={ink} strokeWidth={2.2} />
        </>
      )}
    </>
  ),

  ufo: ({ f, ink, sw, sil }) => (
    <>
      {/* Купол */}
      <path d="M38 52 C38 30 82 30 82 52 Z" fill={f("#bae6fd")} stroke={ink} strokeWidth={sw} />
      {/* Чиния */}
      <ellipse cx="60" cy="60" rx="46" ry="16" fill={f("#94a3b8")} stroke={ink} strokeWidth={sw} />
      {/* Крачета / светлинен лъч */}
      <line x1="36" y1="74" x2="28" y2="92" stroke={ink} strokeWidth={sw} />
      <line x1="60" y1="76" x2="60" y2="96" stroke={ink} strokeWidth={sw} />
      <line x1="84" y1="74" x2="92" y2="92" stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <circle cx="34" cy="60" r="4.5" fill={f("#facc15")} stroke={ink} strokeWidth={2} />
          <circle cx="60" cy="63" r="4.5" fill={f("#4ade80")} stroke={ink} strokeWidth={2} />
          <circle cx="86" cy="60" r="4.5" fill={f("#facc15")} stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  clock: ({ f, ink, sw, sil }) => (
    <>
      {/* Звънчета отгоре */}
      <circle cx="30" cy="26" r="12" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      <circle cx="90" cy="26" r="12" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      <path d="M46 18 Q60 10 74 18" stroke={ink} strokeWidth={sw} />
      {/* Крачета */}
      <line x1="36" y1="96" x2="28" y2="108" stroke={ink} strokeWidth={sw + 1} />
      <line x1="84" y1="96" x2="92" y2="108" stroke={ink} strokeWidth={sw + 1} />
      {/* Корпус и циферблат */}
      <circle cx="60" cy="62" r="38" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <circle cx="60" cy="62" r="30" fill="#ffffff" stroke={ink} strokeWidth={2.4} />
          <line x1="60" y1="36" x2="60" y2="41" stroke={ink} strokeWidth={2.4} />
          <line x1="60" y1="83" x2="60" y2="88" stroke={ink} strokeWidth={2.4} />
          <line x1="34" y1="62" x2="39" y2="62" stroke={ink} strokeWidth={2.4} />
          <line x1="81" y1="62" x2="86" y2="62" stroke={ink} strokeWidth={2.4} />
          {/* Стрелки */}
          <line x1="60" y1="62" x2="60" y2="44" stroke={ink} strokeWidth={3} />
          <line x1="60" y1="62" x2="76" y2="62" stroke={ink} strokeWidth={3} />
          <circle cx="60" cy="62" r="3.5" fill={ink} />
        </>
      )}
    </>
  ),

  key: ({ f, ink, sw, sil }) => (
    <>
      <circle cx="36" cy="60" r="22" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      <path d="M56 54 L106 54 L106 66 L96 66 L96 78 L86 78 L86 66 L78 66 L78 76 L68 76 L68 66 L56 66 Z" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      {!sil && <circle cx="34" cy="60" r="8" fill="#ffffff" stroke={ink} strokeWidth={sw - 0.3} />}
    </>
  ),

  /* ──────────────── ДРЕХИ, ХИГИЕНА И БИТ (12) ──────────────── */
  tshirt: ({ f, ink, sw, sil }) => (
    <>
      <path
        d="M42 22 C48 30 72 30 78 22 L106 36 L98 58 L84 52 L84 102 L36 102 L36 52 L22 58 L14 36 Z"
        fill={f("#38bdf8")}
        stroke={ink}
        strokeWidth={sw}
      />
      {!sil && (
        <>
          <path d="M44 24 C50 34 70 34 76 24" stroke={ink} strokeWidth={2.2} />
          <polygon points="60,48 63,56 71,56 65,61 67,69 60,64 53,69 55,61 49,56 57,56" fill={f("#facc15")} stroke={ink} strokeWidth={2} />
          <line x1="36" y1="88" x2="84" y2="88" stroke={ink} strokeWidth={2.2} />
        </>
      )}
    </>
  ),

  dress: ({ f, ink, sw, sil }) => (
    <>
      <path
        d="M42 18 L48 18 C52 28 68 28 72 18 L78 18 L86 38 L76 46 L76 54 L100 102 L20 102 L44 54 L44 46 L34 38 Z"
        fill={f("#f472b6")}
        stroke={ink}
        strokeWidth={sw}
      />
      {!sil && (
        <>
          <rect x="44" y="50" width="32" height="8" rx="2" fill={f("#fde047")} stroke={ink} strokeWidth={2} />
          <path d="M48 60 L40 102 M60 60 L60 102 M72 60 L80 102" stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  mitten: ({ f, ink, sw, sil }) => (
    <>
      <path
        d="M36 86 L36 44 C36 22 50 14 64 14 C78 14 88 26 88 46 L88 54 C96 50 104 54 102 64 C100 72 90 76 84 78 L84 86 Z"
        fill={f("#ef4444")}
        stroke={ink}
        strokeWidth={sw}
      />
      <rect x="32" y="84" width="56" height="18" rx="6" fill={f("#fef3c7")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <path d="M44 86 L44 100 M54 86 L54 100 M64 86 L64 100 M74 86 L74 100" stroke={ink} strokeWidth={2} />
          <path d="M36 44 L48 36 L60 44 L72 36 L88 44" stroke={ink} strokeWidth={2.4} />
        </>
      )}
    </>
  ),

  winter_hat: ({ f, ink, sw, sil }) => (
    <>
      <circle cx="60" cy="22" r="12" fill={f("#fef3c7")} stroke={ink} strokeWidth={sw} />
      <path d="M22 80 C22 44 38 30 60 30 C82 30 98 44 98 80 Z" fill={f("#3b82f6")} stroke={ink} strokeWidth={sw} />
      <rect x="16" y="76" width="88" height="22" rx="9" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <path d="M28 78 L28 96 M42 78 L42 96 M56 78 L56 96 M70 78 L70 96 M84 78 L84 96" stroke={ink} strokeWidth={2} />
          <path d="M26 60 Q60 52 94 60" stroke={ink} strokeWidth={2.4} />
        </>
      )}
    </>
  ),

  boot: ({ f, ink, sw, sil }) => (
    <>
      <path
        d="M34 20 L68 20 L68 68 C82 68 98 74 98 92 L98 98 L28 98 L28 78 L34 70 Z"
        fill={f("#facc15")}
        stroke={ink}
        strokeWidth={sw}
      />
      <rect x="26" y="96" width="74" height="10" rx="4" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <rect x="30" y="18" width="42" height="12" rx="4" fill={f("#ef4444")} stroke={ink} strokeWidth={2.2} />
          <line x1="68" y1="68" x2="54" y2="82" stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  glasses: ({ f, ink, sw, sil }) => (
    <>
      <path d="M12 56 L22 56 M98 56 L108 56 M54 60 Q60 52 66 60" stroke={ink} strokeWidth={sw + 1} />
      <circle cx="38" cy="62" r="18" fill={f("#bae6fd")} stroke={ink} strokeWidth={sw + 1.2} />
      <circle cx="82" cy="62" r="18" fill={f("#bae6fd")} stroke={ink} strokeWidth={sw + 1.2} />
      {!sil && (
        <>
          <path d="M28 56 L36 48 M72 56 L80 48" stroke="#ffffff" strokeWidth={3} />
        </>
      )}
    </>
  ),

  tooth: ({ f, ink, sw, sil, eye }) => (
    <>
      <path
        d="M36 22 C24 22 20 36 22 52 C24 72 30 98 40 100 C48 102 52 80 60 80 C68 80 72 102 80 100 C90 98 96 72 98 52 C100 36 96 22 84 22 C74 22 66 30 60 30 C54 30 46 22 36 22 Z"
        fill={f("#ffffff")}
        stroke={ink}
        strokeWidth={sw}
      />
      {!sil && (
        <>
          <circle cx="48" cy="52" r="3" fill={eye} />
          <circle cx="72" cy="52" r="3" fill={eye} />
          <path d="M48 64 Q60 72 72 64" stroke={ink} strokeWidth={2.4} />
          <path d="M32 34 C30 40 31 46 33 50" stroke={ink} strokeWidth={2} opacity={0.4} />
        </>
      )}
    </>
  ),

  toothbrush: ({ f, ink, sw, sil }) => (
    <>
      {/* Дръжка */}
      <rect x="14" y="64" width="92" height="14" rx="7" fill={f("#38bdf8")} stroke={ink} strokeWidth={sw} />
      {/* Косъмчета */}
      <rect x="74" y="42" width="28" height="22" rx="3" fill={f("#ffffff")} stroke={ink} strokeWidth={sw} />
      {/* Паста за зъби */}
      <path d="M72 42 C72 30 82 26 90 30 C98 28 104 34 102 42 Z" fill={f("#4ade80")} stroke={ink} strokeWidth={sw - 0.3} />
      {!sil && (
        <>
          <line x1="81" y1="44" x2="81" y2="62" stroke={ink} strokeWidth={2} />
          <line x1="88" y1="44" x2="88" y2="62" stroke={ink} strokeWidth={2} />
          <line x1="95" y1="44" x2="95" y2="62" stroke={ink} strokeWidth={2} />
          <line x1="24" y1="71" x2="54" y2="71" stroke={ink} strokeWidth={2.2} />
        </>
      )}
    </>
  ),

  soap: ({ f, ink, sw, sil }) => (
    <>
      <rect x="20" y="50" width="76" height="46" rx="20" fill={f("#fbcfe8")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <rect x="32" y="60" width="52" height="26" rx="12" fill={f("#f9a8d4")} stroke={ink} strokeWidth={2.2} />
      )}
      <circle cx="88" cy="34" r="10" fill={f("#e0f2fe")} stroke={ink} strokeWidth={sw - 0.3} />
      <circle cx="66" cy="24" r="7" fill={f("#e0f2fe")} stroke={ink} strokeWidth={sw - 0.4} />
      <circle cx="102" cy="48" r="5" fill={f("#e0f2fe")} stroke={ink} strokeWidth={2} />
    </>
  ),

  chair: ({ f, ink, sw }) => (
    <>
      <rect x="32" y="18" width="56" height="42" rx="4" fill={f("#d97706")} stroke={ink} strokeWidth={sw} />
      <rect x="26" y="60" width="68" height="12" rx="3" fill={f("#f59e0b")} stroke={ink} strokeWidth={sw} />
      <rect x="32" y="72" width="10" height="34" rx="2" fill={f("#b45309")} stroke={ink} strokeWidth={sw} />
      <rect x="78" y="72" width="10" height="34" rx="2" fill={f("#b45309")} stroke={ink} strokeWidth={sw} />
      <line x1="42" y1="90" x2="78" y2="90" stroke={ink} strokeWidth={sw} />
    </>
  ),

  bed: ({ f, ink, sw, sil }) => (
    <>
      {/* Табла и рамка */}
      <rect x="14" y="34" width="12" height="66" rx="3" fill={f("#b45309")} stroke={ink} strokeWidth={sw} />
      <rect x="94" y="54" width="12" height="46" rx="3" fill={f("#b45309")} stroke={ink} strokeWidth={sw} />
      {/* Възглавница */}
      <rect x="26" y="48" width="24" height="16" rx="7" fill={f("#ffffff")} stroke={ink} strokeWidth={sw} />
      {/* Завивка */}
      <path d="M46 54 L94 54 L94 82 L26 82 L26 64 L46 64 Z" fill={f("#38bdf8")} stroke={ink} strokeWidth={sw} />
      <rect x="14" y="80" width="92" height="12" rx="2" fill={f("#d97706")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <line x1="56" y1="54" x2="56" y2="80" stroke={ink} strokeWidth={2} />
          <line x1="74" y1="54" x2="74" y2="80" stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  cup: ({ f, ink, sw, sil }) => (
    <>
      <path d="M84 50 C102 50 104 78 82 80" stroke={ink} strokeWidth={sw + 2.5} fill="none" />
      <path d="M24 44 L84 44 L80 88 C78 96 70 100 54 100 C38 100 30 96 28 88 Z" fill={f("#fb923c")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <path d="M40 34 Q36 24 44 18 M56 34 Q52 24 60 18 M70 34 Q66 24 74 18" stroke={ink} strokeWidth={2.2} />
          <path d="M26 64 L82 64 M27 76 L81 76" stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),
} satisfies Record<string, ArtRenderer>;
