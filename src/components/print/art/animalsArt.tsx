import type { ArtRenderer } from "./types";

export const ANIMALS_ART = {
  hedgehog: ({ f, ink, sw, sil, eye }) => (
    <>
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
  ),

  bunny: ({ f, ink, sw, sil, eye }) => (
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
        </>
      )}
    </>
  ),

  cat: ({ f, ink, sw, sil, eye }) => (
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
  ),

  dog: ({ f, ink, sw, sil, eye }) => (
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
  ),

  bear: ({ f, ink, sw, sil, eye }) => (
    <>
      <circle cx="36" cy="30" r="11" fill={f("#b45309")} stroke={ink} strokeWidth={sw} />
      <circle cx="84" cy="30" r="11" fill={f("#b45309")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="60" cy="86" rx="26" ry="22" fill={f("#b45309")} stroke={ink} strokeWidth={sw} />
      <circle cx="60" cy="48" r="24" fill={f("#b45309")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="38" cy="96" rx="10" ry="8" fill={f("#d97706")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="82" cy="96" rx="10" ry="8" fill={f("#d97706")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <ellipse cx="60" cy="86" rx="14" ry="12" fill={f("#fde68a")} stroke={ink} strokeWidth={2} />
          <ellipse cx="60" cy="56" rx="11" ry="8.5" fill={f("#fde68a")} stroke={ink} strokeWidth={2} />
          <circle cx="50" cy="44" r="3" fill={eye} />
          <circle cx="70" cy="44" r="3" fill={eye} />
          <ellipse cx="60" cy="53" rx="4.5" ry="3.2" fill={eye} />
          <path d="M54 61 Q60 65 66 61" stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  owl: ({ f, ink, sw, sil, eye }) => (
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
        </>
      )}
    </>
  ),

  butterfly: ({ f, ink, sw, sil }) => (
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
        </>
      )}
    </>
  ),

  ladybug: ({ f, ink, sw, out, sil, eye }) => (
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
        </>
      )}
    </>
  ),

  bee: ({ f, ink, sw, out, sil, eye }) => (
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
  ),

  fish: ({ f, ink, sw, sil, eye }) => (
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
        </>
      )}
    </>
  ),

  snail: ({ f, ink, sw, sil }) => (
    <>
      <path d="M22 92 C24 80 44 82 68 82 C84 82 94 68 98 62 C104 62 106 72 102 84 C96 96 76 98 22 98 Z" fill={f("#fde68a")} stroke={ink} strokeWidth={sw} />
      <path d="M96 62 L92 44 M102 64 L106 46" stroke={ink} strokeWidth={sw - 0.3} />
      <circle cx="91" cy="42" r="3.5" fill={f("#ffffff")} stroke={ink} strokeWidth={2} />
      <circle cx="106" cy="44" r="3.5" fill={f("#ffffff")} stroke={ink} strokeWidth={2} />
      <circle cx="54" cy="62" r="26" fill={f("#fb923c")} stroke={ink} strokeWidth={sw} />
      {!sil && <path d="M54 62 C54 54 64 54 64 62 C64 74 44 74 44 60 C44 44 70 44 72 62" stroke={ink} strokeWidth={2.6} />}
    </>
  ),

  turtle: ({ f, ink, sw, sil, eye }) => (
    <>
      <ellipse cx="96" cy="66" rx="13" ry="11" fill={f("#84cc16")} stroke={ink} strokeWidth={sw} />
      <rect x="34" y="80" width="14" height="16" rx="6" fill={f("#84cc16")} stroke={ink} strokeWidth={sw} />
      <rect x="66" y="80" width="14" height="16" rx="6" fill={f("#84cc16")} stroke={ink} strokeWidth={sw} />
      <polygon points="24,78 14,74 24,84" fill={f("#84cc16")} stroke={ink} strokeWidth={sw - 0.4} />
      <path d="M24 80 C24 44 42 34 58 34 C74 34 88 46 88 80 Z" fill={f("#16a34a")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <polygon points="56,46 68,54 64,68 48,68 44,54" fill={f("#4ade80")} stroke={ink} strokeWidth={2.2} />
          <circle cx="100" cy="63" r="2.5" fill={eye} />
          <path d="M96 71 Q102 74 106 70" stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  /* ──────────────── 24 НОВИ ЖИВОТНИ ──────────────── */

  cow: ({ f, ink, sw, sil, eye }) => (
    <>
      <path d="M36 28 C30 18 36 12 42 22 M84 28 C90 18 84 12 78 22" stroke={ink} strokeWidth={sw + 1} />
      <ellipse cx="26" cy="40" rx="10" ry="6" transform="rotate(-18 26 40)" fill={f("#ffffff")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="94" cy="40" rx="10" ry="6" transform="rotate(18 94 40)" fill={f("#ffffff")} stroke={ink} strokeWidth={sw} />
      <rect x="36" y="72" width="48" height="32" rx="12" fill={f("#ffffff")} stroke={ink} strokeWidth={sw} />
      <circle cx="60" cy="48" r="24" fill={f("#ffffff")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <ellipse cx="60" cy="60" rx="18" ry="12" fill={f("#fbcfe8")} stroke={ink} strokeWidth={2.2} />
          <circle cx="46" cy="40" r="6" fill={f("#334155")} stroke={ink} strokeWidth={1.8} />
          <circle cx="48" cy="42" r="2.6" fill={eye} />
          <circle cx="72" cy="42" r="2.6" fill={eye} />
          <circle cx="53" cy="59" r="2.5" fill={eye} />
          <circle cx="67" cy="59" r="2.5" fill={eye} />
          <ellipse cx="48" cy="88" rx="8" ry="6" fill={f("#334155")} stroke={ink} strokeWidth={1.8} />
          <ellipse cx="72" cy="92" rx="6" ry="5" fill={f("#334155")} stroke={ink} strokeWidth={1.8} />
        </>
      )}
    </>
  ),

  pig: ({ f, ink, sw, sil, eye }) => (
    <>
      <polygon points="36,36 26,18 48,26" fill={f("#f9a8d4")} stroke={ink} strokeWidth={sw} />
      <polygon points="84,36 94,18 72,26" fill={f("#f9a8d4")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="60" cy="88" rx="26" ry="20" fill={f("#fbcfe8")} stroke={ink} strokeWidth={sw} />
      <circle cx="60" cy="50" r="26" fill={f("#fbcfe8")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <ellipse cx="60" cy="58" rx="13" ry="9" fill={f("#f472b6")} stroke={ink} strokeWidth={2.2} />
          <circle cx="55" cy="58" r="2.4" fill={eye} />
          <circle cx="65" cy="58" r="2.4" fill={eye} />
          <circle cx="48" cy="44" r="3" fill={eye} />
          <circle cx="72" cy="44" r="3" fill={eye} />
        </>
      )}
    </>
  ),

  sheep: ({ f, ink, sw, sil, eye }) => (
    <>
      <rect x="38" y="84" width="10" height="20" rx="4" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
      <rect x="72" y="84" width="10" height="20" rx="4" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
      <path d="M26 70 C16 66 18 48 30 46 C32 32 48 26 60 32 C72 26 88 32 90 46 C102 48 104 66 94 70 C96 84 82 90 72 86 C64 92 56 92 48 86 C38 90 24 84 26 70 Z" fill={f("#f8fafc")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="60" cy="58" rx="18" ry="16" fill={f("#334155")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="36" cy="54" rx="8" ry="4" transform="rotate(-18 36 54)" fill={f("#334155")} stroke={ink} strokeWidth={sw - 0.3} />
      <ellipse cx="84" cy="54" rx="8" ry="4" transform="rotate(18 84 54)" fill={f("#334155")} stroke={ink} strokeWidth={sw - 0.3} />
      {!sil && (
        <>
          <circle cx="53" cy="55" r="3" fill="#ffffff" />
          <circle cx="67" cy="55" r="3" fill="#ffffff" />
          <path d="M55 64 Q60 68 65 64" stroke="#ffffff" strokeWidth={2} />
          <circle cx="53" cy="55" r="1.4" fill={eye} />
          <circle cx="67" cy="55" r="1.4" fill={eye} />
        </>
      )}
    </>
  ),

  chicken: ({ f, ink, sw, sil, eye }) => (
    <>
      <path d="M50 96 L46 108 M50 104 L56 108 M70 96 L74 108 M70 104 L64 108" stroke={ink} strokeWidth={sw} />
      <circle cx="60" cy="74" r="24" fill={f("#fde047")} stroke={ink} strokeWidth={sw} />
      <circle cx="60" cy="40" r="18" fill={f("#fde047")} stroke={ink} strokeWidth={sw} />
      <path d="M36 68 C22 62 24 80 38 80 Z" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      <path d="M84 68 C98 62 96 80 82 80 Z" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <circle cx="53" cy="36" r="2.8" fill={eye} />
          <circle cx="67" cy="36" r="2.8" fill={eye} />
          <polygon points="60,40 54,48 66,48" fill={f("#f97316")} stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  rooster: ({ f, ink, sw, sil, eye }) => (
    <>
      <path d="M52 94 L48 108 M68 94 L72 108" stroke={ink} strokeWidth={sw} />
      <path d="M28 52 C14 34 22 18 38 30 C28 24 38 14 48 34 L46 66 Z" fill={f("#16a34a")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="62" cy="72" rx="28" ry="22" fill={f("#f97316")} stroke={ink} strokeWidth={sw} />
      <circle cx="80" cy="40" r="15" fill={f("#fb923c")} stroke={ink} strokeWidth={sw} />
      <path d="M70 26 C70 16 78 16 78 24 C82 14 90 16 88 26 Z" fill={f("#ef4444")} stroke={ink} strokeWidth={2.2} />
      <polygon points="94,38 106,42 94,46" fill={f("#facc15")} stroke={ink} strokeWidth={2} />
      {!sil && (
        <>
          <circle cx="84" cy="37" r="2.6" fill={eye} />
          <path d="M50 70 Q64 80 76 68" stroke={ink} strokeWidth={2.2} />
        </>
      )}
    </>
  ),

  duck: ({ f, ink, sw, sil, eye }) => (
    <>
      <ellipse cx="56" cy="76" rx="34" ry="22" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      <polygon points="24,68 12,56 28,60" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      <circle cx="76" cy="42" r="18" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      <path d="M92 40 C104 40 108 48 92 50 Z" fill={f("#f97316")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <circle cx="80" cy="38" r="2.8" fill={eye} />
          <path d="M44 74 Q58 84 72 74" stroke={ink} strokeWidth={2.4} />
          <path d="M14 102 Q30 96 46 102 T78 102 T106 102" stroke={ink} strokeWidth={2.2} />
        </>
      )}
    </>
  ),

  horse: ({ f, ink, sw, sil, eye }) => (
    <>
      <rect x="30" y="76" width="10" height="28" rx="3" fill={f("#92400e")} stroke={ink} strokeWidth={sw} />
      <rect x="74" y="76" width="10" height="28" rx="3" fill={f("#92400e")} stroke={ink} strokeWidth={sw} />
      <path d="M24 62 C12 68 12 86 20 92" stroke={ink} strokeWidth={sw + 2} />
      <rect x="26" y="54" width="60" height="28" rx="12" fill={f("#b45309")} stroke={ink} strokeWidth={sw} />
      <path d="M72 58 L80 26 L98 34 L106 50 L92 56 L84 62 Z" fill={f("#b45309")} stroke={ink} strokeWidth={sw} />
      <polygon points="78,28 76,14 86,24" fill={f("#b45309")} stroke={ink} strokeWidth={sw - 0.3} />
      <path d="M68 54 C66 36 70 24 78 24" stroke={ink} strokeWidth={sw + 2} />
      {!sil && <circle cx="90" cy="38" r="2.5" fill={eye} />}
    </>
  ),

  mouse: ({ f, ink, sw, sil, eye }) => (
    <>
      <path d="M22 86 C10 86 10 66 24 66" stroke={ink} strokeWidth={sw} />
      <circle cx="42" cy="34" r="15" fill={f("#cbd5e1")} stroke={ink} strokeWidth={sw} />
      <circle cx="78" cy="34" r="15" fill={f("#cbd5e1")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="60" cy="76" rx="28" ry="22" fill={f("#cbd5e1")} stroke={ink} strokeWidth={sw} />
      <circle cx="60" cy="54" r="20" fill={f("#cbd5e1")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <circle cx="42" cy="34" r="8" fill={f("#fbcfe8")} stroke={ink} strokeWidth={1.8} />
          <circle cx="78" cy="34" r="8" fill={f("#fbcfe8")} stroke={ink} strokeWidth={1.8} />
          <circle cx="52" cy="51" r="2.6" fill={eye} />
          <circle cx="68" cy="51" r="2.6" fill={eye} />
          <circle cx="60" cy="58" r="3.5" fill={f("#f472b6")} stroke={ink} strokeWidth={1.6} />
          <path d="M34 58 L46 58 M74 58 L86 58" stroke={ink} strokeWidth={1.8} />
        </>
      )}
    </>
  ),

  fox: ({ f, ink, sw, sil, eye }) => (
    <>
      <path d="M78 86 C104 84 108 58 94 52 C86 60 80 72 74 82 Z" fill={f("#ea580c")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="56" cy="86" rx="22" ry="18" fill={f("#f97316")} stroke={ink} strokeWidth={sw} />
      <polygon points="32,48 28,18 50,34" fill={f("#f97316")} stroke={ink} strokeWidth={sw} />
      <polygon points="80,48 84,18 62,34" fill={f("#f97316")} stroke={ink} strokeWidth={sw} />
      <polygon points="28,46 56,28 84,46 56,74" fill={f("#f97316")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <polygon points="34,52 56,74 78,52 66,54 56,60 46,54" fill={f("#ffffff")} stroke={ink} strokeWidth={2} />
          <circle cx="46" cy="46" r="2.8" fill={eye} />
          <circle cx="66" cy="46" r="2.8" fill={eye} />
          <circle cx="56" cy="70" r="3.8" fill={eye} />
        </>
      )}
    </>
  ),

  squirrel: ({ f, ink, sw, sil, eye }) => (
    <>
      <path d="M52 88 C20 92 14 48 34 26 C46 16 56 26 48 44 C40 58 46 72 56 76 Z" fill={f("#c2410c")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="66" cy="80" rx="18" ry="22" fill={f("#ea580c")} stroke={ink} strokeWidth={sw} />
      <circle cx="74" cy="46" r="16" fill={f("#ea580c")} stroke={ink} strokeWidth={sw} />
      <polygon points="64,34 62,20 72,30" fill={f("#ea580c")} stroke={ink} strokeWidth={sw - 0.3} />
      <polygon points="78,34 82,20 86,34" fill={f("#ea580c")} stroke={ink} strokeWidth={sw - 0.3} />
      {!sil && (
        <>
          <circle cx="80" cy="44" r="2.6" fill={eye} />
          <circle cx="89" cy="49" r="3" fill={eye} />
          <ellipse cx="72" cy="82" rx="9" ry="13" fill={f("#fde68a")} stroke={ink} strokeWidth={1.8} />
        </>
      )}
    </>
  ),

  deer: ({ f, ink, sw, sil, eye }) => (
    <>
      <path d="M48 32 L38 12 M44 22 L32 22 M72 32 L82 12 M76 22 L88 22" stroke={ink} strokeWidth={sw} />
      <ellipse cx="34" cy="42" rx="10" ry="5" transform="rotate(-22 34 42)" fill={f("#d97706")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="86" cy="42" rx="10" ry="5" transform="rotate(22 86 42)" fill={f("#d97706")} stroke={ink} strokeWidth={sw} />
      <rect x="44" y="76" width="32" height="28" rx="10" fill={f("#d97706")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="60" cy="54" rx="20" ry="24" fill={f("#f59e0b")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <circle cx="51" cy="50" r="2.8" fill={eye} />
          <circle cx="69" cy="50" r="2.8" fill={eye} />
          <ellipse cx="60" cy="64" rx="5" ry="4" fill={eye} />
          <circle cx="52" cy="88" r="3" fill="#ffffff" />
          <circle cx="68" cy="92" r="3" fill="#ffffff" />
        </>
      )}
    </>
  ),

  wolf: ({ f, ink, sw, sil, eye }) => (
    <>
      <polygon points="34,44 30,16 52,32" fill={f("#64748b")} stroke={ink} strokeWidth={sw} />
      <polygon points="86,44 90,16 68,32" fill={f("#64748b")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="60" cy="88" rx="24" ry="18" fill={f("#64748b")} stroke={ink} strokeWidth={sw} />
      <path d="M34 46 C34 32 86 32 86 46 L76 72 L60 78 L44 72 Z" fill={f("#94a3b8")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <polygon points="44,58 60,78 76,58 60,64" fill={f("#f1f5f9")} stroke={ink} strokeWidth={2} />
          <circle cx="48" cy="48" r="2.8" fill={eye} />
          <circle cx="72" cy="48" r="2.8" fill={eye} />
          <circle cx="60" cy="72" r="4" fill={eye} />
        </>
      )}
    </>
  ),

  frog: ({ f, ink, sw, sil, eye }) => (
    <>
      <circle cx="40" cy="36" r="13" fill={f("#4ade80")} stroke={ink} strokeWidth={sw} />
      <circle cx="80" cy="36" r="13" fill={f("#4ade80")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="60" cy="68" rx="34" ry="26" fill={f("#22c55e")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="30" cy="92" rx="12" ry="7" fill={f("#16a34a")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="90" cy="92" rx="12" ry="7" fill={f("#16a34a")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <circle cx="40" cy="36" r="6" fill="#ffffff" stroke={ink} strokeWidth={2} />
          <circle cx="80" cy="36" r="6" fill="#ffffff" stroke={ink} strokeWidth={2} />
          <circle cx="40" cy="36" r="2.8" fill={eye} />
          <circle cx="80" cy="36" r="2.8" fill={eye} />
          <path d="M40 66 Q60 80 80 66" stroke={ink} strokeWidth={2.8} />
        </>
      )}
    </>
  ),

  lion: ({ f, ink, sw, sil, eye }) => (
    <>
      <circle cx="60" cy="58" r="42" fill={f("#d97706")} stroke={ink} strokeWidth={sw} strokeDasharray={sil ? undefined : "10 4"} />
      <circle cx="60" cy="58" r="36" fill={f("#ea580c")} stroke={ink} strokeWidth={sw} />
      <circle cx="38" cy="32" r="9" fill={f("#fbbf24")} stroke={ink} strokeWidth={sw} />
      <circle cx="82" cy="32" r="9" fill={f("#fbbf24")} stroke={ink} strokeWidth={sw} />
      <circle cx="60" cy="60" r="24" fill={f("#fbbf24")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <circle cx="50" cy="56" r="3" fill={eye} />
          <circle cx="70" cy="56" r="3" fill={eye} />
          <polygon points="60,62 54,68 66,68" fill={f("#92400e")} stroke={ink} strokeWidth={1.8} />
          <path d="M52 74 Q60 79 68 74" stroke={ink} strokeWidth={2.2} />
        </>
      )}
    </>
  ),

  elephant: ({ f, ink, sw, sil, eye }) => (
    <>
      <ellipse cx="26" cy="52" rx="18" ry="26" fill={f("#94a3b8")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="94" cy="52" rx="18" ry="26" fill={f("#94a3b8")} stroke={ink} strokeWidth={sw} />
      <rect x="38" y="76" width="44" height="28" rx="10" fill={f("#94a3b8")} stroke={ink} strokeWidth={sw} />
      <circle cx="60" cy="52" r="24" fill={f("#cbd5e1")} stroke={ink} strokeWidth={sw} />
      <path d="M54 60 C54 84 62 96 74 92 C78 90 78 84 72 84 C66 84 64 74 66 60 Z" fill={f("#cbd5e1")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <circle cx="49" cy="48" r="3" fill={eye} />
          <circle cx="71" cy="48" r="3" fill={eye} />
        </>
      )}
    </>
  ),

  giraffe: ({ f, ink, sw, sil, eye }) => (
    <>
      <rect x="34" y="84" width="8" height="22" rx="3" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      <rect x="64" y="84" width="8" height="22" rx="3" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="52" cy="78" rx="22" ry="14" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      <polygon points="56,70 64,26 78,28 70,74" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="78" cy="28" rx="16" ry="11" fill={f("#facc15")} stroke={ink} strokeWidth={sw} />
      <line x1="68" y1="18" x2="66" y2="10" stroke={ink} strokeWidth={sw} />
      <line x1="76" y1="18" x2="78" y2="10" stroke={ink} strokeWidth={sw} />
      <circle cx="66" cy="10" r="3" fill={f("#92400e")} stroke={ink} strokeWidth={1.6} />
      <circle cx="78" cy="10" r="3" fill={f("#92400e")} stroke={ink} strokeWidth={1.6} />
      {!sil && (
        <>
          <circle cx="82" cy="25" r="2.4" fill={eye} />
          <circle cx="46" cy="76" r="4" fill={f("#b45309")} stroke={ink} strokeWidth={1.6} />
          <circle cx="60" cy="80" r="3.5" fill={f("#b45309")} stroke={ink} strokeWidth={1.6} />
          <circle cx="66" cy="52" r="3.5" fill={f("#b45309")} stroke={ink} strokeWidth={1.6} />
        </>
      )}
    </>
  ),

  monkey: ({ f, ink, sw, sil, eye }) => (
    <>
      <circle cx="28" cy="48" r="12" fill={f("#92400e")} stroke={ink} strokeWidth={sw} />
      <circle cx="92" cy="48" r="12" fill={f("#92400e")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="60" cy="86" rx="22" ry="20" fill={f("#92400e")} stroke={ink} strokeWidth={sw} />
      <circle cx="60" cy="48" r="24" fill={f("#92400e")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <circle cx="28" cy="48" r="6" fill={f("#fde68a")} stroke={ink} strokeWidth={1.8} />
          <circle cx="92" cy="48" r="6" fill={f("#fde68a")} stroke={ink} strokeWidth={1.8} />
          <path d="M44 48 C44 36 56 36 60 44 C64 36 76 36 76 48 C78 62 70 70 60 70 C50 70 42 62 44 48 Z" fill={f("#fde68a")} stroke={ink} strokeWidth={2} />
          <circle cx="51" cy="47" r="2.8" fill={eye} />
          <circle cx="69" cy="47" r="2.8" fill={eye} />
          <path d="M51 60 Q60 66 69 60" stroke={ink} strokeWidth={2.2} />
        </>
      )}
    </>
  ),

  penguin: ({ f, ink, sw, sil, eye }) => (
    <>
      <ellipse cx="44" cy="102" rx="10" ry="5" fill={f("#f97316")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="76" cy="102" rx="10" ry="5" fill={f("#f97316")} stroke={ink} strokeWidth={sw} />
      <ellipse cx="60" cy="60" rx="30" ry="42" fill={f("#1e293b")} stroke={ink} strokeWidth={sw} />
      <path d="M32 54 C18 64 18 82 32 82 Z" fill={f("#1e293b")} stroke={ink} strokeWidth={sw} />
      <path d="M88 54 C102 64 102 82 88 82 Z" fill={f("#1e293b")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <ellipse cx="60" cy="70" rx="20" ry="28" fill="#ffffff" stroke={ink} strokeWidth={2} />
          <circle cx="50" cy="40" r="6" fill="#ffffff" stroke={ink} strokeWidth={1.8} />
          <circle cx="70" cy="40" r="6" fill="#ffffff" stroke={ink} strokeWidth={1.8} />
          <circle cx="51" cy="40" r="2.4" fill={eye} />
          <circle cx="69" cy="40" r="2.4" fill={eye} />
          <polygon points="60,44 53,53 67,53" fill={f("#f97316")} stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  whale: ({ f, ink, sw, sil, eye }) => (
    <>
      {!sil && (
        <>
          <path d="M52 38 C52 24 44 16 36 18 M56 38 C56 24 64 16 72 18" stroke={ink} strokeWidth={sw - 0.2} />
        </>
      )}
      <path d="M16 72 C16 44 38 38 62 38 C82 38 88 56 92 68 L106 54 L102 74 L108 86 L88 80 C80 90 36 94 16 72 Z" fill={f("#38bdf8")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <circle cx="34" cy="60" r="3" fill={eye} />
          <path d="M18 72 Q36 80 54 74" stroke={ink} strokeWidth={2.2} />
        </>
      )}
    </>
  ),

  octopus: ({ f, ink, sw, sil, eye }) => (
    <>
      <path d="M36 68 C22 76 16 92 26 98 M46 72 C38 88 36 102 46 104 M60 74 L60 104 M74 72 C82 88 84 102 74 104 M84 68 C98 76 104 92 94 98" stroke={sil ? ink : "#a855f7"} strokeWidth={sw + 4} />
      <circle cx="60" cy="46" r="28" fill={f("#c084fc")} stroke={ink} strokeWidth={sw} />
      {!sil && (
        <>
          <circle cx="49" cy="46" r="5" fill="#ffffff" stroke={ink} strokeWidth={2} />
          <circle cx="71" cy="46" r="5" fill="#ffffff" stroke={ink} strokeWidth={2} />
          <circle cx="49" cy="46" r="2.2" fill={eye} />
          <circle cx="71" cy="46" r="2.2" fill={eye} />
          <path d="M52 58 Q60 64 68 58" stroke={ink} strokeWidth={2.2} />
        </>
      )}
    </>
  ),

  crab: ({ f, ink, sw, sil, eye }) => (
    <>
      <path d="M32 58 C18 46 16 26 30 22 C36 28 32 34 26 36 C32 42 36 48 40 54" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
      <path d="M88 58 C102 46 104 26 90 22 C84 28 88 34 94 36 C88 42 84 48 80 54" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
      <path d="M30 74 L14 82 M32 84 L18 94 M90 74 L106 82 M88 84 L102 94" stroke={ink} strokeWidth={sw} />
      <ellipse cx="60" cy="74" rx="30" ry="20" fill={f("#ef4444")} stroke={ink} strokeWidth={sw} />
      <line x1="48" y1="54" x2="46" y2="42" stroke={ink} strokeWidth={sw} />
      <line x1="72" y1="54" x2="74" y2="42" stroke={ink} strokeWidth={sw} />
      <circle cx="46" cy="40" r="5" fill={f("#ffffff")} stroke={ink} strokeWidth={2.2} />
      <circle cx="74" cy="40" r="5" fill={f("#ffffff")} stroke={ink} strokeWidth={2.2} />
      {!sil && (
        <>
          <circle cx="46" cy="40" r="2" fill={eye} />
          <circle cx="74" cy="40" r="2" fill={eye} />
          <path d="M50 78 Q60 85 70 78" stroke={ink} strokeWidth={2.2} />
        </>
      )}
    </>
  ),

  seahorse: ({ f, ink, sw, sil, eye }) => (
    <>
      <path
        d="M52 22 C66 16 82 26 78 40 L94 42 L94 48 L76 48 C82 62 78 80 64 90 C54 96 54 106 64 104 C70 102 68 96 64 96 C52 106 42 96 46 84 C50 74 44 64 46 52 C40 44 42 28 52 22 Z"
        fill={f("#fb923c")}
        stroke={ink}
        strokeWidth={sw}
      />
      <path d="M46 54 L32 48 L36 62 L46 64" fill={f("#facc15")} stroke={ink} strokeWidth={sw - 0.3} />
      {!sil && (
        <>
          <circle cx="68" cy="34" r="3" fill={eye} />
          <path d="M52 56 L68 58 M50 68 L68 70 M50 80 L64 80" stroke={ink} strokeWidth={2} />
        </>
      )}
    </>
  ),

  caterpillar: ({ f, ink, sw, sil, eye }) => (
    <>
      <circle cx="94" cy="72" r="14" fill={f("#4ade80")} stroke={ink} strokeWidth={sw} />
      <circle cx="74" cy="68" r="15" fill={f("#86efac")} stroke={ink} strokeWidth={sw} />
      <circle cx="52" cy="72" r="16" fill={f("#4ade80")} stroke={ink} strokeWidth={sw} />
      <circle cx="30" cy="58" r="18" fill={f("#22c55e")} stroke={ink} strokeWidth={sw} />
      <path d="M22 42 L16 26 M34 40 L38 24" stroke={ink} strokeWidth={sw} />
      <circle cx="16" cy="24" r="3.5" fill={f("#facc15")} stroke={ink} strokeWidth={2} />
      <circle cx="38" cy="22" r="3.5" fill={f("#facc15")} stroke={ink} strokeWidth={2} />
      {!sil && (
        <>
          <circle cx="24" cy="56" r="2.6" fill={eye} />
          <circle cx="36" cy="56" r="2.6" fill={eye} />
          <path d="M24 66 Q30 71 36 66" stroke={ink} strokeWidth={2.2} />
        </>
      )}
    </>
  ),

  dinosaur: ({ f, ink, sw, sil, eye }) => (
    <>
      <path
        d="M16 86 C28 84 36 74 42 64 C48 56 62 54 70 60 L78 24 C82 14 98 14 102 24 C104 32 98 38 88 38 L84 68 L84 102 L72 102 L72 86 L54 86 L54 102 L42 102 L42 84 C32 90 20 92 16 86 Z"
        fill={f("#4ade80")}
        stroke={ink}
        strokeWidth={sw}
      />
      {!sil && (
        <>
          <circle cx="90" cy="24" r="2.6" fill={eye} />
          <path d="M88 32 Q94 35 99 32" stroke={ink} strokeWidth={2} />
          <circle cx="56" cy="68" r="4.5" fill={f("#16a34a")} stroke={ink} strokeWidth={1.8} />
          <circle cx="70" cy="72" r="3.5" fill={f("#16a34a")} stroke={ink} strokeWidth={1.8} />
        </>
      )}
    </>
  ),
} satisfies Record<string, ArtRenderer>;
