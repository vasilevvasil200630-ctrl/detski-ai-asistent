import type { AgeGroup } from '../../types';
import { ILLUSTRATION_BY_ID, illustrationsForTopic, type IllustrationId } from './illustrations';
import type {
  ColorCodeSceneId,
  ConnectDotsShapeId,
  DiffCell,
  HalfShapeId,
  Pic,
  ShapeFindSceneId,
  WorksheetTask,
} from './types';

/**
 * Задачите, които се рисуват и изчисляват точно (без да разчитаме на модела да чертае координати):
 * лабиринт, „Открий разликите“, „Дорисувай половината“, „Свържи точките“, „Оцвети по код“,
 * „Намери сянката“, „Изрежи и подреди по големина“, „Намери фигурите“ и „Повече или по-малко“.
 */

export const DRAWN_KINDS = [
  'maze',
  'differences',
  'half',
  'connect_dots',
  'color_code',
  'shadow',
  'size_order',
  'shape_find',
  'compare',
] as const;
export type DrawnKind = (typeof DRAWN_KINDS)[number];
export const isDrawnKind = (k: string): k is DrawnKind => (DRAWN_KINDS as readonly string[]).includes(k);

function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

const randInt = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));

/* ───────────────────────── Лабиринт ───────────────────────── */

/** Колони × редове по групи. */
export const MAZE_SIZE: Record<AgeGroup, [number, number]> = { '1': [4, 3], '2': [5, 4], '3': [7, 5], '4': [9, 6] };

/**
 * Лабиринт с един-единствен път между всеки две клетки (обхождане в дълбочина).
 * Всяка клетка е цифра 0–3: +1 стена вдясно, +2 стена отдолу. Входът е вляво на горната лява
 * клетка, изходът — вдясно на долната дясна.
 */
export function generateMaze(cols: number, rows: number): string {
  const right = new Array<boolean>(cols * rows).fill(true);
  const bottom = new Array<boolean>(cols * rows).fill(true);
  const seen = new Array<boolean>(cols * rows).fill(false);
  const stack = [0];
  seen[0] = true;
  while (stack.length) {
    const cur = stack[stack.length - 1]!;
    const x = cur % cols;
    const y = Math.floor(cur / cols);
    const next = shuffle(
      [
        [x + 1, y],
        [x - 1, y],
        [x, y + 1],
        [x, y - 1],
      ].filter(([nx, ny]) => nx! >= 0 && ny! >= 0 && nx! < cols && ny! < rows && !seen[ny! * cols + nx!]),
    )[0];
    if (!next) {
      stack.pop();
      continue;
    }
    const [nx, ny] = next as [number, number];
    const n = ny * cols + nx;
    if (nx > x) right[cur] = false;
    if (nx < x) right[n] = false;
    if (ny > y) bottom[cur] = false;
    if (ny < y) bottom[n] = false;
    seen[n] = true;
    stack.push(n);
  }
  return right.map((r, i) => String((r ? 1 : 0) + (bottom[i] ? 2 : 0))).join('');
}

/** Пътят от входа до изхода (индекси на клетките) — за проверка и за учителя; null, ако няма път. */
export function solveMaze(cols: number, rows: number, walls: string): number[] | null {
  const n = cols * rows;
  if (walls.length !== n) return null;
  const w = (i: number) => Number(walls[i]);
  const prev = new Array<number>(n).fill(-2);
  prev[0] = -1;
  const queue = [0];
  while (queue.length) {
    const cur = queue.shift()!;
    if (cur === n - 1) break;
    const x = cur % cols;
    const moves: number[] = [];
    if (x < cols - 1 && !(w(cur) & 1)) moves.push(cur + 1);
    if (x > 0 && !(w(cur - 1) & 1)) moves.push(cur - 1);
    if (cur + cols < n && !(w(cur) & 2)) moves.push(cur + cols);
    if (cur - cols >= 0 && !(w(cur - cols) & 2)) moves.push(cur - cols);
    for (const m of moves) {
      if (prev[m] !== -2) continue;
      prev[m] = cur;
      queue.push(m);
    }
  }
  if (prev[n - 1] === -2) return null;
  const path: number[] = [];
  for (let c = n - 1; c !== -1; c = prev[c]!) path.unshift(c);
  return path;
}

export function mazeTask(pics: Pic[], age: AgeGroup, focus?: Pic): WorksheetTask {
  const [cols, rows] = MAZE_SIZE[age];
  const rest = shuffle(focus ? pics.filter((p) => p.e !== focus.e) : pics);
  const [start, end] = focus ? [focus, rest[0] ?? focus] : rest;
  return {
    kind: 'maze',
    prompt: `Начертай пътя през лабиринта — от ${start!.w} до ${end!.w}, без да минаваш през стена.`,
    cols,
    rows,
    walls: generateMaze(cols, rows),
    start: start!,
    end: end!,
  };
}

/* ───────────────────────── Открий разликите ───────────────────────── */

/** Колони × редове и брой разлики по групи. */
export const DIFF_SIZE: Record<AgeGroup, { cols: number; rows: number; count: number }> = {
  '1': { cols: 3, rows: 2, count: 2 },
  '2': { cols: 3, rows: 3, count: 3 },
  '3': { cols: 4, rows: 3, count: 4 },
  '4': { cols: 4, rows: 4, count: 5 },
};

/**
 * Две „сцени“ от картинките на темата; в дясната има `count` разлики: друга картинка,
 * липсваща, добавена или по-голяма. Разположението е едно и също, за да се сравнява лесно.
 */
