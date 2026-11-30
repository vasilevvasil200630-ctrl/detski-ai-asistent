import { ILLUSTRATION_BY_ID, type IllustrationId } from "@/services/printables/illustrations";
import { SEASONS_ART } from "./art/seasonsArt";
import { FOOD_ART } from "./art/foodArt";
import { ANIMALS_ART } from "./art/animalsArt";
import { TRANSPORT_ART } from "./art/transportArt";
import { WORLD_DAILY_ART } from "./art/worldDailyArt";
import { KINDERGARTEN_ART } from "./art/kindergartenArt";
import type { ArtRenderer } from "./art/types";

export type IllustrationMode = "color" | "outline" | "silhouette";

/**
 * Пълен компилационно-проверен регистър на всички 132 векторни илюстрации.
 * Ако липсва някоя от 132-те фигури, TypeScript веднага ще даде грешка при компилация.
 */
const ALL_ART: Record<IllustrationId, ArtRenderer> = {
  ...SEASONS_ART,
  ...FOOD_ART,
  ...ANIMALS_ART,
  ...TRANSPORT_ART,
  ...WORLD_DAILY_ART,
  ...KINDERGARTEN_ART,
};

/**
 * 132 оригинални векторни илюстрации за детската градина:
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

  const render = ALL_ART[id];

  return (
    <svg
      viewBox="0 0 120 120"
      className={`print-illustration ${className}`}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...ariaProps}
    >
      {render({ f, ink, sw, out, sil, eye })}
    </svg>
  );
}
