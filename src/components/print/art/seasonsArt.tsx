import type { ArtRenderer } from "./types";

export const SEASONS_ART = {
  mushroom: ({ f, ink, sw, sil }) => (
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
  ),

  leaf: ({ f, ink, sw, sil }) => (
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
  ),

  snowman: ({ f, ink, sw, sil, eye }) => (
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
  ),

  pine_tree: ({ f, ink, sw, sil }) => (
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
  ),

  tulip: ({ f, ink, sw, sil }) => (
    <>
      <path d="M60 64 L60 108" stroke={ink} strokeWidth={sw + 1} />
      <path d="M60 102 C36 96 28 78 32 68 C46 72 56 84 60 98 Z" fill={f("#65a30d")} stroke={ink} strokeWidth={sw} />
      <path d="M60 102 C84 96 92 78 88 68 C74 72 64 84 60 98 Z" fill={f("#65a30d")} stroke={ink} strokeWidth={sw} />
      <path d="M34 32 C34 56 46 66 60 66 C74 66 86 56 86 32 L74 42 L60 18 L46 42 Z" fill={f("#f43f5e")} stroke={ink} strokeWidth={sw} />
      {!sil && <path d="M46 42 C48 56 54 64 60 66 M74 42 C72 56 66 64 60 66" stroke={ink} strokeWidth={2} />}
    </>
  ),

  sun: ({ f, ink, sw, out, sil, eye }) => (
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
            stroke={sil || out ? ink : "#f59e0b"}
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
  ),

  rainbow: ({ f, ink, sw, out, sil }) => (
    <>
      <path d="M18 82 A42 42 0 0 1 102 82" stroke={sil || out ? ink : "#ef4444"} strokeWidth={sil ? 24 : 11} />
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
  ),

  umbrella: ({ f, ink, sw, sil }) => (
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
        </>
      )}
    </>
  ),

  acorn: ({ f, ink, sw, sil }) => (
    <>
      <path d="M60 14 C62 20 62 26 60 32" stroke={ink} strokeWidth={sw + 1.4} />
      <path d="M32 52 C32 82 44 102 60 108 C76 102 88 82 88 52 Z" fill={f("#d97706")} stroke={ink} strokeWidth={sw} />
      <path d="M24 52 C24 34 40 28 60 28 C80 28 96 34 96 52 C82 58 38 58 24 52 Z" fill={f("#78350f")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <path d="M36 34 L50 54 M52 30 L68 54 M70 31 L84 52 M84 34 L70 54 M68 30 L52 54 M50 31 L36 52" stroke={ink} strokeWidth={1.8} />
          <path d="M44 68 C44 78 48 88 54 94" stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  pinecone: ({ f, ink, sw, sil }) => (
    <>
      <path d="M60 12 L60 24" stroke={ink} strokeWidth={sw + 1.2} />
      <path d="M60 22 C36 28 24 52 30 82 C36 102 48 108 60 108 C72 108 84 102 90 82 C96 52 84 28 60 22 Z" fill={f("#92400e")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <path d="M36 44 Q48 54 60 44 Q72 54 84 44" stroke={ink} strokeWidth={2.4} />
          <path d="M30 62 Q45 72 60 62 Q75 72 90 62" stroke={ink} strokeWidth={2.4} />
          <path d="M32 80 Q46 90 60 80 Q74 90 88 80" stroke={ink} strokeWidth={2.4} />
          <path d="M42 96 Q60 104 78 96" stroke={ink} strokeWidth={2.2} />
        </>
      )}
    </>
  ),

  chestnut: ({ f, ink, sw, sil }) => (
    <>
      <path d="M60 18 C74 30 98 48 96 76 C94 98 78 106 60 106 C42 106 26 98 24 76 C22 48 46 30 60 18 Z" fill={f("#7c2d12")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <ellipse cx="60" cy="92" rx="22" ry="11" fill={f("#fde68a")} stroke={ink} strokeWidth={2.2} />
          <path d="M38 56 C40 46 48 38 54 34" stroke={ink} strokeWidth={2.4} />
        </>
      )}
    </>
  ),

  snowflake: ({ ink, sw, out, sil }) => {
    const col = sil || out ? ink : "#0284c7";
    return (
      <>
        {[0, 60, 120].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 60 60)`} stroke={col} strokeWidth={sw + 1.2}>
            <line x1="60" y1="14" x2="60" y2="106" />
            <polyline points="50,24 60,34 70,24" />
            <polyline points="50,96 60,86 70,96" />
          </g>
        ))}
        <circle cx="60" cy="60" r="10" fill={sil ? ink : "#ffffff"} stroke={col} strokeWidth={sw} />
      </>
    );
  },

  sled: ({ f, ink, sw, sil }) => (
    <>
      <path d="M16 86 L92 86 C104 86 108 72 98 66" stroke={ink} strokeWidth={sw + 1.6} />
      <line x1="34" y1="64" x2="34" y2="86" stroke={ink} strokeWidth={sw + 0.8} />
      <line x1="78" y1="64" x2="78" y2="86" stroke={ink} strokeWidth={sw + 0.8} />
      <rect x="20" y="54" width="70" height="12" rx="4" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
      <path d="M24 54 L20 34 L42 34 L42 54 Z" fill={f("#b45309")} stroke={ink} strokeWidth={sw} />
      {!sil && <path d="M88 60 Q100 50 106 38" stroke={ink} strokeWidth={2} strokeDasharray="3 3" />}
    </>
  ),

  snowdrop: ({ f, ink, sw, sil }) => (
    <>
      <path d="M44 106 C42 64 46 22 66 22 C78 22 80 34 76 44" stroke={ink} strokeWidth={sw + 0.8} />
      <path d="M44 104 C28 84 24 62 30 46 C38 62 42 82 44 104 Z" fill={f("#22c55e")} stroke={ink} strokeWidth={sw} />
      <path d="M46 104 C62 90 74 74 78 60 C66 72 56 86 46 104 Z" fill={f("#16a34a")} stroke={ink} strokeWidth={sw} />
      <path d="M74 44 C60 54 58 72 68 80 C74 72 78 60 76 44 Z" fill={f("#ffffff")} stroke={ink} strokeWidth={sw} />
      <path d="M76 44 C90 54 94 70 84 80 C78 72 74 60 76 44 Z" fill={f("#ffffff")} stroke={ink} strokeWidth={sw} />
      <path d="M76 46 C72 60 74 74 76 82 C80 74 82 60 76 46 Z" fill={f("#f0fdf4")} stroke={ink} strokeWidth={sw - 0.3} />
      {!sil && <path d="M18 106 Q60 98 102 106" stroke={ink} strokeWidth={2.2} />}
    </>
  ),

  daisy: ({ f, ink, sw, sil }) => (
    <>
      <path d="M60 68 L60 110" stroke={ink} strokeWidth={sw + 1} />
      <path d="M60 96 C42 90 36 80 42 76 C50 78 56 86 60 94 Z" fill={f("#22c55e")} stroke={ink} strokeWidth={sw} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <ellipse key={deg} cx="60" cy="28" rx="9" ry="17" transform={`rotate(${deg} 60 48)`} fill={f("#ffffff")} stroke={ink} strokeWidth={sw - 0.2} />
      ))}
      <circle cx="60" cy="48" r="14" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      {!sil && <circle cx="60" cy="48" r="7" fill="none" stroke={ink} strokeWidth={1.6} strokeDasharray="2 3" />}
    </>
  ),

  sunflower: ({ f, ink, sw, sil }) => (
    <>
      <path d="M60 72 L60 110" stroke={ink} strokeWidth={sw + 1.4} />
      <path d="M60 98 C38 92 30 78 38 74 C48 76 56 86 60 96 Z" fill={f("#16a34a")} stroke={ink} strokeWidth={sw} />
      <path d="M60 98 C82 92 90 78 82 74 C72 76 64 86 60 96 Z" fill={f("#16a34a")} stroke={ink} strokeWidth={sw} />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <ellipse key={deg} cx="60" cy="22" rx="7" ry="15" transform={`rotate(${deg} 60 48)`} fill={f("#facc15")} stroke={ink} strokeWidth={sw - 0.4} />
      ))}
      <circle cx="60" cy="48" r="18" fill={f("#78350f")} stroke={ink} strokeWidth={sw} />
      {!sil && <path d="M48 44 L72 52 M48 52 L72 44 M56 36 L64 60 M64 36 L56 60" stroke={ink} strokeWidth={1.6} />}
    </>
  ),

  cloud: ({ f, ink, sw, sil, eye }) => (
    <>
      <path
        d="M28 84 C16 84 12 72 18 62 C22 54 30 52 36 54 C40 38 56 30 72 36 C82 40 88 48 88 56 C98 56 108 64 106 74 C104 82 96 84 88 84 Z"
        fill={f("#e0f2fe")}
        stroke={ink}
        strokeWidth={sw}
      />
      {!sil && (
        <>
          <circle cx="50" cy="62" r="2.6" fill={eye} />
          <circle cx="70" cy="62" r="2.6" fill={eye} />
          <path d="M52 72 Q60 77 68 72" stroke={ink} strokeWidth={2.4} />
        </>
      )}
    </>
  ),

  raindrop: ({ f, ink, sw, sil, eye }) => (
    <>
      <path d="M60 14 C60 14 24 54 24 76 C24 96 40 108 60 108 C80 108 96 96 96 76 C96 54 60 14 60 14 Z" fill={f("#38bdf8")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <circle cx="48" cy="72" r="3" fill={eye} />
          <circle cx="72" cy="72" r="3" fill={eye} />
          <path d="M50 84 Q60 92 70 84" stroke={ink} strokeWidth={2.6} />
          <path d="M40 56 C36 64 36 72 38 78" stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  lightning: ({ f, ink, sw }) => (
    <polygon points="68,12 28,64 56,64 46,108 92,52 62,52" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
  ),

  tree_deciduous: ({ f, ink, sw, sil }) => (
    <>
      <rect x="49" y="72" width="22" height="36" rx="3" fill={f("#92400e")} stroke={ink} strokeWidth={sw} />
      <path
        d="M34 78 C18 78 14 54 28 46 C26 26 44 16 60 22 C76 16 94 26 92 46 C106 54 102 78 86 78 Z"
        fill={f("#22c55e")}
        stroke={ink}
        strokeWidth={sw}
      />
      {!sil && (
        <>
          <path d="M60 72 L48 58 M60 72 L72 60" stroke={ink} strokeWidth={2.4} />
          <circle cx="42" cy="44" r="5" fill={f("#ef4444")} stroke={ink} strokeWidth={2} />
          <circle cx="76" cy="48" r="5" fill={f("#ef4444")} stroke={ink} strokeWidth={2} />
          <circle cx="58" cy="34" r="5" fill={f("#ef4444")} stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  mountain: ({ f, ink, sw, sil }) => (
    <>
      <circle cx="88" cy="28" r="14" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      <polygon points="10,104 48,34 86,104" fill={f("#64748b")} stroke={ink} strokeWidth={sw} />
      <polygon points="48,104 82,48 112,104" fill={f("#94a3b8")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <polygon points="48,34 36,56 44,52 48,58 54,52 60,56" fill={f("#ffffff")} stroke={ink} strokeWidth={2.2} />
          <polygon points="82,48 72,66 78,63 82,68 87,63 92,66" fill={f("#ffffff")} stroke={ink} strokeWidth={2.2} />
        </>
      )}
    </>
  ),

  cactus: ({ f, ink, sw, sil }) => (
    <>
      <polygon points="36,80 84,80 78,108 42,108" fill={f("#d97706")} stroke={ink} strokeWidth={sw} />
      <rect x="32" y="72" width="56" height="10" rx="3" fill={f("#b45309")} stroke={ink} strokeWidth={sw} />
      <path d="M48 72 L48 28 C48 16 72 16 72 28 L72 72 Z" fill={f("#22c55e")} stroke={ink} strokeWidth={sw} />
      <path d="M48 54 L34 54 C26 54 26 36 34 36 C38 36 38 46 38 46 L48 46" fill={f("#22c55e")} stroke={ink} strokeWidth={sw} />
      <path d="M72 48 L86 48 C94 48 94 30 86 30 C82 30 82 40 82 40 L72 40" fill={f("#22c55e")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <circle cx="60" cy="18" r="6" fill={f("#f43f5e")} stroke={ink} strokeWidth={2} />
          <line x1="60" y1="28" x2="60" y2="68" stroke={ink} strokeWidth={2} strokeDasharray="3 5" />
        </>
      )}
    </>
  ),
} satisfies Record<string, ArtRenderer>;
