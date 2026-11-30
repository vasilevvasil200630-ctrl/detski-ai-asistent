import type { AgeGroup, LessonDirection } from '../../types';
import { DIRECTION_STANDARDS } from '../naredba5';
import { MATCH_PAIRS, PATTERN_PICS, THEMES, otherThemePics, themeFor, type Theme } from './themes';
import { ILLUSTRATION_BY_ID } from './illustrations';
import type { Pic, SheetKind, TraceShape, Worksheet, WorksheetParams, WorksheetStyle, WorksheetTask } from './types';
import {
  colorCodeTask,
  compareTask,
  connectDotsTask,
  describeCompare,
  describeDifferences,
  describeShapeFind,
  differencesTask,
  halfTask,
  mazeTask,
  shadowTask,
  shapeFindTask,
  sizeOrderTask,
} from './drawings';

/**
 * Вграден генератор на работни листове (без връзка към модела). Всяко извикване разбърква
 * картинките и броевете, така че листовете са различни. Сложността следва очакваните
 * резултати по групи от Наредба № 5 (числов обхват, графомоторика, звуков анализ).
 */

/** До колко броят децата по групи (приложение № 2, „Количествени отношения“) — горната граница при проверка. */
export const COUNT_MAX: Record<AgeGroup, number> = { '1': 3, '2': 5, '3': 10, '4': 10 };
/**
 * До колко е отговорът в листа: цифрите са очакван резултат едва в III група (до 5) и в IV група (до 10);
 * в I и II група децата ограждат карта със същия брой точки, не цифра.
 */
export const ANSWER_MAX: Record<AgeGroup, number> = { '1': 3, '2': 5, '3': 5, '4': 10 };
export const answersWithDots = (age: AgeGroup) => age === '1' || age === '2';
const DOTS_PROMPT = 'Преброй картинките и огради картата със същия брой точки.';
const DIGITS_PROMPT = 'Преброй картинките и огради числото.';
export const countPrompt = (age: AgeGroup) => (answersWithDots(age) ? DOTS_PROMPT : DIGITS_PROMPT);
/** Букви, които не са един звук в началото на думата (я = й+а, ю = й+у, щ = ш+т) или не започват дума. */
const NOT_ONE_SOUND = new Set(['Я', 'Ю', 'Щ', 'Ь', 'Ъ']);
const TASKS_PER_SHEET: Record<AgeGroup, number> = { '1': 3, '2': 3, '3': 4, '4': 4 };
const TRACE_BY_AGE: Record<AgeGroup, TraceShape> = {
  '1': 'line',
  '2': 'arches',
  '3': 'wave',
  '4': 'loops',
};
const TRACE_SET_BY_AGE: Record<AgeGroup, TraceShape[]> = {
  '1': ['line', 'arches', 'wave'],
  '2': ['line', 'arches', 'wave', 'zigzag'],
  '3': ['arches', 'wave', 'zigzag', 'castle'],
  '4': ['wave', 'zigzag', 'castle', 'loops', 'spiral'],
};

function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}
const randInt = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));

/** Картинките на темата: главният предмет винаги е сред избраните, останалите — разбъркани. */
function withFocus(pics: Pic[], n: number, focus?: Pic): Pic[] {
  if (!focus) return shuffle(pics).slice(0, n);
  return shuffle([focus, ...shuffle(pics.filter((p) => p.e !== focus.e)).slice(0, n - 1)]);
}

function countTask(pics: Pic[], age: AgeGroup, focus?: Pic): WorksheetTask {
  const max = ANSWER_MAX[age];
  const n = age === '1' || age === '2' ? 3 : 4;
  const groups = withFocus(pics, n, focus).map((pic) => ({ pic, count: randInt(1, max) }));
  return { kind: 'count', prompt: countPrompt(age), groups, max, ...(answersWithDots(age) ? { dots: true } : {}) };
}

