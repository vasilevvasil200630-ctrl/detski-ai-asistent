/**
 * Сигурна структура и валидация за AI-генерирани векторни рисунки.
 * Не се използва суров HTML/SVG текст — само проверени геометрични елементи и числа,
 * които React рендира безопасно на А4 за печат.
 */

export type SvgPrimitive =
  | { tag: 'path'; d: string; fill?: string; stroke?: string; strokeWidth?: number }
  | { tag: 'circle'; cx: number; cy: number; r: number; fill?: string; stroke?: string; strokeWidth?: number }
  | { tag: 'ellipse'; cx: number; cy: number; rx: number; ry: number; fill?: string; stroke?: string; strokeWidth?: number }
  | { tag: 'rect'; x: number; y: number; width: number; height: number; rx?: number; fill?: string; stroke?: string; strokeWidth?: number }
  | { tag: 'polygon'; points: string; fill?: string; stroke?: string; strokeWidth?: number }
  | { tag: 'polyline'; points: string; fill?: string; stroke?: string; strokeWidth?: number }
  | { tag: 'line'; x1: number; y1: number; x2: number; y2: number; stroke?: string; strokeWidth?: number };

export interface CustomDrawing {
  label: string;
  viewBox: [number, number];
  elements: SvgPrimitive[];
}

export interface CustomHalfShape {
  name: string;
  the: string;
  w: number;
  h: number;
  outline: [number, number][];
  lines: [number, number][][];
}

export interface CustomConnectDotsShape {
  name: string;
  the: string;
  closed: boolean;
  points: [number, number][];
  extras: string[];
}

export interface CustomColorCodeRegion {
  shape: SvgPrimitive;
  code: number;
  lx: number;
  ly: number;
}

export interface CustomColorCodeScene {
  title: string;
  legend: { code: number; name: string; hex: string }[];
  regions: CustomColorCodeRegion[];
}

const SAFE_PATH = /^[MmLlHhVvCcSsQqTtAaZz0-9.,\s+-]+$/;
const SAFE_POINTS = /^[0-9.,\s+-]+$/;
const SAFE_HEX = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

function obj(v: unknown): Record<string, unknown> {
  return v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {};
}

function arr(v: unknown): unknown[] {
  return Array.isArray(v) ? v : [];
}

function str(v: unknown, max = 120): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

function num(v: unknown, min: number, max: number): number | null {
  const n = typeof v === 'number' ? v : Number(v);
  if (!Number.isFinite(n)) return null;
  if (n < min || n > max) return null;
  return Math.round(n * 100) / 100;
}

function safeColor(v: unknown, fallback: string): string {
  if (typeof v !== 'string') return fallback;
  const s = v.trim();
  if (s === 'none' || s === 'transparent') return 'none';
  return SAFE_HEX.test(s) ? s : fallback;
}

export function sanitizePathD(v: unknown): string | null {
  if (typeof v !== 'string') return null;
  const s = v.trim();
  if (s.length < 4 || s.length > 700) return null;
  if (!SAFE_PATH.test(s)) return null;
  if (!/^[Mm]/.test(s)) return null;
  return s;
}

export function sanitizePoints(v: unknown): string | null {
  if (typeof v !== 'string') return null;
  const s = v.trim();
  if (s.length < 5 || s.length > 450) return null;
  if (!SAFE_POINTS.test(s)) return null;
  const nums = s.match(/-?\d+(?:\.\d+)?/g);
  if (!nums || nums.length < 4 || nums.length % 2 !== 0) return null;
  return s;
}

