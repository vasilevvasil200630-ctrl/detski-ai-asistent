/**
 * Каталог от 132 оригинални векторни илюстрации (32 базови + 100 нови) и 6 образователни табла за печат.
 * Всяка илюстрация се рисува от IllustrationSvg в три режима:
 * - color (цветна за нагледни карти, мемори и табла)
 * - outline (чист дебел контур на бял фон за оцветяване на А4)
 * - silhouette (плътна черна сянка за „Намери сянката“)
 *
 * Разпознаването по зададени параметри разделя точните имена/синоними (`aliases`) от общите
 * тематични ключови думи (`keywords`), така че „трактор“ винаги намира точно трактор, а никога „рак“.
 */

export type IllustrationCategory =
  | 'seasons'
  | 'food'
  | 'animals'
  | 'transport'
  | 'world'
  | 'daily'
  | 'kindergarten';

export type IllustrationId =
  // 1. Сезони и природа (22)
  | 'mushroom'
  | 'leaf'
  | 'snowman'
  | 'pine_tree'
  | 'tulip'
  | 'sun'
  | 'rainbow'
  | 'umbrella'
  | 'acorn'
  | 'pinecone'
  | 'chestnut'
  | 'snowflake'
  | 'sled'
  | 'snowdrop'
  | 'daisy'
  | 'sunflower'
  | 'cloud'
  | 'raindrop'
  | 'lightning'
  | 'tree_deciduous'
  | 'mountain'
  | 'cactus'
  // 2. Плодове, зеленчуци и храни (17)
  | 'apple'
  | 'pear'
  | 'banana'
  | 'grapes'
  | 'strawberry'
  | 'cherry'
  | 'watermelon'
  | 'lemon'
  | 'orange'
  | 'carrot'
  | 'tomato'
  | 'pumpkin'
  | 'corn'
  | 'pepper'
  | 'bread'
  | 'cheese'
  | 'ice_cream'
  // 3. Животни и насекоми (36)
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
  | 'cow'
  | 'pig'
  | 'sheep'
  | 'chicken'
  | 'rooster'
  | 'duck'
  | 'horse'
  | 'mouse'
  | 'fox'
  | 'squirrel'
  | 'deer'
  | 'wolf'
  | 'frog'
  | 'lion'
  | 'elephant'
  | 'giraffe'
  | 'monkey'
  | 'penguin'
  | 'whale'
  | 'octopus'
  | 'crab'
  | 'seahorse'
  | 'caterpillar'
  | 'dinosaur'
  // 4. Транспорт и БДП (17)
  | 'traffic_light'
  | 'car'
  | 'train'
  | 'boat'
  | 'rocket'
  | 'bus'
  | 'firetruck'
  | 'ambulance'
  | 'police_car'
  | 'tractor'
  | 'truck'
  | 'bicycle'
  | 'scooter'
  | 'airplane'
  | 'helicopter'
  | 'hot_air_balloon'
  | 'crosswalk'
  // 5. Свят, дом и космос (11)
  | 'house'
  | 'castle'
  | 'tent'
  | 'windmill'
  | 'bridge'
  | 'moon'
  | 'planet'
  | 'earth'
  | 'ufo'
  | 'clock'
  | 'key'
  // 6. Дрехи, тяло, хигиена и дом (12)
  | 'tshirt'
  | 'dress'
  | 'mitten'
  | 'winter_hat'
  | 'boot'
  | 'glasses'
  | 'tooth'
  | 'toothbrush'
  | 'soap'
  | 'chair'
  | 'bed'
  | 'cup'
  // 7. Детска градина, музика, играчки и празници (17)
  | 'martenitsa'
  | 'easter_egg'
  | 'cake'
  | 'star'
  | 'ball'
  | 'backpack'
  | 'pencil'
  | 'book'
  | 'scissors'
  | 'paintbrush'
  | 'kite'
  | 'balloon'
  | 'gift'
  | 'crown'
  | 'drum'
  | 'guitar'
  | 'bell';

export interface IllustrationMeta {
  id: IllustrationId;
  label: string;
  category: IllustrationCategory;
  /** Точни имена, умалителни и синоними на самия обект (за 100% точно съвпадение) */
  aliases: string[];
  /** Свързани идентификатори на теми от themes.ts */
  themes: string[];
  /** По-общи ключови думи за тематично подбиране */
  keywords: string[];
  /** Еквивалентно емоджи за текстов износ */
  emoji: string;
}

export const ILLUSTRATION_CATEGORY_LABELS: Record<IllustrationCategory, string> = {
  seasons: 'Сезони и природа',
  food: 'Плодове и храни',
  animals: 'Животни и насекоми',
  transport: 'Транспорт и БДП',
  world: 'Свят, дом и космос',
  daily: 'Дрехи, хигиена и бит',
  kindergarten: 'Градина, музика и празници',
};

export const ILLUSTRATION_CATEGORY_ORDER: IllustrationCategory[] = [
  'seasons',
  'food',
  'animals',
  'transport',
  'world',
  'daily',
  'kindergarten',
];

