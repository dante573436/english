// Логіка без вигляду: перевірка відповідей, рівень, повторення, склад уроку.
const LEVELS = ["A1", "A2", "B1", "B2"];
const DAY = 864e5;
const TOPIC = Object.fromEntries(CONTENT.topics.map(t => [t.id, t]));
const STORY = Object.fromEntries(CONTENT.stories.map(s => [s.id, s]));
const TALK = Object.fromEntries(CONTENT.talks.map(t => [t.id, t]));
const EX = Object.fromEntries([
  ...CONTENT.topics.flatMap(t => t.ex.map(e => [e.id, { ...e, topic: t.id }])),
  ...CONTENT.words.flatMap(w => w.ex.map(e => [e.id, { ...e, topic: w.id, word: true }])),
  ...CONTENT.talks.flatMap(t => t.ex.filter(e => e.me).map(e => [e.id, { ...e, topic: t.id, talk: true }]))]);

const dayKey = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const blank = () => ({ v: 1, updated: 0, test: null, topics: {}, cards: {}, days: {}, seen: {}, exams: {}, free: [], lessons: 0 });

// ---- порівняння тексту
const SHORT = [[/\bwon't\b/g, "will not"], [/\bcan't\b|\bcannot\b/g, "can not"], [/n't\b/g, " not"], [/'m\b/g, " am"], [/'re\b/g, " are"], [/'ll\b/g, " will"], [/'ve\b/g, " have"], [/\blet's\b/g, "let us"]];
const NUM = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const digits = n => n > 999 || n[0] === "0" && n > 0 ? n : n < 20 ? NUM[+n] : n < 100 ? TENS[n / 10 | 0] + (n % 10 ? " " + NUM[n % 10] : "") : NUM[n / 100 | 0] + " hundred" + (n % 100 ? " and " + digits(String(n % 100)) : "");
// розпізнавання пише «$20», «7:00», «neighbors» — зводимо до одного вигляду
const SPELL = [[/\$(\d+)( (?:hundred|thousand|million|billion))?/g, "$1$2 dollars"], [/%/g, " percent"], [/(\d):00\b/g, "$1"], [/(\d),(?=\d{3}\b)/g, "$1"], [/ o'clock\b/g, ""], [/\ba (?=(hundred|thousand|million)\b)/g, "one "], [/\b(neighb|col|fav|flav|hum|behavi|hon|lab)our/g, "$1or"], [/\b(travel|cancel)l(ed|ing|er)/g, "$1$2"], [/\bgrey\b/g, "gray"], [/\bprogramme\b/g, "program"], [/\bcentre\b/g, "center"], [/\bok\b/g, "okay"], [/\bgonna\b/g, "going to"], [/\bwanna\b/g, "want to"]];
function plain(s) {
  s = s.toLowerCase().replace(/[’‘`]/g, "'");
  for (const [a, b] of [...SPELL, ...SHORT]) s = s.replace(a, b);
  return s.replace(/\b\d+\b/g, digits).replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
}
// he's = he is або he has, I'd = I would або I had: годиться будь-що з цього
function forms(s) {
  let out = [plain(s)];
  for (const [re, to] of [[/\b(he|she|it|that|what|where|who|how|when|there|here)'s\b/, ["is", "has"]], [/\b(i|you|he|she|we|they)'d\b/, ["would", "had"]]])
    for (let n = 0; n < 4 && out.some(x => re.test(x)); n++) out = out.flatMap(x => re.test(x) ? to.map(w => x.replace(re, "$1 " + w)) : [x]);
  return out;
}
function same(answer, ex) {
  const good = new Set([ex.en || ex.ok, ...(ex.alt || [])].flatMap(forms));
  return forms(answer).some(f => good.has(f));
}
// що з фрази прозвучало: слова з позначкою і частка почутих
function heard(target, said) {
  let best = null;
  for (const t of forms(target)) for (const s of forms(said)) {
    const a = t.split(" "), b = s.split(" "), m = a.length, n = b.length;
    const d = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
    const words = []; let i = 0, j = 0;
    while (i < m) { if (j < n && a[i] === b[j]) { words.push([a[i++], true]); j++; } else if (j < n && d[i][j + 1] >= d[i + 1][j]) j++; else words.push([a[i++], false]); }
    const share = d[0][0] / Math.max(m, n * 0.8);
    if (!best || share > best.share) best = { share, words };
  }
  return { ...best, ok: best.share >= 0.8 };
}

// що саме не так у написаному, крім головного місця речення (його пояснює ex.why)
const LOST = { a: "перед одним предметом чи людиною, «якимось», потрібне a", an: "перед одним предметом потрібне a, а якщо далі голосний звук — an", the: "воно каже «той самий, зрозуміло який»",
  am: "це «є» про себе, без нього речення не тримається", is: "це «є» про когось одного, без нього речення не тримається", are: "це «є» про кількох і про «ти», без нього речення не тримається",
  was: "це «був», без нього речення не тримається", were: "це «були», без нього речення не тримається", be: "це «бути», найпростіша форма для am, is, are",
  do: "помічник для питання або «не»", does: "помічник для питання або «не» про одного", did: "помічник для питання або «не» в минулому", not: "це саме «не»", to: "воно з'єднує слова, українською його не чути", will: "воно показує майбутнє", have: "без нього дія не складається", has: "без нього дія не складається" };
function near(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const r = [i]; for (let j = 1; j <= b.length; j++) r[j] = Math.min(row[j] + 1, r[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1])); row = r; }
  return row[b.length];
}
function slips(mine, right, gap) {
  const a = plain(mine).split(" ").filter(Boolean), b = plain(right).split(" "), main = plain(gap || "").split(" "), out = [], extra = a.slice(), lost = [];
  if (!a.length) return out;
  for (const w of b) { const i = extra.indexOf(w); if (i >= 0) extra.splice(i, 1); else lost.push(w); }
  if (!lost.length && !extra.length) return a.join() === b.join() ? out : ["Слова всі правильні, а порядок не той. Порівняй із правильним реченням."];
  for (const w of lost) {
    if (main.includes(w)) continue;
    const twin = LOST[w] ? -1 : extra.findIndex(x => near(x, w) <= (w.length < 4 ? 1 : 2));
    if (twin >= 0) { const x = extra.splice(twin, 1)[0]; out.push(w === x + "s" || w === x + "es" ? /^(wants|looks|lives|goes|opens|has|does|comes|calls|plays)$/.test(w) ? `Загубилась s: ${w}. Вона каже, що дію робить хтось один.` : `Загубилась s: ${w}, бо їх кілька. ${x} — це один.` : x === w + "s" || x === w + "es" ? `Зайва s на кінці: ${w}, а не ${x}.` : `Не ${x}, а ${w}.`); }
    else out.push(LOST[w] ? `Загубилось ${w}: ${LOST[w]}.` : `Нема слова ${w}.`);
  }
  if (!lost.length) out.push(`Зайве: ${extra.join(", ")}.`);
  return out.slice(0, 3);
}

// ---- тест
function grade(answers) {            // answers: [{level, topic, kind, ok, skip}]
  const by = {}, topics = {}, kinds = {};
  for (const a of answers) {
    if (a.skip) continue;             // мікрофона нема — питання не рахується
    for (const [box, k] of [[by, a.level], [topics, a.topic], [kinds, a.kind]]) { if (!k) continue; const x = box[k] = box[k] || { ok: 0, all: 0 }; x.all++; if (a.ok) x.ok++; }
  }
  let level = "A0";
  for (const l of LEVELS) { if (by[l] && by[l].ok / by[l].all >= 0.7) level = l; else break; }
  return { date: dayKey(), level, by, topics, kinds };
}
// у тесті 4 варіанти, тож чверть відповідей дає саме вгадування: 1 — знає, 0 — тицяв навмання
const knew = r => { const g = (r.kinds || {}).gap; return g && g.all ? Math.max(0, (g.ok / g.all - 0.25) / 0.75) : 1; };
const guess = (r, t) => { const own = r.topics[t.id], x = own || r.by[t.level]; return x ? x.ok / x.all * (own ? 0.6 : 0.5) * knew(r) : null; };
function applyTest(p, r) {
  p.test = r;
  for (const t of CONTENT.topics) {  // чого в тесті не було, оцінюємо за рівнем теми; що вже вчили, не чіпаємо
    const s = guess(r, t), old = p.topics[t.id];
    if (s !== null && (r.topics[t.id] || !old || !old.n)) p.topics[t.id] = { s, n: (old || {}).n || 0 };
  }
}

// ---- пам'ять: картка вертається за 1, 3, 7, 16, 35 днів; помилка — знову завтра
const STEPS = [1, 3, 7, 16, 35];
const midnight = (t, days = 0) => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + days); return d.getTime(); };      // через setDate, бо при переведенні годинника доба не 24 години
function answer(p, exId, ok, now = Date.now()) {
  const t = EX[exId].topic, top = p.topics[t] = p.topics[t] || { s: 0, n: 0 };
  top.s += ((ok ? 1 : 0) - top.s) * 0.12; top.n++;
  const c = p.cards[exId] = p.cards[exId] || { box: -1, due: 0, day: "" }, d = dayKey(new Date(now));
  if (!ok) { c.box = -1; c.due = midnight(now, 1); }
  else if (c.day !== d) { c.box = Math.min(c.box + 1, STEPS.length - 1); c.due = midnight(now, STEPS[c.box]); }
  c.day = d;
}
function streak(p, now = new Date()) {
  const d = new Date(now); let n = 0;
  if (!(p.days[dayKey(d)] || {}).done) d.setDate(d.getDate() - 1);
  while ((p.days[dayKey(d)] || {}).done) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// ---- урок
const strength = (p, id) => (p.topics[id] || { s: 0 }).s;
const rank = t => LEVELS.indexOf(t.level);
const nowLevel = p => { const x = courseState(p).find(c => c.state === "now"); return x ? LEVELS.indexOf(x.step.level) : LEVELS.length - 1; };
const reach = p => Math.max(nowLevel(p), LEVELS.indexOf((p.test || {}).level) + 1);       // не важче, ніж на сходинку вище свого рівня, а з нуля — лише A1
const novice = p => !!p.test && p.test.level === "A0" && nowLevel(p) === 0;               // починає з нуля: одна тема на урок, за порядком курсу
function weak(p) {                    // спершу найнижчий рівень, на якому є діри, далі найслабше
  return CONTENT.topics.filter(t => strength(p, t.id) < 0.75).sort((a, b) => rank(a) - rank(b) || strength(p, a.id) - strength(p, b.id));
}
// те саме речення йде від легкого до важкого: вибрати — скласти — почути — сказати — написати
function topicSteps(t, full, p) {
  const all = shuffle(t.ex.map(e => e.id)), ids = p ? all.sort((a, b) => !!p.cards[a] - !!p.cards[b]) : all;      // з нуля: спершу небачені речення, і ті самі проходять усі сходинки до перекладу
  const part = p ? full ? { gap: [0, 6], build: [0, 6], hear: [0, 3], say: [0, 3], type: [0, 6] } : { gap: [0, 3], build: [0, 3], type: [0, 3] } : full ? { gap: [0, 5], build: [3, 7], hear: [0, 3], say: [4, 7], echo: [7, 9], type: [0, 5] } : { gap: [0, 3], build: [3, 5], say: [5, 6], echo: [6, 7], type: [0, 3] };
  return [{ kind: "rule", topic: t.id }, ...Object.entries(part).flatMap(([kind, [a, b]]) => ids.slice(a, b).map(ex => ({ kind, ex })))];
}
function wordSteps(ids) { return [{ kind: "words", ids }, ...shuffle(ids).map(ex => ({ kind: "pick", ex })), ...shuffle(ids).slice(0, 4).map(ex => ({ kind: "type", ex }))]; }
const talkSteps = (t, open) => t.ex.map(e => e.me ? { kind: "say", ex: e.id, hide: !open, talk: t.id } : { kind: "line", line: e, talk: t.id });
const storySteps = s => [{ kind: "story", story: s.id }, ...s.qs.map(q => ({ kind: "ask", item: q, story: s.id }))];
function newWords(p, n) {
  const top = reach(p), left = CONTENT.words.flatMap(w => w.ex.filter(e => !p.cards[e.id]).map(e => ({ id: e.id, rank: rank(w) }))), near = left.filter(e => e.rank <= top);
  return (near.length ? near : left.filter(e => e.rank === top + 1)).slice(0, n).map(e => e.id);
}
// те, чого ще не було, далі — що було найдавніше
const oldest = (p, list, top = reach(p)) => list.filter(x => rank(x) <= top).sort((a, b) => ((p.seen || {})[a.id] || 0) - ((p.seen || {})[b.id] || 0) || rank(a) - rank(b))[0];
function reviewSteps(ids) {
  return ids.map((id, i) => ({ kind: EX[id].word ? ["type", "pick"][i % 2] : EX[id].talk ? "say" : ["type", "build", "type", "say", "type", "hear"][i % 6], hide: !!EX[id].talk, ex: id, review: true }));
}
const dueCards = (p, now) => Object.keys(p.cards).filter(k => EX[k] && p.cards[k].due <= now).sort((a, b) => p.cards[a].box - p.cards[b].box || p.cards[a].due - p.cards[b].due);
// переклад без варіантів фраз, які вже траплялись і зараз не в уроці
function knownSteps(p, n, skip) { return shuffle(Object.keys(p.cards).filter(k => EX[k] && !EX[k].word && !EX[k].talk && !skip.has(k))).slice(0, n).map(ex => ({ kind: "type", ex })); }
function lesson(p, short, now = Date.now()) {
  let main = weak(p).slice(0, 2);
  if (main.length < 2) main = main.concat(CONTENT.topics.filter(t => !main.includes(t)).sort((a, b) => strength(p, a.id) - strength(p, b.id)).slice(0, 2 - main.length));
  const fix = [...new Set(Object.values(p.exams || {}).filter(e => !e.pass).flatMap(e => e.weak))].filter(id => TOPIC[id]).map(id => TOPIC[id]);
  const cur = courseState(p).find(x => x.state === "now"), unit = cur ? cur.step.topics.map(id => TOPIC[id]).filter(t => strength(p, t.id) < 0.75).sort((a, b) => strength(p, a.id) - strength(p, b.id)) : [];
  const zero = novice(p), byCourse = t => CONTENT.topics.indexOf(t); if (zero) for (const l of [fix, unit]) l.sort((a, b) => byCourse(a) - byCourse(b));
  main = [...new Set([...fix, ...unit, ...(zero ? CONTENT.topics.filter(t => strength(p, t.id) < 0.75) : []), ...main])].slice(0, 2);      // спершу завалене на екзамені, далі поточний блок
  const words = newWords(p, short ? 4 : 6), steps = reviewSteps(shuffle(dueCards(p, now).slice(0, short ? 5 : 10)));
  if (words.length) steps.push(...wordSteps(words));
  steps.push(...topicSteps(main[0], !short, zero && p));
  if (zero && (p.topics.be || {}).n) steps.push(...flipSteps(short ? 3 : 5));      // питання навиворіт, поки не стане звичкою
  if (short) return steps;
  if (zero) steps.push(...knownSteps(p, 8, new Set(steps.map(s => s.ex)))); else steps.push(...topicSteps(main[1], false));
  const talk = Object.keys(p.days).length % 2 === 0, x = oldest(p, talk ? CONTENT.talks : CONTENT.stories);
  if (x) steps.push(...(talk ? talkSteps(x, zero) : storySteps(x)));
  const said = Object.fromEntries((p.free || []).map(f => [f.id, f.at])), q = CONTENT.free.filter(f => rank(f) <= reach(p)).sort((a, b) => (said[a.id] || 0) - (said[b.id] || 0))[0];
  if (q && !(zero && (p.lessons || 0) < 5)) steps.push({ kind: "free", item: q });
  return steps;
}
function saveFree(p, id, text, now = Date.now()) { p.free = [...(p.free || []), { id, text, at: now }].slice(-200); }

// ---- курс: блоки по 2–3 теми, після кожного екзамен, у кінці рівня — великий
const EXAM_PASS = 0.8;
const COURSE = LEVELS.flatMap(level => {
  const ts = CONTENT.topics.filter(t => t.level === level), n = Math.ceil(ts.length / 3), out = [];
  for (let i = 0, at = 0; i < n; i++) { const size = Math.ceil((ts.length - at) / (n - i)), part = ts.slice(at, at + size); at += size; out.push({ id: level + "-" + (i + 1), level, kind: "unit", name: part.map(t => t.name.split(":")[0]).join(" · "), topics: part.map(t => t.id) }); }
  return [...out, { id: level, level, kind: "level", name: "Екзамен " + level, topics: ts.map(t => t.id) }];
});
// блок закрито екзаменом або стартовим тестом: рівень підтверджено і в темах блоку там не було провалу
function closed(p, step) {
  const e = (p.exams || {})[step.id]; if (e) return e.pass;
  const r = p.test; return !!r && LEVELS.indexOf(step.level) <= LEVELS.indexOf(r.level) && step.topics.every(id => !r.topics[id] || r.topics[id].ok > 0);
}
function courseState(p) {
  let now = false;
  return COURSE.map(step => {
    const e = (p.exams || {})[step.id] || {}, done = closed(p, step), state = done ? "done" : now ? "later" : "now"; if (!done) now = true;
    const retake = !done && e.tries > 0 && (p.lessons || 0) <= e.lessons;
    return { step, state, ready: state === "now" && !retake, retake, best: e.best, tries: e.tries || 0 };      // першу спробу можна зробити будь-коли: знаєш — здавай і йди далі
  });
}
function examSteps(p, id) {
  const step = COURSE.find(c => c.id === id), big = step.kind === "level", out = [];
  for (const t of step.topics) {
    const ids = shuffle(TOPIC[t].ex.map(e => e.id)), kinds = big ? ["gap", "build", "hear", "gap"] : ["gap", "gap", "build", "build", "hear", "hear", "say"];
    kinds.forEach((kind, i) => out.push({ kind, ex: ids[i] }));
  }
  const words = shuffle(CONTENT.words.filter(w => w.level === step.level).flatMap(w => w.ex)), known = words.filter(w => p.cards[w.id]);
  [...known, ...words.filter(w => !p.cards[w.id])].slice(0, big ? 8 : 5).forEach(w => out.push({ kind: "pick", ex: w.id }));
  const mixed = shuffle(out);
  if (big) { const s = shuffle(CONTENT.stories.filter(x => x.level === step.level))[0]; mixed.push(...storySteps(s)); }
  return mixed;
}
function finishExam(p, id, results, now = Date.now()) {
  const real = results.filter(r => !r.skip && r.step.kind !== "story" && r.step.kind !== "rule"), share = real.length ? real.filter(r => r.ok).length / real.length : 0, by = {};
  for (const r of real) { if (!r.step.ex) continue; answer(p, r.step.ex, r.ok, now); const t = EX[r.step.ex].topic; if (TOPIC[t]) { const x = by[t] = by[t] || { ok: 0, all: 0 }; x.all++; if (r.ok) x.ok++; } }
  p.exams = p.exams || {};
  const old = p.exams[id] || { tries: 0, best: 0 }, pass = share >= EXAM_PASS, order = Object.keys(by).sort((a, b) => by[a].ok / by[a].all - by[b].ok / by[b].all);
  let weakest = order.filter(t => by[t].ok / by[t].all < EXAM_PASS); if (!pass && !weakest.length) weakest = order.slice(0, 1);
  p.exams[id] = { pass: pass || !!old.pass, best: Math.max(old.best, share), last: share, tries: old.tries + 1, lessons: p.lessons || 0, weak: pass ? [] : weakest, date: dayKey(new Date(now)) };
  if (!pass) for (const t of weakest) p.topics[t].s = Math.min(p.topics[t].s, 0.4);                       // завалене знову слабке
  return { pass, share, weak: weakest, first: !old.tries };
}

// збереження зі старішої версії: дописати, чого не було
function upgrade(p) {
  for (const [k, v] of Object.entries(blank())) if (p[k] === undefined) p[k] = v;
  if (p.test) for (const t of CONTENT.topics) { const s = guess(p.test, t), old = p.topics[t.id]; if (s !== null && (!old || !old.n)) p.topics[t.id] = { s, n: 0 }; }
}
