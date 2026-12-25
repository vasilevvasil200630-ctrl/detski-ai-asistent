/**
 * Проверка на вграденото съдържание (игри, листове, стихчета, празници, план-конспекти):
 * структура по Наредба № 5, възрастови граници и известни фактологически грешки.
 *
 *   npm run check:content
 *
 * Пуска се след всяка промяна в src/services/. Излиза с код 1 при грешка.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import type { AgeGroup, EducationalDirection, LessonDirection } from '../src/types';
import { AGE_GROUP_STANDARDS, DIRECTION_ORDER, DIRECTION_STANDARDS } from '../src/services/naredba5';
import { expectedResults, isExpectedResult } from '../src/services/naredba5Results';
import { normalizeLessonPlan } from '../src/services/aiValidation';
import { pickCore } from '../src/services/naredba5';
import { SITUATION_TYPE_IDS, SITUATION_TYPES } from '../src/services/lessonParts';
import { buildDirectionGames, coresWithGames } from '../src/services/directionGames';
import { buildDemoLessonPlan } from '../src/services/aiEngine';
import { buildDemoWorksheet, buildStyledWorksheet, buildWorksheetFromKinds, ANSWER_MAX, COUNT_MAX } from '../src/services/printables/worksheets';
import { buildDemoLetter } from '../src/services/printables/letters';
import { normalizePrintable, buildDemoPrintable, taskOnTopic, savedDrawnTask, printableToText, isPrintable } from '../src/services/printables';
import { ILLUSTRATIONS, POSTERS, THEMATIC_PACKS, findExactIllustration, illustrationsForTopic, isIllustrationId, isPosterId } from '../src/services/printables/illustrations';
import {
  COLOR_CODE_IDS,
  COLOR_CODE_SCENES,
  CONNECT_DOTS_IDS,
  CONNECT_DOTS_SHAPES,
  HALF_SHAPES,
  HALF_SHAPE_IDS,
  SHAPE_FIND_SCENES,
  matchColorCodeScene,
  matchConnectDotsShape,
  matchHalfShape,
  matchShapeFindScene,
} from '../src/services/printables/drawings';
import { sanitizeCustomColorCode, sanitizeCustomConnectDots, sanitizeCustomDrawing, sanitizeCustomHalf } from '../src/services/printables/customSvg';
import { CLASSROOM_ACTIVITIES, WHEEL_CHALLENGES, classroomActivityToText } from '../src/services/classroomWork';
import type { Pic, WorksheetTask } from '../src/services/printables/types';
import { buildDemoVerses } from '../src/services/printables/verses';
import { THEMES, themeFor } from '../src/services/printables/themes';
import { HOLIDAYS } from '../src/services/holidays';
import { holidaysByWeek, orthodoxEaster, schoolWeeks } from '../src/services/thematicPlan';
import { buildDemoGames, type DemoContext } from '../src/services/demoGames';
import { buildDemoContext } from '../src/services/aiEngine';
import { gameOnTopic, gameTopicRule } from '../src/services/gameTopic';

const AGES: AgeGroup[] = ['1', '2', '3', '4'];
const DIRS: LessonDirection[] = ['bel', 'math', 'world', 'art', 'music', 'construct', 'pe', 'bdp'];
let fails = 0;
let checks = 0;
function ok(name: string, cond: boolean, extra = '') {
  checks++;
  if (!cond) {
    fails++;
    console.log(`FAIL ${name}${extra ? ` — ${extra}` : ''}`);
  }
}

/* 1. Структура: всяко ядро на всяко направление има поне една вградена игра */
for (const d of DIRECTION_ORDER) {
  const have = coresWithGames(d);
  for (const core of DIRECTION_STANDARDS[d].cores) ok(`${d}: game for core „${core}“`, have.includes(core));
  for (const core of have) ok(`${d}: game core „${core}“ is a real core`, DIRECTION_STANDARDS[d].cores.includes(core));
}

/* 2. Седмичният минимум по направления дава общия минимум за групата (чл. 24 и приложенията) */
for (const a of AGES) {
  const sum = DIRECTION_ORDER.reduce((s, d) => s + DIRECTION_STANDARDS[d].minWeekly[a], 0);
  ok(`group ${a}: weekly minimums sum to ${AGE_GROUP_STANDARDS[a].minWeeklyTotal}`, sum === AGE_GROUP_STANDARDS[a].minWeeklyTotal, String(sum));
}

/* 3. Игрите по направление: три различни, с истинско ядро в целта */
const ctx = (ageGroup: AgeGroup, kw = 'Есен'): DemoContext =>
  ({ ageGroup, ageShort: '', ageRange: '', mood: 'noisy', moodTag: '', moodGoalFocus: '', locLabel: 'Занималня', spatialHint: '', isYard: false, durLabel: '', pacingHint: '', resources: 'none', resLabel: '', toolName: '', kw }) as DemoContext;
for (const d of DIRS) {
  for (const a of AGES) {
    const games = buildDirectionGames(ctx(a), d);
    ok(`${d}/${a}: three different games`, new Set(games.map((g) => g.title)).size === 3);
    for (const g of games) {
      const m = /ядро „([^“]+)“/.exec(g.pedagogicalGoal);
      const host: EducationalDirection = d === 'bdp' ? 'world' : d;
      ok(`${d}/${a}: „${g.title}“ names a real core`, !!m && DIRECTION_STANDARDS[host].cores.includes(m[1]!), g.pedagogicalGoal.slice(0, 80));
    }
  }
}