export function differencesTask(pics: Pic[], extra: Pic[], age: AgeGroup, focus?: Pic): WorksheetTask {
  const { cols, rows, count } = DIFF_SIZE[age];
  const total = cols * rows;
  const pool = shuffle(pics);
  const empty = new Set(shuffle(Array.from({ length: total }, (_, i) => i)).slice(0, Math.floor(total / 4)));
  const left: DiffCell[] = Array.from({ length: total }, (_, i) => (empty.has(i) ? null : { ...pool[i % pool.length]! }));
  if (focus) {
    const filled = shuffle(left.map((c, i) => (c ? i : -1)).filter((i) => i >= 0)).slice(0, 2);
    for (const i of filled) left[i] = { ...focus };
  }
  const right: DiffCell[] = left.map((c) => (c ? { ...c } : null));
  const swaps = shuffle([...extra, ...pics]);
  let next = 0;
  const swapFor = (avoid: string | undefined) => {
    for (let k = 0; k < swaps.length; k++) {
      const p = swaps[(next + k) % swaps.length]!;
      if (p.e !== avoid) {
        next = (next + k + 1) % swaps.length;
        return { ...p };
      }
    }
    return { ...swaps[0]! };
  };
  for (const i of shuffle(Array.from({ length: total }, (_, k) => k)).slice(0, count)) {
    const cell = left[i];
    if (!cell) {
      right[i] = swapFor(left[i - 1]?.e);
      continue;
    }
    const kinds = shuffle(['swap', 'missing', 'big'] as const);
    const how = age === '1' && kinds[0] === 'big' ? kinds[1]! : kinds[0]!;
    if (how === 'missing') right[i] = null;
    else if (how === 'big') right[i] = { ...cell, big: true };
    else right[i] = swapFor(cell.e);
  }
  return {
    kind: 'differences',
    prompt: `Открий ${count} разлики между двете картинки и ги огради в дясната.`,
    cols,
    rows,
    left,
    right,
    count,
  };
}

/** Описание на разликите за учителя: „ред 1: ябълка → круша; ред 2: липсва котка …“ */
export function describeDifferences(t: Extract<WorksheetTask, { kind: 'differences' }>): string[] {
  const out: string[] = [];
  t.left.forEach((l, i) => {
    const r = t.right[i] ?? null;
    const where = `ред ${Math.floor(i / t.cols) + 1}`;
    if (l && !r) out.push(`${where}: липсва ${l.w}`);
    else if (!l && r) out.push(`${where}: добавен(а) ${r.w}`);
    else if (l && r && l.e !== r.e) out.push(`${where}: ${l.w} → ${r.w}`);
    else if (l && r && Boolean(l.big) !== Boolean(r.big)) out.push(`${where}: по-голям(а) ${r.w}`);
  });
  return out;
}

/* ───────────────────────── Дорисувай половината ───────────────────────── */

type Pt = [number, number];

/**
 * 16 симетрични рисунки върху квадратна мрежа. `outline` е лявата половина на контура — от точка
 * на оста горе до точка на оста долу; `lines` са подробности от лявата страна (огледалото се дорисува).
 */
export const HALF_SHAPES: Record<HalfShapeId, { name: string; the: string; w: number; h: number; outline: Pt[]; lines: Pt[][]; simple?: boolean }> = {
  house: { name: 'къща', the: 'къщата', w: 8, h: 10, outline: [[4, 0], [0, 4], [1, 4], [1, 10], [4, 10]], lines: [[[3, 10], [3, 7], [4, 7]], [[2, 5], [3, 5], [3, 6], [2, 6], [2, 5]]] },
  tree: { name: 'елха', the: 'елхата', w: 8, h: 11, outline: [[4, 0], [2, 3], [3, 3], [1, 6], [2, 6], [0, 9], [3, 9], [3, 11], [4, 11]], lines: [], simple: true },
  heart: { name: 'сърце', the: 'сърцето', w: 8, h: 8, outline: [[4, 2], [3, 1], [1, 1], [0, 2], [0, 4], [4, 8]], lines: [], simple: true },
  butterfly: { name: 'пеперуда', the: 'пеперудата', w: 8, h: 9, outline: [[4, 3], [2, 0], [0, 0], [0, 4], [2, 5], [0, 7], [1, 9], [4, 6]], lines: [[[4, 2], [4, 8]], [[1, 2], [2, 2], [2, 3], [1, 3], [1, 2]]] },
  apple: { name: 'ябълка', the: 'ябълката', w: 8, h: 10, outline: [[4, 2], [2, 1], [1, 2], [0, 4], [0, 7], [1, 9], [3, 10], [4, 9]], lines: [[[4, 2], [4, 0]]], simple: true },
  mushroom: { name: 'гъба', the: 'гъбата', w: 8, h: 8, outline: [[4, 0], [2, 1], [0, 3], [0, 4], [3, 4], [3, 8], [4, 8]], lines: [[[2, 2], [2, 3]]] },
  tulip: { name: 'лале', the: 'лалето', w: 8, h: 11, outline: [[4, 2], [3, 0], [1, 1], [1, 4], [2, 5], [4, 5]], lines: [[[4, 5], [4, 11]], [[4, 10], [2, 7], [4, 9]]] },
  rocket: { name: 'ракета', the: 'ракетата', w: 8, h: 11, outline: [[4, 0], [3, 2], [3, 7], [1, 9], [1, 10], [3, 9], [3, 10], [4, 10]], lines: [[[4, 3], [3, 4], [4, 5]]] },
  car: { name: 'кола', the: 'колата', w: 10, h: 7, outline: [[5, 0], [3, 0], [2, 2], [0, 2], [0, 5], [5, 5]], lines: [[[1, 5], [1, 6], [2, 7], [3, 6], [3, 5]], [[3, 0], [3, 2]]] },
  owl: { name: 'бухал', the: 'бухала', w: 8, h: 9, outline: [[4, 1], [3, 1], [1, 0], [1, 2], [0, 4], [0, 7], [2, 9], [4, 9]], lines: [[[2, 3], [3, 3], [3, 4], [2, 4], [2, 3]], [[4, 5], [3.5, 6], [4, 6]]] },
  fish: { name: 'рибка', the: 'рибката', w: 8, h: 10, outline: [[4, 0], [2, 2], [1, 4], [2, 6], [3, 7], [1, 10], [4, 9]], lines: [[[3, 2], [3, 3]]], simple: true },
  star: { name: 'звезда', the: 'звездата', w: 8, h: 8, outline: [[4, 0], [3, 3], [0, 3], [2, 5], [1, 8], [4, 6]], lines: [], simple: true },
  boat: { name: 'корабче', the: 'корабчето', w: 8, h: 9, outline: [[4, 0], [4, 6], [0, 6], [1, 9], [4, 9]], lines: [[[4, 1], [1, 5], [4, 5]]], simple: true },
  cat: { name: 'коте', the: 'котето', w: 8, h: 9, outline: [[4, 2], [3, 2], [1, 0], [1, 4], [0, 6], [2, 9], [4, 9]], lines: [[[2, 4], [3, 4], [3, 5], [2, 5], [2, 4]], [[0, 6], [2, 6]]] },
  crown: { name: 'корона', the: 'короната', w: 8, h: 7, outline: [[4, 1], [3, 4], [1, 2], [1, 7], [4, 7]], lines: [[[1, 6], [4, 6]]], simple: true },
  umbrella: { name: 'чадър', the: 'чадъра', w: 8, h: 10, outline: [[4, 1], [1, 2], [0, 5], [2, 4], [4, 5]], lines: [[[4, 5], [4, 10]]], simple: true },
};