export const ILLUSTRATIONS: IllustrationMeta[] = [
  /* ──────────────── 1. СЕЗОНИ И ПРИРОДА (22) ──────────────── */
  { id: 'mushroom', label: 'Гъбка', category: 'seasons', aliases: ['гъбка', 'гъба', 'гъби', 'мухоморка'], themes: ['autumn', 'forest'], keywords: ['есен', 'гора'], emoji: '🍄' },
  { id: 'leaf', label: 'Есенно листо', category: 'seasons', aliases: ['листо', 'листа', 'есенно листо', 'кленово листо'], themes: ['autumn'], keywords: ['есен', 'дърво', 'гора'], emoji: '🍂' },
  { id: 'snowman', label: 'Снежен човек', category: 'seasons', aliases: ['снежен човек', 'снежко'], themes: ['winter'], keywords: ['зима', 'сняг', 'коледа'], emoji: '⛄' },
  { id: 'pine_tree', label: 'Елха', category: 'seasons', aliases: ['елха', 'елхичка', 'борче', 'бор', 'коледна елха'], themes: ['winter', 'forest'], keywords: ['коледа', 'зима', 'нова година', 'гора'], emoji: '🎄' },
  { id: 'tulip', label: 'Лале', category: 'seasons', aliases: ['лале', 'лаленце', 'лалета'], themes: ['spring'], keywords: ['цвете', 'пролет', '8 март', 'мама'], emoji: '🌷' },
  { id: 'sun', label: 'Слънце', category: 'seasons', aliases: ['слънце', 'слънчице'], themes: ['summer', 'spring', 'space'], keywords: ['лято', 'време', 'топло', 'ден'], emoji: '☀️' },
  { id: 'rainbow', label: 'Дъга', category: 'seasons', aliases: ['дъга', 'дъгичка'], themes: ['water', 'spring', 'summer'], keywords: ['цветове', 'дъжд', 'вода', 'облак'], emoji: '🌈' },
  { id: 'umbrella', label: 'Чадър', category: 'seasons', aliases: ['чадър', 'чадърче'], themes: ['water', 'autumn'], keywords: ['дъжд', 'есен', 'вода', 'капка'], emoji: '☂️' },
  { id: 'acorn', label: 'Жълъд', category: 'seasons', aliases: ['жълъд', 'жълъдче', 'жълъди'], themes: ['autumn', 'forest'], keywords: ['есен', 'дъб', 'гора', 'катерица'], emoji: '🌰' },
  { id: 'pinecone', label: 'Шишарка', category: 'seasons', aliases: ['шишарка', 'шишарки'], themes: ['autumn', 'winter', 'forest'], keywords: ['есен', 'зима', 'бор', 'гора'], emoji: '🌲' },
  { id: 'chestnut', label: 'Кестен', category: 'seasons', aliases: ['кестен', 'кестенче', 'кестени'], themes: ['autumn'], keywords: ['есен', 'парк', 'гора'], emoji: '🌰' },
  { id: 'snowflake', label: 'Снежинка', category: 'seasons', aliases: ['снежинка', 'снежинки'], themes: ['winter'], keywords: ['зима', 'сняг', 'лед', 'студ'], emoji: '❄️' },
  { id: 'sled', label: 'Шейна', category: 'seasons', aliases: ['шейна', 'шейничка'], themes: ['winter'], keywords: ['зима', 'сняг', 'пързалка', 'игра'], emoji: '🛷' },
  { id: 'snowdrop', label: 'Кокиче', category: 'seasons', aliases: ['кокиче', 'кокиченце', 'кокичета'], themes: ['spring'], keywords: ['пролет', 'цвете', 'март', 'първо цвете'], emoji: '🌱' },
  { id: 'daisy', label: 'Маргаритка', category: 'seasons', aliases: ['маргаритка', 'маргаритки', 'цвете', 'цветенце'], themes: ['spring', 'summer'], keywords: ['пролет', 'лято', 'поляна', 'цвете'], emoji: '🌼' },
  { id: 'sunflower', label: 'Слънчоглед', category: 'seasons', aliases: ['слънчоглед', 'слънчогледи'], themes: ['summer', 'autumn'], keywords: ['лято', 'цвете', 'слънце', 'поле'], emoji: '🌻' },
  { id: 'cloud', label: 'Облаче', category: 'seasons', aliases: ['облаче', 'облак', 'облаци'], themes: ['water', 'autumn', 'spring'], keywords: ['небе', 'време', 'дъжд', 'вода'], emoji: '☁️' },
  { id: 'raindrop', label: 'Капчица', category: 'seasons', aliases: ['капчица', 'капка', 'водна капка', 'капки'], themes: ['water'], keywords: ['вода', 'дъжд', 'река', 'природа'], emoji: '💧' },
  { id: 'lightning', label: 'Светкавица', category: 'seasons', aliases: ['светкавица', 'мълния', 'гръмотевица'], themes: ['water'], keywords: ['буря', 'време', 'небе', 'природа'], emoji: '⚡' },
  { id: 'tree_deciduous', label: 'Дърво', category: 'seasons', aliases: ['дърво', 'дръвче', 'дървета'], themes: ['autumn', 'spring', 'forest'], keywords: ['природа', 'гора', 'парк', 'зелено'], emoji: '🌳' },
  { id: 'mountain', label: 'Планина', category: 'seasons', aliases: ['планина', 'планини', 'връх'], themes: ['summer', 'winter', 'forest'], keywords: ['природа', 'разходка', 'туризъм', 'българия'], emoji: '⛰️' },
  { id: 'cactus', label: 'Кактус', category: 'seasons', aliases: ['кактус', 'кактусче'], themes: ['summer'], keywords: ['растение', 'саксия', 'пустиня', 'цвете'], emoji: '🌵' },

  /* ──────────────── 2. ПЛОДОВЕ, ЗЕЛЕНЧУЦИ И ХРАНИ (17) ──────────────── */
  { id: 'apple', label: 'Ябълка', category: 'food', aliases: ['ябълка', 'ябълки', 'ябълчица'], themes: ['food', 'autumn'], keywords: ['плод', 'есен', 'витамини', 'здраве'], emoji: '🍎' },
  { id: 'pear', label: 'Круша', category: 'food', aliases: ['круша', 'круши', 'крушка'], themes: ['food', 'autumn'], keywords: ['плод', 'есен', 'витамини'], emoji: '🍐' },
  { id: 'banana', label: 'Банан', category: 'food', aliases: ['банан', 'банани', 'бананче'], themes: ['food'], keywords: ['плод', 'витамини', 'храна'], emoji: '🍌' },
  { id: 'grapes', label: 'Грозде', category: 'food', aliases: ['грозде', 'чепка грозде'], themes: ['food', 'autumn'], keywords: ['плод', 'есен', 'лозе', 'витамини'], emoji: '🍇' },
  { id: 'strawberry', label: 'Ягода', category: 'food', aliases: ['ягода', 'ягодка', 'ягоди'], themes: ['food', 'spring', 'summer'], keywords: ['плод', 'пролет', 'лято', 'витамини'], emoji: '🍓' },
  { id: 'cherry', label: 'Черешки', category: 'food', aliases: ['черешки', 'череша', 'череши'], themes: ['food', 'summer'], keywords: ['плод', 'лято', 'витамини'], emoji: '🍒' },
  { id: 'watermelon', label: 'Диня', category: 'food', aliases: ['диня', 'резен диня', 'дини'], themes: ['food', 'summer'], keywords: ['плод', 'лято', 'сладко'], emoji: '🍉' },
  { id: 'lemon', label: 'Лимон', category: 'food', aliases: ['лимон', 'лимонче', 'лимони'], themes: ['food'], keywords: ['плод', 'витамини', 'жълто', 'здраве'], emoji: '🍋' },
  { id: 'orange', label: 'Портокал', category: 'food', aliases: ['портокал', 'портокали', 'мандарина'], themes: ['food', 'winter'], keywords: ['плод', 'витамини', 'зима', 'здраве'], emoji: '🍊' },
  { id: 'carrot', label: 'Морков', category: 'food', aliases: ['морков', 'морковче', 'моркови'], themes: ['food', 'autumn'], keywords: ['зеленчук', 'заек', 'витамини', 'градина'], emoji: '🥕' },
  { id: 'tomato', label: 'Домат', category: 'food', aliases: ['домат', 'доматче', 'домати'], themes: ['food', 'summer'], keywords: ['зеленчук', 'салата', 'градина'], emoji: '🍅' },
  { id: 'pumpkin', label: 'Тиква', category: 'food', aliases: ['тиква', 'тиквичка', 'тикви'], themes: ['food', 'autumn'], keywords: ['есен', 'реколта', 'зеленчук'], emoji: '🎃' },
  { id: 'corn', label: 'Царевица', category: 'food', aliases: ['царевица', 'кочан царевица'], themes: ['food', 'autumn'], keywords: ['есен', 'реколта', 'зеленчук'], emoji: '🌽' },
  { id: 'pepper', label: 'Чушка', category: 'food', aliases: ['чушка', 'пиперка', 'чушки'], themes: ['food', 'autumn'], keywords: ['зеленчук', 'градина', 'витамини'], emoji: '🫑' },
  { id: 'bread', label: 'Хляб', category: 'food', aliases: ['хляб', 'питка', 'хлебче', 'житена питка'], themes: ['food', 'home'], keywords: ['храна', 'пекар', 'традиция', 'приказка'], emoji: '🍞' },
  { id: 'cheese', label: 'Сирене', category: 'food', aliases: ['сирене', 'кашкавал', 'парче сирене'], themes: ['food', 'farm'], keywords: ['храна', 'закуска', 'мишка', 'здраве'], emoji: '🧀' },
  { id: 'ice_cream', label: 'Сладолед', category: 'food', aliases: ['сладолед', 'сладоледче'], themes: ['summer', 'food'], keywords: ['лято', 'лакомство', 'ваканция'], emoji: '🍦' },

  /* ──────────────── 3. ЖИВОТНИ И НАСЕКОМИ (36) ──────────────── */
  { id: 'hedgehog', label: 'Таралежче', category: 'animals', aliases: ['таралежче', 'таралеж', 'таралежи'], themes: ['forest', 'autumn'], keywords: ['гора', 'есен', 'горски животни'], emoji: '🦔' },
  { id: 'bunny', label: 'Зайче', category: 'animals', aliases: ['зайче', 'заек', 'зайци', 'зайо'], themes: ['forest', 'spring'], keywords: ['гора', 'великден', 'морков', 'приказка'], emoji: '🐇' },
  { id: 'cat', label: 'Коте', category: 'animals', aliases: ['коте', 'котка', 'котенце', 'котки'], themes: ['farm', 'home'], keywords: ['домашни животни', 'любимец'], emoji: '🐈' },
  { id: 'dog', label: 'Кученце', category: 'animals', aliases: ['кученце', 'куче', 'кучета'], themes: ['farm', 'home'], keywords: ['домашни животни', 'приятел'], emoji: '🐕' },
  { id: 'bear', label: 'Мече', category: 'animals', aliases: ['мече', 'мечка', 'мечок', 'плюшено мече'], themes: ['forest', 'toys', 'wild'], keywords: ['гора', 'играчка', 'приказка'], emoji: '🐻' },
  { id: 'owl', label: 'Бухал', category: 'animals', aliases: ['бухал', 'бухалче', 'сова', 'совичка'], themes: ['forest', 'birds', 'autumn'], keywords: ['птица', 'гора', 'нощ', 'мъдрост'], emoji: '🦉' },
  { id: 'butterfly', label: 'Пеперуда', category: 'animals', aliases: ['пеперуда', 'пеперудка', 'пеперуди'], themes: ['insects', 'spring', 'summer'], keywords: ['насекоми', 'пролет', 'лято', 'цвете'], emoji: '🦋' },
  { id: 'ladybug', label: 'Калинка', category: 'animals', aliases: ['калинка', 'калинки'], themes: ['insects', 'spring'], keywords: ['насекоми', 'пролет', 'буболечка'], emoji: '🐞' },
  { id: 'bee', label: 'Пчеличка', category: 'animals', aliases: ['пчеличка', 'пчела', 'пчели'], themes: ['insects', 'spring'], keywords: ['мед', 'насекоми', 'пролет'], emoji: '🐝' },
  { id: 'fish', label: 'Рибка', category: 'animals', aliases: ['рибка', 'риба', 'риби', 'златна рибка'], themes: ['summer', 'water', 'sea'], keywords: ['море', 'вода', 'океан', 'река'], emoji: '🐟' },
  { id: 'snail', label: 'Охлювче', category: 'animals', aliases: ['охлювче', 'охлюв', 'охлюви'], themes: ['insects', 'water', 'spring'], keywords: ['дъжд', 'пролет', 'градина'], emoji: '🐌' },
  { id: 'turtle', label: 'Костенурка', category: 'animals', aliases: ['костенурка', 'костенурки'], themes: ['water', 'sea', 'forest'], keywords: ['животни', 'море', 'приказка'], emoji: '🐢' },
  { id: 'cow', label: 'Крава', category: 'animals', aliases: ['крава', 'кравичка', 'крави'], themes: ['farm'], keywords: ['домашни животни', 'ферма', 'село', 'мляко'], emoji: '🐄' },
  { id: 'pig', label: 'Прасенце', category: 'animals', aliases: ['прасенце', 'прасе', 'прасета'], themes: ['farm'], keywords: ['домашни животни', 'ферма', 'село', 'приказка'], emoji: '🐖' },
  { id: 'sheep', label: 'Овчица', category: 'animals', aliases: ['овчица', 'овца', 'агънце', 'овце'], themes: ['farm'], keywords: ['домашни животни', 'ферма', 'село', 'вълна'], emoji: '🐑' },
  { id: 'chicken', label: 'Пиленце', category: 'animals', aliases: ['пиленце', 'пиле', 'пилета', 'кокошка'], themes: ['farm', 'spring', 'birds'], keywords: ['домашни животни', 'великден', 'птица'], emoji: '🐣' },
  { id: 'rooster', label: 'Петел', category: 'animals', aliases: ['петел', 'петле', 'петли'], themes: ['farm', 'birds'], keywords: ['домашни животни', 'село', 'птица', 'сутрин'], emoji: '🐓' },
  { id: 'duck', label: 'Пате', category: 'animals', aliases: ['пате', 'патенце', 'патица', 'патици'], themes: ['farm', 'water', 'birds'], keywords: ['домашни животни', 'вода', 'птица', 'езеро'], emoji: '🦆' },
  { id: 'horse', label: 'Конче', category: 'animals', aliases: ['конче', 'кон', 'коне'], themes: ['farm'], keywords: ['домашни животни', 'ферма', 'село'], emoji: '🐎' },
  { id: 'mouse', label: 'Мишле', category: 'animals', aliases: ['мишле', 'мишка', 'мишки'], themes: ['farm', 'forest'], keywords: ['животни', 'приказка', 'сирене'], emoji: '🐭' },
  { id: 'fox', label: 'Лисица', category: 'animals', aliases: ['лисица', 'лисичка', 'кума лиса'], themes: ['forest', 'wild'], keywords: ['горски животни', 'гора', 'приказка'], emoji: '🦊' },
  { id: 'squirrel', label: 'Катеричка', category: 'animals', aliases: ['катеричка', 'катерица', 'катерици'], themes: ['forest', 'autumn'], keywords: ['горски животни', 'гора', 'есен', 'жълъд'], emoji: '🐿️' },
  { id: 'deer', label: 'Еленче', category: 'animals', aliases: ['еленче', 'елен', 'сърничка', 'сърна'], themes: ['forest', 'winter'], keywords: ['горски животни', 'гора', 'коледа'], emoji: '🦌' },
  { id: 'wolf', label: 'Вълк', category: 'animals', aliases: ['вълк', 'вълчо', 'вълци'], themes: ['forest', 'wild'], keywords: ['горски животни', 'гора', 'приказка'], emoji: '🐺' },
  { id: 'frog', label: 'Жабка', category: 'animals', aliases: ['жабка', 'жаба', 'жаби'], themes: ['water', 'spring'], keywords: ['вода', 'езеро', 'пролет', 'приказка'], emoji: '🐸' },
  { id: 'lion', label: 'Лъв', category: 'animals', aliases: ['лъв', 'лъвче', 'лъвове'], themes: ['wild'], keywords: ['зоопарк', 'диви животни', 'африка', 'савана'], emoji: '🦁' },
  { id: 'elephant', label: 'Слонче', category: 'animals', aliases: ['слонче', 'слон', 'слонове'], themes: ['wild'], keywords: ['зоопарк', 'диви животни', 'африка'], emoji: '🐘' },
  { id: 'giraffe', label: 'Жираф', category: 'animals', aliases: ['жираф', 'жирафче', 'жирафи'], themes: ['wild'], keywords: ['зоопарк', 'диви животни', 'африка'], emoji: '🦒' },
  { id: 'monkey', label: 'Маймунка', category: 'animals', aliases: ['маймунка', 'маймуна', 'маймуни'], themes: ['wild'], keywords: ['зоопарк', 'джунгла', 'диви животни', 'банан'], emoji: '🐒' },
  { id: 'penguin', label: 'Пингвин', category: 'animals', aliases: ['пингвин', 'пингвинче', 'пингвини'], themes: ['winter', 'birds', 'sea'], keywords: ['зима', 'лед', 'птица', 'антарктида'], emoji: '🐧' },
  { id: 'whale', label: 'Кит', category: 'animals', aliases: ['кит', 'китче', 'китове'], themes: ['sea', 'water'], keywords: ['море', 'океан', 'морски животни'], emoji: '🐳' },
  { id: 'octopus', label: 'Октопод', category: 'animals', aliases: ['октопод', 'октоподче'], themes: ['sea', 'water'], keywords: ['море', 'океан', 'морски животни'], emoji: '🐙' },
  { id: 'crab', label: 'Рак', category: 'animals', aliases: ['рак', 'раче', 'раци', 'морски рак'], themes: ['sea', 'summer'], keywords: ['море', 'плаж', 'морски животни'], emoji: '🦀' },
  { id: 'seahorse', label: 'Морско конче', category: 'animals', aliases: ['морско конче', 'морски кончета'], themes: ['sea', 'water'], keywords: ['море', 'океан', 'морски свят'], emoji: '🐠' },
  { id: 'caterpillar', label: 'Гъсеничка', category: 'animals', aliases: ['гъсеничка', 'гъсеница', 'гъсеници'], themes: ['insects', 'spring'], keywords: ['насекоми', 'пролет', 'пеперуда'], emoji: '🐛' },
  { id: 'dinosaur', label: 'Динозавър', category: 'animals', aliases: ['динозавър', 'динозавърче', 'динозаври', 'дино'], themes: ['wild'], keywords: ['приказка', 'животни', 'древност'], emoji: '🦕' },

  /* ──────────────── 4. ТРАНСПОРТ И БДП (17) ──────────────── */
  { id: 'traffic_light', label: 'Светофар', category: 'transport', aliases: ['светофар', 'светофарче'], themes: ['transport'], keywords: ['бдп', 'улица', 'път', 'пресичане'], emoji: '🚦' },
  { id: 'car', label: 'Кола', category: 'transport', aliases: ['кола', 'количка', 'автомобил', 'коли'], themes: ['transport'], keywords: ['транспорт', 'бдп', 'път'], emoji: '🚗' },
  { id: 'train', label: 'Влакче', category: 'transport', aliases: ['влакче', 'влак', 'локомотив', 'влакове'], themes: ['transport', 'toys'], keywords: ['транспорт', 'пътуване', 'играчка', 'релси'], emoji: '🚂' },
  { id: 'boat', label: 'Корабче', category: 'transport', aliases: ['корабче', 'кораб', 'лодка', 'лодчица', 'платноходка'], themes: ['summer', 'transport', 'sea', 'water'], keywords: ['море', 'вода', 'транспорт'], emoji: '⛵' },
  { id: 'rocket', label: 'Ракета', category: 'transport', aliases: ['ракета', 'ракетка', 'ракети'], themes: ['space', 'transport'], keywords: ['космос', 'планети', 'звезди', 'луна'], emoji: '🚀' },
  { id: 'bus', label: 'Автобус', category: 'transport', aliases: ['автобус', 'автобусче', 'рейс'], themes: ['transport'], keywords: ['транспорт', 'бдп', 'град', 'път'], emoji: '🚌' },
  { id: 'firetruck', label: 'Пожарна кола', category: 'transport', aliases: ['пожарна', 'пожарна кола', 'пожарен камион'], themes: ['transport', 'jobs'], keywords: ['пожарникар', 'професии', 'бдп', 'транспорт'], emoji: '🚒' },
  { id: 'ambulance', label: 'Линейка', category: 'transport', aliases: ['линейка', 'бърза помощ'], themes: ['transport', 'jobs'], keywords: ['лекар', 'професии', 'бдп', 'здраве'], emoji: '🚑' },
  { id: 'police_car', label: 'Полицейска кола', category: 'transport', aliases: ['полицейска кола', 'патрулка', 'полиция'], themes: ['transport', 'jobs'], keywords: ['полицай', 'професии', 'бдп', 'транспорт'], emoji: '🚓' },
  { id: 'tractor', label: 'Трактор', category: 'transport', aliases: ['трактор', 'тракторче', 'трактори'], themes: ['transport', 'farm', 'jobs'], keywords: ['фермер', 'село', 'поле', 'професии'], emoji: '🚜' },
  { id: 'truck', label: 'Камион', category: 'transport', aliases: ['камион', 'камионче', 'самосвал'], themes: ['transport', 'toys'], keywords: ['транспорт', 'строеж', 'играчка'], emoji: '🚚' },
  { id: 'bicycle', label: 'Колело', category: 'transport', aliases: ['колело', 'велосипед', 'колелце'], themes: ['transport', 'summer'], keywords: ['бдп', 'спорт', 'парк', 'транспорт'], emoji: '🚲' },
  { id: 'scooter', label: 'Тротинетка', category: 'transport', aliases: ['тротинетка', 'тротинетки'], themes: ['transport', 'toys'], keywords: ['бдп', 'парк', 'двор', 'игра'], emoji: '🛴' },
  { id: 'airplane', label: 'Самолет', category: 'transport', aliases: ['самолет', 'самолетче', 'самолети'], themes: ['transport'], keywords: ['въздушен транспорт', 'небе', 'пътуване'], emoji: '✈️' },
  { id: 'helicopter', label: 'Хеликоптер', category: 'transport', aliases: ['хеликоптер', 'вертолет'], themes: ['transport'], keywords: ['въздушен транспорт', 'небе', 'летене'], emoji: '🚁' },
  { id: 'hot_air_balloon', label: 'Въздушен балон', category: 'transport', aliases: ['въздушен балон', 'балон с горещ въздух'], themes: ['transport', 'summer'], keywords: ['небе', 'приключение', 'пътуване'], emoji: '🎈' },
  { id: 'crosswalk', label: 'Пешеходна пътека', category: 'transport', aliases: ['пешеходна пътека', 'пътека зебра', 'пешеходна зебра', 'знак бдп'], themes: ['transport'], keywords: ['бдп', 'пресичане', 'улица', 'безопасност'], emoji: '🚸' },

  /* ──────────────── 5. СВЯТ, ДОМ И КОСМОС (11) ──────────────── */
  { id: 'house', label: 'Къщичка', category: 'world', aliases: ['къщичка', 'къща', 'дом', 'къщи'], themes: ['home', 'farm'], keywords: ['семейство', 'село', 'град'], emoji: '🏠' },
  { id: 'castle', label: 'Замък', category: 'world', aliases: ['замък', 'дворец', 'крепост', 'приказен замък'], themes: ['home', 'toys'], keywords: ['приказка', 'принцеса', 'рицар', 'крал'], emoji: '🏰' },
  { id: 'tent', label: 'Палатка', category: 'world', aliases: ['палатка', 'къмпинг'], themes: ['summer', 'forest'], keywords: ['природа', 'планина', 'ваканция', 'лято'], emoji: '⛺' },
  { id: 'windmill', label: 'Вятърна мелница', category: 'world', aliases: ['мелница', 'вятърна мелница'], themes: ['farm', 'autumn'], keywords: ['село', 'вятър', 'хляб', 'жито'], emoji: '🏠' },
  { id: 'bridge', label: 'Мост', category: 'world', aliases: ['мост', 'мостче', 'мостове'], themes: ['water', 'transport'], keywords: ['река', 'път', 'град', 'конструиране'], emoji: '🌉' },
  { id: 'moon', label: 'Луна', category: 'world', aliases: ['луна', 'месечина', 'полумесец'], themes: ['space'], keywords: ['космос', 'нощ', 'звезди', 'сън'], emoji: '🌙' },
  { id: 'planet', label: 'Планета Сатурн', category: 'world', aliases: ['планета', 'сатурн', 'планети'], themes: ['space'], keywords: ['космос', 'звезди', 'ракета'], emoji: '🪐' },
  { id: 'earth', label: 'Планетата Земя', category: 'world', aliases: ['земя', 'планетата земя', 'глобус'], themes: ['space', 'spring'], keywords: ['природа', 'ден на земята', 'космос', 'екология'], emoji: '🌍' },
  { id: 'ufo', label: 'Летяща чиния', category: 'world', aliases: ['летяща чиния', 'нло', 'космически кораб'], themes: ['space'], keywords: ['космос', 'приказка', 'извънземно'], emoji: '🛸' },
  { id: 'clock', label: 'Часовник', category: 'world', aliases: ['часовник', 'будилник'], themes: ['home', 'school'], keywords: ['време', 'час', 'дневен режим', 'дом'], emoji: '🕰️' },
  { id: 'key', label: 'Ключ', category: 'world', aliases: ['ключ', 'ключе', 'златно ключе'], themes: ['home', 'school'], keywords: ['дом', 'врата', 'приказка', 'златно ключе'], emoji: '🔑' },

  /* ──────────────── 6. ДРЕХИ, ХИГИЕНА И БИТ (12) ──────────────── */
  { id: 'tshirt', label: 'Блузка', category: 'daily', aliases: ['блузка', 'блуза', 'тениска', 'фланелка'], themes: ['clothes'], keywords: ['дрехи', 'облекло', 'лято'], emoji: '👕' },
  { id: 'dress', label: 'Рокля', category: 'daily', aliases: ['рокля', 'рокличка'], themes: ['clothes'], keywords: ['дрехи', 'облекло', 'празник'], emoji: '👗' },
  { id: 'mitten', label: 'Ръкавичка', category: 'daily', aliases: ['ръкавичка', 'ръкавица', 'ръкавици', 'дядовата ръкавичка'], themes: ['winter', 'clothes'], keywords: ['зима', 'дрехи', 'студ', 'приказка'], emoji: '🧤' },
  { id: 'winter_hat', label: 'Зимна шапка', category: 'daily', aliases: ['шапка', 'шапчица', 'зимна шапка'], themes: ['winter', 'clothes'], keywords: ['зима', 'дрехи', 'облекло'], emoji: '🧢' },
  { id: 'boot', label: 'Ботушче', category: 'daily', aliases: ['ботушче', 'ботуш', 'ботуши', 'обувка'], themes: ['clothes', 'water', 'autumn', 'winter'], keywords: ['дрехи', 'обувки', 'дъжд', 'сняг'], emoji: '🥾' },
  { id: 'glasses', label: 'Очила', category: 'daily', aliases: ['очила', 'слънчеви очила'], themes: ['body', 'summer'], keywords: ['сетива', 'очи', 'лято', 'четене'], emoji: '👓' },
  { id: 'tooth', label: 'Зъбче', category: 'daily', aliases: ['зъбче', 'зъб', 'зъби', 'зъбки'], themes: ['body'], keywords: ['хигиена', 'здраве', 'тяло', 'усмивка'], emoji: '🦷' },
  { id: 'toothbrush', label: 'Четка за зъби', category: 'daily', aliases: ['четка за зъби', 'паста за зъби'], themes: ['body'], keywords: ['хигиена', 'здраве', 'зъби', 'сутрин'], emoji: '🪥' },
  { id: 'soap', label: 'Сапунче', category: 'daily', aliases: ['сапунче', 'сапун', 'мехурчета'], themes: ['body', 'water'], keywords: ['хигиена', 'чисти ръце', 'здраве', 'вода'], emoji: '🧼' },
  { id: 'chair', label: 'Столче', category: 'daily', aliases: ['столче', 'стол', 'столове'], themes: ['home'], keywords: ['мебели', 'дом', 'стая', 'група'], emoji: '🪑' },
  { id: 'bed', label: 'Легло', category: 'daily', aliases: ['легло', 'креватче', 'легла'], themes: ['home'], keywords: ['мебели', 'дом', 'сън', 'почивка'], emoji: '🛏️' },
  { id: 'cup', label: 'Чашка', category: 'daily', aliases: ['чашка', 'чаша', 'чай'], themes: ['home', 'food'], keywords: ['посуда', 'дом', 'кухня', 'закуска'], emoji: '☕' },

  /* ──────────────── 7. ГРАДИНА, МУЗИКА, ИГРАЧКИ И ПРАЗНИЦИ (17) ──────────────── */
  { id: 'martenitsa', label: 'Мартеничка', category: 'kindergarten', aliases: ['мартеничка', 'мартеница', 'пижо и пенда'], themes: ['spring', 'holidays'], keywords: ['баба марта', 'пролет', 'празник', 'традиция'], emoji: '🎀' },
  { id: 'easter_egg', label: 'Великденско яйце', category: 'kindergarten', aliases: ['великденско яйце', 'яйце', 'шарено яйце'], themes: ['spring', 'holidays'], keywords: ['великден', 'празник', 'пролет'], emoji: '🥚' },
  { id: 'cake', label: 'Празнична торта', category: 'kindergarten', aliases: ['торта', 'празнична торта', 'тортичка'], themes: ['holidays', 'home', 'food'], keywords: ['рожден ден', 'празник', 'тържество'], emoji: '🎂' },
  { id: 'star', label: 'Звездичка', category: 'kindergarten', aliases: ['звездичка', 'звезда', 'звезди'], themes: ['space', 'winter', 'holidays'], keywords: ['космос', 'коледа', 'нощ', 'похвала'], emoji: '⭐' },
  { id: 'ball', label: 'Топка', category: 'kindergarten', aliases: ['топка', 'топчица', 'топки'], themes: ['toys', 'summer'], keywords: ['игра', 'играчки', 'спорт', 'двор', 'група'], emoji: '⚽' },
  { id: 'backpack', label: 'Раничка', category: 'kindergarten', aliases: ['раничка', 'раница', 'ученическа раница'], themes: ['school', 'toys'], keywords: ['училище', 'първи клас', 'детска градина'], emoji: '🎒' },
  { id: 'pencil', label: 'Молив', category: 'kindergarten', aliases: ['молив', 'моливче', 'моливи'], themes: ['school'], keywords: ['училище', 'рисуване', 'писане', 'графомоторика'], emoji: '✏️' },
  { id: 'book', label: 'Книжка', category: 'kindergarten', aliases: ['книжка', 'книга', 'учебник', 'книги'], themes: ['school', 'toys'], keywords: ['училище', 'приказка', 'четене', '24 май'], emoji: '📖' },
  { id: 'scissors', label: 'Ножичка', category: 'kindergarten', aliases: ['ножичка', 'ножица', 'ножици'], themes: ['school', 'jobs'], keywords: ['апликация', 'рязане', 'конструиране', 'ателие'], emoji: '✂️' },
  { id: 'paintbrush', label: 'Четка и палитра', category: 'kindergarten', aliases: ['четка', 'палитра', 'боички', 'бои'], themes: ['school', 'toys'], keywords: ['рисуване', 'изобразително изкуство', 'цветове'], emoji: '🎨' },
  { id: 'kite', label: 'Хвърчило', category: 'kindergarten', aliases: ['хвърчило', 'хвърчила'], themes: ['toys', 'spring', 'summer'], keywords: ['вятър', 'игра', 'двор', 'пролет'], emoji: '🪁' },
  { id: 'balloon', label: 'Балон', category: 'kindergarten', aliases: ['балон', 'балонче', 'балони'], themes: ['toys', 'holidays'], keywords: ['празник', 'рожден ден', 'игра', 'детска градина'], emoji: '🎈' },
  { id: 'gift', label: 'Подарък', category: 'kindergarten', aliases: ['подарък', 'подаръче', 'кутия за подарък'], themes: ['holidays', 'winter'], keywords: ['коледа', 'рожден ден', 'празник', 'изненада'], emoji: '🎁' },
  { id: 'crown', label: 'Корона', category: 'kindergarten', aliases: ['корона', 'короничка'], themes: ['holidays', 'toys'], keywords: ['принцеса', 'крал', 'приказка', 'карнавал'], emoji: '👑' },
  { id: 'drum', label: 'Барабанче', category: 'kindergarten', aliases: ['барабанче', 'барабан', 'барабани'], themes: ['music', 'toys'], keywords: ['музика', 'инструмент', 'ритъм'], emoji: '🥁' },
  { id: 'guitar', label: 'Китара', category: 'kindergarten', aliases: ['китара', 'китарка'], themes: ['music'], keywords: ['музика', 'инструмент', 'песен'], emoji: '🎸' },
  { id: 'bell', label: 'Звънче', category: 'kindergarten', aliases: ['звънче', 'камбанка', 'звънец'], themes: ['music', 'winter', 'school'], keywords: ['музика', 'коледа', 'училище', 'звук'], emoji: '🔔' },
];

