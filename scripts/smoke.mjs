/**
 * Проверка на целия сайт през HTTP — като гост, директор и учител.
 *
 *   npm run test:smoke                  (сайтът работи на http://localhost:3000)
 *   BASE_URL=http://localhost:3100 npm run test:smoke
 *
 * Иска ПРАЗНА база (създава първия профил — директора) и работи само срещу localhost: никога
 * срещу живия сайт. Накрая изтрива всичко, което е създала. Без външни зависимости.
 */

const BASE = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const SETUP_CODE = process.env.SETUP_CODE ?? "";

if (!["localhost", "127.0.0.1"].includes(new URL(BASE).hostname)) {
  console.error(`Отказано: тестът създава и трие профили, затова работи само срещу localhost (подаден е ${BASE}).`);
  process.exit(2);
}

let passed = 0;
const failures = [];
function ok(name, cond, detail = "") {
  if (cond) passed++;
  else {
    failures.push(name);
    console.error(`  ✗ ${name}${detail ? ` — ${detail}` : ""}`);
  }
}
const section = (name) => console.log(`\n${name}`);

/** Отделен „браузър“ със свои бисквитки. */
class Client {
  jar = new Map();
  /** Всеки клиент идва от свой адрес, за да не си делят ограниченията на заявките. */
  static n = 0;
  ip = `10.0.0.${++Client.n}`;

  async raw(method, path, { json, form, headers = {}, redirect = "manual" } = {}) {
    const res = await fetch(BASE + path, {
      method,
      redirect,
      headers: {
        "x-forwarded-for": this.ip,
        "x-real-ip": this.ip,
        ...(this.jar.size ? { cookie: [...this.jar].map(([k, v]) => `${k}=${v}`).join("; ") } : {}),
        ...(json !== undefined ? { "content-type": "application/json" } : {}),
        ...headers,
      },
      body: json !== undefined ? JSON.stringify(json) : form,
      signal: AbortSignal.timeout(60_000),
    });
    for (const c of res.headers.getSetCookie()) {
      const [pair, ...attrs] = c.split(";");
      const eq = pair.indexOf("=");
      const name = pair.slice(0, eq).trim();
      const value = pair.slice(eq + 1);
      const expired = attrs.some((a) => /max-age=0\b/i.test(a) || /expires=Thu, 01 Jan 1970/i.test(a));
      if (!value || expired) this.jar.delete(name);
      else this.jar.set(name, value);
    }
    return res;
  }

  async api(method, path, json, extra = {}) {
    const res = await this.raw(method, path, { json, ...extra });
    const text = await res.text();
    let data = {};
    try {
      data = JSON.parse(text);
    } catch {
      data = { __text: text.slice(0, 200) };
    }
    return { status: res.status, data, res };
  }

  async page(path) {
    const res = await this.raw("GET", path, { redirect: "follow" });
    return { status: res.status, html: await res.text(), res };
  }

  /** Очаква код и връща отговора; при разлика отбелязва грешка с текста от сървъра. */
  async expect(name, status, method, path, json, extra) {
    const r = await this.api(method, path, json, extra);
    ok(name, r.status === status, `очаквах ${status}, получих ${r.status}: ${r.data.error ?? r.data.__text ?? ""}`);
    return r;
  }
}

/** Видимият текст на страницата (без скриптове и стилове). */
const visibleText = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ");