/** Коя рисунка подхожда на темата (по идентификатора от themes.ts). */
const SHAPES_BY_THEME: Record<string, HalfShapeId[]> = {
  autumn: ['apple', 'mushroom', 'owl', 'umbrella'],
  winter: ['tree', 'house', 'star', 'heart'],
  spring: ['tulip', 'butterfly', 'heart', 'crown'],
  summer: ['boat', 'fish', 'butterfly', 'apple'],
  sea: ['fish', 'boat', 'star'],
  forest: ['owl', 'mushroom', 'tree'],
  wild: ['owl', 'butterfly', 'tree', 'cat'],
  farm: ['house', 'cat', 'apple', 'owl'],
  food: ['apple', 'mushroom', 'heart'],
  transport: ['car', 'rocket', 'boat', 'house'],
  space: ['rocket', 'star', 'house'],
  water: ['umbrella', 'fish', 'boat', 'tulip'],
  jobs: ['house', 'car', 'rocket', 'crown'],
  home: ['house', 'cat', 'heart', 'tree'],
  music: ['heart', 'star', 'butterfly', 'crown'],
  holidays: ['crown', 'star', 'heart', 'tree'],
  emotions: ['heart', 'star', 'butterfly'],
  school: ['star', 'house', 'rocket', 'apple'],
  toys: ['rocket', 'car', 'boat', 'star', 'heart'],
};

/** Рисунката за главния предмет на темата („Ябълка“ → ябълка, „Сова“ → бухал). */
const SHAPE_FOR_WORD: Record<string, HalfShapeId> = {
  ябълка: 'apple',
  гъба: 'mushroom',
  лале: 'tulip',
  цвете: 'tulip',
  маргаритка: 'tulip',
  пеперуда: 'butterfly',
  елха: 'tree',
  дърво: 'tree',
  къща: 'house',
  сърце: 'heart',
  ракета: 'rocket',
  кола: 'car',
  сова: 'owl',
  бухал: 'owl',
  риба: 'fish',
  звезда: 'star',
  лодка: 'boat',
  кораб: 'boat',
  котка: 'cat',
  коте: 'cat',
  корона: 'crown',
  чадър: 'umbrella',
};

const HALF_STEMS: [string, HalfShapeId][] = [
  ['пеперуд', 'butterfly'],
  ['ябълк', 'apple'],
  ['гъб', 'mushroom'],
  ['лале', 'tulip'],
  ['цвет', 'tulip'],
  ['елх', 'tree'],
  ['дърв', 'tree'],
  ['къщ', 'house'],
  ['сърц', 'heart'],
  ['ракет', 'rocket'],
  ['колич', 'car'],
  ['автомоб', 'car'],
  ['кола', 'car'],
  ['бухал', 'owl'],
  ['сов', 'owl'],
  ['риб', 'fish'],
  ['звезд', 'star'],
  ['кораб', 'boat'],
  ['лодк', 'boat'],
  ['коте', 'cat'],
  ['котк', 'cat'],
  ['корон', 'crown'],
  ['чадър', 'umbrella'],
];

export function matchHalfShape(topic: string, focus?: Pic): HalfShapeId | undefined {
  if (focus) {
    const direct = SHAPE_FOR_WORD[focus.w.toLowerCase()];
    if (direct) return direct;
  }
  const t = topic.trim().toLowerCase().replace(/ѝ/g, 'и');
  if (!t) return undefined;
  return HALF_STEMS.find(([stem]) => t.includes(stem))?.[1];
}