function sequenceTask(pattern: Pic[], age: AgeGroup, focus?: Pic): WorksheetTask {
  const base = withFocus(pattern, age === '1' || age === '2' ? 2 : 3, focus);
  const ab = focus ? [focus, base.find((p) => p.e !== focus.e) ?? focus] : [base[0]!, base[1]!];
  const unit = age === '4' && base.length === 3 && Math.random() < 0.5 ? [ab[0]!, ab[0]!, ab[1]!] : base;
  return { kind: 'sequence', prompt: 'Продължи редицата — нарисувай какво следва.', pattern: unit, repeat: 2 };
}

function oddTask(pics: Pic[], themeId: string, rows: number, focus?: Pic): WorksheetTask {
  if (themeId === 'default') {
    const theme = shuffle(THEMES.filter((t) => t.id !== 'toys'))[0]!;
    return oddTask(theme.pics, theme.id, rows);
  }
  const others = shuffle(otherThemePics(themeId).filter((o) => !pics.some((p) => p.e === o.e)));
  return {
    kind: 'odd',
    prompt: 'Огради картинката, която не е от тази група.',
    rows: Array.from({ length: rows }, (_, i) => {
      const items = i === 0 ? withFocus(pics, 3, focus) : shuffle(pics).slice(0, 3);
      const odd = randInt(0, 3);
      items.splice(odd, 0, others[i % others.length]!);
      return { items, odd };
    }),
  };
}

function matchTask(pairs: readonly (readonly [Pic, Pic])[], prompt: string, n: number): WorksheetTask {
  const chosen = shuffle(pairs).slice(0, n);
  const rights = shuffle(chosen.map(([, r]) => r));
  return { kind: 'match', prompt, pairs: chosen.map(([l], i) => ({ left: l, right: rights[i]! })) };
}

/** Съвпадението се пази по реда на картинките вляво; дясната колона е разбъркана (виж teacherNote). */
function countMatchTask(pics: Pic[], age: AgeGroup): WorksheetTask {
  const max = ANSWER_MAX[age];
  const dots = answersWithDots(age);
  const nums = shuffle(Array.from({ length: max }, (_, i) => i + 1)).slice(0, Math.min(4, max));
  const pairs = nums.map((n, i) => ({ left: { e: pics[i % pics.length]!.e.repeat(n), w: `${n}` }, right: { e: dots ? '●'.repeat(n) : String(n), w: `${n}` } }));
  const rights = shuffle(pairs.map((p) => p.right));
  return {
    kind: 'match',
    prompt: dots ? 'Свържи всяка група с картата със същия брой точки.' : 'Свържи всяка група с нейното число.',
    pairs: pairs.map((p, i) => ({ left: p.left, right: rights[i]! })),
  };
}

function traceTask(pics: Pic[], age: AgeGroup, prompt = 'Следвай пунктира с молив, без да вдигаш ръка.', focus?: Pic, forcedShape?: TraceShape): WorksheetTask {
  const rest = shuffle(focus ? pics.filter((p) => p.e !== focus.e) : pics);
  const [start, end] = focus ? [focus, rest[0] ?? focus] : rest;
  return { kind: 'trace', prompt, shape: forcedShape ?? TRACE_BY_AGE[age], start: start!, end: end! };
}

/** Звук, с който започват поне 2 от картинките, плюс 2–3 картинки с друг звук. */
function soundTask(pics: Pic[]): WorksheetTask | null {
  const byLetter = new Map<string, Pic[]>();
  for (const p of pics) {
    const letter = p.w.charAt(0).toUpperCase();
    if (NOT_ONE_SOUND.has(letter)) continue;
    byLetter.set(letter, [...(byLetter.get(letter) ?? []), p]);
  }
  const all = [...pics, ...otherThemePics('')];
  for (const [letter, group] of shuffle([...byLetter.entries()])) {
    const sameAnywhere = all.filter((p) => p.w.charAt(0).toUpperCase() === letter);
    if (sameAnywhere.length < 2) continue;
    const yes = shuffle(sameAnywhere).slice(0, 3);
    const no = shuffle(all.filter((p) => p.w.charAt(0).toUpperCase() !== letter)).slice(0, 3);
    void group;
    return { kind: 'sound', prompt: `Огради картинките, чиито имена започват със звука „${letter}“.`, sound: letter, pics: shuffle([...yes, ...no]) };
  }
  return null;
}