/* 4. План-конспект без модела: пълна структура, очакваните резултати дословно от наредбата, игра по ядрото */
for (const d of DIRECTION_ORDER) {
  for (const a of AGES) {
    for (const core of DIRECTION_STANDARDS[d].cores) {
      const type = SITUATION_TYPE_IDS[(a.charCodeAt(0) + core.length) % SITUATION_TYPE_IDS.length]!;
      const plan = buildDemoLessonPlan({ ageGroup: a, direction: d, topic: 'Есен в гората', core, situationType: type });
      const name = `${d}/${a}/${core}`;
      if (expectedResults(d, core, a).length) ok(`${name}: has 1–3 expected results`, !!plan.naredbaResults && plan.naredbaResults.length >= 1 && plan.naredbaResults.length <= 3);
      for (const r of plan.naredbaResults ?? []) ok(`${name}: result is verbatim from the Naredba`, isExpectedResult(d, core, a, r), r);
      ok(`${name}: aim, three tasks, methods, assessment`, !!plan.aim && plan.goals.length === 3 && (plan.methods?.length ?? 0) >= 4 && !!plan.assessment && !!plan.differentiation);
      ok(`${name}: tasks are educational, developing, upbringing`, /^Образователна: /.test(plan.goals[0]!) && /^Развиваща: /.test(plan.goals[1]!) && /^Възпитателна: /.test(plan.goals[2]!));
      ok(`${name}: situation type`, plan.situationType === SITUATION_TYPES[type].label);
      ok(`${name}: main part is a concrete game`, /Играта „/.test(plan.stages[1]!.teacherAction));
      // Нищо от другите групи в плана за тази група
      const text = JSON.stringify(plan.stages);
      ok(`${name}: no text meant for other groups`, !/(I|II|III|IV) гр./.test(text), text.match(/.{30}(I|II|III|IV) гр..{10}/)?.[0]);
    }
  }
}
for (const a of AGES) {
  const bdpPlan = buildDemoLessonPlan({ ageGroup: a, direction: 'bdp', topic: '' });
  ok(`bdp/${a}: main part is a road-safety game`, /пешеход|светофар|улица/i.test(bdpPlan.stages[1]!.teacherAction));
  ok(`bdp/${a}: results from the MON programme and the Naredba`, (bdpPlan.naredbaResults?.length ?? 0) === 2);
}
/* 4б. Ядрото по темата: познатите приказки са литературни произведения */
for (const t of ['Житената питка', 'Дядовата ръкавичка', 'Червената шапчица', 'Приказка за ряпата'])
  ok(`bel: „${t}“ is a literary work`, pickCore('bel', t) === 'Възприемане на литературно произведение', pickCore('bel', t));
ok('bel: drama goes to „Пресъздаване“', pickCore('bel', 'Куклен театър „Трите прасенца“') === 'Пресъздаване на литературно произведение');
/* 4в. Отговорът на модела: резултатите се приемат само ако са официалните (запетаите не пречат) */
{
  const fb = buildDemoLessonPlan({ ageGroup: '3', direction: 'math', topic: 'Есен', core: 'Количествени отношения' });
  const raw = { naredbaResults: ['Брои до десет в прав ред.', 'Брои до сто и умножава', 'определя реда на обект в редица от пет предмета'], aim: 'Цел.', goals: ['а', 'б', 'в'] };
  const p = normalizeLessonPlan(raw, fb, { direction: 'math', coreChosen: true, ageGroup: '3' });
  ok('model: invented result dropped, official text kept', JSON.stringify(p.naredbaResults) === JSON.stringify(['Брои до десет в прав ред', 'Определя реда на обект в редица от пет предмета']), JSON.stringify(p.naredbaResults));
  const none = normalizeLessonPlan({ naredbaResults: ['Нещо измислено'] }, fb, { direction: 'math', coreChosen: true, ageGroup: '3' });
  ok('model: no valid result → built-in selection', JSON.stringify(none.naredbaResults) === JSON.stringify(fb.naredbaResults));
  const other = normalizeLessonPlan({ educationalCore: 'Измерване', naredbaResults: [] }, fb, { direction: 'math', coreChosen: false, ageGroup: '3' });
  ok('model: other core → results of that core', other.educationalCore === 'Измерване' && (other.naredbaResults ?? []).every((r) => isExpectedResult('math', 'Измерване', '3', r)) && (other.naredbaResults?.length ?? 0) > 0);
}