export function halfTask(
  themeId: string,
  age: AgeGroup,
  avoid?: HalfShapeId,
  focus?: Pic,
  forcedShape?: HalfShapeId,
  topic = '',
): WorksheetTask {
  const matched = forcedShape ?? matchHalfShape(topic, focus);
  const ids = (SHAPES_BY_THEME[themeId] ?? (Object.keys(HALF_SHAPES) as HalfShapeId[])).filter((id) => id !== avoid);
  const fit = age === '1' ? ids.filter((id) => HALF_SHAPES[id].simple) : ids;
  // Ако учителят е посочил конкретна форма (явно или в темата), я уважаваме и в I група (с пунктир)
  const useExplicit = forcedShape ?? (matched && matched !== avoid ? matched : undefined);
  const shape = useExplicit ?? shuffle(fit.length ? fit : (['heart', 'tree', 'apple', 'star'] as HalfShapeId[]).filter((id) => id !== avoid))[0]!;
  const mode = age === '1' || age === '2' ? 'trace' : 'grid';
  const s = HALF_SHAPES[shape];
  return {
    kind: 'half',
    prompt:
      mode === 'trace'
        ? `Дорисувай другата половина на ${s.the} по пунктира. После я оцвети.`
        : `Дорисувай другата половина на ${s.the} по точките — като в огледало. После я оцвети.`,
    shape,
    mode,
  };
}

/** Целият контур и подробностите (с огледалната половина) — за рисуването. */
export function halfShapePaths(id: HalfShapeId): { w: number; h: number; left: Pt[][]; right: Pt[][] } {
  const s = HALF_SHAPES[id];
  const mirror = (pts: Pt[]): Pt[] => pts.map(([x, y]) => [s.w - x, y]);
  const left = [s.outline, ...s.lines];
  return { w: s.w, h: s.h, left, right: left.map(mirror) };
}

export const HALF_SHAPE_IDS = Object.keys(HALF_SHAPES) as HalfShapeId[];

/* ───────────────────────── Свържи точките ───────────────────────── */

export interface ConnectDotsDef {
  name: string;
  the: string;
  closed: boolean;
  /** Координати 0–100 (до 10 точки, за да са в обхвата до 10 по Наредба № 5) */
  points: Pt[];
  /** Допълнителни линии (стъбло, прозорче, око), вече нарисувани */
  extras: string[];
  themes: string[];
  simple?: boolean;
}

export const CONNECT_DOTS_SHAPES: Record<ConnectDotsShapeId, ConnectDotsDef> = {
  house: {
    name: 'къщичка',
    the: 'къщичката',
    closed: true,
    points: [[20, 48], [50, 16], [80, 48], [76, 48], [76, 86], [24, 86], [24, 48]],
    extras: ['M44 86 L44 64 L56 64 L56 86', 'M30 56 H40 V66 H30 Z', 'M60 56 H70 V66 H60 Z'],
    themes: ['home', 'farm', 'winter', 'school'],
    simple: true,
  },
  apple: {
    name: 'ябълка',
    the: 'ябълката',
    closed: true,
    points: [[50, 30], [72, 26], [84, 48], [78, 76], [62, 88], [50, 82], [38, 88], [22, 76], [16, 48], [28, 26]],
    extras: ['M50 30 Q52 16 58 12', 'M52 22 Q68 12 72 22 Q60 26 52 22 Z'],
    themes: ['food', 'autumn', 'school'],
    simple: true,
  },
  tree: {
    name: 'елха',
    the: 'елхата',
    closed: true,
    points: [[50, 14], [72, 42], [60, 42], [80, 68], [66, 68], [86, 86], [14, 86], [34, 68], [20, 68], [40, 42]],
    extras: ['M44 86 H56 V96 H44 Z'],
    themes: ['winter', 'forest'],
    simple: true,
  },
  star: {
    name: 'звезда',
    the: 'звездата',
    closed: true,
    points: [[50, 12], [60, 38], [88, 38], [66, 56], [74, 84], [50, 68], [26, 84], [34, 56], [12, 38], [40, 38]],
    extras: [],
    themes: ['space', 'winter', 'holidays', 'school'],
  },
  heart: {
    name: 'сърце',
    the: 'сърцето',
    closed: true,
    points: [[50, 34], [66, 18], [84, 30], [80, 56], [50, 86], [20, 56], [16, 30], [34, 18]],
    extras: [],
    themes: ['home', 'emotions', 'holidays', 'spring'],
    simple: true,
  },
  boat: {
    name: 'корабче',
    the: 'корабчето',
    closed: true,
    points: [[50, 14], [76, 56], [88, 58], [76, 84], [24, 84], [12, 58], [26, 56]],
    extras: ['M50 14 L50 58', 'M24 58 L76 58', 'M14 92 Q32 86 50 92 T86 92'],
    themes: ['summer', 'sea', 'water', 'transport'],
    simple: true,
  },
  rocket: {
    name: 'ракета',
    the: 'ракетата',
    closed: true,
    points: [[50, 10], [66, 32], [66, 66], [82, 84], [62, 78], [50, 90], [38, 78], [18, 84], [34, 66], [34, 32]],
    extras: ['M42 46 A8 8 0 1 0 58 46 A8 8 0 1 0 42 46'],
    themes: ['space', 'transport', 'toys'],
  },
  fish: {
    name: 'рибка',
    the: 'рибката',
    closed: true,
    points: [[16, 52], [36, 28], [64, 34], [86, 24], [80, 52], [86, 80], [64, 70], [36, 76]],
    extras: ['M30 46 A3 3 0 1 0 36 46 A3 3 0 1 0 30 46', 'M46 38 Q40 52 46 66'],
    themes: ['sea', 'summer', 'water'],
    simple: true,
  },
  butterfly: {
    name: 'пеперуда',
    the: 'пеперудата',
    closed: true,
    points: [[50, 38], [74, 18], [88, 38], [70, 56], [80, 78], [50, 68], [20, 78], [30, 56], [12, 38], [26, 18]],
    extras: ['M50 28 V74', 'M50 28 Q42 16 36 18', 'M50 28 Q58 16 64 18'],
    themes: ['insects', 'spring', 'summer'],
  },
  mushroom: {
    name: 'гъбка',
    the: 'гъбката',
    closed: true,
    points: [[18, 56], [28, 28], [50, 18], [72, 28], [82, 56], [62, 58], [64, 86], [36, 86], [38, 58]],
    extras: ['M36 38 A5 5 0 1 0 46 38 A5 5 0 1 0 36 38', 'M58 34 A4 4 0 1 0 66 34 A4 4 0 1 0 58 34'],
    themes: ['autumn', 'forest', 'food'],
  },
  tulip: {
    name: 'лале',
    the: 'лалето',
    closed: true,
    points: [[28, 24], [40, 36], [50, 16], [60, 36], [72, 24], [70, 54], [50, 62], [30, 54]],
    extras: ['M50 62 V92', 'M50 86 Q32 76 28 66 Q42 70 50 82', 'M50 86 Q68 76 72 66 Q58 70 50 82'],
    themes: ['spring', 'water'],
    simple: true,
  },
  car: {
    name: 'кола',
    the: 'колата',
    closed: true,
    points: [[16, 68], [18, 50], [34, 48], [44, 28], [68, 28], [78, 48], [88, 52], [88, 68]],
    extras: ['M26 70 A9 9 0 1 0 44 70 A9 9 0 1 0 26 70', 'M62 70 A9 9 0 1 0 80 70 A9 9 0 1 0 62 70'],
    themes: ['transport', 'toys'],
  },
};