const PUBLIC_PAGES = ["/", "/grupi", "/vitrina", "/login", "/register", "/forgot-password", "/reset-password", "/privacy", "/terms"];
const TEACHER_PAGES = [
  "/rabota-s-deca", "/games", "/materials", "/dos", "/plan", "/prompts", "/holidays", "/naredba5", "/library", "/hub", "/cloud",
  "/notebook", "/team", "/showcase", "/showcase/qr", "/portfolio", "/announcements", "/profile", "/za-roditelite", "/otcheti",
];
const LOCKED_GET = [
  "/api/cloud/files", "/api/notes", "/api/notes/reminders", "/api/notes/calendar", "/api/plans", "/api/announcements",
  "/api/parent-posts", "/api/showcase", "/api/showcase/review", "/api/hub/team", "/api/portfolio", "/api/account/export",
  "/api/admin/team", "/api/admin/groups", "/api/admin/allowed-emails", "/api/admin/report",
];
const LOCKED_POST = [
  "/api/materials", "/api/cloud/files", "/api/notes", "/api/plans", "/api/announcements", "/api/parent-posts", "/api/showcase", "/api/hub/games",
  "/api/ai/games", "/api/ai/lesson", "/api/ai/printable", "/api/ai/drawing", "/api/ai/game-kit", "/api/export/docx", "/api/auth/change-password",
  "/api/admin/groups", "/api/admin/allowed-emails",
];

const run = Date.now().toString(36);
const password = `smoke-${crypto.randomUUID()}`;
const EMAIL = { admin: `smoke-dir-${run}@test.bg`, ann: `smoke-ann-${run}@test.bg`, bea: `smoke-bea-${run}@test.bg`, stranger: `smoke-x-${run}@test.bg` };

const guest = new Client();
const admin = new Client();
const ann = new Client();
const bea = new Client();

async function guestChecks() {
  section("Гост");
  const health = await guest.api("GET", "/api/health");
  ok("сайтът и базата работят", health.status === 200 && health.data.db === "ok", JSON.stringify(health.data));

  for (const path of PUBLIC_PAGES) {
    const { status, html } = await guest.page(path);
    ok(`страница ${path}`, status === 200 && html.includes("Пролет"), `код ${status}`);
    ok(`${path} без думата „AI“`, !/(^|[^A-Za-z])AI([^A-Za-z]|$)/.test(visibleText(html)));
  }
  for (const path of ["/robots.txt", "/sitemap.xml", "/manifest.json", "/sw.js", "/offline.html", "/brand/meadow-page.webp", "/brand/sky.webp"]) {
    const { status } = await guest.page(path);
    ok(`файл ${path}`, status === 200, `код ${status}`);
  }
  ok("несъществуваща страница → 404", (await guest.page("/nyama-takava")).status === 404);
  ok("несъществуваща група → 404", (await guest.page("/grupi/nyama-takava")).status === 404);
  ok("несъществуваща дейност → 404", (await guest.page("/vitrina/nyama-takava")).status === 404);

  const home = await guest.raw("GET", "/");
  ok("защитни заглавки", !!home.headers.get("content-security-policy") && home.headers.get("x-content-type-options") === "nosniff");

  for (const path of LOCKED_GET) await guest.expect(`гост няма достъп: GET ${path}`, 401, "GET", path);
  // Тези два списъка връщат на госта празен отговор вместо отказ
  ok("гостът не вижда материали", (await guest.api("GET", "/api/materials")).data.materials?.length === 0);
  ok("гостът не вижда банката с игри", (await guest.api("GET", "/api/hub/games")).data.games?.length === 0);
  for (const path of LOCKED_POST) await guest.expect(`гост няма достъп: POST ${path}`, 401, "POST", path, {});

  await guest.expect("чужд сайт не може да изпраща заявки", 403, "POST", "/api/auth/login", {}, { headers: { origin: "https://example.com" } });
  await guest.expect("счупен JSON при вход → 400", 400, "POST", "/api/auth/login", undefined, {
    form: "{нещо",
    headers: { "content-type": "application/json" },
  });
  const me = await guest.expect("гостът е гост", 200, "GET", "/api/auth/me");
  ok("гостът няма профил", me.data.user === null);
}

