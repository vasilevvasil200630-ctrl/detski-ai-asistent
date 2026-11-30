import type { CustomDrawing, SvgPrimitive } from "@/services/printables/customSvg";
import type { IllustrationMode } from "./IllustrationSvg";

/** Безопасно рендира един проверен SVG примитив като React елемент (без суров HTML). */
export function renderSvgPrimitive(
  el: SvgPrimitive,
  key: number | string,
  mode: IllustrationMode = "color",
) {
  const sil = mode === "silhouette";
  const out = mode === "outline";
  const stroke = sil ? "#0f172a" : out ? "#0f172a" : el.stroke ?? "#1e293b";
  const sw = sil ? 2.6 : out ? Math.max(3, el.strokeWidth ?? 3.4) : el.strokeWidth ?? 2.8;
  const pickFill = (raw?: string, isTiny = false) => {
    if (sil) return raw === "none" ? "none" : "#0f172a";
    if (out) {
      if (raw === "none") return "none";
      if (isTiny && (raw === "#0f172a" || raw === "#1e293b" || raw === "#000000" || raw === "#000")) return "#0f172a";
      return "#ffffff";
    }
    return raw ?? "#ffffff";
  };

  switch (el.tag) {
    case "path":
      return <path key={key} d={el.d} fill={pickFill(el.fill)} stroke={stroke} strokeWidth={sw} />;
    case "circle":
      return <circle key={key} cx={el.cx} cy={el.cy} r={el.r} fill={pickFill(el.fill, el.r <= 6)} stroke={stroke} strokeWidth={sw} />;
    case "ellipse":
      return (
        <ellipse
          key={key}
          cx={el.cx}
          cy={el.cy}
          rx={el.rx}
          ry={el.ry}
          fill={pickFill(el.fill, el.rx <= 6 && el.ry <= 6)}
          stroke={stroke}
          strokeWidth={sw}
        />
      );
    case "rect":
      return (
        <rect
          key={key}
          x={el.x}
          y={el.y}
          width={el.width}
          height={el.height}
          rx={el.rx}
          fill={pickFill(el.fill)}
          stroke={stroke}
          strokeWidth={sw}
        />
      );
    case "polygon":
      return <polygon key={key} points={el.points} fill={pickFill(el.fill)} stroke={stroke} strokeWidth={sw} />;
    case "polyline":
      return <polyline key={key} points={el.points} fill="none" stroke={stroke} strokeWidth={sw} />;
    case "line":
      return <line key={key} x1={el.x1} y1={el.y1} x2={el.x2} y2={el.y2} stroke={stroke} strokeWidth={sw} />;
  }
}

/** Безопасен векторно-печатeн SVG компонент за AI-генерирана картинка. */
export function CustomDrawingSvg({
  drawing,
  mode = "outline",
  className = "h-24 w-24",
  decorative = false,
  label,
}: {
  drawing: CustomDrawing;
  mode?: IllustrationMode;
  className?: string;
  decorative?: boolean;
  label?: string;
}) {
  const [w, h] = drawing.viewBox;
  const ariaProps = decorative
    ? { "aria-hidden": true as const }
    : {
        role: "img" as const,
        "aria-label": label ?? (mode === "silhouette" ? `Сянка на ${drawing.label.toLowerCase()}` : drawing.label),
      };

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={`print-illustration ${className}`}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...ariaProps}
    >
      {drawing.elements.map((el, i) => renderSvgPrimitive(el, i, mode))}
    </svg>
  );
}