const draw = (prompt: string): WorksheetTask => ({ kind: 'draw', prompt });

/**
 * „Продължи редицата“ при БДП: светлините в истинския им ред, без разбъркване. I–II група — светофарът
 * за пешеходци (червено, зелено), III–IV група — за колите (червено, жълто, зелено).
 */
function trafficSequence(age: AgeGroup): WorksheetTask {
  const [red, yellow, green] = PATTERN_PICS.bdp;
  const pattern = age === '1' || age === '2' ? [red, green] : [red, yellow, green];
  return { kind: 'sequence', prompt: 'Продължи редицата на светофара — нарисувай коя светлина следва.', pattern, repeat: 2 };
}

/**
 * „Свържи“ по темата: двойките на направлението, които са свързани с темата (напр. заек — морков
 * при „Зеленчуци“). Ако са малко, „свържи групата с броя“ с картинките на темата.
 */
function topicMatch(theme: Theme, pairs: readonly (readonly [Pic, Pic])[], prompt: string, n: number, age: AgeGroup): WorksheetTask {
  if (theme.id === 'default') return matchTask(pairs, prompt, n);
  const inTheme = new Set(theme.pics.map((p) => p.e));
  const relevant = pairs.filter(([l, r]) => inTheme.has(l.e) || inTheme.has(r.e));
  return relevant.length >= n ? matchTask(relevant, prompt, n) : countMatchTask(withFocus(theme.pics, theme.pics.length, theme.focus), age);
}

/** Шарката за „продължи редицата“: при тема с главен предмет — картинките на темата. */
const patternFor = (theme: Theme, own: readonly Pic[]) => (theme.focus ? theme.pics : [...own]);

const coin = () => Math.random() < 0.5;

function tasksFor(direction: LessonDirection, age: AgeGroup, topic: string): WorksheetTask[] {
  const theme = themeFor(topic);
  const pics = theme.pics;
  const f = theme.focus;
  const t = topic.trim() || 'темата';
  const older = age === '3' || age === '4';
  switch (direction) {
    case 'math':
      return [
        countTask(pics, age, f),
        coin() ? compareTask(pics, age, f) : countMatchTask(withFocus(pics, pics.length, f), age),
        sequenceTask(pics, age, f),
        older && coin() ? mazeTask(pics, age, f) : oddTask(pics, theme.id, older ? 3 : 2, f),
      ];
    case 'bel': {
      const sound = age === '4' ? soundTask(pics) : null;
      return [
        ...(sound ? [sound] : [oddTask(pics, theme.id, 2, f)]),
        traceTask(pics, age, undefined, f),
        draw(`Нарисувай героя от приказката, която слушахме за „${t}“.`),
        ...(older ? [oddTask(pics, theme.id, 2, f)] : []),
      ];
    }
    case 'world':
      return [
        oddTask(pics, theme.id, older ? 3 : 2, f),
        topicMatch(theme, MATCH_PAIRS.world, 'Свържи животното с това, което яде.', older ? 4 : 3, age),
        coin() ? differencesTask(pics, otherThemePics(theme.id), age, f) : countTask(pics, age, f),
        draw(`Нарисувай какво научи за „${t}“.`),
      ];
    case 'art':
      return [
        sequenceTask(patternFor(theme, PATTERN_PICS.art), age, f),
        halfTask(theme.id, age, undefined, f, undefined, topic),
        traceTask(pics, age, 'Довърши шарката по пунктира и я оцвети.', f),
        draw(`Нарисувай и оцвети „${t}“ с любимите си цветове.`),
      ];
    case 'music':
      return [
        countTask([...PATTERN_PICS.music.slice(0, 2), ...pics.slice(0, 2)], age, f),
        sequenceTask([...PATTERN_PICS.music], age),
        matchTask(MATCH_PAIRS.music, 'Свържи еднаквите инструменти.', older ? 4 : 3),
        draw('Нарисувай инструмента, на който искаш да свириш.'),
      ];
    case 'construct':
      return [
        topicMatch(theme, MATCH_PAIRS.construct, 'Свържи човека с инструмента, с който работи.', older ? 4 : 3, age),
        sequenceTask(patternFor(theme, PATTERN_PICS.construct), age, f),
        coin() ? shapeFindTask(age, undefined, undefined, topic) : countTask(f ? pics : [...PATTERN_PICS.construct], age, f),
        draw(`Нарисувай какво би построил/а за „${t}“.`),
      ];
    case 'pe':
      return [
        older && coin() ? mazeTask(pics, age, f) : traceTask(pics, age, 'Помогни да стигне до другата картинка — следвай пътечката.', f),
        sequenceTask(patternFor(theme, PATTERN_PICS.pe), age, f),
        countTask(pics, age, f),
        draw('Нарисувай любимата си игра навън.'),
      ];
    case 'bdp':
      return [
        trafficSequence(age),
        matchTask(MATCH_PAIRS.bdp, 'Свържи всеки с мястото, където се движи.', older ? 4 : 3),
        oddTask(themeFor('транспорт').pics, 'transport', 2),
        draw('Нарисувай светофар и оцвети светлините му в правилния ред.'),
      ];
  }
}