export const ILLUSTRATION_BY_ID: Record<IllustrationId, IllustrationMeta> = Object.fromEntries(
  ILLUSTRATIONS.map((item) => [item.id, item]),
) as Record<IllustrationId, IllustrationMeta>;

export const ILLUSTRATION_IDS: IllustrationId[] = ILLUSTRATIONS.map((i) => i.id);

export function isIllustrationId(v: unknown): v is IllustrationId {
  return typeof v === 'string' && v in ILLUSTRATION_BY_ID;
}

const normBg = (s: string) => s.trim().toLowerCase().replace(/ѝ/g, 'и');
const tokenizeBg = (s: string) => normBg(s).split(/[^\p{L}0-9]+/u).filter(Boolean);

/**
 * Граматически окончания за членуване и множествено число в българския език —
 * позволяват „тракторът“, „конят“, „снежният човек“, „въздушния балон“,
 * но НЕ допускат производни професии/други думи („пожарникар“, „рибар“, „пчелар“, „часовникар“).
 */
const BG_CONS_ENDINGS = new Set([
  '', 'а', 'ът', 'я', 'ят', 'и', 'ите', 'ове', 'овете', 'еве', 'евете', 'е', 'те', 'че', 'чета', 'чето', 'четата', 'це', 'цето',
]);
const BG_FEM_ENDINGS = new Set([
  'а', 'я', 'ата', 'ята', 'и', 'ите', 'е', 'ичка', 'ички', 'ичката', 'ичките', 'ка', 'ки', 'ката', 'ките', 'че', 'чета', 'чето', 'четата',
]);
const BG_NEUT_ENDINGS = new Set([
  'о', 'е', 'ото', 'ето', 'а', 'ата', 'я', 'ята', 'та', 'тата', 'ца', 'цата', 'ета', 'етата', 'енце', 'енцето', 'енца', 'енцата', 'и', 'ите',
]);
const BG_ADJ_ENDINGS = new Set([
  '', 'а', 'о', 'и', 'ия', 'ият', 'ата', 'ото', 'ите', 'я', 'ят', 'та', 'то',
]);