/* 5. Работни листове: числата и звуковете по групи */
for (const a of AGES) {
  for (let k = 0; k < 60; k++) {
    const d = DIRS[k % DIRS.length]!;
    const ws = k % 2 ? buildDemoWorksheet(a, d, k % 3 ? 'Есен' : 'Зима') : buildWorksheetFromKinds(a, d, 'Пролет', ['count', 'match', 'sound', 'sequence']);
    for (const t of ws.tasks) {
      if (t.kind === 'count') {
        ok(`${a}: count up to ${ANSWER_MAX[a]}`, t.max === ANSWER_MAX[a] && t.groups.every((g) => g.count >= 1 && g.count <= ANSWER_MAX[a]));
        ok(`${a}: count answers with ${a === '1' || a === '2' ? 'dots' : 'digits'}`, Boolean(t.dots) === (a === '1' || a === '2'));
      }
      if (t.kind === 'match') {
        const digits = t.pairs.filter((p) => /^\d+$/.test(p.right.e));
        ok(`${a}: no digits before III group`, !(a === '1' || a === '2') || digits.length === 0);
        ok(`${a}: digits within ${ANSWER_MAX[a]}`, digits.every((p) => Number(p.right.e) <= ANSWER_MAX[a]));
      }
      if (t.kind === 'sound') {
        ok(`${a}: first-sound task only in IV group`, a === '4');
        ok(`${a}: sound is one sound`, !['Я', 'Ю', 'Щ', 'Ь', 'Ъ'].includes(t.sound), t.sound);
        ok(`${a}: sound pics really start with the sound (≥2)`, t.pics.filter((p) => p.w.charAt(0).toUpperCase() === t.sound).length >= 2);
      }
      if (t.kind === 'sequence') ok('no rhombus (not in the standard)', t.pattern.every((p) => p.w !== 'ромб'));
    }
  }
}

/* 5б. Имената на направленията — с главна буква */
for (const d of DIRECTION_ORDER) {
  const ws = buildDemoWorksheet('2', d, '');
  ok(`${d}: worksheet title keeps the capital letter`, ws.title.includes(DIRECTION_STANDARDS[d].label), ws.title);
}

/* 6. Стихчета и гатанки: гатанките имат отговор, броят е по групата */
for (const a of AGES) {
  for (const kind of ['poem', 'riddles', 'counting', 'tongue'] as const) {
    const v = buildDemoVerses(a, kind, 'Есен');
    ok(`${a}/${kind}: has content`, v.pieces.length > 0 || v.riddles.length > 0);
    if (kind === 'riddles') ok(`${a}: riddles have answers`, v.riddles.every((r) => r.answer.trim().length > 1));
  }
}

/* 6б. „Огради излишното“: трите картинки са от една тема, излишната — не (и при тема без съвпадение) */
for (const topic of ['Моето тяло', 'Есен', 'Плодове', 'Вода', 'Лято', 'Играчки', 'Музика', 'Космос']) {
  for (let i = 0; i < 25; i++) {
    const task = buildWorksheetFromKinds('3', 'world', topic, ['odd']).tasks[0];
    if (task?.kind !== 'odd') {
      ok(`odd/${topic}: task built`, false);
      continue;
    }
    for (const row of task.rows) {
      const rest = row.items.filter((_, k) => k !== row.odd).map((p) => p.e);
      const odd = row.items[row.odd]!;
      const group = THEMES.find((t) => rest.every((e) => t.pics.some((p) => p.e === e)));
      ok(`odd/${topic}: the three pictures share a theme`, !!group, rest.join(' '));
      if (group) ok(`odd/${topic}: „${odd.w}“ is not from „${group.id}“`, !group.pics.some((p) => p.e === odd.e));
    }
  }
}

/* 6в. Материалите за печат са по темата: главният предмет („ябълка“) е във всяка задача с картинки */
const picsOf = (t: WorksheetTask): Pic[] =>
  t.kind === 'count' ? t.groups.map((g) => g.pic)
  : t.kind === 'sequence' ? t.pattern
  : t.kind === 'trace' || t.kind === 'maze' ? [t.start, t.end]
  : t.kind === 'odd' ? t.rows.flatMap((r) => r.items.filter((_, i) => i !== r.odd))
  : t.kind === 'match' ? t.pairs.flatMap((p) => [p.left, p.right])
  : t.kind === 'differences' ? (t.left.filter(Boolean) as Pic[])
  : [];