function answersNote(tasks: WorksheetTask[]): string[] {
  const out: string[] = [];
  tasks.forEach((task, i) => {
    const n = i + 1;
    if (task.kind === 'count') out.push(`${n}. ${task.groups.map((g) => `${g.pic.w} — ${g.count}`).join(', ')}.`);
    if (task.kind === 'compare') out.push(`${n}. ${describeCompare(task).join('; ')}.`);
    if (task.kind === 'odd') out.push(`${n}. ${task.rows.map((r) => r.items[r.odd]!.w).join(', ')}.`);
    if (task.kind === 'sound') out.push(`${n}. ${task.pics.filter((p) => p.w.charAt(0).toUpperCase() === task.sound).map((p) => p.w).join(', ')}.`);
    if (task.kind === 'match' && (task.prompt.includes('число') || task.prompt.includes('точки'))) out.push(`${n}. Всяка група се свързва с картата със същия брой.`);
    if (task.kind === 'differences') out.push(`${n}. ${describeDifferences(task).join('; ')}.`);
    if (task.kind === 'shadow') out.push(`${n}. Всяка картинка се свързва със своята сянка (${task.left.map((id) => ILLUSTRATION_BY_ID[id].label.toLowerCase()).join(', ')}).`);
    if (task.kind === 'shape_find') out.push(`${n}. Фигури: ${describeShapeFind(task)}.`);
  });
  return out;
}

export function buildDemoWorksheet(age: AgeGroup, direction: LessonDirection, topic: string): Worksheet {
  return finishWorksheet(age, direction, topic, tasksFor(direction, age, topic).slice(0, TASKS_PER_SHEET[age]));
}

/** Задача от избран вид — с картинките на темата и изрично зададените параметри на учителя. */
export function kindTask(kind: SheetKind, age: AgeGroup, direction: LessonDirection, topic: string, params?: WorksheetParams): WorksheetTask | null {
  const subject = params?.customSubject?.trim() || topic;
  const theme = themeFor(subject);
  const pics = theme.pics;
  const f = theme.focus;
  const older = age === '3' || age === '4';
  const t = subject.trim() || 'темата';
  switch (kind) {
    case 'count':
      return countTask(pics, age, f);
    case 'compare':
      return compareTask(pics, age, f);
    case 'match': {
      const pairs = direction in MATCH_PAIRS ? MATCH_PAIRS[direction as keyof typeof MATCH_PAIRS] : null;
      return pairs ? topicMatch(theme, pairs, 'Свържи с линия двете картинки, които си подхождат.', older ? 4 : 3, age) : countMatchTask(withFocus(pics, pics.length, f), age);
    }
    case 'shadow':
      return shadowTask(subject, theme.id, age, params?.sizeItem);
    case 'odd':
      return oddTask(pics, theme.id, older ? 3 : 2, f);
    case 'sequence': {
      if (direction === 'bdp') return trafficSequence(age);
      const own = direction in PATTERN_PICS && !f ? [...PATTERN_PICS[direction as keyof typeof PATTERN_PICS]] : pics;
      return sequenceTask(own, age, f);
    }
    case 'trace':
      return traceTask(pics, age, undefined, f);
    case 'sound':
      return age === '4' ? soundTask(pics) : null;
    case 'draw':
      return draw(`Нарисувай и оцвети любимия си момент от „${t}“.`);
    case 'maze':
      return mazeTask(pics, age, f);
    case 'differences':
      return differencesTask(pics, otherThemePics(theme.id), age, f);
    case 'half':
      return halfTask(theme.id, age, undefined, f, params?.halfShape, subject);
    case 'connect_dots':
      return connectDotsTask(theme.id, age, undefined, f, params?.connectShape, subject);
    case 'color_code':
      return colorCodeTask(theme.id, age, undefined, params?.colorScene, subject);
    case 'size_order':
      return sizeOrderTask(subject, theme.id, age, params?.sizeItem);
    case 'shape_find':
      return shapeFindTask(age, undefined, params?.shapeScene, subject);
  }
}