async function accountChecks() {
  section("Профили и достъп");
  const state = await guest.expect("състояние на регистрацията", 200, "GET", "/api/auth/register");
  if (!state.data.setup) {
    console.error("\nБазата не е празна — тестът иска празна база, за да не пипа истински профили.");
    process.exit(2);
  }
  if (SETUP_CODE) {
    await guest.expect("първи профил без кода се отказва", 403, "POST", "/api/auth/register", { email: EMAIL.stranger, password, name: "Външен човек" });
  }
  const reg = await admin.expect("директорът създава първия профил", 201, "POST", "/api/auth/register", {
    email: EMAIL.admin,
    password,
    name: "Директор Тестов",
    joinCode: SETUP_CODE,
  });
  ok("първият профил е администратор", reg.data.admin === true);

  await guest.expect("учител с грешен код се отказва", 403, "POST", "/api/auth/register", { email: EMAIL.stranger, password, name: "Външен човек", joinCode: "ДГ-000000" });
  await admin.expect("директорът добавя разрешени имейли", 200, "POST", "/api/admin/allowed-emails", { emails: `${EMAIL.ann}, ${EMAIL.bea}` });
  await admin.expect("невалиден имейл се отказва", 400, "POST", "/api/admin/allowed-emails", { emails: "не-е-имейл" });
  await admin.expect("над тавана от 9 места се отказва", 400, "POST", "/api/admin/allowed-emails", {
    emails: Array.from({ length: 9 }, (_, i) => `smoke-more-${i}-${run}@test.bg`).join(","),
  });
  await guest.expect("имейл извън списъка се отказва", 403, "POST", "/api/auth/register", { email: EMAIL.stranger, password, name: "Външен човек" });
  await ann.expect("учител от списъка се регистрира", 201, "POST", "/api/auth/register", { email: EMAIL.ann, password, name: "Анна Тестова", ageGroup: "3" });
  await bea.expect("втори учител се регистрира", 201, "POST", "/api/auth/register", { email: EMAIL.bea, password, name: "Беа Тестова" });
  await guest.expect("същият имейл втори път → 409", 409, "POST", "/api/auth/register", { email: EMAIL.ann, password, name: "Анна Тестова" });

  const second = new Client();
  await second.expect("грешна парола → 401", 401, "POST", "/api/auth/login", { email: EMAIL.ann, password: "грешна-парола" });
  await second.expect("вход", 200, "POST", "/api/auth/login", { email: EMAIL.ann, password });
  await second.expect("смяна на паролата", 200, "POST", "/api/auth/change-password", { currentPassword: password, newPassword: `${password}-2` });
  const old = await ann.api("GET", "/api/auth/me");
  ok("смяната на паролата спира другите устройства", old.data.user === null);
  await ann.expect("вход с новата парола", 200, "POST", "/api/auth/login", { email: EMAIL.ann, password: `${password}-2` });
  await second.expect("изход", 200, "POST", "/api/auth/logout");
  await second.expect("след изход няма достъп", 401, "GET", "/api/notes");

  const locked = new Client();
  for (let i = 0; i < 5; i++) await locked.api("POST", "/api/auth/login", { email: EMAIL.bea, password: "грешна" });
  await locked.expect("6-ият грешен опит се спира", 429, "POST", "/api/auth/login", { email: EMAIL.bea, password: "грешна" });

  for (const path of ["/api/admin/team", "/api/admin/groups", "/api/admin/allowed-emails"]) {
    await ann.expect(`учител не вижда директорското: ${path}`, 403, "GET", path);
  }
  await ann.expect("профилът се променя", 200, "PATCH", "/api/profile", { jobTitle: "Старши учител" });
}

async function pageChecks() {
  section("Страниците на учителя");
  for (const path of ["/", ...TEACHER_PAGES]) {
    const { status, html } = await admin.page(path);
    ok(`страница ${path}`, status === 200 && !html.includes("Нещо се обърка"), `код ${status}`);
    ok(`${path} без думата „AI“`, !/(^|[^A-Za-z])AI([^A-Za-z]|$)/.test(visibleText(html)));
  }
}

const AGES = ["1", "2", "3", "4"];
const DIRECTIONS = ["bel", "world", "math", "art", "music", "construct", "pe", "bdp"];