const HALF_OF: Record<string, string> = { Ябълка: 'apple', Гъба: 'mushroom', Ракета: 'rocket', Пеперуда: 'butterfly' };
for (const topic of ['Ябълка', 'Круша', 'Таралеж', 'Ракета', 'Котката', 'Пеперуда', 'Тиква', 'Мечката', 'Морков', 'Гъба']) {
  const theme = themeFor(topic);
  ok(`topic „${topic}“ has a main object`, !!theme.focus, theme.id);
  const focus = theme.focus!;
  const inTheme = new Set(theme.pics.map((x) => x.e));
  const sheets = [
    ...AGES.flatMap((a) => (['math', 'world', 'art', 'construct', 'pe', 'bel'] as const).map((d) => buildDemoWorksheet(a, d, topic))),
    ...AGES.flatMap((a) => (['maze', 'differences', 'half'] as const).map((st) => buildStyledWorksheet(a, 'math', topic, st))),
    ...AGES.map((a) => buildWorksheetFromKinds(a, 'world', topic, ['count', 'match', 'odd', 'sequence'])),
  ];
  for (const ws of sheets) {
    for (const t of ws.tasks) {
      const pics = picsOf(t).filter((x) => !/^[\d●]+$/u.test(x.e));
      if (!pics.length) continue;
      const fromTheme = (x: Pic) => [...inTheme].some((e) => x.e.includes(e));
      // „Свържи“: всяка двойка има поне една картинка от темата (заек — морков при „Таралеж“)
      const fits = t.kind === 'match' ? t.pairs.every((p) => fromTheme(p.left) || fromTheme(p.right)) : pics.every(fromTheme);
      ok(`${topic}/${ws.ageGroup}/${t.kind}: pictures are from the topic`, fits, pics.map((x) => x.w).join(', '));
      if (['count', 'sequence', 'trace', 'maze', 'differences'].includes(t.kind)) ok(`${topic}/${ws.ageGroup}/${t.kind}: main object „${focus.w}“ is in it`, pics.some((x) => x.e === focus.e));
      if (t.kind === 'half' && HALF_OF[topic] && t.mode === 'grid') ok(`${topic}: half drawing is the object itself`, ws.tasks[0]!.kind === 'half' && (ws.tasks[0] as { shape: string }).shape === HALF_OF[topic]);
    }
  }
  const riddles = buildDemoVerses('3', 'riddles', topic).riddles;
  ok(`${topic}: riddles are about the topic`, riddles.length >= 2 && riddles.every((r) => theme.pics.some((x) => x.w.slice(0, 4) === r.answer.slice(0, 4)) || ['зъби', 'уши'].includes(r.answer)), riddles.map((r) => r.answer).join(', '));
}
ok('apple riddles start with the apple', buildDemoVerses('3', 'riddles', 'Ябълка').riddles[0]?.answer === 'ябълка');
ok('apple poems start with the apple poem', buildDemoVerses('3', 'poem', 'Ябълка').pieces[0]?.title === 'Ябълка');
/* 6г. Отговорът на модела: задача извън темата се заменя със задача по темата */
{
  const off: WorksheetTask = { kind: 'count', prompt: 'Преброй.', max: 5, groups: [{ pic: { e: '🚗', w: 'кола' }, count: 2 }, { pic: { e: '🐈', w: 'котка' }, count: 3 }, { pic: { e: '⭐', w: 'звезда' }, count: 1 }] };
  const on: WorksheetTask = { kind: 'count', prompt: 'Преброй.', max: 5, groups: [{ pic: { e: '🍏', w: 'ябълка' }, count: 2 }, { pic: { e: '🍐', w: 'круша' }, count: 3 }, { pic: { e: '🍌', w: 'банан' }, count: 1 }] };
  ok('model task off the topic is detected', !taskOnTopic(off, 'Ябълка'));
  ok('model task on the topic (other apple emoji, same word) is kept', taskOnTopic(on, 'Ябълка'));
  ok('unknown topics are not second-guessed', themeFor('Добрината').id === 'default' && taskOnTopic(off, 'Добрината'));
  const req = { type: 'worksheet' as const, ageGroup: '3' as const, direction: 'math' as const, topic: 'Ябълка' };
  const fb = buildDemoPrintable(req);
  const out = normalizePrintable({ title: 'Лист', tasks: [off, on] }, req, fb);
  const firstPics = out.type === 'worksheet' ? picsOf(out.tasks[0]!) : [];
  ok('model sheet: the off-topic task is replaced by an apple task', out.type === 'worksheet' && out.tasks.length === 2 && firstPics.some((x) => x.e === '🍎') && JSON.stringify(picsOf(out.tasks[1]!)) === JSON.stringify(picsOf(on)), firstPics.map((x) => x.w).join(', '));
}

/* 6д. Игрите са по темата: темата е в заглавието и в стъпките, с конкретните ѝ предмети */
{
  const words = (t: string) => t.toLowerCase().split(/[^\p{L}]+/u);
  for (const topic of ['Ябълка', 'Таралеж', 'Ракета', 'Котката', 'Пеперуда']) {
    const stem = topic.toLowerCase().slice(0, 4);
    const has = (t: string) => words(t).some((w) => w.startsWith(stem));
    const games = [
      ...(['noisy', 'tired', 'distracted'] as const).flatMap((mood) =>
        (['none', 'balls', 'music', 'paper_pencils', 'hoops_ribbons'] as const).flatMap((resources) =>
          [0, 1, 2].flatMap(() => buildDemoGames(buildDemoContext({ ageGroup: '3', mood, location: 'classroom', duration: '15', resources, customTheme: topic, mode: 'theme', direction: 'mixed' } as never))),
        ),
      ),
      ...DIRS.filter((d) => d !== 'bdp').flatMap((d) =>
        [0, 1, 2].flatMap(() => buildDirectionGames(buildDemoContext({ ageGroup: '2', mood: 'noisy', location: 'classroom', duration: '15', resources: 'none', customTheme: topic, mode: 'theme', direction: d } as never), d)),
      ),
    ];
    for (const g of games) {
      ok(`game „${g.title}“: topic in the title`, has(g.title));
      ok(`game „${g.title}“: topic in the steps`, g.steps.some(has), g.steps.join(' | ').slice(0, 120));
    }
  }
  // Проверката на игрите от модела
  const good = { title: 'Ябълковото влакче', rhymeLines: ['Ябълка червена…'], steps: ['Учителят показва ябълки и круши.', 'Децата броят ябълките.', 'Всяко дете казва дума за ябълка.'] };
  const once = { title: 'Ябълково замръзване', rhymeLines: ['Тичай, подскачай…'], steps: ['Децата се движат на музика.', 'При стоп замръзват като ябълка.', 'Който помръдне, е помощник.'] };
  const none = { title: 'Замръзни', rhymeLines: ['Тичай, подскачай…'], steps: ['Децата се движат.', 'При стоп замръзват.', 'Който помръдне, е помощник.'] };
  ok('model game on topic is kept', gameOnTopic(good, 'Ябълка'));
  ok('model game with the topic only once is replaced', !gameOnTopic(once, 'Ябълка'));
  ok('model game without the topic is replaced', !gameOnTopic(none, 'Ябълка'));
  ok('no topic — any game is fine', gameOnTopic(none, ''));
  ok('„домакини“ is not „домат“', !gameOnTopic({ title: 'Малки домакини', rhymeLines: [], steps: ['Подреждаме масата.', 'Сгъваме дрехите.'] }, 'Ябълка'));
  ok('the model gets the topic rule with the objects', /ЗАДЪЛЖИТЕЛНА/.test(gameTopicRule('Ябълка')) && /банан/.test(gameTopicRule('Ябълка')));
}