/** Защо са тези задачи — за бележката на учителя (Наредба № 5). */
export const DRAWN_GOALS: Partial<Record<WorksheetTask['kind'], string>> = {
  maze: 'Лабиринтът упражнява ориентирането в двумерното пространство („Математика“ — „Пространствени отношения“) и движението на ръката с молив.',
  differences: '„Открий разликите“ развива зрителното внимание и сравняването на обекти по признаци.',
  half: 'Дорисуването на половината упражнява симетрията, ориентирането в квадратна мрежа и графомоториката — подготовка за писане.',
  connect_dots: '„Свържи точките“ развива координацията око–ръка, последователността и броенето по ред.',
  color_code: '„Оцвети по код“ съчетава разпознаването на количества/цифри с цветова легенда и прецизно оцветяване в контур.',
  shadow: '„Намери сянката“ развива зрителното възприятие, разпознаването на силуети и концентрацията.',
  size_order: 'Подреждането по големина и изрязването с ножица упражняват „Измерване“ („Математика“) и фината моторика („Конструиране и технологии“).',
  shape_find: 'Разпознаването на кръг, квадрат, триъгълник и правоъгълник следва ядро „Геометрични фигури и форми“ по Наредба № 5.',
  compare: 'Сравняването на две множества („повече“ / „по-малко“) е основен очакван резултат в ядро „Количествени отношения“.',
};

const TRACE_PROMPTS: Record<TraceShape, string> = {
  line: 'Прокарай права пътечка по пунктира с молив.',
  arches: 'Начертай скокчетата по дъгичките, без да вдигаш молива.',
  wave: 'Плъзгай молива плавно по вълничката от началото до края.',
  zigzag: 'Изкачвай се и слизай по зигзага внимателно по пунктира.',
  castle: 'Довърши стената на замъка по пунктира с точни ъгли.',
  loops: 'Завърти примките плавно — подготовка за ръкописни елементи.',
  spiral: 'Проследи спиралните завои с уверена ръка.',
};

export type BuiltinWorksheetStyle = Exclude<WorksheetStyle, 'mixed' | 'custom'>;

const STYLE_TITLE: Record<BuiltinWorksheetStyle, string> = {
  trace: 'Графомоторика и пътечки',
  maze: 'Лабиринти',
  differences: 'Открий разликите',
  half: 'Дорисувай половината',
  connect_dots: 'Свържи точките',
  color_code: 'Оцвети по код',
  shadow: 'Намери сянката',
  cut_sort: 'Изрежи и подреди',
};

