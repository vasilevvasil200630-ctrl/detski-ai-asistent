import type { AgeGroup, LessonDirection } from '../../types';
import type { IllustrationId, PosterId } from './illustrations';
import type {
  CustomColorCodeScene,
  CustomConnectDotsShape,
  CustomDrawing,
  CustomHalfShape,
} from './customSvg';

/**
 * Материали за печат: работни листове, картинки за оцветяване, нагледни карти,
 * образователни табла за групата, стихчета/гатанки/броилки и писма до родителите.
 * Грамотите и дипломите се попълват в браузъра (имената на децата не отиват на сървъра).
 */
export type PrintableType = 'worksheet' | 'coloring' | 'cards' | 'poster' | 'verses' | 'letter';

/** Картинка в работния лист — емоджи и думата за него (думата е за учителя и за задачите със звук). */
export type Pic = { e: string; w: string };

/** Клетка от „Открий разликите“: картинка (по желание по-голяма) или празно място. */
export type DiffCell = (Pic & { big?: boolean }) | null;

/** Рисунките за „Дорисувай половината“ (виж drawings.ts). */
export type HalfShapeId =
  | 'house'
  | 'tree'
  | 'heart'
  | 'butterfly'
  | 'apple'
  | 'mushroom'
  | 'tulip'
  | 'rocket'
  | 'car'
  | 'owl'
  | 'fish'
  | 'star'
  | 'boat'
  | 'cat'
  | 'crown'
  | 'umbrella'
  | 'snowman'
  | 'sun'
  | 'pinecone'
  | 'carrot'
  | 'pear'
  | 'castle'
  | 'balloon'
  | 'tshirt';

/** Рисунките за „Свържи точките“ (виж drawings.ts). */
export type ConnectDotsShapeId =
  | 'house'
  | 'apple'
  | 'tree'
  | 'star'
  | 'heart'
  | 'boat'
  | 'rocket'
  | 'fish'
  | 'butterfly'
  | 'mushroom'
  | 'tulip'
  | 'car'
  | 'cat'
  | 'bunny'
  | 'dinosaur'
  | 'train'
  | 'airplane'
  | 'sun'
  | 'castle'
  | 'snowman';

/** Сцените за „Оцвети по код“ (виж drawings.ts). */
export type ColorCodeSceneId =
  | 'house_sun'
  | 'butterfly_flower'
  | 'rocket_space'
  | 'boat_sea'
  | 'apple_tree'
  | 'snowman_winter'
  | 'train_track'
  | 'mushroom_forest'
  | 'castle_kingdom'
  | 'tractor_farm';

/** Сцените за „Намери и оцвети фигурите“ (виж drawings.ts). */
export type ShapeFindSceneId = 'robot' | 'train' | 'house' | 'rocket' | 'boat' | 'garden';

/** Форми на пунктираните пътечки за графомоторика. */
export type TraceShape = 'line' | 'arches' | 'wave' | 'zigzag' | 'loops' | 'spiral' | 'castle';

export type WorksheetTask =
  /** Преброй картинките и огради числото (или точките за I–II гр.) */
  | { kind: 'count'; prompt: string; groups: { pic: Pic; count: number }[]; max: number; dots?: boolean }
  /** Свържи с линия */
  | { kind: 'match'; prompt: string; pairs: { left: Pic; right: Pic }[] }
  /** Огради излишното във всеки ред */
  | { kind: 'odd'; prompt: string; rows: { items: Pic[]; odd: number }[] }
  /** Продължи редицата */
  | { kind: 'sequence'; prompt: string; pattern: Pic[]; repeat: number }
  /** Следвай пунктира (подготовка за писане) */
  | { kind: 'trace'; prompt: string; shape: TraceShape; start: Pic; end: Pic }
  /** Огради картинките, чиито имена започват със звука (IV гр.) */
  | { kind: 'sound'; prompt: string; sound: string; pics: Pic[] }
  /** Нарисувай / оцвети в рамката */
  | { kind: 'draw'; prompt: string }
  /** Лабиринт: клетките са цифри 0–3 (+1 стена вдясно, +2 стена отдолу); вход горе вляво, изход долу вдясно */
  | { kind: 'maze'; prompt: string; cols: number; rows: number; walls: string; start: Pic; end: Pic }
  /** Открий разликите: две сцени с еднакво разположение, в дясната има `count` разлики */
  | { kind: 'differences'; prompt: string; cols: number; rows: number; left: DiffCell[]; right: DiffCell[]; count: number }
  /** Дорисувай половината: по пунктира (I–II гр.) или по точките в мрежа (III–IV гр.) */
  | { kind: 'half'; prompt: string; shape: HalfShapeId; mode: 'trace' | 'grid'; customHalf?: CustomHalfShape }
  /** Повече или по-малко: сравни две групи картинки във всеки ред */
  | { kind: 'compare'; prompt: string; target: 'more' | 'less'; rows: { pic: Pic; left: number; right: number }[] }
  /** Намери сянката: свържи цветната/контурна векторна картинка с нейната сянка */
  | { kind: 'shadow'; prompt: string; left: IllustrationId[]; right: IllustrationId[] }
  /** Свържи точките и оцвети: по пунктир с точки (I–II гр.) или с цифри (III–IV гр.) */
  | { kind: 'connect_dots'; prompt: string; shape: ConnectDotsShapeId; numbered: boolean; customDots?: CustomConnectDotsShape }
  /** Оцвети по код: точки (I–II гр.) или цифри (III–IV гр.) + цветна легенда */
  | { kind: 'color_code'; prompt: string; scene: ColorCodeSceneId; dots: boolean; customScene?: CustomColorCodeScene }
  /** Изрежи по пунктира и подреди по големина (от най-малкото към най-голямото) */
  | { kind: 'size_order'; prompt: string; item: IllustrationId; order: number[]; direction: 'asc' | 'desc'; customDrawing?: CustomDrawing }
  /** Намери и оцвети геометричните фигури (кръг, квадрат, триъгълник; + правоъгълник за III–IV гр.) */
  | { kind: 'shape_find'; prompt: string; scene: ShapeFindSceneId; includeRect: boolean; countBox: boolean };

