import type { ArtRenderer } from "./types";

export const TRANSPORT_ART = {
  traffic_light: ({ f, ink, sw, sil }) => (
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
  ),

  car: ({ f, ink, sw, sil }) => (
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
  ),

  train: ({ f, ink, sw, sil }) => (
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
  ),

  boat: ({ f, ink, sw, out, sil }) => (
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
  ),

  rocket: ({ f, ink, sw, sil }) => (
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
  ),

  bus: ({ f, ink, sw, sil }) => (
    <>
      <rect x="14" y="34" width="92" height="48" rx="10" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      <circle cx="34" cy="86" r="12" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
      <circle cx="86" cy="86" r="12" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <rect x="22" y="42" width="18" height="16" rx="2.5" fill={f("#bae6fd")} stroke={ink} strokeWidth={2} />
          <rect x="44" y="42" width="18" height="16" rx="2.5" fill={f("#bae6fd")} stroke={ink} strokeWidth={2} />
          <rect x="66" y="42" width="16" height="16" rx="2.5" fill={f("#bae6fd")} stroke={ink} strokeWidth={2} />
          <path d="M86 42 L98 42 C100 42 102 44 102 47 L102 58 L86 58 Z" fill={f("#bae6fd")} stroke={ink} strokeWidth={2} />
          <line x1="14" y1="66" x2="106" y2="66" stroke={ink} strokeWidth={2.2} />
          <circle cx="34" cy="86" r="4.8" fill={f("#e2e8f0")} stroke={ink} strokeWidth={2} />
          <circle cx="86" cy="86" r="4.8" fill={f("#e2e8f0")} stroke={ink} strokeWidth={2} />
          <rect x="99" y="70" width="6" height="6" rx="1.5" fill={f("#f97316")} stroke={ink} strokeWidth={1.6} />
        </>
      )}
    </>
  ),

  firetruck: ({ f, ink, sw, sil }) => (
    <>
      {/* Пожарна стълба отгоре */}
      <rect x="16" y="26" width="58" height="10" rx="2" fill={f("#e2e8f0")} stroke={ink} strokeWidth={sw - 0.3} />
      {!sil && (
        <path d="M26 26 L26 36 M36 26 L36 36 M46 26 L46 36 M56 26 L56 36 M66 26 L66 36" stroke={ink} strokeWidth={2} />
      )}
      {/* Сигнална лампа */}
      <rect x="82" y="28" width="10" height="10" rx="3" fill={f("#38bdf8")} stroke={ink} strokeWidth={2.2} />
      {/* Корпус и кабина */}
      <path d="M14 40 L74 40 L74 38 L94 38 C100 38 106 44 106 54 L106 82 L14 82 Z" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
      <circle cx="34" cy="86" r="12" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
      <circle cx="86" cy="86" r="12" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <path d="M78 44 L96 44 L101 58 L78 58 Z" fill={f("#bae6fd")} stroke={ink} strokeWidth={2.2} />
          <rect x="22" y="48" width="44" height="20" rx="2.5" fill={f("#fef2f2")} stroke={ink} strokeWidth={2} />
          <line x1="22" y1="55" x2="66" y2="55" stroke={ink} strokeWidth={1.8} />
          <line x1="22" y1="62" x2="66" y2="62" stroke={ink} strokeWidth={1.8} />
          <circle cx="34" cy="86" r="5" fill={f("#facc15")} stroke={ink} strokeWidth={2} />
          <circle cx="86" cy="86" r="5" fill={f("#facc15")} stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  ambulance: ({ f, ink, sw, sil }) => (
    <>
      <rect x="64" y="26" width="12" height="10" rx="3" fill={f("#38bdf8")} stroke={ink} strokeWidth={2.2} />
      <path d="M14 40 C14 36 18 34 24 34 L76 34 C82 34 86 38 92 48 L104 54 C107 56 108 60 108 66 L108 82 L14 82 Z" fill={f("#ffffff")} stroke={ink} strokeWidth={sw} />
      <circle cx="34" cy="86" r="12" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
      <circle cx="86" cy="86" r="12" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <polygon points="74,40 86,40 94,56 74,56" fill={f("#bae6fd")} stroke={ink} strokeWidth={2.2} />
          {/* Медицински кръст */}
          <path d="M40 44 L50 44 L50 54 L60 54 L60 64 L50 64 L50 74 L40 74 L40 64 L30 64 L30 54 L40 54 Z" fill={f("#ef4444")} stroke={ink} strokeWidth={2} />
          <circle cx="34" cy="86" r="4.8" fill={f("#e2e8f0")} stroke={ink} strokeWidth={2} />
          <circle cx="86" cy="86" r="4.8" fill={f("#e2e8f0")} stroke={ink} strokeWidth={2} />
          <circle cx="102" cy="68" r="3.5" fill={f("#fde047")} stroke={ink} strokeWidth={1.8} />
        </>
      )}
    </>
  ),

  police_car: ({ f, ink, sw, sil }) => (
    <>
      <rect x="52" y="20" width="18" height="10" rx="3" fill={f("#38bdf8")} stroke={ink} strokeWidth={2.2} />
      <path d="M14 80 L14 62 C14 56 20 52 28 52 L38 34 C42 30 48 28 58 28 L74 28 C82 28 88 34 92 46 L104 54 C107 56 108 62 108 80 Z" fill={f("#2563eb")} stroke={ink} strokeWidth={sw} />
      <circle cx="34" cy="84" r="12" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
      <circle cx="86" cy="84" r="12" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <rect x="34" y="54" width="54" height="24" fill={f("#ffffff")} stroke={ink} strokeWidth={2} />
          <polygon points="44,34 60,34 60,52 34,52" fill={f("#bae6fd")} stroke={ink} strokeWidth={2.2} />
          <polygon points="66,34 80,34 88,52 66,52" fill={f("#bae6fd")} stroke={ink} strokeWidth={2.2} />
          <polygon points="61,58 63,63 68,63 64,66 65,71 61,68 57,71 58,66 54,63 59,63" fill={f("#facc15")} stroke={ink} strokeWidth={1.6} />
          <circle cx="34" cy="84" r="4.8" fill={f("#e2e8f0")} stroke={ink} strokeWidth={2} />
          <circle cx="86" cy="84" r="4.8" fill={f("#e2e8f0")} stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  tractor: ({ f, ink, sw, sil }) => (
    <>
      {/* Комин/ауспух отпред */}
      <rect x="86" y="28" width="7" height="24" rx="2" fill={f("#475569")} stroke={ink} strokeWidth={sw - 0.4} />
      {/* Кабина */}
      <path d="M24 24 L62 24 L66 52 L24 52 Z" fill={f("#16a34a")} stroke={ink} strokeWidth={sw} />
      <rect x="20" y="20" width="46" height="6" rx="2.5" fill={f("#15803d")} stroke={ink} strokeWidth={sw - 0.3} />
      {/* Преден капак */}
      <path d="M62 50 L98 52 C104 52 106 58 106 66 L106 80 L24 80 L24 52 Z" fill={f("#22c55e")} stroke={ink} strokeWidth={sw} />
      {/* Голямо задно и малко предно колело */}
      <circle cx="38" cy="82" r="22" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
      <circle cx="92" cy="90" r="13" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <polygon points="30,30 56,30 58,48 30,48" fill={f("#bae6fd")} stroke={ink} strokeWidth={2.2} />
          <circle cx="38" cy="82" r="10" fill={f("#facc15")} stroke={ink} strokeWidth={2.4} />
          <circle cx="38" cy="82" r="3.5" fill={ink} />
          <circle cx="92" cy="90" r="5.5" fill={f("#facc15")} stroke={ink} strokeWidth={2} />
          <line x1="72" y1="60" x2="94" y2="60" stroke={ink} strokeWidth={2} />
          <line x1="72" y1="66" x2="94" y2="66" stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  truck: ({ f, ink, sw, sil }) => (
    <>
      {/* Каросерия (самосвал) */}
      <path d="M12 42 L68 42 L68 78 L18 78 Z" fill={f("#f59e0b")} stroke={ink} strokeWidth={sw} />
      {/* Кабина */}
      <path d="M72 46 L94 46 C100 46 106 54 106 64 L106 82 L72 82 Z" fill={f("#3b82f6")} stroke={ink} strokeWidth={sw} />
      <rect x="14" y="76" width="92" height="8" rx="2" fill={f("#64748b")} stroke={ink} strokeWidth={sw - 0.4} />
      <circle cx="34" cy="88" r="12" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
      <circle cx="88" cy="88" r="12" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <polygon points="78,52 94,52 99,64 78,64" fill={f("#bae6fd")} stroke={ink} strokeWidth={2.2} />
          <line x1="28" y1="42" x2="30" y2="76" stroke={ink} strokeWidth={2} />
          <line x1="48" y1="42" x2="48" y2="76" stroke={ink} strokeWidth={2} />
          <circle cx="34" cy="88" r="5" fill={f("#e2e8f0")} stroke={ink} strokeWidth={2} />
          <circle cx="88" cy="88" r="5" fill={f("#e2e8f0")} stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  bicycle: ({ f, ink, sw, sil }) => (
    <>
      <circle cx="30" cy="82" r="20" fill={sil ? ink : "none"} stroke={ink} strokeWidth={sw + 1.4} />
      <circle cx="90" cy="82" r="20" fill={sil ? ink : "none"} stroke={ink} strokeWidth={sw + 1.4} />
      {/* Рамка */}
      <path d="M30 82 L54 82 L74 52 L44 52 Z" stroke={ink} strokeWidth={sw + 0.8} fill="none" />
      <path d="M54 82 L44 42 M74 52 L90 82 M74 52 L70 36 L82 34" stroke={ink} strokeWidth={sw + 0.8} />
      {/* Седалка */}
      <rect x="34" y="38" width="18" height="6" rx="3" fill={f("#334155")} stroke={ink} strokeWidth={2} />
      {!sil && (
        <>
          <circle cx="30" cy="82" r="4" fill={f("#ef4444")} stroke={ink} strokeWidth={2} />
          <circle cx="90" cy="82" r="4" fill={f("#ef4444")} stroke={ink} strokeWidth={2} />
          <circle cx="54" cy="82" r="5.5" fill={f("#facc15")} stroke={ink} strokeWidth={2} />
          <path d="M30 62 L30 102 M10 82 L50 82 M90 62 L90 102 M70 82 L110 82" stroke={ink} strokeWidth={1.3} opacity={0.5} />
        </>
      )}
    </>
  ),

  scooter: ({ f, ink, sw, sil }) => (
    <>
      <circle cx="28" cy="92" r="11" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
      <circle cx="90" cy="92" r="11" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
      <rect x="26" y="84" width="60" height="8" rx="4" fill={f("#ec4899")} stroke={ink} strokeWidth={sw} />
      <path d="M84 86 L74 26 L62 26 M74 26 L88 26" stroke={ink} strokeWidth={sw + 1.2} />
      <rect x="58" y="22" width="10" height="7" rx="3" fill={f("#ec4899")} stroke={ink} strokeWidth={2} />
      <rect x="82" y="22" width="10" height="7" rx="3" fill={f("#ec4899")} stroke={ink} strokeWidth={2} />
      {!sil && (
        <>
          <circle cx="28" cy="92" r="4.2" fill={f("#facc15")} stroke={ink} strokeWidth={1.8} />
          <circle cx="90" cy="92" r="4.2" fill={f("#facc15")} stroke={ink} strokeWidth={1.8} />
        </>
      )}
    </>
  ),

  airplane: ({ f, ink, sw, sil }) => (
    <>
      {/* Задно крило и опашка */}
      <polygon points="16,52 28,28 40,52" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
      {/* Горно и долно крило */}
      <polygon points="48,54 62,20 76,22 68,54" fill={f("#38bdf8")} stroke={ink} strokeWidth={sw} />
      {/* Корпус */}
      <path d="M16 58 C16 50 28 48 48 48 L88 48 C102 48 110 54 110 60 C110 66 100 72 86 72 L30 72 C20 72 16 66 16 58 Z" fill={f("#f8fafc")} stroke={ink} strokeWidth={sw} />
      <polygon points="46,66 64,66 56,96 42,94" fill={f("#38bdf8")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <path d="M86 50 C96 50 104 54 106 58 L86 58 Z" fill={f("#bae6fd")} stroke={ink} strokeWidth={2} />
          <circle cx="40" cy="59" r="4" fill={f("#bae6fd")} stroke={ink} strokeWidth={2} />
          <circle cx="54" cy="59" r="4" fill={f("#bae6fd")} stroke={ink} strokeWidth={2} />
          <circle cx="68" cy="59" r="4" fill={f("#bae6fd")} stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  helicopter: ({ f, ink, sw, sil }) => (
    <>
      {/* Горен ротор */}
      <line x1="20" y1="22" x2="100" y2="22" stroke={ink} strokeWidth={sw + 1.4} />
      <line x1="60" y1="22" x2="60" y2="38" stroke={ink} strokeWidth={sw + 0.8} />
      {/* Опашка и малък ротор */}
      <path d="M44 60 L16 54 L16 62 L44 68 Z" fill={f("#f59e0b")} stroke={ink} strokeWidth={sw} />
      <circle cx="16" cy="56" r="8" fill={sil ? ink : f("#fef3c7")} stroke={ink} strokeWidth={sw - 0.4} />
      {/* Шейни за кацане */}
      <path d="M44 82 L44 96 M78 82 L78 96 M32 96 L96 96 C100 96 102 92 102 90" stroke={ink} strokeWidth={sw + 0.6} />
      {/* Кабина */}
      <path d="M36 62 C36 44 50 38 68 38 C88 38 100 50 100 66 C100 78 88 84 68 84 C48 84 36 76 36 62 Z" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <path d="M64 42 C82 42 94 50 95 64 L64 64 Z" fill={f("#bae6fd")} stroke={ink} strokeWidth={2.2} />
          <line x1="16" y1="48" x2="16" y2="64" stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  hot_air_balloon: ({ f, ink, sw, sil }) => (
    <>
      {/* Въжета и кош */}
      <line x1="48" y1="78" x2="50" y2="90" stroke={ink} strokeWidth={sw - 0.4} />
      <line x1="72" y1="78" x2="70" y2="90" stroke={ink} strokeWidth={sw - 0.4} />
      <rect x="46" y="90" width="28" height="18" rx="4" fill={f("#d97706")} stroke={ink} strokeWidth={sw} />
      {/* Балон */}
      <path d="M60 12 C34 12 22 30 24 50 C26 66 42 74 46 80 L74 80 C78 74 94 66 96 50 C98 30 86 12 60 12 Z" fill={f("#f43f5e")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <path d="M60 12 C44 26 42 54 50 80" stroke={ink} strokeWidth={2.4} />
          <path d="M60 12 C76 26 78 54 70 80" stroke={ink} strokeWidth={2.4} />
          <path d="M25 46 Q60 54 95 46" stroke={ink} strokeWidth={2.4} />
          <path d="M46 98 L74 98" stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  crosswalk: ({ f, ink, sw, out, sil }) => (
    <>
      {/* Знак „Пешеходна пътека“ */}
      <rect x="24" y="12" width="72" height="68" rx="8" fill={f("#2563eb")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <polygon points="60,20 33,70 87,70" fill="#ffffff" stroke={ink} strokeWidth={2.4} />
          {/* Пешеходец в знака */}
          <circle cx="60" cy="36" r="4.5" fill={out ? "#ffffff" : ink} stroke={ink} strokeWidth={1.8} />
          <path d="M60 42 L60 55 M52 48 L68 46 M60 55 L52 65 M60 55 L68 65" stroke={ink} strokeWidth={2.6} />
        </>
      )}
      {/* Пътека тип зебра отдолу */}
      <rect x="16" y="88" width="88" height="20" rx="3" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <rect x="24" y="92" width="12" height="12" fill="#ffffff" stroke={ink} strokeWidth={1.6} />
          <rect x="44" y="92" width="12" height="12" fill="#ffffff" stroke={ink} strokeWidth={1.6} />
          <rect x="64" y="92" width="12" height="12" fill="#ffffff" stroke={ink} strokeWidth={1.6} />
          <rect x="84" y="92" width="12" height="12" fill="#ffffff" stroke={ink} strokeWidth={1.6} />
        </>
      )}
    </>
  ),
} satisfies Record<string, ArtRenderer>;