export function sanitizePrimitive(raw: unknown, maxX = 280, maxY = 280, coloringMode = false): SvgPrimitive | null {
  const o = obj(raw);
  const tag = str(o.tag, 16).toLowerCase();
  const swRaw = num(o.strokeWidth, 0.8, 14);
  const strokeWidth = coloringMode ? Math.max(3, Math.min(swRaw ?? 3.4, 6)) : swRaw ?? 2.8;
  const stroke = coloringMode ? '#0f172a' : safeColor(o.stroke, '#1e293b');

  const pickFill = (isTinyDot = false) => {
    if (!coloringMode) return safeColor(o.fill, '#ffffff');
    const rawFill = safeColor(o.fill, '#ffffff');
    if (rawFill === 'none') return 'none';
    // В режим за оцветяване само малките зеници/точици остават черни, всички зони са бели
    if (isTinyDot && (rawFill === '#000' || rawFill === '#000000' || rawFill === '#0f172a' || rawFill === '#1e293b')) {
      return '#0f172a';
    }
    return '#ffffff';
  };

  switch (tag) {
    case 'path': {
      const d = sanitizePathD(o.d);
      if (!d) return null;
      return { tag: 'path', d, fill: pickFill(false), stroke, strokeWidth };
    }
    case 'circle': {
      const cx = num(o.cx, -10, maxX + 10);
      const cy = num(o.cy, -10, maxY + 10);
      const r = num(o.r, 1, Math.max(maxX, maxY) * 0.6);
      if (cx === null || cy === null || r === null) return null;
      return { tag: 'circle', cx, cy, r, fill: pickFill(r <= 6), stroke, strokeWidth };
    }
    case 'ellipse': {
      const cx = num(o.cx, -10, maxX + 10);
      const cy = num(o.cy, -10, maxY + 10);
      const rx = num(o.rx, 1, maxX * 0.6);
      const ry = num(o.ry, 1, maxY * 0.6);
      if (cx === null || cy === null || rx === null || ry === null) return null;
      return { tag: 'ellipse', cx, cy, rx, ry, fill: pickFill(rx <= 6 && ry <= 6), stroke, strokeWidth };
    }
    case 'rect': {
      const x = num(o.x, -10, maxX);
      const y = num(o.y, -10, maxY);
      const width = num(o.width, 2, maxX + 10);
      const height = num(o.height, 2, maxY + 10);
      const rx = num(o.rx, 0, 60) ?? undefined;
      if (x === null || y === null || width === null || height === null) return null;
      return { tag: 'rect', x, y, width, height, ...(rx !== undefined ? { rx } : {}), fill: pickFill(false), stroke, strokeWidth };
    }
    case 'polygon': {
      const points = sanitizePoints(o.points);
      if (!points) return null;
      return { tag: 'polygon', points, fill: pickFill(false), stroke, strokeWidth };
    }
    case 'polyline': {
      const points = sanitizePoints(o.points);
      if (!points) return null;
      return { tag: 'polyline', points, fill: 'none', stroke, strokeWidth };
    }
    case 'line': {
      const x1 = num(o.x1, -10, maxX + 10);
      const y1 = num(o.y1, -10, maxY + 10);
      const x2 = num(o.x2, -10, maxX + 10);
      const y2 = num(o.y2, -10, maxY + 10);
      if (x1 === null || y1 === null || x2 === null || y2 === null) return null;
      return { tag: 'line', x1, y1, x2, y2, stroke, strokeWidth };
    }
    default:
      return null;
  }
}

export function sanitizeCustomDrawing(
  raw: unknown,
  fallbackLabel: string,
  coloringMode = false,
): CustomDrawing | null {
  const o = obj(raw);
  const vb = arr(o.viewBox);
  const w = num(vb[0], 100, 400) ?? 240;
  const h = num(vb[1], 100, 400) ?? 240;
  const elements = arr(o.elements)
    .map((el) => sanitizePrimitive(el, w, h, coloringMode))
    .filter((el): el is SvgPrimitive => el !== null)
    .slice(0, 50);
  if (elements.length < 3) return null;
  const label = str(o.label ?? o.title, 80) || fallbackLabel;
  return { label, viewBox: [w, h], elements };
}

