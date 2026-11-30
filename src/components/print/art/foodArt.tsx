import type { ArtRenderer } from "./types";

export const FOOD_ART = {
  apple: ({ f, ink, sw, out, sil }) => (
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
  ),

  pear: ({ f, ink, sw, sil }) => (
    <>
      <path d="M60 26 C60 16 64 12 68 10" stroke={ink} strokeWidth={sw + 1.2} />
      <path d="M62 20 C74 12 86 16 84 26 C74 28 66 26 62 20 Z" fill={f("#65a30d")} stroke={ink} strokeWidth={sw} />
      <path
        d="M60 26 C46 26 42 42 40 54 C32 64 26 74 28 88 C30 102 44 108 60 108 C76 108 90 102 92 88 C94 74 88 64 80 54 C78 42 74 26 60 26 Z"
        fill={f("#bef264")}
        stroke={ink}
        strokeWidth={sw}
      />
      {!sil && <path d="M40 76 C38 84 42 92 48 96" stroke={ink} strokeWidth={2.2} />}
    </>
  ),

  banana: ({ f, ink, sw, sil }) => (
    <>
      <path
        d="M24 76 C44 102 88 94 100 40 C102 30 98 22 92 20 L84 26 C86 34 82 54 66 68 C52 78 36 78 26 68 Z"
        fill={f("#facc15")}
        stroke={ink}
        strokeWidth={sw}
      />
      {!sil && (
        <>
          <path d="M84 26 L92 20 L95 26" stroke={ink} strokeWidth={sw} />
          <path d="M42 78 C58 80 78 68 88 44" stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  grapes: ({ f, ink, sw }) => (
    <>
      <path d="M60 12 L60 26" stroke={ink} strokeWidth={sw + 1.2} />
      <path d="M60 22 C74 14 88 18 86 30 C74 32 66 28 60 22 Z" fill={f("#22c55e")} stroke={ink} strokeWidth={sw} />
      {[
        [42, 40], [60, 40], [78, 40],
        [34, 56], [51, 56], [69, 56], [86, 56],
        [42, 72], [60, 72], [78, 72],
        [51, 88], [69, 88],
        [60, 102],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="10.5" fill={f("#a855f7")} stroke={ink} strokeWidth={sw - 0.2} />
      ))}
    </>
  ),

  strawberry: ({ f, ink, sw, sil }) => (
    <>
      <path d="M34 36 C26 56 38 96 60 106 C82 96 94 56 86 36 C74 30 46 30 34 36 Z" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
      <path d="M36 36 L48 24 L60 32 L72 24 L84 36 L72 42 L60 36 L48 42 Z" fill={f("#22c55e")} stroke={ink} strokeWidth={sw} />
      <line x1="60" y1="14" x2="60" y2="28" stroke={ink} strokeWidth={sw + 0.8} />
      {!sil && (
        <>
          <circle cx="48" cy="54" r="2.2" fill={f("#fef08a")} stroke={ink} strokeWidth={1.4} />
          <circle cx="64" cy="52" r="2.2" fill={f("#fef08a")} stroke={ink} strokeWidth={1.4} />
          <circle cx="76" cy="58" r="2.2" fill={f("#fef08a")} stroke={ink} strokeWidth={1.4} />
          <circle cx="52" cy="72" r="2.2" fill={f("#fef08a")} stroke={ink} strokeWidth={1.4} />
          <circle cx="68" cy="72" r="2.2" fill={f("#fef08a")} stroke={ink} strokeWidth={1.4} />
          <circle cx="60" cy="88" r="2.2" fill={f("#fef08a")} stroke={ink} strokeWidth={1.4} />
        </>
      )}
    </>
  ),

  cherry: ({ f, ink, sw, sil }) => (
    <>
      <path d="M40 68 C44 42 54 26 68 18 C72 34 78 52 82 68" stroke={ink} strokeWidth={sw + 0.8} />
      <path d="M68 18 C82 14 96 20 94 32 C82 34 72 28 68 18 Z" fill={f("#22c55e")} stroke={ink} strokeWidth={sw} />
      <circle cx="38" cy="82" r="20" fill={f("#dc2626")} stroke={ink} strokeWidth={sw} />
      <circle cx="80" cy="84" r="20" fill={f("#dc2626")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <path d="M29 76 C29 70 34 68 38 68" stroke={ink} strokeWidth={2} />
          <path d="M71 78 C71 72 76 70 80 70" stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  watermelon: ({ f, ink, sw, sil }) => (
    <>
      <path d="M14 48 C14 86 36 104 60 104 C84 104 106 86 106 48 Z" fill={f("#16a34a")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <path d="M22 50 C22 80 40 94 60 94 C80 94 98 80 98 50 Z" fill={f("#ef4444")} stroke={ink} strokeWidth={sw - 0.4} />
          <ellipse cx="44" cy="64" rx="2.5" ry="4" fill={ink} />
          <ellipse cx="60" cy="70" rx="2.5" ry="4" fill={ink} />
          <ellipse cx="76" cy="64" rx="2.5" ry="4" fill={ink} />
          <ellipse cx="52" cy="80" rx="2.5" ry="4" fill={ink} />
          <ellipse cx="68" cy="80" rx="2.5" ry="4" fill={ink} />
        </>
      )}
    </>
  ),

  lemon: ({ f, ink, sw, sil }) => (
    <>
      <path d="M16 62 C16 40 38 28 60 28 C82 28 104 40 104 62 C104 84 82 96 60 96 C38 96 16 84 16 62 Z" fill={f("#fde047")} stroke={ink} strokeWidth={sw} />
      <circle cx="14" cy="62" r="5" fill={f("#fde047")} stroke={ink} strokeWidth={sw - 0.3} />
      <circle cx="106" cy="62" r="5" fill={f("#fde047")} stroke={ink} strokeWidth={sw - 0.3} />
      <path d="M62 28 C72 14 88 14 90 24 C80 28 70 28 62 28 Z" fill={f("#22c55e")} stroke={ink} strokeWidth={sw} />
      {!sil && <path d="M34 48 C44 40 60 38 74 42" stroke={ink} strokeWidth={2} />}
    </>
  ),

  orange: ({ f, ink, sw, sil }) => (
    <>
      <path d="M60 24 C60 16 64 12 68 12" stroke={ink} strokeWidth={sw + 1} />
      <path d="M62 22 C76 12 90 16 88 28 C76 30 68 28 62 22 Z" fill={f("#22c55e")} stroke={ink} strokeWidth={sw} />
      <circle cx="60" cy="66" r="38" fill={f("#fb923c")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <circle cx="44" cy="54" r="2" fill={ink} />
          <circle cx="52" cy="48" r="2" fill={ink} />
          <circle cx="42" cy="66" r="2" fill={ink} />
        </>
      )}
    </>
  ),

  carrot: ({ f, ink, sw, sil }) => (
    <>
      <path d="M60 36 L44 12 M60 36 L60 10 M60 36 L76 12" stroke={sil ? ink : "#16a34a"} strokeWidth={sw + 1.8} />
      <path d="M36 42 C36 32 84 32 84 42 L66 106 C64 110 56 110 54 106 Z" fill={f("#f97316")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <line x1="42" y1="54" x2="62" y2="54" stroke={ink} strokeWidth={2.2} />
          <line x1="56" y1="68" x2="76" y2="68" stroke={ink} strokeWidth={2.2} />
          <line x1="48" y1="82" x2="66" y2="82" stroke={ink} strokeWidth={2.2} />
        </>
      )}
    </>
  ),

  tomato: ({ f, ink, sw, sil }) => (
    <>
      <circle cx="60" cy="66" r="38" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
      <path d="M38 34 L52 28 L60 16 L68 28 L82 34 L68 40 L60 34 L52 40 Z" fill={f("#16a34a")} stroke={ink} strokeWidth={sw} />
      {!sil && <path d="M36 56 C34 66 36 76 42 82" stroke={ink} strokeWidth={2.2} />}
    </>
  ),

  pumpkin: ({ f, ink, sw, sil }) => (
    <>
      <path d="M56 34 C56 20 62 14 70 14 L72 22 C66 24 64 28 64 34 Z" fill={f("#16a34a")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="60" cy="68" rx="44" ry="34" fill={f("#f97316")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <ellipse cx="60" cy="68" rx="28" ry="34" fill="none" stroke={ink} strokeWidth={2.4} />
          <ellipse cx="60" cy="68" rx="13" ry="34" fill="none" stroke={ink} strokeWidth={2.2} />
        </>
      )}
    </>
  ),

  corn: ({ f, ink, sw, sil }) => (
    <>
      <ellipse cx="60" cy="54" rx="22" ry="38" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      <path d="M38 56 C22 64 22 92 46 106 L60 94 C46 84 40 70 38 56 Z" fill={f("#22c55e")} stroke={ink} strokeWidth={sw} />
      <path d="M82 56 C98 64 98 92 74 106 L60 94 C74 84 80 70 82 56 Z" fill={f("#22c55e")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <line x1="42" y1="36" x2="78" y2="36" stroke={ink} strokeWidth={1.8} />
          <line x1="39" y1="50" x2="81" y2="50" stroke={ink} strokeWidth={1.8} />
          <line x1="42" y1="64" x2="78" y2="64" stroke={ink} strokeWidth={1.8} />
          <line x1="52" y1="20" x2="52" y2="82" stroke={ink} strokeWidth={1.8} />
          <line x1="68" y1="20" x2="68" y2="82" stroke={ink} strokeWidth={1.8} />
        </>
      )}
    </>
  ),

  pepper: ({ f, ink, sw, sil }) => (
    <>
      <path d="M58 28 C58 18 64 12 72 14" stroke={ink} strokeWidth={sw + 1.4} />
      <path d="M30 44 C26 32 42 26 52 32 C58 28 64 28 68 32 C78 26 94 32 90 44 C94 74 84 102 68 102 C63 102 61 98 60 98 C59 98 57 102 52 102 C36 102 26 74 30 44 Z" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <path d="M50 34 C46 56 48 80 54 98" stroke={ink} strokeWidth={2} />
          <path d="M70 34 C74 56 72 80 66 98" stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  bread: ({ f, ink, sw, sil }) => (
    <>
      <path d="M16 74 C16 42 36 30 60 30 C84 30 104 42 104 74 C104 88 94 94 84 94 L36 94 C26 94 16 88 16 74 Z" fill={f("#f59e0b")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <path d="M36 44 Q42 54 36 62 M58 40 Q64 52 58 62 M80 44 Q86 54 80 62" stroke={ink} strokeWidth={2.6} />
          <line x1="20" y1="78" x2="100" y2="78" stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  cheese: ({ f, ink, sw, sil }) => (
    <>
      <polygon points="16,58 98,28 104,54 16,58" fill={f("#fde047")} stroke={ink} strokeWidth={sw} />
      <polygon points="16,58 104,54 104,96 16,96" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <circle cx="38" cy="76" r="8" fill="#ffffff" stroke={ink} strokeWidth={2.2} />
          <circle cx="72" cy="70" r="6" fill="#ffffff" stroke={ink} strokeWidth={2.2} />
          <circle cx="86" cy="84" r="5" fill="#ffffff" stroke={ink} strokeWidth={2.2} />
          <circle cx="56" cy="86" r="4" fill="#ffffff" stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  ice_cream: ({ f, ink, sw, sil }) => (
    <>
      <polygon points="36,58 84,58 60,110" fill={f("#f59e0b")} stroke={ink} strokeWidth={sw} />
      <circle cx="46" cy="48" r="16" fill={f("#fbcfe8")} stroke={ink} strokeWidth={sw} />
      <circle cx="74" cy="48" r="16" fill={f("#fde68a")} stroke={ink} strokeWidth={sw} />
      <circle cx="60" cy="30" r="16" fill={f("#f472b6")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <circle cx="60" cy="12" r="5" fill={f("#ef4444")} stroke={ink} strokeWidth={2} />
          <path d="M44 70 L74 70 M50 84 L70 84" stroke={ink} strokeWidth={1.8} />
        </>
      )}
    </>
  ),
} satisfies Record<string, ArtRenderer>;