export const CONNECT_DOTS_IDS = Object.keys(CONNECT_DOTS_SHAPES) as ConnectDotsShapeId[];

const CONNECT_FOR_WORD: Record<string, ConnectDotsShapeId> = {
  ябълка: 'apple',
  гъба: 'mushroom',
  лале: 'tulip',
  цвете: 'tulip',
  пеперуда: 'butterfly',
  елха: 'tree',
  къща: 'house',
  сърце: 'heart',
  ракета: 'rocket',
  кола: 'car',
  риба: 'fish',
  лодка: 'boat',
  кораб: 'boat',
  звезда: 'star',
};

const CONNECT_STEMS: [string, ConnectDotsShapeId][] = [
  ['пеперуд', 'butterfly'],
  ['ябълк', 'apple'],
  ['гъб', 'mushroom'],
  ['лале', 'tulip'],
  ['цвет', 'tulip'],
  ['елх', 'tree'],
  ['дърв', 'tree'],
  ['къщ', 'house'],
  ['сърц', 'heart'],
  ['ракет', 'rocket'],
  ['колич', 'car'],
  ['автомоб', 'car'],
  ['кола', 'car'],
  ['риб', 'fish'],
  ['кораб', 'boat'],
  ['лодк', 'boat'],
  ['звезд', 'star'],
];

export function matchConnectDotsShape(topic: string, focus?: Pic): ConnectDotsShapeId | undefined {
  if (focus) {
    const direct = CONNECT_FOR_WORD[focus.w.toLowerCase()];
    if (direct) return direct;
  }
  const t = topic.trim().toLowerCase().replace(/ѝ/g, 'и');
  if (!t) return undefined;
  return CONNECT_STEMS.find(([stem]) => t.includes(stem))?.[1];
}

export function connectDotsTask(
  themeId: string,
  age: AgeGroup,
  avoid?: ConnectDotsShapeId,
  focus?: Pic,
  forcedShape?: ConnectDotsShapeId,
  topic = '',
): WorksheetTask {
  const matched = forcedShape ?? matchConnectDotsShape(topic, focus);
  const themed = CONNECT_DOTS_IDS.filter((id) => id !== avoid && CONNECT_DOTS_SHAPES[id].themes.includes(themeId));
  const pool = themed.length ? themed : CONNECT_DOTS_IDS.filter((id) => id !== avoid);
  const fit = age === '1' || age === '2' ? pool.filter((id) => CONNECT_DOTS_SHAPES[id].simple) : pool;
  const useExplicit = forcedShape ?? (matched && matched !== avoid ? matched : undefined);
  const shape = useExplicit ?? shuffle(fit.length ? fit : pool)[0]!;
  // Цифрите влизат в III–IV група; за I–II група — проследяване от звездичката по точките с лек пунктир
  const numbered = age === '3' || age === '4';
  const def = CONNECT_DOTS_SHAPES[shape];
  return {
    kind: 'connect_dots',
    prompt: numbered
      ? `Свържи точките по ред от 1 до ${def.points.length}, за да нарисуваш ${def.the}. После оцвети!`
      : `Тръгни от звездичката и свържи точките по пунктира, за да нарисуваш ${def.the}. После оцвети!`,
    shape,
    numbered,
  };
}

/* ───────────────────────── Оцвети по код ───────────────────────── */

export interface ColorCodeLegendItem {
  code: number;
  name: string;
  hex: string;
}

export interface ColorCodeSceneMeta {
  title: string;
  themes: string[];
  legend: ColorCodeLegendItem[];
}

