/**
 * Каталог на векторните илюстрации и образователните табла за печат.
 * Всяка илюстрация се рисува от IllustrationSvg в три режима:
 * - color (цветна за нагледни карти и табла)
 * - outline (чист контур за оцветяване на А4)
 * - silhouette (черна сянка за „Намери сянката“)
 */

export type IllustrationCategory = 'seasons' | 'animals' | 'world' | 'kindergarten';

export type IllustrationId =
  | 'apple'
  | 'mushroom'
  | 'leaf'
  | 'snowman'
  | 'pine_tree'
  | 'tulip'
  | 'sun'
  | 'rainbow'
  | 'umbrella'
  | 'hedgehog'
  | 'bunny'
  | 'cat'
  | 'dog'
  | 'bear'
  | 'owl'
  | 'butterfly'
  | 'ladybug'
  | 'bee'
  | 'fish'
  | 'snail'
  | 'turtle'
  | 'house'
  | 'traffic_light'
  | 'car'
  | 'train'
  | 'boat'
  | 'rocket'
  | 'martenitsa'
  | 'easter_egg'
  | 'cake'
  | 'star'
  | 'ball';

export interface IllustrationMeta {
  id: IllustrationId;
  label: string;
  category: IllustrationCategory;
  /** Свързани идентификатори на теми от themes.ts */
  themes: string[];
  /** Ключови думи за търсене и съвпадение с тема */
  keywords: string[];
  /** Еквивалентно емоджи за текстов износ */
  emoji: string;
}

export const ILLUSTRATION_CATEGORY_LABELS: Record<IllustrationCategory, string> = {
  seasons: 'Сезони и природа',
  animals: 'Животни и насекоми',
  world: 'Светът около нас и БДП',
  kindergarten: 'Празници и детска градина',
};

export const ILLUSTRATION_CATEGORY_ORDER: IllustrationCategory[] = ['seasons', 'animals', 'world', 'kindergarten'];