export interface Worksheet {
  type: 'worksheet';
  title: string;
  ageGroup: AgeGroup;
  direction: LessonDirection;
  topic: string;
  tasks: WorksheetTask[];
  /** Бележка за учителя: цел по Наредба № 5 и отговори */
  teacherNote: string;
}

/** Лист с векторни картинки за оцветяване (1, 2 или 4 на страница А4) — вградени или рисувани с AI. */
export interface ColoringSheet {
  type: 'coloring';
  title: string;
  ageGroup: AgeGroup;
  layout: 1 | 2 | 4;
  items: IllustrationId[];
  /** Персонализирани AI рисунки по описание на учителя (когато е зададена форма извън каталога) */
  customDrawings?: CustomDrawing[];
  showLabels: boolean;
  dashedFrame: boolean;
  subtitle?: string;
}

/** Лист с нагледни карти, игра „Мемори“ или карти със сенки за изрязване (А4). */
export interface VisualCardsSheet {
  type: 'cards';
  title: string;
  ageGroup: AgeGroup;
  variant: 'flashcards' | 'memory' | 'shadows';
  items: IllustrationId[];
  /** Допълнителни персонализирани AI цветни карти по описание на учителя */
  customDrawings?: CustomDrawing[];
  showLabels: boolean;
  perPage: 4 | 6 | 8;
}

/** Образователно табло А4 за стената на групата. */
export interface PosterSheet {
  type: 'poster';
  posterId: PosterId;
  title: string;
  ageGroup: AgeGroup;
  groupName?: string;
}

export type VersesKind = 'poem' | 'riddles' | 'counting' | 'tongue';

export interface VersesSheet {
  type: 'verses';
  kind: VersesKind;
  title: string;
  topic: string;
  ageGroup: AgeGroup;
  /** Стихчета, броилки или скоропоговорки */
  pieces: { title?: string; lines: string[] }[];
  /** Гатанки с отговорите (отговорите се печатат на гърба / за учителя) */
  riddles: { lines: string[]; answer: string }[];
  note?: string;
}

export type LetterKind = 'invitation' | 'notice' | 'thanks' | 'request';

export interface ParentLetter {
  type: 'letter';
  kind: LetterKind;
  title: string;
  greeting: string;
  paragraphs: string[];
  details: { label: string; value: string }[];
  closing: string;
  signature: string;
}

export type Printable = Worksheet | ColoringSheet | VisualCardsSheet | PosterSheet | VersesSheet | ParentLetter;

/** Какъв работен лист: смесен по направлението, по избор на учителя или тематичен рисуван лист. */
export type WorksheetStyle =
  | 'mixed'
  | 'custom'
  | 'trace'
  | 'maze'
  | 'differences'
  | 'half'
  | 'connect_dots'
  | 'color_code'
  | 'shadow'
  | 'cut_sort';