/* 6е. БДП: светофарът в истинския ред; „Моята група“ — картинки от градината */
for (const a of AGES) {
  for (const ws of [buildDemoWorksheet(a, 'bdp', 'Безопасно на улицата'), buildWorksheetFromKinds(a, 'bdp', 'Светофар', ['sequence'])]) {
    const seq = ws.tasks.find((t) => t.kind === 'sequence');
    const want = a === '1' || a === '2' ? 'червено,зелено' : 'червено,жълто,зелено';
    ok(`bdp/${a}: traffic light sequence in the real order`, seq?.kind === 'sequence' && seq.pattern.map((x) => x.w).join(',') === want, seq?.kind === 'sequence' ? seq.pattern.map((x) => x.w).join(',') : 'none');
  }
}
for (const t of ['Моята група', 'Аз и моята група']) ok(`„${t}“ uses the kindergarten pictures`, themeFor(t).id === 'toys', themeFor(t).id);
ok('„Групиране по цвят“ is not „Моята група“', themeFor('Групиране по цвят').id !== 'toys');

/* 7. Празници и календар */
const easter = (y: number) => orthodoxEaster(y).toISOString().slice(0, 10);
ok('Orthodox Easter 2025', easter(2025) === '2025-04-20', easter(2025));
ok('Orthodox Easter 2026', easter(2026) === '2026-04-12', easter(2026));
ok('Orthodox Easter 2027', easter(2027) === '2027-05-02', easter(2027));
ok('Orthodox Easter 2028', easter(2028) === '2028-04-16', easter(2028));
for (const year of [2025, 2026, 2027]) {
  const weeks = schoolWeeks(year);
  ok(`${year}: school weeks start on/after 15 September`, weeks[0]!.startDate >= `${year}-09-15`);
  ok(`${year}: school weeks end by 31 May`, weeks[weeks.length - 1]!.endDate <= `${year + 1}-05-31`);
  const placed = new Set([...holidaysByWeek(year).values()].flat().map((h) => h.id));
  // 1 и 2 юни са след учебното време (31 май) — отбелязват се, но не са в учебна седмица
  for (const h of HOLIDAYS) if (h.id !== '1-yuni' && h.id !== 'botev') ok(`${year}: holiday „${h.name}“ is in a school week`, placed.has(h.id));
}
for (const id of ['treti-mart', '24-mai', 'levski', 'botev', 'nezavisimost', 'buditeli']) ok(`holiday ${id} exists`, HOLIDAYS.some((h) => h.id === id));