async function generatorChecks() {
  section("Генератори");
  const styles = ["mixed", "trace", "maze", "differences", "half", "connect_dots", "color_code", "shadow", "cut_sort"];
  const jobs = [];
  AGES.forEach((ageGroup, a) => {
    styles.forEach((style, s) => jobs.push({ type: "worksheet", ageGroup, direction: DIRECTIONS[(a * 9 + s) % 8], topic: "ябълка", style }));
    for (const kind of ["poem", "riddles", "counting", "tongue"]) jobs.push({ type: "verses", ageGroup, kind, topic: "есен" });
  });
  for (const kind of ["invitation", "notice", "thanks", "request"]) jobs.push({ type: "letter", ageGroup: "3", kind, topic: "Коледно тържество", date: "20 декември" });
  jobs.push({ type: "worksheet", ageGroup: "4", direction: "bel", topic: "", style: "custom", kinds: ["count", "sound", "trace"] });
  jobs.push({ type: "worksheet", ageGroup: "3", direction: "art", topic: "", style: "half", params: { customSubject: "еднорог на дъга" } });

  let made = null;
  // Ограничението е 60 заявки в минута на адрес — всяка група от заявки идва от друг адрес
  for (let i = 0; i < jobs.length; i++) {
    if (i % 25 === 0) ann.ip = `10.0.1.${i / 25 + 1}`;
    const job = jobs[i];
    const r = await ann.api("POST", "/api/ai/printable", job);
    const it = r.data.item;
    const filled = it && (it.tasks?.length || it.pieces?.length || it.riddles?.length || it.paragraphs?.length);
    ok(`материал ${job.type} ${job.style ?? job.kind} (${job.ageGroup} група)`, r.status === 200 && !!it?.title && !!filled, `код ${r.status}`);
    if (!made && job.type === "worksheet") made = it;
  }
  await ann.expect("невалиден вид материал → 400", 400, "POST", "/api/ai/printable", { type: "worksheet", ageGroup: "9" });

  ann.ip = "10.0.1.50";
  for (const ageGroup of AGES) {
    const g = await ann.api("POST", "/api/ai/games", { ageGroup, mood: "noisy", location: "yard", duration: "15", resources: "balls", customTheme: "ябълка" });
    ok(`игри за ${ageGroup} група`, g.status === 200 && g.data.games?.length === 3, `код ${g.status}`);
    for (const direction of DIRECTIONS) {
      const l = await ann.api("POST", "/api/ai/lesson", { ageGroup, direction, topic: "Есен в гората" });
      ok(`план ${direction} за ${ageGroup} група`, l.status === 200 && l.data.plan?.stages?.length >= 3, `код ${l.status}`);
    }
  }
  const game = { title: "Тестова игра", rhymeLines: ["Хоп, хоп"], steps: ["Заставаме в кръг."], pedagogicalGoal: "Ориентиране", tasks: [] };
  const kit = await ann.expect("комплект към игра", 200, "POST", "/api/ai/game-kit", {
    ageGroup: "3", direction: "math", topic: "ябълка", parts: ["worksheet", "cards", "poster", "parent", "supplies"], sheetKinds: ["count", "maze"], game,
  });
  ok("комплектът не е празен", !!kit.data.kit);
  return { made };
}