export const COLOR_CODE_SCENES: Record<ColorCodeSceneId, ColorCodeSceneMeta> = {
  house_sun: {
    title: 'Къщичка под слънцето',
    themes: ['home', 'farm', 'summer', 'school'],
    legend: [
      { code: 1, name: 'червено', hex: '#ef4444' },
      { code: 2, name: 'жълто', hex: '#facc15' },
      { code: 3, name: 'зелено', hex: '#22c55e' },
      { code: 4, name: 'синьо', hex: '#38bdf8' },
    ],
  },
  butterfly_flower: {
    title: 'Пеперуда и цвете',
    themes: ['spring', 'insects', 'summer'],
    legend: [
      { code: 1, name: 'розово', hex: '#f472b6' },
      { code: 2, name: 'жълто', hex: '#facc15' },
      { code: 3, name: 'зелено', hex: '#22c55e' },
      { code: 4, name: 'оранжево', hex: '#fb923c' },
    ],
  },
  rocket_space: {
    title: 'Ракета сред звездите',
    themes: ['space', 'transport', 'toys'],
    legend: [
      { code: 1, name: 'червено', hex: '#ef4444' },
      { code: 2, name: 'жълто', hex: '#facc15' },
      { code: 3, name: 'синьо', hex: '#38bdf8' },
      { code: 4, name: 'оранжево', hex: '#fb923c' },
    ],
  },
  boat_sea: {
    title: 'Корабче в морето',
    themes: ['sea', 'summer', 'water', 'transport'],
    legend: [
      { code: 1, name: 'червено', hex: '#ef4444' },
      { code: 2, name: 'жълто', hex: '#facc15' },
      { code: 3, name: 'кафяво', hex: '#b45309' },
      { code: 4, name: 'синьо', hex: '#38bdf8' },
    ],
  },
  apple_tree: {
    title: 'Ябълково дърво',
    themes: ['autumn', 'food', 'forest'],
    legend: [
      { code: 1, name: 'червено', hex: '#ef4444' },
      { code: 2, name: 'зелено', hex: '#22c55e' },
      { code: 3, name: 'кафяво', hex: '#b45309' },
      { code: 4, name: 'жълто', hex: '#facc15' },
    ],
  },
  snowman_winter: {
    title: 'Снежен човек и елха',
    themes: ['winter', 'clothes', 'holidays'],
    legend: [
      { code: 1, name: 'червено', hex: '#ef4444' },
      { code: 2, name: 'зелено', hex: '#22c55e' },
      { code: 3, name: 'синьо', hex: '#38bdf8' },
      { code: 4, name: 'оранжево', hex: '#fb923c' },
    ],
  },
  train_track: {
    title: 'Весело влакче',
    themes: ['transport', 'toys'],
    legend: [
      { code: 1, name: 'червено', hex: '#ef4444' },
      { code: 2, name: 'синьо', hex: '#38bdf8' },
      { code: 3, name: 'жълто', hex: '#facc15' },
      { code: 4, name: 'зелено', hex: '#22c55e' },
    ],
  },
  mushroom_forest: {
    title: 'Горска гъбка',
    themes: ['autumn', 'forest', 'food'],
    legend: [
      { code: 1, name: 'червено', hex: '#ef4444' },
      { code: 2, name: 'жълто', hex: '#facc15' },
      { code: 3, name: 'зелено', hex: '#22c55e' },
      { code: 4, name: 'синьо', hex: '#38bdf8' },
    ],
  },
};

export const COLOR_CODE_IDS = Object.keys(COLOR_CODE_SCENES) as ColorCodeSceneId[];

const COLOR_CODE_STEMS: [string, ColorCodeSceneId][] = [
  ['къщ', 'house_sun'],
  ['дом', 'house_sun'],
  ['пеперуд', 'butterfly_flower'],
  ['лале', 'butterfly_flower'],
  ['цвет', 'butterfly_flower'],
  ['ракет', 'rocket_space'],
  ['космос', 'rocket_space'],
  ['планет', 'rocket_space'],
  ['звезд', 'rocket_space'],
  ['кораб', 'boat_sea'],
  ['лодк', 'boat_sea'],
  ['море', 'boat_sea'],
  ['морск', 'boat_sea'],
  ['ябълк', 'apple_tree'],
  ['дърв', 'apple_tree'],
  ['снеж', 'snowman_winter'],
  ['елх', 'snowman_winter'],
  ['зим', 'snowman_winter'],
  ['влак', 'train_track'],
  ['гъб', 'mushroom_forest'],
];

export function matchColorCodeScene(topic: string): ColorCodeSceneId | undefined {
  const t = topic.trim().toLowerCase().replace(/ѝ/g, 'и');
  if (!t) return undefined;
  return COLOR_CODE_STEMS.find(([stem]) => t.includes(stem))?.[1];
}

export function colorCodeTask(
  themeId: string,
  age: AgeGroup,
  avoid?: ColorCodeSceneId,
  forcedScene?: ColorCodeSceneId,
  topic = '',
): WorksheetTask {
  const matched = forcedScene ?? matchColorCodeScene(topic);
  const themed = COLOR_CODE_IDS.filter((id) => id !== avoid && COLOR_CODE_SCENES[id].themes.includes(themeId));
  const pool = themed.length ? themed : COLOR_CODE_IDS.filter((id) => id !== avoid);
  const scene = forcedScene ?? (matched && matched !== avoid ? matched : shuffle(pool)[0]!);
  const dots = age === '1' || age === '2';
  return {
    kind: 'color_code',
    prompt: dots
      ? 'Преброй точките във всяка част и я оцвети в цвета от легендата.'
      : 'Погледни числото във всяка част и я оцвети в съответния цвят от легендата.',
    scene,
    dots,
  };
}

/* ───────────────────────── Намери сянката ───────────────────────── */

export function shadowTask(topic: string, themeId: string, age: AgeGroup, forcedItem?: IllustrationId): WorksheetTask {
  const count = age === '1' || age === '2' ? 3 : 4;
  const picks = illustrationsForTopic(topic, themeId, Math.max(6, count)).map((x) => x.id);
  const pinned = forcedItem ? [forcedItem, ...picks.filter((id) => id !== forcedItem)] : picks;
  // Запазваме най-точно съвпадащата картинка (първите 1–2) и разбъркваме реда вляво
  const chosen = topic.trim() || forcedItem ? pinned.slice(0, count) : shuffle(pinned).slice(0, count);
  const left: IllustrationId[] = shuffle(chosen);
  let right = shuffle(left);
  if (left.length > 1 && right.every((id, i) => id === left[i])) {
    right = [...right.slice(1), right[0]!];
  }
  return {
    kind: 'shadow',
    prompt: 'Свържи всяка картинка вляво с нейната вярна сянка вдясно.',
    left,
    right,
  };
}