/* 7б. Нови видове работни листове, векторни изображения, табла и „Работа с децата“ */
{
  const newStyles = ['trace', 'connect_dots', 'color_code', 'shadow', 'cut_sort'] as const;
  for (const a of AGES) {
    for (const st of newStyles) {
      const ws = buildStyledWorksheet(a, 'math', 'Есен в гората', st);
      ok(`style ${st}/${a}: builds non-empty worksheet`, ws.tasks.length >= 1 && printableToText(ws).length > 20);
      for (const t of ws.tasks) {
        if (t.kind === 'compare') {
          ok(`compare/${a}: rows unequal & within ${COUNT_MAX[a]}`, t.rows.every((r) => r.left !== r.right && r.left <= COUNT_MAX[a] && r.right <= COUNT_MAX[a]));
          ok(`compare/${a}: round-trips via savedDrawnTask`, savedDrawnTask(t)?.kind === 'compare');
        }
        if (t.kind === 'shadow') {
          ok(`shadow/${a}: matching counts & valid ids`, t.left.length >= 3 && t.left.length === t.right.length && t.left.every(isIllustrationId) && t.right.every(isIllustrationId));
          ok(`shadow/${a}: round-trips via savedDrawnTask`, savedDrawnTask(t)?.kind === 'shadow');
        }
        if (t.kind === 'connect_dots') {
          ok(`connect_dots/${a}: digits only in III–IV group`, t.numbered === (a === '3' || a === '4'));
          ok(`connect_dots/${a}: <= 10 dots (Naredba 5 range)`, CONNECT_DOTS_SHAPES[t.shape].points.length <= 10);
          ok(`connect_dots/${a}: round-trips via savedDrawnTask`, savedDrawnTask(t)?.kind === 'connect_dots');
        }
        if (t.kind === 'color_code') {
          ok(`color_code/${a}: dots in I–II, digits in III–IV`, t.dots === (a === '1' || a === '2'));
          ok(`color_code/${a}: round-trips via savedDrawnTask`, savedDrawnTask(t)?.kind === 'color_code');
        }
        if (t.kind === 'size_order') {
          ok(`size_order/${a}: valid illustration & >=3 sizes`, isIllustrationId(t.item) && t.order.length >= 3);
          ok(`size_order/${a}: round-trips via savedDrawnTask`, savedDrawnTask(t)?.kind === 'size_order');
        }
        if (t.kind === 'shape_find') {
          ok(`shape_find/${a}: rect/count only in III–IV`, t.includeRect === (a === '3' || a === '4') && t.countBox === (a === '3' || a === '4'));
          ok(`shape_find/${a}: only standard Naredba 5 figures`, SHAPE_FIND_SCENES[t.scene].pieces.every((p) => ['circle', 'square', 'triangle', 'rect'].includes(p.kind)));
          ok(`shape_find/${a}: round-trips via savedDrawnTask`, savedDrawnTask(t)?.kind === 'shape_find');
        }
      }
    }
    const custom = buildDemoPrintable({ type: 'worksheet', ageGroup: a, direction: 'world', topic: 'Пролет', style: 'custom', kinds: ['compare', 'shadow', 'connect_dots', 'size_order'] });
    ok(`custom/${a}: builds 4 chosen tasks`, custom.type === 'worksheet' && custom.tasks.length === 4);
  }

  ok('illustrations: 132 unique vector drawings (32 base + 100 new)', ILLUSTRATIONS.length === 132 && new Set(ILLUSTRATIONS.map((i) => i.id)).size === ILLUSTRATIONS.length);
  ok('posters: 10 classroom posters', POSTERS.length === 10 && POSTERS.every((p) => isPosterId(p.id)));
  ok('thematic packs: 12 packs of 8 valid unique figures', THEMATIC_PACKS.length === 12 && THEMATIC_PACKS.every((p) => p.items.length === 8 && new Set(p.items).size === 8 && p.items.every(isIllustrationId)));
  for (const topic of ['Есен', 'Зима', 'Светофар', 'Пеперуда', 'Космос', 'Баба Марта']) {
    const picked = illustrationsForTopic(topic, undefined, 4);
    ok(`illustrationsForTopic(${topic}): returns 4 valid ids`, picked.length === 4 && picked.every((x) => isIllustrationId(x.id)));
  }

  // Изчерпателна проверка на ВСИЧКИ 132 фигури: 100% точно разпознаване и генериране без произволно заместване
  for (const ill of ILLUSTRATIONS) {
    const found = findExactIllustration(ill.label);
    ok(`exact132/${ill.id}: findExactIllustration(„${ill.label}“) === ${ill.id}`, found?.id === ill.id, found?.id ?? 'null');
    const wsCut = buildStyledWorksheet('2', 'world', ill.label, 'cut_sort');
    const st = wsCut.tasks.find((t) => t.kind === 'size_order');
    ok(`exact132/${ill.id}: cut_sort uses exact item`, st?.kind === 'size_order' && st.item === ill.id, st?.kind === 'size_order' ? st.item : 'none');
    const wsShad = buildStyledWorksheet('2', 'world', ill.label, 'shadow');
    const sh = wsShad.tasks[0];
    ok(`exact132/${ill.id}: shadow includes exact item`, sh?.kind === 'shadow' && sh.left.includes(ill.id), sh?.kind === 'shadow' ? sh.left.join(',') : 'none');
  }

  // Защита срещу грешно поднизово/производно съвпадение и проверка на членувани форми
  const TRICKY_EXACT: [string, string | null][] = [
    ['трактор', 'tractor'],
    ['тракторът', 'tractor'],
    ['ракета', 'rocket'],
    ['пожарна кола', 'firetruck'],
    ['полицейска кола', 'police_car'],
    ['морско конче', 'seahorse'],
    ['конят', 'horse'],
    ['коня', 'horse'],
    ['снежният човек', 'snowman'],
    ['снежния човек', 'snowman'],
    ['въздушния балон', 'hot_air_balloon'],
    ['въздушният балон', 'hot_air_balloon'],
    ['четка за зъби', 'toothbrush'],
    ['балон с горещ въздух', 'hot_air_balloon'],
    ['пътека зебра', 'crosswalk'],
    ['динозавър', 'dinosaur'],
    ['кокиче', 'snowdrop'],
    ['шоколад', null],
    ['пожарникар', null],
    ['рибар', null],
    ['пчелар', null],
    ['зебра', null],
  ];
  for (const [q, expected] of TRICKY_EXACT) {
    const got = findExactIllustration(q)?.id ?? null;
    ok(`tricky-exact(„${q}“): ${expected ?? 'null'}`, got === expected, String(got));
  }
  ok('shape_find(„Морков“) does not falsely match boat', matchShapeFindScene('Морков') === undefined);

  // Проверка на 24-те симетрични фигури, 20-те „Свържи точките“ и 10-те „Оцвети по код“
  ok('half shapes: 24 symmetric shapes', HALF_SHAPE_IDS.length === 24);
  for (const id of HALF_SHAPE_IDS) {
    const def = HALF_SHAPES[id];
    const axis = def.w / 2;
    ok(`half/${id}: starts and ends on axis x=${axis}`, def.outline[0]![0] === axis && def.outline[def.outline.length - 1]![0] === axis);
    ok(`half/${id}: matchHalfShape(„${def.name}“) === ${id}`, matchHalfShape(def.name) === id, String(matchHalfShape(def.name)));
  }
  ok('connect_dots shapes: 20 shapes', CONNECT_DOTS_IDS.length === 20);
  for (const id of CONNECT_DOTS_IDS) {
    const def = CONNECT_DOTS_SHAPES[id];
    ok(`connect_dots/${id}: 5..10 points (Naredba 5)`, def.points.length >= 5 && def.points.length <= 10, String(def.points.length));
    ok(`connect_dots/${id}: matchConnectDotsShape(„${def.name}“) === ${id}`, matchConnectDotsShape(def.name) === id, String(matchConnectDotsShape(def.name)));
  }
  ok('color_code scenes: 10 scenes', COLOR_CODE_IDS.length === 10 && Object.keys(COLOR_CODE_SCENES).length === 10);
  ok('color_code(„Замък“) === castle_kingdom', matchColorCodeScene('Замък') === 'castle_kingdom');
  ok('color_code(„Трактор“) === tractor_farm', matchColorCodeScene('Трактор') === 'tractor_farm');

  ok('isPrintable recognizes coloring/cards/poster', isPrintable({ type: 'coloring' }) && isPrintable({ type: 'cards' }) && isPrintable({ type: 'poster' }));

  ok('classroom work: >= 30 activities & >= 10 wheel challenges', CLASSROOM_ACTIVITIES.length >= 30 && WHEEL_CHALLENGES.length >= 10);
  for (const act of CLASSROOM_ACTIVITIES) {
    const host: EducationalDirection = act.direction === 'bdp' ? 'world' : act.direction;
    ok(`classroom/${act.id}: valid Naredba 5 core „${act.core}“`, DIRECTION_STANDARDS[host].cores.includes(act.core));
    ok(`classroom/${act.id}: valid illustration & complete content`, isIllustrationId(act.illustration) && act.materials.length > 0 && act.steps.length >= 3 && act.questions.length > 0 && act.sopAdaptation.length > 10 && classroomActivityToText(act).length > 80);
  }
  for (const w of WHEEL_CHALLENGES) {
    ok(`wheel/${w.id}: valid illustration`, isIllustrationId(w.illustration) && w.action.length > 10);
  }

  // Точно спазване на зададените параметри и форми (дори в I група!)
  const halfButter = buildStyledWorksheet('1', 'art', 'Пеперуда', 'half');
  ok('half/I/Пеперуда: honors explicit butterfly shape', halfButter.tasks[0]?.kind === 'half' && halfButter.tasks[0].shape === 'butterfly');
  const halfForced = buildStyledWorksheet('2', 'art', '', 'half', { halfShape: 'rocket' });
  ok('half forced rocket: exact single rocket task', halfForced.tasks.length === 1 && halfForced.tasks[0]?.kind === 'half' && halfForced.tasks[0].shape === 'rocket');
  const colorApple = buildStyledWorksheet('3', 'math', 'Ябълка', 'color_code');
  ok('color_code/Ябълка: always picks apple_tree', colorApple.tasks[0]?.kind === 'color_code' && colorApple.tasks[0].scene === 'apple_tree');
  const dotsBoat = buildStyledWorksheet('3', 'math', 'Корабче', 'connect_dots');
  ok('connect_dots/Корабче: always picks boat', dotsBoat.tasks[0]?.kind === 'connect_dots' && dotsBoat.tasks[0].shape === 'boat');
  const cutBoat = buildStyledWorksheet('2', 'math', 'Корабче', 'cut_sort');
  const cutSizeTask = cutBoat.tasks.find((t) => t.kind === 'size_order');
  ok('cut_sort/Корабче: always picks boat item', cutSizeTask?.kind === 'size_order' && cutSizeTask.item === 'boat');

  // Безопасност и валидация на customSvg санитайзерите
  const badDraw = sanitizeCustomDrawing({ viewBox: [240, 240], elements: [{ tag: 'script', d: 'alert(1)' }, { tag: 'path', d: 'javascript:alert(1)' }] }, 'тест', true);
  ok('customSvg: rejects unsafe tags/paths', badDraw === null);
  const goodDraw = sanitizeCustomDrawing({
    label: 'Динозавър',
    viewBox: [240, 240],
    elements: [
      { tag: 'circle', cx: 120, cy: 120, r: 50, fill: '#22c55e' },
      { tag: 'circle', cx: 105, cy: 105, r: 4, fill: '#0f172a' },
      { tag: 'path', d: 'M70 140 Q120 180 170 140', fill: '#ef4444' },
    ],
  }, 'Динозавър', true);
  ok('customSvg: coloring mode forces white fill on large shapes & keeps tiny eye dark', Boolean(goodDraw) && goodDraw!.elements[0]!.tag === 'circle' && goodDraw!.elements[0]!.fill === '#ffffff' && goodDraw!.elements[1]!.tag === 'circle' && goodDraw!.elements[1]!.fill === '#0f172a');
  const goodHalf = sanitizeCustomHalf({ name: 'замък', the: 'замъка', w: 8, h: 10, outline: [[3, 1], [1, 1], [1, 9], [3, 9]], lines: [] }, 'замък');
  ok('customHalf: snaps start & end to symmetry axis x=4', Boolean(goodHalf) && goodHalf!.outline[0]![0] === 4 && goodHalf!.outline[goodHalf!.outline.length - 1]![0] === 4);
  const goodDots = sanitizeCustomConnectDots({ name: 'динозавър', the: 'динозавъра', closed: true, points: [[20, 20], [50, 15], [80, 30], [75, 80], [25, 80]], extras: [] }, 'динозавър');
  ok('customConnectDots: validates 5..10 points', Boolean(goodDots) && goodDots!.points.length === 5);
  const goodColor = sanitizeCustomColorCode({
    title: 'Замък',
    legend: [{ name: 'червено', hex: '#ef4444' }, { name: 'жълто', hex: '#facc15' }, { name: 'синьо', hex: '#38bdf8' }],
    regions: [
      { shape: { tag: 'rect', x: 50, y: 50, width: 80, height: 80 }, code: 1, lx: 90, ly: 90 },
      { shape: { tag: 'circle', cx: 200, cy: 40, r: 20 }, code: 2, lx: 200, ly: 40 },
      { shape: { tag: 'rect', x: 10, y: 130, width: 240, height: 30 }, code: 3, lx: 130, ly: 145 },
    ],
  }, 'Замък');
  ok('customColorCode: validates regions & legend', Boolean(goodColor) && goodColor!.regions.length === 3 && goodColor!.legend.length === 3);
  // Цвят без име отпада: зоните остават при своя цвят, а кодовете на листа са без пропуски
  const gapColor = sanitizeCustomColorCode({
    legend: [{ code: 1, name: 'червено', hex: '#ef4444' }, { code: 2, name: '', hex: '#facc15' }, { code: 3, name: 'синьо', hex: '#38bdf8' }, { code: 4, name: 'зелено', hex: '#22c55e' }],
    regions: [1, 2, 3, 4].map((code) => ({ shape: { tag: 'rect', x: 20 * code, y: 50, width: 18, height: 40 }, code, lx: 20 * code + 9, ly: 70 })),
  }, 'Замък');
  const names = gapColor?.regions.map((r) => gapColor.legend.find((l) => l.code === r.code)?.name).join();
  ok('customColorCode: regions keep their colour when one is dropped', names === 'червено,синьо,зелено' && gapColor!.legend.map((l) => l.code).join() === '1,2,3', names);
}