async function contentChecks({ made }) {
  section("Библиотека, облак, бележник, план");
  const content = { text: "Работен лист за тест", printable: made };
  const saved = await ann.expect("записване в библиотеката", 201, "POST", "/api/materials", { kind: "MATERIAL", title: "Тестов лист", ageGroup: "3", direction: "math", content });
  const mid = saved.data.material?.id;
  ok("записаният лист може да се отпечата пак", !!saved.data.material?.content?.printable);
  await bea.expect("чужд личен материал не се вижда", 404, "GET", `/api/materials/${mid}`);
  await bea.expect("чужд материал не се трие", 404, "DELETE", `/api/materials/${mid}`);
  await ann.expect("споделяне", 200, "PATCH", `/api/materials/${mid}`, { shared: true });
  await bea.expect("споделеният се вижда", 200, "GET", `/api/materials/${mid}`);
  await bea.expect("харесване", 200, "POST", `/api/materials/${mid}/like`);
  const copy = await bea.api("POST", `/api/materials/${mid}/copy`);
  ok("копиране при мен", copy.status === 201 || copy.status === 200, `код ${copy.status}`);
  ok("страница за печат", (await ann.page(`/print/${mid}`)).status === 200);
  const word = await ann.raw("POST", "/api/export/docx", { json: { kind: "MATERIAL", title: "Тестов лист", ageGroup: "3", content: { text: "Текст за Word" } } });
  const bytes = Buffer.from(await word.arrayBuffer());
  ok("сваляне като Word", word.status === 200 && bytes.subarray(0, 2).toString() === "PK", `код ${word.status}`);

  const upload = (client, name, type, body, shared) => {
    const form = new FormData();
    form.set("file", new File([body], name, { type }));
    form.set("title", name);
    form.set("shared", String(shared));
    return client.api("POST", "/api/cloud/files", undefined, { form });
  };
  const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==", "base64");
  const shared = await upload(ann, "snimka.png", "image/png", png, true);
  ok("качване на споделен файл", shared.status === 201, `код ${shared.status}: ${shared.data.error ?? ""}`);
  const priv = await upload(ann, "lichen.txt", "text/plain", "само за мен", false);
  ok("качване на личен файл", priv.status === 201, `код ${priv.status}: ${priv.data.error ?? ""}`);
  const exe = await upload(ann, "virus.exe", "application/x-msdownload", "MZ", true);
  ok("програма не се приема", exe.status === 415, `код ${exe.status}`);
  const got = await bea.raw("GET", `/api/cloud/files/${shared.data.file?.id}/download`, { redirect: "follow" });
  ok("колега сваля споделения файл без промяна", got.status === 200 && Buffer.from(await got.arrayBuffer()).equals(png), `код ${got.status}`);
  ok("личният файл е недостъпен за колега", (await bea.raw("GET", `/api/cloud/files/${priv.data.file?.id}/download`)).status === 404);
  await bea.expect("колега не може да изтрие чужд файл", 403, "DELETE", `/api/cloud/files/${shared.data.file?.id}`);

  const today = new Date().toISOString().slice(0, 10);
  const note = await ann.expect("бележка с дата", 201, "POST", "/api/notes", { title: "Родителска среща", dueDate: today, dueTime: "17:30", remindDays: 1 });
  const nid = note.data.note?.id;
  await ann.expect("празна бележка се отказва", 400, "POST", "/api/notes", {});
  await bea.expect("чужда бележка не се пипа", 404, "PATCH", `/api/notes/${nid}`, { done: true });
  await ann.expect("напомнянията се зареждат", 200, "GET", "/api/notes/reminders");
  const feed = await ann.expect("календар за телефона", 201, "POST", "/api/notes/calendar");
  if (feed.data.url) {
    const ics = await guest.page(new URL(feed.data.url).pathname);
    ok("календарът съдържа бележката", ics.status === 200 && ics.html.includes("BEGIN:VCALENDAR") && ics.html.includes("Родителска среща"), `код ${ics.status}`);
  }

  const now = new Date();
  const schoolYear = now.getMonth() >= 7 ? now.getFullYear() : now.getFullYear() - 1;
  const plan = await ann.expect("тематично разпределение", 201, "POST", "/api/plans", { ageGroup: "3", schoolYear });
  const pid = plan.data.plan?.id;
  await ann.expect("второ за същата година → 409", 409, "POST", "/api/plans", { ageGroup: "3", schoolYear });
  await ann.expect("седмица от разпределението", 200, "PATCH", `/api/plans/${pid}/weeks/1`, { theme: "Моята детска градина", situations: [] });
  await ann.expect("предложени теми", 200, "POST", `/api/plans/${pid}/suggest`, { kind: "themes" });
  await bea.expect("споделеното разпределение се вижда от колега", 200, "GET", `/api/plans/${pid}`);
  await bea.expect("колега не го променя", 403, "PATCH", `/api/plans/${pid}`, { shared: false });
  await ann.expect("разпределението става лично", 200, "PATCH", `/api/plans/${pid}`, { shared: false });
  await bea.expect("личното разпределение не се вижда", 404, "GET", `/api/plans/${pid}`);
  const pdoc = await ann.raw("GET", `/api/plans/${pid}/docx`);
  ok("разпределението се сваля като Word", pdoc.status === 200 && Buffer.from(await pdoc.arrayBuffer()).subarray(0, 2).toString() === "PK", `код ${pdoc.status}`);

  const bank = await ann.expect("игра в банката", 201, "POST", "/api/hub/games", {
    ageGroup: "3", mood: "noisy", location: "yard", resources: "none",
    game: { title: "Игра за банката", rhymeLines: ["Хоп, хоп"], steps: ["Заставаме в кръг."], pedagogicalGoal: "Ориентиране" },
  });
  await bea.expect("харесване в банката", 200, "POST", `/api/hub/games/${bank.data.game?.id}/like`);
  await ann.expect("портфолиото се зарежда", 200, "GET", "/api/portfolio");
  await ann.expect("изтегляне на моите данни", 200, "GET", "/api/account/export");
  return { mid, imageId: shared.data.file?.id };
}