/** Цял лист от избран тематичен стил — спазва изрично избраните форма/сцена и тема. */
export function buildStyledWorksheet(
  age: AgeGroup,
  direction: LessonDirection,
  topic: string,
  style: BuiltinWorksheetStyle,
  params?: WorksheetParams,
): Worksheet {
  const subject = params?.customSubject?.trim() || topic;
  const theme = themeFor(subject);
  const pics = theme.pics;
  const f = theme.focus;
  let tasks: WorksheetTask[];

  if (style === 'maze') {
    const other = shuffle(f ? pics.filter((p) => p.e !== f.e) : pics);
    const half = Math.ceil(other.length / 2);
    tasks = f
      ? [mazeTask([f, ...other.slice(0, half)], age, f), mazeTask([f, ...other.slice(half)], age, f)]
      : [mazeTask(other.slice(0, 4), age), mazeTask(other.slice(4).length >= 2 ? other.slice(4) : other, age)];
  } else if (style === 'differences') {
    tasks = [differencesTask(pics, otherThemePics(theme.id), age, f), differencesTask(shuffle(pics), otherThemePics(theme.id), age, f)];
  } else if (style === 'half') {
    const first = halfTask(theme.id, age, undefined, f, params?.halfShape, subject);
    // Ако учителят е избрал конкретна форма (или е задал конкретен предмет), показваме я едро като основна задача
    tasks = params?.halfShape || params?.customSubject?.trim()
      ? [first]
      : [first, halfTask(theme.id, age, first.kind === 'half' ? first.shape : undefined, undefined, undefined, '')];
  } else if (style === 'trace') {
    const shapes = TRACE_SET_BY_AGE[age].slice(0, age === '1' ? 3 : 4);
    tasks = shapes.map((sh) => traceTask(pics, age, TRACE_PROMPTS[sh], f, sh));
  } else if (style === 'connect_dots') {
    const first = connectDotsTask(theme.id, age, undefined, f, params?.connectShape, subject);
    tasks = params?.connectShape || params?.customSubject?.trim()
      ? [first]
      : [first, connectDotsTask(theme.id, age, first.kind === 'connect_dots' ? first.shape : undefined)];
  } else if (style === 'color_code') {
    tasks = [colorCodeTask(theme.id, age, undefined, params?.colorScene, subject)];
  } else if (style === 'shadow') {
    tasks = [shadowTask(subject, theme.id, age, params?.sizeItem), shadowTask(subject, theme.id, age, params?.sizeItem)];
  } else {
    // cut_sort: отгоре фигури/сравняване по темата, отдолу лента за изрязване с ножица по големина
    tasks = [
      params?.shapeScene ? shapeFindTask(age, undefined, params.shapeScene, subject) : coin() ? compareTask(pics, age, f) : shapeFindTask(age, undefined, undefined, subject),
      sizeOrderTask(subject, theme.id, age, params?.sizeItem),
    ];
  }

  const t = params?.customSubject?.trim() || topic.trim() || '';
  const label = STYLE_TITLE[style];
  const ws = finishWorksheet(age, direction, topic, tasks);
  return { ...ws, title: t ? `${label}: ${t}` : label };
}

/** Работен лист от видовете задачи, които учителят е избрал (в същия ред). */
export function buildWorksheetFromKinds(
  age: AgeGroup,
  direction: LessonDirection,
  topic: string,
  kinds: SheetKind[],
  params?: WorksheetParams,
): Worksheet {
  const tasks = kinds.map((k) => kindTask(k, age, direction, topic, params)).filter((x): x is WorksheetTask => x !== null);
  return tasks.length ? finishWorksheet(age, direction, topic, tasks.slice(0, 4)) : buildDemoWorksheet(age, direction, topic);
}

function finishWorksheet(age: AgeGroup, direction: LessonDirection, topic: string, tasks: WorksheetTask[]): Worksheet {
  const dirLabel = direction === 'bdp' ? 'Безопасност на движението по пътищата' : DIRECTION_STANDARDS[direction].label;
  const answers = answersNote(tasks);
  const goals = [...new Set(tasks.map((x) => DRAWN_GOALS[x.kind]).filter(Boolean))];
  return {
    type: 'worksheet',
    title: topic.trim() ? `Работен лист: ${topic.trim()}` : `Работен лист по ${dirLabel}`,
    ageGroup: age,
    direction,
    topic: topic.trim(),
    tasks,
    teacherNote: [
      `Направление: ${dirLabel}. Задачите следват очакваните резултати за групата по Наредба № 5; учителят прочита условието на глас.`,
      ...goals,
      ...(answers.length ? ['Отговори: ' + answers.join(' ')] : []),
    ].join(' '),
  };
}