export const ILLUSTRATIONS: IllustrationMeta[] = [
  // Сезони и природа
  { id: 'apple', label: 'Ябълка', category: 'seasons', themes: ['autumn', 'food'], keywords: ['ябълка', 'плод', 'есен', 'витамини', 'здраве'], emoji: '🍎' },
  { id: 'mushroom', label: 'Гъбка', category: 'seasons', themes: ['autumn', 'forest'], keywords: ['гъба', 'гъбка', 'есен', 'гора'], emoji: '🍄' },
  { id: 'leaf', label: 'Есенно листо', category: 'seasons', themes: ['autumn'], keywords: ['листо', 'листа', 'есен', 'дърво', 'гора'], emoji: '🍂' },
  { id: 'snowman', label: 'Снежен човек', category: 'seasons', themes: ['winter'], keywords: ['снежко', 'снежен човек', 'зима', 'сняг', 'коледа'], emoji: '⛄' },
  { id: 'pine_tree', label: 'Елха', category: 'seasons', themes: ['winter', 'forest'], keywords: ['елха', 'коледа', 'зима', 'нова година', 'дърво', 'гора'], emoji: '🎄' },
  { id: 'tulip', label: 'Лале', category: 'seasons', themes: ['spring'], keywords: ['лале', 'цвете', 'пролет', '8 март', 'мама'], emoji: '🌷' },
  { id: 'sun', label: 'Слънце', category: 'seasons', themes: ['summer', 'spring', 'space'], keywords: ['слънце', 'лято', 'време', 'топло', 'ден'], emoji: '☀️' },
  { id: 'rainbow', label: 'Дъга', category: 'seasons', themes: ['water', 'spring', 'summer'], keywords: ['дъга', 'цветове', 'дъжд', 'вода', 'облак'], emoji: '🌈' },
  { id: 'umbrella', label: 'Чадър', category: 'seasons', themes: ['water', 'autumn'], keywords: ['чадър', 'дъжд', 'есен', 'вода', 'капка'], emoji: '☂️' },

  // Животни и насекоми
  { id: 'hedgehog', label: 'Таралежче', category: 'animals', themes: ['forest', 'autumn'], keywords: ['таралеж', 'гора', 'есен', 'горски'], emoji: '🦔' },
  { id: 'bunny', label: 'Зайче', category: 'animals', themes: ['forest', 'spring'], keywords: ['заек', 'зайче', 'гора', 'великден', 'морков'], emoji: '🐇' },
  { id: 'cat', label: 'Коте', category: 'animals', themes: ['farm', 'home'], keywords: ['котка', 'коте', 'домашни', 'животни'], emoji: '🐈' },
  { id: 'dog', label: 'Кученце', category: 'animals', themes: ['farm', 'home'], keywords: ['куче', 'кученце', 'домашни', 'животни', 'приятел'], emoji: '🐕' },
  { id: 'bear', label: 'Мече', category: 'animals', themes: ['forest', 'toys', 'wild'], keywords: ['мечка', 'мече', 'гора', 'играчка'], emoji: '🐻' },
  { id: 'owl', label: 'Бухал', category: 'animals', themes: ['forest', 'birds', 'autumn'], keywords: ['бухал', 'сова', 'птица', 'гора', 'нощ'], emoji: '🦉' },
  { id: 'butterfly', label: 'Пеперуда', category: 'animals', themes: ['insects', 'spring', 'summer'], keywords: ['пеперуда', 'насекоми', 'пролет', 'лято', 'цвете'], emoji: '🦋' },
  { id: 'ladybug', label: 'Калинка', category: 'animals', themes: ['insects', 'spring'], keywords: ['калинка', 'насекоми', 'пролет', 'буболечка'], emoji: '🐞' },
  { id: 'bee', label: 'Пчеличка', category: 'animals', themes: ['insects', 'spring'], keywords: ['пчела', 'пчеличка', 'мед', 'насекоми', 'пролет'], emoji: '🐝' },
  { id: 'fish', label: 'Рибка', category: 'animals', themes: ['summer', 'water', 'sea'], keywords: ['риба', 'рибка', 'море', 'вода', 'океан', 'река'], emoji: '🐟' },
  { id: 'snail', label: 'Охлювче', category: 'animals', themes: ['insects', 'water', 'spring'], keywords: ['охлюв', 'охлювче', 'дъжд', 'пролет', 'градина'], emoji: '🐌' },
  { id: 'turtle', label: 'Костенурка', category: 'animals', themes: ['water', 'sea', 'forest'], keywords: ['костенурка', 'животни', 'море', 'приказка'], emoji: '🐢' },

  // Светът около нас и БДП
  { id: 'house', label: 'Къщичка', category: 'world', themes: ['home', 'farm'], keywords: ['къща', 'къщичка', 'дом', 'семейство', 'село'], emoji: '🏠' },
  { id: 'traffic_light', label: 'Светофар', category: 'world', themes: ['transport'], keywords: ['светофар', 'бдп', 'улица', 'път', 'пресичане', 'транспорт'], emoji: '🚦' },
  { id: 'car', label: 'Кола', category: 'world', themes: ['transport'], keywords: ['кола', 'автомобил', 'транспорт', 'бдп', 'път'], emoji: '🚗' },
  { id: 'train', label: 'Влакче', category: 'world', themes: ['transport', 'toys'], keywords: ['влак', 'влакче', 'транспорт', 'пътуване', 'играчка'], emoji: '🚂' },
  { id: 'boat', label: 'Корабче', category: 'world', themes: ['summer', 'transport', 'sea', 'water'], keywords: ['лодка', 'кораб', 'корабче', 'море', 'вода', 'транспорт'], emoji: '⛵' },
  { id: 'rocket', label: 'Ракета', category: 'world', themes: ['space', 'transport'], keywords: ['ракета', 'космос', 'планети', 'звезди', 'луна'], emoji: '🚀' },

  // Празници и детска градина
  { id: 'martenitsa', label: 'Мартеничка', category: 'kindergarten', themes: ['spring', 'holidays'], keywords: ['мартеница', 'баба марта', 'пижо', 'пенда', 'пролет', 'празник'], emoji: '🎀' },
  { id: 'easter_egg', label: 'Великденско яйце', category: 'kindergarten', themes: ['spring', 'holidays'], keywords: ['яйце', 'великден', 'празник', 'пролет', 'шарено'], emoji: '🥚' },
  { id: 'cake', label: 'Празнична торта', category: 'kindergarten', themes: ['holidays', 'home', 'food'], keywords: ['торта', 'рожден ден', 'празник', 'тържество'], emoji: '🎂' },
  { id: 'star', label: 'Звездичка', category: 'kindergarten', themes: ['space', 'winter', 'holidays'], keywords: ['звезда', 'звездичка', 'космос', 'коледа', 'нощ', 'похвала'], emoji: '⭐' },
  { id: 'ball', label: 'Топка', category: 'kindergarten', themes: ['toys', 'summer'], keywords: ['топка', 'игра', 'играчки', 'спорт', 'двор', 'група'], emoji: '⚽' },
];