async function parentChecks({ mid, imageId }) {
  section("Директорът одобрява, родителите виждат");
  const group = await admin.expect("нова група", 201, "POST", "/api/admin/groups", { name: "Пчелички", ageGroup: "3" });
  const { id: gid, slug } = group.data.group ?? {};
  const team = await admin.expect("екипът се зарежда", 200, "GET", "/api/admin/team");
  const annId = team.data.members?.find((m) => m.email === EMAIL.ann)?.id;
  const beaId = team.data.members?.find((m) => m.email === EMAIL.bea)?.id;
  await admin.expect("учител влиза в групата", 200, "PATCH", `/api/admin/team/${annId}`, { action: "update", groupId: gid });

  const news = await admin.expect("обява за екипа", 201, "POST", "/api/announcements", { title: "Педагогически съвет", body: "В петък от 13:30 часа." });
  await ann.expect("учителят отбелязва обявата като прочетена", 200, "POST", `/api/announcements/${news.data.item?.id}/read`);
  await ann.expect("учител не публикува обяви", 403, "POST", "/api/announcements", { title: "Опит", body: "Не е позволено" });

  const post = await ann.expect("писмо до родителите", 201, "POST", "/api/parent-posts", { kind: "NOTICE", title: "Утре сме на разходка", body: "Моля, облечете децата с удобни обувки.", groupId: gid });
  ok("неодобреното не се вижда от родителите", !(await guest.page(`/grupi/${slug}`)).html.includes("Утре сме на разходка"));
  await ann.expect("учител не одобрява сам", 403, "POST", `/api/parent-posts/${post.data.post?.id}/review`, { action: "approve" });
  await admin.expect("директорът одобрява писмото", 200, "POST", `/api/parent-posts/${post.data.post?.id}/review`, { action: "approve" });
  ok("родителите виждат одобреното", (await guest.page(`/grupi/${slug}`)).html.includes("Утре сме на разходка"));

  const teacherLink = `/vitrina/uchitel/${annId}`;
  ok("учител без одобрени дейности няма връзка в групата", !(await guest.page(`/grupi/${slug}`)).html.includes(teacherLink));

  const story = "Направихме работен лист с ябълки: броихме, оцветявахме и подреждахме по големина.";
  await ann.expect("снимка без потвърждение „няма деца“ се отказва", 400, "POST", "/api/showcase", { materialId: mid, title: "Ябълков ден", story, imageIds: [imageId] });
  const show = await ann.expect("предложение за витрината", 201, "POST", "/api/showcase", { materialId: mid, title: "Ябълков ден", story, imageIds: [imageId], noChildren: true });
  const sid = show.data.item?.id;
  ok("неодобрена дейност → 404 за госта", (await guest.page(`/vitrina/${sid}`)).status === 404);
  ok("неодобрена снимка → 404 за госта", (await guest.raw("GET", `/api/showcase/${sid}/images/${imageId}`)).status === 404);
  await admin.expect("директорът одобрява дейността", 200, "POST", `/api/showcase/${sid}/review`, { action: "approve" });
  const publicPage = await guest.page(`/vitrina/${sid}`);
  ok("родителите виждат дейността", publicPage.status === 200 && publicPage.html.includes("Ябълков ден"), `код ${publicPage.status}`);
  ok("снимката се вижда", (await guest.raw("GET", `/api/showcase/${sid}/images/${imageId}`)).status === 200);
  ok("дейността е на началната страница", (await guest.page("/")).html.includes("Ябълков ден"));
  ok("учителят вече има връзка в групата", (await guest.page(`/grupi/${slug}`)).html.includes(teacherLink));
  ok("страницата на учителя се отваря", (await guest.page(teacherLink)).status === 200);
  await admin.expect("месечен отчет", 200, "GET", "/api/admin/report");

  section("Премахване и изтриване");
  await admin.expect("директорът премахва учител", 200, "PATCH", `/api/admin/team/${beaId}`, { action: "remove" });
  await bea.expect("премахнатият губи достъп веднага", 401, "GET", "/api/notes");
  const back = await admin.expect("връщане в екипа", 200, "PATCH", `/api/admin/team/${beaId}`, { action: "restore" });
  ok("връщането дава временна парола", !!back.data.tempPassword);
  await admin.expect("махане от списъка с имейли", 200, "DELETE", `/api/admin/allowed-emails?email=${encodeURIComponent(EMAIL.ann)}`);
  await ann.expect("махнатият от списъка губи достъп веднага", 401, "GET", "/api/notes");
  await admin.expect("връщане в списъка", 200, "POST", "/api/admin/allowed-emails", { emails: EMAIL.ann });
  await ann.expect("достъпът се връща", 200, "GET", "/api/materials");

  const fb = await guest.expect("обратна връзка от гост", 200, "POST", "/api/feedback", { type: "praise", rating: 5, message: "Чудесен сайт!" });
  ok("благодарност за обратната връзка", !!fb.data.message);
}