function matchesBgInflection(word: string, base: string): boolean {
  if (word === base) return true;
  if (base.length < 3 || word.length < base.length - 1) return false;

  // Прилагателни с изпадащо „е“ („снежен“ → „снежният“, „въздушен“ → „въздушния“, „приказен“ → „приказният“)
  if (base.length >= 5 && base.endsWith('ен')) {
    const adjRoot = `${base.slice(0, -2)}н`;
    if (word.startsWith(adjRoot) && BG_ADJ_ENDINGS.has(word.slice(adjRoot.length))) return true;
  }
  // Съществителни с изпадащо „ъ“ / „е“ („динозавър“ → „динозавра“, „замък“ → „замъци“, „подарък“ → „подаръци“, „петел“ → „петли“)
  if (base.length >= 5 && /[ъе][рклн]$/.test(base)) {
    const shortRoot = base.slice(0, -2) + base.slice(-1);
    if (word.startsWith(shortRoot) && BG_CONS_ENDINGS.has(word.slice(shortRoot.length))) return true;
  }
  // Мъжки род на съгласна (вкл. 3-буквени като „кон“ → „конят“, „кит“ → „китът“, „рак“ → „ракът“)
  if (!/[аяоеиуъю]$/.test(base)) {
    if (word.startsWith(base) && BG_CONS_ENDINGS.has(word.slice(base.length))) return true;
    // Палатализация к→ц („замък“ → „замъци“, „подарък“ → „подаръци“, „вълк“ → „вълци“)
    if (base.endsWith('к')) {
      const cRoot = `${base.slice(0, -1)}ц`;
      if (word.startsWith(cRoot) && (word.slice(cRoot.length) === 'и' || word.slice(cRoot.length) === 'ите')) return true;
    }
    return false;
  }
  // Женски род (-а / -я)
  if (base.length >= 4 && (base.endsWith('а') || base.endsWith('я'))) {
    const root = base.slice(0, -1);
    if (word.startsWith(root) && BG_FEM_ENDINGS.has(word.slice(root.length))) return true;
    // Прилагателно ж.р. в словосъчетание („пожарна“ → „пожарният“, „празнична“ → „празничната“)
    if (word.startsWith(root) && BG_ADJ_ENDINGS.has(word.slice(root.length))) return true;
    return false;
  }
  // Среден род (-о / -е)
  if (base.length >= 4 && (base.endsWith('о') || base.endsWith('е'))) {
    const root = base.slice(0, -1);
    if (word.startsWith(root) && BG_NEUT_ENDINGS.has(word.slice(root.length))) return true;
    return false;
  }
  // Множествено число (-и)
  if (base.length >= 4 && base.endsWith('и')) {
    const root = base.slice(0, -1);
    if (word.startsWith(root) && BG_ADJ_ENDINGS.has(word.slice(root.length))) return true;
  }
  return false;
}