/* ───────────────────────── Повече или по-малко ───────────────────────── */

const COMPARE_MAX: Record<AgeGroup, number> = { '1': 3, '2': 5, '3': 7, '4': 9 };

export function compareTask(pics: Pic[], age: AgeGroup, focus?: Pic): WorksheetTask {
  const max = COMPARE_MAX[age];
  const rowCount = age === '1' || age === '2' ? 2 : 3;
  const target: 'more' | 'less' = Math.random() < 0.65 ? 'more' : 'less';
  const rest = shuffle(focus ? pics.filter((p) => p.e !== focus.e) : pics);
  const chosen = focus ? [focus, ...rest.slice(0, rowCount - 1)] : rest.slice(0, rowCount);
  const rows = chosen.map((pic) => {
    const a = randInt(1, max);
    let b = randInt(1, max);
    while (b === a) b = randInt(1, max);
    return { pic, left: a, right: b };
  });
  return {
    kind: 'compare',
    prompt:
      target === 'more'
        ? 'Сравни двата прозореца във всеки ред и огради този, в който картинките са ПОВЕЧЕ.'
        : 'Сравни двата прозореца във всеки ред и огради този, в който картинките са ПО-МАЛКО.',
    target,
    rows,
  };
}

export function describeCompare(t: Extract<WorksheetTask, { kind: 'compare' }>): string[] {
  return t.rows.map((r, i) => {
    const winLeft = t.target === 'more' ? r.left > r.right : r.left < r.right;
    return `ред ${i + 1}: ${winLeft ? 'вляво' : 'вдясно'} (${r.left} срещу ${r.right})`;
  });
}

/* ───────────────────────── Изрежи и подреди по големина ───────────────────────── */

export function sizeOrderTask(topic: string, themeId: string, age: AgeGroup, forcedItem?: IllustrationId): WorksheetTask {
  const picks = illustrationsForTopic(topic, themeId, 4);
  // При зададена тема взимаме най-точно съвпадащата картинка (picks[0]), а без тема — случайна
  const item = forcedItem ?? (topic.trim() ? picks[0]!.id : shuffle(picks)[0]!.id);
  const n = age === '1' || age === '2' ? 3 : 4;
  let order = shuffle(Array.from({ length: n }, (_, i) => i + 1));
  if (order.every((v, i) => v === i + 1)) order = order.reverse();
  const direction: 'asc' | 'desc' = age === '1' || age === '2' || Math.random() < 0.7 ? 'asc' : 'desc';
  const name = ILLUSTRATION_BY_ID[item].label.toLowerCase();
  return {
    kind: 'size_order',
    prompt:
      direction === 'asc'
        ? `Изрежи картинките (${name}) по пунктира и ги залепи в кутийките от НАЙ-МАЛКАТА към НАЙ-ГОЛЯМАТА.`
        : `Изрежи картинките (${name}) по пунктира и ги залепи в кутийките от НАЙ-ГОЛЯМАТА към НАЙ-МАЛКАТА.`,
    item,
    order,
    direction,
  };
}

/* ───────────────────────── Геометрични фигури ───────────────────────── */

export type GeoKind = 'circle' | 'square' | 'triangle' | 'rect';