/* 8. Известни грешки не бива да се връщат; без латински букви в думи на кирилица */
const files: string[] = [];
const walk = (dir: string) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.ts$/.test(f)) files.push(p);
  }
};
walk(join(__dirname, '../src/services'));
const BANNED: [RegExp, string][] = [
  [/ябълк[аи][^'\n]{0,30}(на гърба|носи)/i, 'таралежът не носи ябълки на бодлите си'],
  [/пресичай бавно/i, 'на жълто не се пресича'],
  [/жълто\s*[—–-]\s*готови/i, 'пешеходците тръгват само на зелено'],
  [/три,? и пет/i, 'броилките не прескачат числа'],
  [/(?<!тика)[\s—–-]так[!.,]/,'руската дума „так“ (на български: „така“)'],
  [/мляко обича/i, 'котките не бива да пият мляко'],
  [/'ромб'/, 'ромбът не е в очакваните резултати за предучилищна възраст'],
];
for (const f of files) {
  const s = readFileSync(f, 'utf8').replace(/\\[nrt]/g, ' ');
  for (const [re, why] of BANNED) ok(`${f.split(/[\\/]/).pop()}: ${why}`, !re.test(s));
  const mixed = s.match(/[А-Яа-я]+[A-Za-z]+[А-Яа-я]*|[A-Za-z]+[А-Яа-я]+/g)?.filter((w) => !/^[A-Za-z]+$/.test(w)) ?? [];
  ok(`${f.split(/[\\/]/).pop()}: no mixed Latin/Cyrillic words`, mixed.length === 0, mixed.slice(0, 5).join(', '));
}

/* Писма без тема: без празни кавички и без вмъкната измислена тема */
for (const kind of ['invitation', 'notice', 'thanks', 'request'] as const) {
  for (let i = 0; i < 8; i++) {
    const l = buildDemoLetter({ ageGroup: '3', kind, topic: '' });
    const text = [l.title, ...l.paragraphs].join(' ');
    ok(`letter ${kind} without topic reads naturally`, !/„\s*“|: ?$|undefined/.test(text) && !/[:„]\s*нашия празник/.test(text) && l.title.length > 5, text.slice(0, 120));
  }
}

/* 9. Думата „AI“ и имената на модели не се показват на учителите и родителите */
const sourceFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) return n === 'generated' ? [] : sourceFiles(p);
    return /\.tsx?$/.test(n) ? [p] : [];
  });
// Конзолните съобщения и описанията на настройките са за поддръжката, а не за екрана;
// в „Златни промптове“ имената на чатовете са самото съдържание
const NOT_ON_SCREEN = /(?:env-check|gemini-client|gemini-retry|GoldenPromptsModule)\.tsx?$/;
for (const f of sourceFiles(join(process.cwd(), 'src')).filter((p) => !NOT_ON_SCREEN.test(p))) {
  const code = readFileSync(f, 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|\s)\/\/.*$/gm, '$1')
    .replace(/console\.\w+\([\s\S]*?\);/g, '');
  const hit = code.match(/.{0,30}(?<![A-Za-z_])(?:AI|Gemini)(?![A-Za-z_]).{0,30}/)?.[0];
  ok(`${f.split(/[\\/]/).pop()}: no visible „AI“`, !hit, hit?.trim());
}

console.log(`${checks} checks, ${fails === 0 ? 'ALL PASSED' : `${fails} FAILED`}`);
process.exit(fails ? 1 : 0);