/**
 * Точно, детерминирано търсене на конкретна илюстрация по име/описание на учителя.
 * Използва граници на думите и истински български граматически окончания — така „трактор“
 * винаги намира трактор, „конят“ намира конче, „снежният човек“ намира снежен човек,
 * а „пожарникар“, „рибар“ или „зебра“ не се подменят погрешно с друга фигура.
 */
export function findExactIllustration(query: string): IllustrationMeta | null {
  const norm = normBg(query);
  if (!norm) return null;
  const words = tokenizeBg(norm);
  if (!words.length) return null;

  let best: { item: IllustrationMeta; score: number } | null = null;

  for (const item of ILLUSTRATIONS) {
    const names = [normBg(item.label), ...item.aliases.map(normBg)];
    let itemScore = 0;

    for (const alias of names) {
      if (!alias) continue;
      // 1. Пълно съвпадение с цялото въведено описание
      if (norm === alias) {
        itemScore = Math.max(itemScore, 200 + alias.length);
        continue;
      }
      // 2. Многословна фраза (напр. „пожарна кола“, „морско конче“, „снежният човек“, „въздушния балон“)
      if (alias.includes(' ')) {
        const aliasWords = tokenizeBg(alias);
        if (aliasWords.every((aw) => words.some((w) => matchesBgInflection(w, aw)))) {
          itemScore = Math.max(itemScore, 140 + alias.length);
        }
        continue;
      }
      // 3. Точна дума сред думите на потребителя
      if (words.includes(alias)) {
        itemScore = Math.max(itemScore, 100 + alias.length);
        continue;
      }
      // 4. Членувана или множествена граматическа форма (само валидни български окончания)
      if (words.some((w) => matchesBgInflection(w, alias))) {
        itemScore = Math.max(itemScore, 65 + alias.length);
      }
    }

    if (itemScore > 0 && (!best || itemScore > best.score)) {
      best = { item, score: itemScore };
    }
  }

  return best?.item ?? null;
}