export interface ShapeFindPiece {
  kind: GeoKind;
  /** SVG параметри върху viewBox 0 0 260 150 */
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface ShapeFindScene {
  title: string;
  pieces: ShapeFindPiece[];
}

/**
 * 6 геометрични композиции (САМО кръг, квадрат, триъгълник и правоъгълник по Наредба № 5).
 * За I–II група правоъгълниците се рисуват като обикновени квадрати/части извън търсените.
 */
export const SHAPE_FIND_SCENES: Record<ShapeFindSceneId, ShapeFindScene> = {
  robot: {
    title: 'Робот от фигури',
    pieces: [
      { kind: 'square', x: 105, y: 18, w: 50, h: 50 },
      { kind: 'circle', x: 115, y: 31, w: 12, h: 12 },
      { kind: 'circle', x: 133, y: 31, w: 12, h: 12 },
      { kind: 'triangle', x: 122, y: 4, w: 16, h: 14 },
      { kind: 'rect', x: 96, y: 72, w: 68, h: 48 },
      { kind: 'circle', x: 123, y: 88, w: 14, h: 14 },
      { kind: 'rect', x: 64, y: 76, w: 30, h: 14 },
      { kind: 'rect', x: 166, y: 76, w: 30, h: 14 },
      { kind: 'square', x: 102, y: 122, w: 22, h: 22 },
      { kind: 'square', x: 136, y: 122, w: 22, h: 22 },
    ],
  },
  train: {
    title: 'Влакче от фигури',
    pieces: [
      { kind: 'rect', x: 26, y: 60, w: 74, h: 44 },
      { kind: 'square', x: 104, y: 40, w: 56, h: 64 },
      { kind: 'square', x: 118, y: 50, w: 28, h: 28 },
      { kind: 'rect', x: 166, y: 64, w: 68, h: 40 },
      { kind: 'triangle', x: 8, y: 80, w: 18, h: 24 },
      { kind: 'rect', x: 38, y: 32, w: 18, h: 28 },
      { kind: 'circle', x: 42, y: 106, w: 24, h: 24 },
      { kind: 'circle', x: 80, y: 106, w: 24, h: 24 },
      { kind: 'circle', x: 120, y: 106, w: 24, h: 24 },
      { kind: 'circle', x: 184, y: 106, w: 24, h: 24 },
      { kind: 'circle', x: 212, y: 106, w: 24, h: 24 },
    ],
  },
  house: {
    title: 'Къщичка с дърво и слънце',
    pieces: [
      { kind: 'square', x: 52, y: 66, w: 76, h: 76 },
      { kind: 'triangle', x: 38, y: 16, w: 104, h: 50 },
      { kind: 'rect', x: 78, y: 102, w: 24, h: 40 },
      { kind: 'square', x: 60, y: 78, w: 18, h: 18 },
      { kind: 'square', x: 102, y: 78, w: 18, h: 18 },
      { kind: 'circle', x: 204, y: 14, w: 32, h: 32 },
      { kind: 'rect', x: 188, y: 106, w: 18, h: 36 },
      { kind: 'triangle', x: 166, y: 74, w: 62, h: 34 },
      { kind: 'triangle', x: 174, y: 48, w: 46, h: 28 },
    ],
  },
  rocket: {
    title: 'Космическа ракета',
    pieces: [
      { kind: 'triangle', x: 106, y: 10, w: 48, h: 38 },
      { kind: 'rect', x: 106, y: 48, w: 48, h: 74 },
      { kind: 'circle', x: 118, y: 62, w: 24, h: 24 },
      { kind: 'square', x: 120, y: 94, w: 20, h: 20 },
      { kind: 'triangle', x: 74, y: 92, w: 32, h: 30 },
      { kind: 'triangle', x: 154, y: 92, w: 32, h: 30 },
      { kind: 'circle', x: 36, y: 26, w: 24, h: 24 },
      { kind: 'circle', x: 204, y: 38, w: 18, h: 18 },
      { kind: 'circle', x: 196, y: 102, w: 26, h: 26 },
    ],
  },
  boat: {
    title: 'Корабче с платна',
    pieces: [
      { kind: 'rect', x: 56, y: 98, w: 148, h: 34 },
      { kind: 'triangle', x: 32, y: 98, w: 24, h: 34 },
      { kind: 'triangle', x: 204, y: 98, w: 24, h: 34 },
      { kind: 'triangle', x: 72, y: 26, w: 54, h: 68 },
      { kind: 'triangle', x: 132, y: 38, w: 50, h: 56 },
      { kind: 'circle', x: 84, y: 106, w: 18, h: 18 },
      { kind: 'circle', x: 121, y: 106, w: 18, h: 18 },
      { kind: 'circle', x: 158, y: 106, w: 18, h: 18 },
      { kind: 'square', x: 208, y: 18, w: 24, h: 24 },
    ],
  },
  garden: {
    title: 'Пролетна градина',
    pieces: [
      { kind: 'circle', x: 24, y: 14, w: 30, h: 30 },
      { kind: 'circle', x: 82, y: 42, w: 26, h: 26 },
      { kind: 'circle', x: 158, y: 36, w: 28, h: 28 },
      { kind: 'rect', x: 92, y: 70, w: 8, h: 66 },
      { kind: 'rect', x: 168, y: 66, w: 8, h: 70 },
      { kind: 'triangle', x: 64, y: 96, w: 28, h: 22 },
      { kind: 'triangle', x: 176, y: 94, w: 28, h: 22 },
      { kind: 'square', x: 204, y: 90, w: 36, h: 46 },
      { kind: 'triangle', x: 196, y: 64, w: 52, h: 26 },
      { kind: 'square', x: 24, y: 96, w: 32, h: 32 },
    ],
  },
};

export const SHAPE_FIND_IDS = Object.keys(SHAPE_FIND_SCENES) as ShapeFindSceneId[];

const SHAPE_FIND_STEMS: [string, ShapeFindSceneId][] = [
  ['робот', 'robot'],
  ['влак', 'train'],
  ['къщ', 'house'],
  ['дърв', 'house'],
  ['ракет', 'rocket'],
  ['космос', 'rocket'],
  ['кораб', 'boat'],
  ['лодк', 'boat'],
  ['мор', 'boat'],
  ['градин', 'garden'],
  ['цвет', 'garden'],
  ['пролет', 'garden'],
];

export function matchShapeFindScene(topic: string): ShapeFindSceneId | undefined {
  const t = topic.trim().toLowerCase().replace(/ѝ/g, 'и');
  if (!t) return undefined;
  return SHAPE_FIND_STEMS.find(([stem]) => t.includes(stem))?.[1];
}

export function shapeFindTask(
  age: AgeGroup,
  avoid?: ShapeFindSceneId,
  forcedScene?: ShapeFindSceneId,
  topic = '',
): WorksheetTask {
  const matched = forcedScene ?? matchShapeFindScene(topic);
  const pool = SHAPE_FIND_IDS.filter((id) => id !== avoid);
  const scene = forcedScene ?? (matched && matched !== avoid ? matched : shuffle(pool)[0]!);
  // Правоъгълникът и записването на броя с цифра влизат в III–IV група (Наредба № 5)
  const older = age === '3' || age === '4';
  return {
    kind: 'shape_find',
    prompt: older
      ? 'Оцвети геометричните фигури според легендата, после преброй колко са от всяка и запиши.'
      : 'Намери и оцвети кръговете в червено, квадратите в синьо и триъгълниците в зелено.',
    scene,
    includeRect: older,
    countBox: older,
  };
}

export function describeShapeFind(t: Extract<WorksheetTask, { kind: 'shape_find' }>): string {
  const s = SHAPE_FIND_SCENES[t.scene];
  const counts: Record<GeoKind, number> = { circle: 0, square: 0, triangle: 0, rect: 0 };
  for (const p of s.pieces) counts[p.kind]++;
  const parts = [`кръгове — ${counts.circle}`, `квадрати — ${counts.square}`, `триъгълници — ${counts.triangle}`];
  if (t.includeRect) parts.push(`правоъгълници — ${counts.rect}`);
  return parts.join(', ');
}