export function sanitizeCustomHalf(raw: unknown, fallbackName: string): CustomHalfShape | null {
  const o = obj(raw);
  const wRaw = num(o.w, 6, 10) ?? 8;
  const w = Math.max(6, Math.min(10, Math.round(wRaw / 2) * 2)); // винаги четна ширина за точна ос
  const h = Math.round(num(o.h, 6, 12) ?? 10);
  const axis = w / 2;

  const snapPt = (p: unknown): [number, number] | null => {
    const a = arr(p);
    const x = num(a[0], 0, axis);
    const y = num(a[1], 0, h);
    if (x === null || y === null) return null;
    return [Math.round(x * 2) / 2, Math.round(y * 2) / 2];
  };

  const outline = arr(o.outline).map(snapPt).filter((p): p is [number, number] => p !== null).slice(0, 20);
  if (outline.length < 4) return null;
  // Началото и краят на контура трябва да лежат точно върху оста на симетрия
  outline[0] = [axis, outline[0]![1]];
  outline[outline.length - 1] = [axis, outline[outline.length - 1]![1]];

  const lines = arr(o.lines)
    .map((ln) => arr(ln).map(snapPt).filter((p): p is [number, number] => p !== null).slice(0, 12))
    .filter((ln) => ln.length >= 2)
    .slice(0, 6);

  const name = str(o.name, 40) || fallbackName;
  const the = str(o.the, 50) || name;
  return { name, the, w, h, outline, lines };
}

export function sanitizeCustomConnectDots(raw: unknown, fallbackName: string): CustomConnectDotsShape | null {
  const o = obj(raw);
  const points: [number, number][] = [];
  for (const item of arr(o.points)) {
    const a = arr(item);
    const x = num(a[0], 10, 90);
    const y = num(a[1], 10, 90);
    if (x === null || y === null) continue;
    const prev = points[points.length - 1];
    if (prev && Math.hypot(x - prev[0], y - prev[1]) < 4) continue;
    points.push([Math.round(x), Math.round(y)]);
    if (points.length >= 10) break;
  }
  if (points.length < 5) return null;
  const extras = arr(o.extras)
    .map(sanitizePathD)
    .filter((d): d is string => d !== null)
    .slice(0, 8);
  const name = str(o.name, 40) || fallbackName;
  const the = str(o.the, 50) || name;
  return { name, the, closed: o.closed !== false, points, extras };
}

export function sanitizeCustomColorCode(raw: unknown, fallbackTitle: string): CustomColorCodeScene | null {
  const o = obj(raw);
  // Кодовете се преномерират 1, 2, 3… без пропуски; зоните се водят по кода, който моделът е дал на цвета
  const legend: { code: number; name: string; hex: string }[] = [];
  const codeMap = new Map<number, number>();
  arr(o.legend).forEach((item, idx) => {
    const lo = obj(item);
    const name = str(lo.name, 24);
    const hex = safeColor(lo.hex, 'none');
    const given = Math.round(num(lo.code, 0, 99) ?? idx + 1);
    if (!name || hex === 'none' || legend.length >= 4 || codeMap.has(given)) return;
    const code = legend.length + 1;
    codeMap.set(given, code);
    legend.push({ code, name: name.toLowerCase(), hex });
  });
  if (legend.length < 3) return null;

  const regions: CustomColorCodeRegion[] = [];
  for (const r of arr(o.regions).slice(0, 16)) {
    const ro = obj(r);
    const shape = sanitizePrimitive(ro.shape ?? ro, 260, 170, true);
    const code = codeMap.get(Math.round(num(ro.code, 0, 99) ?? -1));
    const lx = num(ro.lx, 12, 248);
    const ly = num(ro.ly, 12, 158);
    if (!shape || code === undefined || lx === null || ly === null) continue;
    regions.push({ shape, code, lx, ly });
  }
  if (regions.length < 3) return null;

  const title = str(o.title, 80) || fallbackTitle;
  return { title, legend, regions };
}