/** Избира подходящи илюстрации за зададена тема и/или themeId, като точният обект винаги е първи. */
export function illustrationsForTopic(topic: string, themeId?: string, count = 4): IllustrationMeta[] {
  const exact = findExactIllustration(topic);
  const norm = normBg(topic);
  const words = tokenizeBg(norm).filter((w) => w.length >= 3);

  const scored = ILLUSTRATIONS.map((item) => {
    let score = 0;
    if (exact && item.id === exact.id) score += 100;
    if (norm) {
      for (const a of item.aliases) {
        const na = normBg(a);
        if (words.includes(na)) score += 20;
        else if (na.length >= 4 && words.some((w) => w.startsWith(na.slice(0, -1)) && w.length <= na.length + 4)) score += 12;
      }
      for (const kw of item.keywords) {
        const nkw = normBg(kw);
        if (words.includes(nkw) || (nkw.includes(' ') && norm.includes(nkw))) score += 6;
        else if (nkw.length >= 4 && words.some((w) => w.startsWith(nkw.slice(0, 4)))) score += 3;
      }
    }
    if (themeId && item.themes.includes(themeId)) score += 4;
    if (exact && item.category === exact.category && item.id !== exact.id) score += 2;
    return { item, score };
  });

  const matched = scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((s) => s.item);

  const rest = ILLUSTRATIONS.filter((i) => !matched.some((m) => m.id === i.id));
  return [...matched, ...rest].slice(0, count);
}