export const WORKSHEET_STYLE_LABELS: Record<WorksheetStyle, string> = {
  mixed: 'Смесени задачи',
  custom: 'По мой избор',
  trace: 'Графомоторика (пътечки)',
  maze: 'Лабиринти',
  differences: 'Открий разликите',
  half: 'Дорисувай половината',
  connect_dots: 'Свържи точките',
  color_code: 'Оцвети по код',
  shadow: 'Намери сянката',
  cut_sort: 'Изрежи и подреди',
};

/** Изрично зададени параметри за конкретна форма/сцена в работния лист. */
export interface WorksheetParams {
  halfShape?: HalfShapeId;
  connectShape?: ConnectDotsShapeId;
  colorScene?: ColorCodeSceneId;
  sizeItem?: IllustrationId;
  shapeScene?: ShapeFindSceneId;
  /** Свободно описание на форма/обект (напр. „динозавър“, „трактор“, „триъгълна къща“) за AI рисуване */
  customSubject?: string;
}

/** Параметрите за генериране — едни и същи за сървъра и за вградения двигател. */
export type PrintableRequest =
  | {
      type: 'worksheet';
      ageGroup: AgeGroup;
      direction: LessonDirection;
      topic: string;
      style?: WorksheetStyle;
      kinds?: SheetKind[];
      params?: WorksheetParams;
    }
  | { type: 'verses'; ageGroup: AgeGroup; kind: VersesKind; topic: string }
  | {
      type: 'letter';
      ageGroup: AgeGroup;
      kind: LetterKind;
      topic: string;
      date?: string;
      time?: string;
      place?: string;
      extra?: string;
      groupName?: string;
    };

export const VERSES_LABELS: Record<VersesKind, string> = {
  poem: 'Стихчета',
  riddles: 'Гатанки',
  counting: 'Броилки',
  tongue: 'Скоропоговорки',
};

export const LETTER_LABELS: Record<LetterKind, string> = {
  invitation: 'Покана за празник или събитие',
  notice: 'Съобщение до родителите',
  thanks: 'Благодарствено писмо',
  request: 'Молба за материали или помощ',
};

export const PRINTABLE_TYPE_LABELS: Record<PrintableType, string> = {
  worksheet: 'Работен лист',
  coloring: 'Картинки за оцветяване',
  cards: 'Нагледни карти',
  poster: 'Табло за групата',
  verses: 'Стихчета и гатанки',
  letter: 'Писмо до родителите',
};

/* ───────────────────────── Комплект към играта ───────────────────────── */

/** Вид задача в работния лист — учителят избира кои да влязат. */
export type SheetKind = WorksheetTask['kind'];

export const SHEET_KIND_LABELS: Record<SheetKind, string> = {
  count: 'Преброй и огради',
  compare: 'Повече или по-малко',
  match: 'Свържи с линия',
  shadow: 'Намери сянката',
  odd: 'Огради излишното',
  sequence: 'Продължи редицата',
  trace: 'По пунктира',
  sound: 'Първият звук (IV гр.)',
  draw: 'Нарисувай и оцвети',
  maze: 'Лабиринт',
  differences: 'Открий разликите',
  half: 'Дорисувай половината',
  connect_dots: 'Свържи точките',
  color_code: 'Оцвети по код',
  size_order: 'Изрежи по големина',
  shape_find: 'Геометрични фигури',
};

/** Карти с картинки за изрязване (за самата игра). */
export interface PictureCards {
  title: string;
  cards: Pic[];
}

/** Бележка до родителите след играта (играта вкъщи е само по желание — чл. 32). */
export interface KitParentNote {
  title: string;
  paragraphs: string[];
  homeIdea?: string;
}

/** Части на комплекта, които учителят отмята. */
export type KitPart = 'worksheet' | 'cards' | 'poster' | 'parent' | 'supplies';

export const KIT_PART_LABELS: Record<KitPart, { label: string; hint: string }> = {
  worksheet: { label: 'Работен лист', hint: 'Задачи към играта — изберете кои' },
  cards: { label: 'Карти с картинки', hint: '8 карти за изрязване за самата игра' },
  poster: { label: 'Стихчето за стената', hint: 'Римуваният стих на цял лист, с едри букви' },
  parent: { label: 'Бележка до родителите', hint: 'Какво играхме и идея за вкъщи по желание' },
  supplies: { label: 'Списък с пособия', hint: 'Какво да приготвите преди играта' },
};

export const KIT_PART_ORDER: KitPart[] = ['worksheet', 'cards', 'poster', 'parent', 'supplies'];

/** Комплектът към играта: всяка част е по желание на учителя. */
export interface GameKit {
  worksheet?: Worksheet;
  cards?: PictureCards;
  poster?: boolean;
  parentNote?: KitParentNote;
  supplies?: string[];
}