/** Трие всичко създадено: групата, списъка и трите профила (с всичко тяхно). */
async function cleanup() {
  const list = await admin.api("GET", "/api/admin/groups");
  for (const g of list.data.groups ?? []) await admin.api("DELETE", `/api/admin/groups/${g.id}`);
  const team = await admin.api("GET", "/api/admin/team");
  for (const m of team.data.members ?? []) {
    if (m.me) continue;
    await admin.api("PATCH", `/api/admin/team/${m.id}`, { action: "remove" });
    await admin.api("DELETE", `/api/admin/team/${m.id}`);
  }
  for (const e of [EMAIL.ann, EMAIL.bea]) await admin.api("DELETE", `/api/admin/allowed-emails?email=${encodeURIComponent(e)}`);
  await admin.expect("изтриване без потвърждение се отказва", 400, "DELETE", "/api/account", {});
  await admin.expect("изтриване на профила", 200, "DELETE", "/api/account", { confirm: "ИЗТРИЙ" });
  await admin.expect("след изтриване няма достъп", 401, "GET", "/api/notes");
}

const started = Date.now();
let crashed = null;
let hasAdmin = false;
try {
  await guestChecks();
  await accountChecks();
  hasAdmin = true;
  await pageChecks();
  const ctx = await generatorChecks();
  await parentChecks(await contentChecks(ctx));
} catch (err) {
  crashed = err;
  console.error("\nТестът прекъсна:", err);
} finally {
  if (hasAdmin) await cleanup().catch((err) => (crashed ??= err));
}

console.log(`\n${passed} проверки минаха, ${failures.length} не минаха (${Math.round((Date.now() - started) / 1000)} s).`);
if (failures.length) console.log(failures.map((f) => ` ✗ ${f}`).join("\n"));
process.exit(failures.length || crashed ? 1 : 0);