/* ───────────────────────── Тематични комплекти (1 клик) ───────────────────────── */

export interface ThematicPack {
  id: string;
  label: string;
  items: IllustrationId[];
}

export const THEMATIC_PACKS: ThematicPack[] = [
  { id: 'autumn', label: 'Есен', items: ['leaf', 'mushroom', 'acorn', 'pinecone', 'chestnut', 'pumpkin', 'hedgehog', 'umbrella'] },
  { id: 'winter', label: 'Зима', items: ['snowman', 'snowflake', 'pine_tree', 'sled', 'mitten', 'winter_hat', 'penguin', 'deer'] },
  { id: 'spring', label: 'Пролет', items: ['snowdrop', 'tulip', 'daisy', 'butterfly', 'ladybug', 'bee', 'martenitsa', 'rainbow'] },
  { id: 'summer', label: 'Лято и море', items: ['sun', 'watermelon', 'ice_cream', 'boat', 'fish', 'whale', 'octopus', 'crab'] },
  { id: 'farm', label: 'Ферма', items: ['cow', 'pig', 'sheep', 'chicken', 'rooster', 'duck', 'horse', 'tractor'] },
  { id: 'forest', label: 'Гора', items: ['bear', 'fox', 'squirrel', 'deer', 'wolf', 'hedgehog', 'owl', 'bunny'] },
  { id: 'zoo', label: 'Зоопарк', items: ['lion', 'elephant', 'giraffe', 'monkey', 'penguin', 'turtle', 'dinosaur', 'frog'] },
  { id: 'food', label: 'Плодове и зеленчуци', items: ['apple', 'pear', 'banana', 'grapes', 'strawberry', 'carrot', 'tomato', 'corn'] },
  { id: 'transport', label: 'Транспорт и БДП', items: ['traffic_light', 'crosswalk', 'car', 'bus', 'firetruck', 'ambulance', 'police_car', 'train'] },
  { id: 'space', label: 'Космос и небе', items: ['rocket', 'planet', 'earth', 'moon', 'star', 'ufo', 'airplane', 'hot_air_balloon'] },
  { id: 'hygiene', label: 'Хигиена и дрехи', items: ['soap', 'tooth', 'toothbrush', 'tshirt', 'dress', 'mitten', 'winter_hat', 'boot'] },
  { id: 'kindergarten', label: 'Градина и музика', items: ['backpack', 'pencil', 'book', 'scissors', 'paintbrush', 'drum', 'guitar', 'bell'] },
];