export const ILLUSTRATION_BY_ID: Record<IllustrationId, IllustrationMeta> = Object.fromEntries(
  ILLUSTRATIONS.map((item) => [item.id, item]),
) as Record<IllustrationId, IllustrationMeta>;

export const ILLUSTRATION_IDS: IllustrationId[] = ILLUSTRATIONS.map((i) => i.id);

export function isIllustrationId(v: unknown): v is IllustrationId {
  return typeof v === 'string' && v in ILLUSTRATION_BY_ID;
}

/** Избира подходящи илюстрации за зададена тема и/или themeId. */
export function illustrationsForTopic(topic: string, themeId?: string, count = 4): IllustrationMeta[] {
  const norm = topic.trim().toLowerCase().replace(/ѝ/g, 'и');
  const words = norm.split(/[^\p{L}0-9]+/u).filter((w) => w.length >= 3);

  const scored = ILLUSTRATIONS.map((item) => {
    let score = 0;
    if (norm) {
      const lbl = item.label.toLowerCase();
      if (norm.includes(lbl) || lbl.includes(norm)) score += 10;
      for (const kw of item.keywords) {
        if (norm.includes(kw)) score += 6;
        else if (words.some((w) => kw.startsWith(w.slice(0, 4)) || w.startsWith(kw.slice(0, 4)))) score += 3;
      }
    }
    if (themeId && item.themes.includes(themeId)) score += 4;
    return { item, score };
  });

  const matched = scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((s) => s.item);

  const rest = ILLUSTRATIONS.filter((i) => !matched.some((m) => m.id === i.id));
  return [...matched, ...rest].slice(0, count);
}

/* ───────────────────────── Образователни табла за групата ───────────────────────── */

export type PosterId = 'emotions' | 'rules' | 'weather' | 'traffic' | 'numbers' | 'shapes';

export interface PosterMeta {
  id: PosterId;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
}

export const POSTERS: PosterMeta[] = [
  {
    id: 'emotions',
    title: 'Как се чувствам днес?',
    subtitle: 'Табло за емоциите в сутрешния кръг',
    badge: 'Емоции',
    description: 'Шест ясни изражения — радостен, спокоен, изненадан, тъжен, ядосан и срамежлив.',
  },
  {
    id: 'rules',
    title: 'Правилата в нашата група',
    subtitle: 'Добри навици и приятелство всеки ден',
    badge: 'Правила',
    description: 'Шест позитивни правила за занималнята с ясни картинки за деца 3–7 г.',
  },
  {
    id: 'weather',
    title: 'Времето днес и сезоните',
    subtitle: 'Календар на природата за занималнята',
    badge: 'Природа',
    description: 'Шест картини за времето навън и четирите сезона с характерни символи.',
  },
  {
    id: 'traffic',
    title: 'Светофар и безопасно пресичане',
    subtitle: 'Визуално табло по БДП за I–IV група',
    badge: 'БДП',
    description: 'Светофар за коли, пешеходен светофар и три ясни правила за улицата.',
  },
  {
    id: 'numbers',
    title: 'Числата от 1 до 10',
    subtitle: 'Цифра, брой точки и картинки (III–IV група)',
    badge: 'Математика',
    description: 'Нагледна таблица с числата 1–10, точното количество точки и символи.',
  },
  {
    id: 'shapes',
    title: 'Геометрични фигури',
    subtitle: 'Кръг, квадрат, триъгълник и правоъгълник',
    badge: 'Фигури',
    description: 'Фигурите по Наредба № 5 с примери от предметите около нас.',
  },
];

export const POSTER_BY_ID: Record<PosterId, PosterMeta> = Object.fromEntries(
  POSTERS.map((p) => [p.id, p]),
) as Record<PosterId, PosterMeta>;

export function isPosterId(v: unknown): v is PosterId {
  return typeof v === 'string' && v in POSTER_BY_ID;
}