/* ───────────────────────── Образователни табла за групата (10) ───────────────────────── */

export type PosterId =
  | 'emotions'
  | 'rules'
  | 'weather'
  | 'traffic'
  | 'numbers'
  | 'shapes'
  | 'hygiene'
  | 'seasons_clothes'
  | 'animals_home'
  | 'transport_world';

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
    description: 'Нагледна таблица с числата 1–10, точното количество точки и векторни илюстрации.',
  },
  {
    id: 'shapes',
    title: 'Геометрични фигури',
    subtitle: 'Кръг, квадрат, триъгълник и правоъгълник',
    badge: 'Фигури',
    description: 'Фигурите по Наредба № 5 с примери от предметите около нас.',
  },
  {
    id: 'hygiene',
    title: 'Чисти ръчички и здрави зъбки',
    subtitle: 'Стъпки за здраве и лична хигиена',
    badge: 'Хигиена',
    description: 'Шест илюстровани навика — миене на ръце със сапун, миене на зъбки, вода и плодове.',
  },
  {
    id: 'seasons_clothes',
    title: 'Как се обличаме по сезони?',
    subtitle: 'Подходящите дрехи за пролет, лято, есен и зима',
    badge: 'Дрехи',
    description: 'Четири цветни зони, които помагат на децата да избират дрехи според времето.',
  },
  {
    id: 'animals_home',
    title: 'Домашни и горски животни',
    subtitle: 'Къде живеят животните (Околен свят)',
    badge: 'Животни',
    description: 'Ясно сравнение между 6 домашни животни във фермата и 6 горски животни в гората.',
  },
  {
    id: 'transport_world',
    title: 'Светът на транспорта',
    subtitle: 'Превозни средства по земя, специални коли, въздух и вода',
    badge: 'Транспорт',
    description: 'Дванадесет векторни превозни средства в 3 групи за обогатяване на речника и БДП.',
  },
];

export const POSTER_BY_ID: Record<PosterId, PosterMeta> = Object.fromEntries(
  POSTERS.map((p) => [p.id, p]),
) as Record<PosterId, PosterMeta>;

export function isPosterId(v: unknown): v is PosterId {
  return typeof v === 'string' && v in POSTER_BY_ID;
}
