// Екрани й вправи. Логіка — core.js, кольори й шрифти — theme.css.
const app = document.getElementById("app");
let P = blank(), mic = { on: false, why: "" }, keys = null, screenNo = 0, listening = false;

function el(tag, props, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) { if (k.startsWith("on")) e[k] = v; else if (k === "cls") e.className = v; else if (typeof v === "boolean") e[k] = v; else e.setAttribute(k, v); }
  e.append(...kids.flat(Infinity).filter(k => k !== null && k !== undefined && k !== false)); return e;
}
function show(...kids) { screenNo++; keys = null; mute = null; stopVoice(); if (listening) { listening = false; hush(); } app.replaceChildren(...kids.filter(Boolean)); scrollTo(0, 0); }
const pct = x => Math.round(x * 100) + "%";
const plural = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? b : c;

// ---- збереження: на ноуті у файл, без нього — у пам'ять браузера
async function api(path, body) {
  const r = await fetch("api/" + path, body === undefined ? { cache: "no-store" } : { method: "POST", body: JSON.stringify(body) });
  if (!r.ok) throw new Error(r.status); return r.json();
}
let IPHONE = /iP(hone|ad|od)/.test(navigator.userAgent);
let HearNow = window.SpeechRecognition || window.webkitSpeechRecognition;      // розпізнавання самого телефона
let hush = () => api("listen/stop", {}).catch(() => {});
let failed = false, saving = null, dirty = false;
function save(as_is) {      // записи йдуть по черзі, щоб старіший не ліг поверх новішого
  if (!as_is) P.updated = Date.now();
  let kept = true; try { localStorage.setItem("progress", JSON.stringify(P)); } catch (e) { kept = false; }
  if (!server) { failed = !kept; return Promise.resolve(); }      // телефон: файла нема, прогрес живе в пам'яті браузера
  dirty = true; return saving = saving || (async () => { while (dirty) { dirty = false; try { await api("progress", P); failed = false; } catch (e) { failed = true; } } saving = null; })();
}
async function load() {
  let a = null, b = null;
  try { b = JSON.parse(localStorage.getItem("progress")); } catch (e) { /* нема або зіпсоване */ }
  if (!/^(127\.0\.0\.1|localhost)$/.test(location.hostname)) mic = HearNow ? { on: true, web: true } : { on: false, why: "Цей браузер не вміє слухати. На айфоні відкрий у Safari." };
  else try { a = await api("progress"); server = true; mic = await api("mic"); } catch (e) { if (!server) mic = HearNow ? { on: true, web: true } : { on: false, why: "Цей браузер не вміє слухати. На айфоні відкрий у Safari." }; else mic = { on: false, why: "Мікрофон не відповідає. Перезапусти програму." }; }
  if (!server) phone();
  P = [a, b].filter(x => x && x.v === 1).sort((x, y) => y.updated - x.updated)[0] || blank(); upgrade(P);
}

// телефон: сторінка живе в його пам'яті, нова версія тягнеться збоку й стає на місце, поки ти на головному
async function phone() {
  const sw = navigator.serviceWorker; if (!sw || !isSecureContext) { try { pack = (await fetch("voice/pack.json")).ok; } catch (e) { /* озвучених файлів поруч нема */ } return; }
  let had = !!sw.controller; sw.addEventListener("controllerchange", () => { if (had && app.querySelector(".page.home")) location.reload(); had = true; });
  try { await sw.register("sw.js"); await sw.ready; } catch (e) { /* без пам'яті, лише з мережею */ }
  try { const r = await fetch("voice/pack.json"); pack = r.ok; if (pack) phrases = (await r.json()).list || []; } catch (e) { /* голосу поки нема */ }
  keepVoice();
}
// телефон: голос усіх уроків викачується наперед, щоб звучав і без інтернету
let phrases = [], kept = 0;
async function keepVoice() {
  if (!phrases.length || !window.caches) return;
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  const box = await caches.open("voice-1"), have = new Set((await box.keys()).map(r => r.url)), all = phrases.map(id => new URL("voice/" + id + ".mp3", location.href).href), need = all.filter(u => !have.has(u)); let fails = 0;
  const tell = () => { kept = all.length - need.length - busy; const e = document.getElementById("kept"); if (e) e.textContent = keptText(); }; let busy = 0;
  const work = async () => { while (need.length && fails < 5) { const u = need.shift(); busy++; try { const r = await fetch(u); if (!r.ok) throw new Error(r.status); await box.put(u, r); fails = 0; } catch (e) { fails++; need.push(u); } busy--; tell(); } };
  tell(); await Promise.all([work(), work(), work(), work()]); tell();
}
const keptText = () => kept < phrases.length ? "Голос для роботи без інтернету: " + pct(kept / phrases.length) + ". Не закривай, поки не буде 100%" : "Голос для роботи без інтернету завантажено";
addEventListener("online", () => { if (kept < phrases.length) keepVoice(); });

// обмін з іншими пристроями: на старті, після уроку й коли програму сховали
const share = () => window.Sync && Sync.conf ? Sync.now(() => P, p => { P = p; upgrade(P); save(true); }) : Promise.resolve(false);
addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") share(); else if (app.querySelector(".page.home")) share().then(ok => ok && app.querySelector(".page.home") && home()); });

// ---- голос
let voice = null;
const pick = () => { const v = speechSynthesis.getVoices().filter(x => x.lang.replace("_", "-").startsWith("en")); voice = v.find(x => /natural|samantha|aria|jenny/i.test(x.name)) || v.find(x => x.lang === "en-US") || v[0] || null; };
if (window.speechSynthesis) { pick(); speechSynthesis.onvoiceschanged = pick; }
// server — голос рахує програма на ноуті; pack — фрази озвучено наперед і лежать поруч файлами (айфон); mute — що робити, коли голосу нема зовсім
let server = false, pack = false, mute = null, turn = 0;
const player = new Audio();      // один на всю програму: айфон дозволяє звук саме тому програвачу, який уперше ввімкнули дотиком
const silent = () => !server && !pack && (!window.speechSynthesis || !voice);
function voiceId(text) {      // ім'я файлу фрази; так само рахує tools/pack_voice.py
  let a = 0xdeadbeef, b = 0x41c6ce57; for (const c of text.split(/\s+/).join(" ").trim()) { const k = c.codePointAt(0); a = Math.imul(a ^ k, 2654435761); b = Math.imul(b ^ k, 1597334677); }
  return (a >>> 0).toString(16).padStart(8, "0") + (b >>> 0).toString(16).padStart(8, "0");
}
function stopVoice() { turn++; player.pause(); document.body.classList.remove("voicing"); if (window.speechSynthesis) speechSynthesis.cancel(); }
function speak(text, slow) {
  stopVoice(); if (!server && !pack) return speakHere(text, slow);
  const me = turn, ready = () => { if (turn === me) document.body.classList.remove("voicing"); }, fail = () => { if (turn !== me) return; stopVoice(); speakHere(text, slow); };
  player.onplaying = ready; player.onerror = fail;
  player.src = server ? "api/voice?text=" + encodeURIComponent(text) + (slow ? "&slow=1" : "") : "voice/" + voiceId(text) + ".mp3";
  player.playbackRate = !server && slow ? 0.75 : 1;
  setTimeout(() => turn === me && player.readyState < 3 && document.body.classList.add("voicing"), 400);
  player.play().catch(e => { if (e.name === "NotSupportedError") fail(); else ready(); });
}
function speakHere(text, slow) {      // запасний голос самого браузера
  if (!window.speechSynthesis || !voice) return void (mute && mute());
  const u = new SpeechSynthesisUtterance(text); u.lang = "en-US"; u.voice = voice; u.rate = slow ? 0.6 : 0.95; speechSynthesis.speak(u);
}

// ---- олівець: що закреслити, що дописати
const pair = (w, r) => [el("del", {}, w), " ", el("ins", {}, r)];
const over = (w, r) => el("span", { cls: "fix", "data-r": r }, el("del", {}, w), el("ins", {}, r));
const holed = ex => ex.q || ex.en.replace(new RegExp("(?<![\\w'])" + ex.gap + "(?![\\w'])"), "___");
// порівнює написане чи сказане з правильним: зайве закреслює, пропущене дописує
function fixed(mine, right) {
  const cut = (text, other) => { const o = " " + plain(other) + " "; return text.split(/\s+/).filter(Boolean).map(w => { const f = forms(w); return { w, p: (f.find(x => o.includes(" " + x + " ")) || f[0]).split(" ").filter(x => x && x !== "o'clock") }; }); };
  const A = cut(mine, right), B = cut(right, mine), a = A.flatMap((t, i) => t.p.map(p => [p, i])), b = B.flatMap((t, i) => t.p.map(p => [p, i])), m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) d[i][j] = a[i][0] === b[j][0] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  const badA = new Set(), badB = new Set(), path = []; let i = 0, j = 0;
  while (i < m || j < n) {
    if (i < m && j < n && a[i][0] === b[j][0]) { path.push([a[i++][1], b[j++][1]]); }
    else if (i < m && (j >= n || d[i + 1][j] >= d[i][j + 1])) { badA.add(a[i][1]); path.push([a[i++][1], null]); }
    else { badB.add(b[j][1]); path.push([null, b[j++][1]]); }
  }
  for (let more = true; more;) { more = false; for (const [x, y] of path) if (x !== null && y !== null && badA.has(x) !== badB.has(y)) { badA.add(x); badB.add(y); more = true; } }      // I'm / I was: міняємо ціле слово, а не пів
  const out = [], wasA = new Set(), wasB = new Set();
  for (const [x, y] of path) {
    if (x !== null && !wasA.has(x)) { wasA.add(x); out.push(badA.has(x) ? el("del", {}, A[x].w) : A[x].w, " "); for (let k = x + 1; k < A.length && !A[k].p.length; k++) out.push(A[k].w, " "); }
    if (y !== null && badB.has(y) && !wasB.has(y)) { wasB.add(y); out.push(el("ins", {}, B[y].w), " "); }
  }
  return out;
}

// ---- спільні шматки сторінок
const svg = (d, size) => { const s = document.createElement("span"); s.style.display = "contents"; s.innerHTML = `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`; return s.firstChild; };
const page = (cls, text, margin) => el("div", { cls: "page " + cls + (margin ? "" : " wide") }, el("div", { cls: "text" }, text), margin && el("aside", { cls: "margin" }, margin));
const btn = (cls, text, onclick) => el("button", { cls, onclick }, text);
const exit = go => el("div", { cls: "top x" }, el("button", { cls: "close", "aria-label": "Вийти", title: "Вийти", onclick: go }, svg('<path d="M6 6l12 12M18 6L6 18"/>', 24)));
const prog = x => { const p = el("div", { cls: "prog" }); p.style.setProperty("--v", pct(x)); return p; };
const row = (name, x, low) => { const i = el("i"); i.style.setProperty("--v", pct(x)); return el("li", { cls: low ? "low" : "" }, name, i, el("b", {}, pct(x))); };
const title = (text, cls = "") => el("h1", { cls: cls + (text.length > 34 ? " long" : "") }, text);
const nav = cur => el("div", { cls: "top" }, el("span", { cls: "date" }, (x => x[0].toUpperCase() + x.slice(1))(new Date().toLocaleDateString("uk-UA", { weekday: "long", day: "numeric", month: "long" }))),
  el("nav", { cls: "nav" }, [["Головна", home], ["Курс", course], ["Вільно", freeHome], ["Тренування", practice], ["Статистика", stats]].map(([t, go]) => btn(t === cur ? "cur" : "", t, go))));
const daysWord = n => plural(n, "день", "дні", "днів") + " поспіль";
function run7() {      // число серії й календар місяця з закресленими днями
  const now = new Date(), y = now.getFullYear(), m = now.getMonth(), d = now.getDate(), lead = (new Date(y, m, 1).getDay() + 6) % 7, last = new Date(y, m + 1, 0).getDate(), week = Math.floor((lead + d - 1) / 7), n = streak(P);
  const cells = Array.from({ length: Math.ceil((lead + last) / 7) * 7 }, (_, i) => { const k = i - lead + 1, ok = k > 0 && k <= last; return el("span", { cls: (Math.floor(i / 7) === week ? "wk" : "") + (ok && (P.days[dayKey(new Date(y, m, k))] || {}).done ? " done" : "") + (k === d ? " now" : "") }, ok ? String(k) : ""); });
  return el("section", { cls: "block" }, el("div", { cls: "run" }, el("b", {}, String(n)), el("span", {}, daysWord(n))), el("div", { cls: "cal", "aria-hidden": "true" }, ["пн", "вт", "ср", "чт", "пт", "сб", "нд"].map(x => el("span", { cls: "wd" }, x)), cells));
}
const sampleOf = t => t.ex.find(e => e.gap && e.wrong && e.wrong.length && holed(e).split("___").length === 2);

// ---- головний
const topicRow = t => el("button", { cls: "topic", onclick: () => run(topicSteps(t, true)) }, el("span", { cls: "dim" }, t.level), el("span", {}, t.name), el("span", { cls: "dim" }, pct(strength(P, t.id))));
const num = (v, text) => el("div", {}, el("b", {}, String(v)), el("span", {}, text));
const weakRow = t => { const e = sampleOf(t), q = e && holed(e).split("___"); return el("li", {}, el("button", { onclick: () => run(topicSteps(t, true)) }, el("span", {}, t.name), P.test && el("span", {}, pct(strength(P, t.id))), e && el("small", { lang: "en" }, q[0], pair(e.wrong[0], e.gap), q[1]))); };
function plan(steps) {
  const n = {}; for (const s of steps) { const k = s.review ? "Повторення" : s.kind === "free" ? "Своїми словами" : s.talk ? "Діалог" : s.story ? "Текст" : s.kind === "words" || s.ex && EX[s.ex].word ? "Слова" : "Правила й вправи"; n[k] = (n[k] || 0) + 1; }
  return el("ul", { cls: "toc" }, Object.entries(n).map(([k, v]) => el("li", {}, k, el("span", {}, String(v)))));
}
function home() {
  const today = (P.days[dayKey()] || {}).done, w = weak(P), cur = P.test && courseState(P).find(x => x.state === "now"), list = (P.test && w.length ? w : CONTENT.topics).slice(0, 3);
  let lead, start;
  if (!P.test) {
    lead = [title("Спершу глянемо, що ти знаєш"), el("p", { cls: "then" }, CONTENT.test.length + " питань, хвилин десять. Не знаєш — так і тисни, вгадувати нема сенсу: з цього складаються уроки.")];
    start = el("div", { cls: "row" }, btn("main", "Почати тест", test), btn("side", "Вільний режим", freeHome));
  } else {
    const steps = lesson(P), ts = steps.filter(s => s.kind === "rule").map(s => TOPIC[s.topic]), e = sampleOf(ts[0]), q = e && holed(e).split("___");
    lead = [el("p", { cls: "dim" }, today ? "На сьогодні все, день зараховано. Далі буде" : cur && cur.retake ? "Урок по помилках з екзамену" : "Сьогодні"), title(ts[0].name), ts[1] && el("p", { cls: "then" }, "А потім " + ts[1].name), e && el("p", { cls: "sample", lang: "en" }, q[0], over(e.wrong[0], e.gap), q[1])];
    start = el("div", {}, el("div", { cls: "row" }, btn("main", today ? "Ще один урок" : "Урок на сьогодні", () => run(steps, true)), btn("side", "Вільний режим", freeHome), btn("side", "Короткий урок", () => run(lesson(P, true), true)), cur && cur.ready && btn("side", "Екзамен", () => examIntro(cur.step.id))), plan(steps));
  }
  show(page("home", [nav("Головна"), el("section", { cls: "lead" }, lead), failed && el("p", { cls: "err" }, server ? "Прогрес не зберігся у файл. Перезапусти програму." : "Прогрес не зберігся: у телефоні нема місця."), start], [
    el("div", { cls: "top" }, "Англійська"), run7(),
    P.test && el("section", { cls: "block" }, el("h2", {}, "Рівень за тестом"), el("div", { cls: "lvl" }, el("b", {}, P.test.level), btn("link", "Пройти ще раз", test))),
    el("section", { cls: "block weak" }, el("h2", {}, P.test ? w.length ? "Слабкі місця" : "Усі теми міцні" : "Теми"), el("ul", {}, list.map(weakRow)))]));
}
function practice() {
  const wrong = Object.keys(P.cards).filter(k => EX[k] && P.cards[k].box < 0), item = (t, go, side) => el("button", { cls: "topic", onclick: go }, el("span", { cls: "dim" }, t.level), el("span", {}, t.name), el("span", { cls: "dim" }, side));
  const known = w => pct(w.ex.filter(e => (P.cards[e.id] || { box: -1 }).box >= 0).length / w.ex.length), was = x => (P.seen || {})[x.id] ? "було" : "";
  const col = (name, ...kids) => el("section", {}, el("h2", {}, name), ...kids);
  show(page("", [nav("Тренування"), wrong.length ? el("div", { cls: "row", style: "margin-top:24px" }, btn("main", "Мої помилки: " + wrong.length, () => run(reviewSteps(shuffle(wrong).slice(0, 20))))) : null,
    el("div", { cls: "cols" }, col("Теми", CONTENT.topics.map(topicRow)), col("Слова", CONTENT.words.map(w => item(w, () => run(wordSteps(shuffle(w.ex.map(e => e.id)).sort((a, b) => (P.cards[a] || { box: -2 }).box - (P.cards[b] || { box: -2 }).box).slice(0, 8))), known(w)))),
      el("div", { cls: "stack" }, col("Діалоги", CONTENT.talks.map(t => item(t, () => run(talkSteps(t)), was(t)))), col("Тексти", CONTENT.stories.map(s => item(s, () => run(storySteps(s)), was(s))))))]));
}
function stats() {
  const ds = Object.values(P.days), sum = k => ds.reduce((s, d) => s + (d[k] || 0), 0), cards = Object.keys(P.cards).filter(k => EX[k]), start = new Date(); start.setDate(start.getDate() - (start.getDay() + 6) % 7 - 35);
  const cells = Array.from({ length: 42 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); const x = P.days[dayKey(d)] || {}; return el("div", { cls: "day" + (x.done ? " done" : "") + (dayKey(d) === dayKey() ? " now" : ""), title: x.done ? x.min + " хв, правильно " + (x.all ? Math.round(x.ok / x.all * 100) : 0) + "%" : "" }, String(d.getDate())); });
  const n = streak(P), all = CONTENT.words.reduce((s, w) => s + w.ex.length, 0), words = cards.filter(k => EX[k].word && P.cards[k].box >= 1).length, les = sum("done"), min = sum("min");
  show(page("", [nav("Статистика"), el("div", { cls: "stat" },
    el("div", { cls: "nums" }, num(n, daysWord(n)), num(les, plural(les, "урок", "уроки", "уроків")), num(min, plural(min, "хвилина", "хвилини", "хвилин")), num(sum("all") ? pct(sum("ok") / sum("all")) : "—", "правильно з першого разу"),
      num(words, plural(words, "слово засвоєно", "слова засвоєно", "слів засвоєно") + " із " + all), num(cards.filter(k => !EX[k].word && P.cards[k].box >= 1).length, "речень засвоєно")),
    el("div", { cls: "cal" }, ["пн", "вт", "ср", "чт", "пт", "сб", "нд"].map(x => el("div", { cls: "wd" }, x)), cells)), window.Sync && el("div", { cls: "row" }, btn("link", Sync.conf ? "Спільний прогрес: " + (Sync.error || (Sync.last ? "оновлено о " + clock(Sync.last) : "ще не оновлювався")) : "Спільний прогрес з іншим пристроєм", devices)), phrases.length ? el("p", { cls: "dim", id: "kept" }, keptText()) : null]));
}
const clock = t => new Date(t).toLocaleTimeString("uk-UA", { hour: "2-digit", minute: "2-digit" });
function devices() {
  const c = Sync.conf || {}, field = (name, value, type) => { const i = el("input", { type, value: value || "", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": name, placeholder: name }); return i; };
  const repo = field("ім'я/сховище", c.repo, "text"), key = field("Ключ", c.key, "password"), info = el("p", { cls: "dim" }, Sync.error ? "Не вийшло: " + Sync.error : Sync.last ? "Востаннє о " + clock(Sync.last) : "Прогрес зіллється: нічого не затреться ні тут, ні там."), go = btn("main", Sync.conf ? "Оновити зараз" : "Підключити", async () => {
    if (!/^[\w.-]+\/[\w.-]+$/.test(repo.value.trim()) || !key.value.trim()) { info.textContent = "Впиши сховище й ключ."; return; }
    if (voiceId(repo.value.toLowerCase().split("/")[1].trim()) === "3b97a6131a71a47f") { info.textContent = "Це сховище не можна: ключ із телефона відкрив би все, що в ньому. Зроби окреме."; return; }
    go.disabled = true; info.textContent = "Зливаю…"; Sync.conf = { repo: repo.value.trim(), key: key.value.trim() }; await share(); if (info.isConnected) devices();
  });
  show(page("", [nav("Статистика"), el("section", { cls: "lead" }, title("Спільний прогрес"), el("p", { cls: "uk" }, "Займаєшся на одному пристрої, продовжуєш на іншому."), el("p", { cls: "dim", style: "margin-top:16px;max-width:34em" }, "Сховище має бути окреме, закрите й порожнє, а ключ — лише до нього і зі строком дії. Ключ лежить на цьому пристрої.")), el("div", { cls: "form" }, repo, key)], [el("div", { cls: "top" }, "Англійська"),
    el("div", { cls: "note" }, el("div", { cls: "mid" }, info), el("div", { cls: "foot" }, Sync.conf && btn("link", "Вимкнути тут", () => { Sync.conf = null; devices(); }), go))]));
}

// ---- курс і екзамени
const topicList = ids => el("ul", { cls: "marks" }, ids.map(id => el("li", {}, el("span", {}, TOPIC[id].name), el("span", {}, pct(strength(P, id))))));
const sound = () => svg('<path d="M4 10v4h3.5L12 18V6L7.5 10zM15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10"/>', 24);
const tick = () => svg('<path d="M5 13l4 5L20 6"/>', 20);
const examName = s => s.kind === "level" ? s.name : "Екзамен: " + s.name;
function course() {
  const st = courseState(P), cur = st.find(x => x.state === "now");
  const line = x => el("div", { cls: "step " + (x.state === "now" ? "cur" : x.state) + (x.step.kind === "level" ? " big" : "") }, x.state === "done" ? tick() : el("span"), el("span", {}, x.step.name), el("small", {}, x.state === "done" ? x.best === undefined ? "за тестом" : pct(x.best) : x.state === "now" ? x.tries ? "було " + pct(x.best) : "зараз" : ""));
  const side = !P.test ? [el("p", {}, "Курс підлаштується під тебе після тесту."), btn("main", "Почати тест", test)] : !cur ? [el("p", { cls: "verdict" }, "Курс пройдено"), btn("main", "Урок на повторення", () => run(lesson(P), true))] : null;
  show(page("courses", [nav("Курс"), el("div", { cls: "course" }, LEVELS.map(l => el("section", {}, el("h2", {}, l), st.filter(x => x.step.level === l).map(line))))], [el("div", { cls: "top" }, "Англійська"),
    el("div", { cls: "note" }, side ? [el("div", { cls: "mid" }, side[0]), el("div", { cls: "foot" }, side[1])] : [
      el("div", { cls: "mid" }, el("h2", {}, "Зараз"), el("p", { cls: "right" }, cur.step.name), cur.step.kind === "unit" && topicList(cur.step.topics), el("p", { cls: "dim" }, cur.retake ? "Екзамен не здано. Спершу урок по помилках, тоді ще раз." : "Знаєш це — здавай екзамен одразу й іди далі.")),
      el("div", { cls: "foot" }, btn("main", cur.retake ? "Урок по помилках" : "Урок", () => run(lesson(P), true)), cur.ready && btn("side", "Екзамен", () => examIntro(cur.step.id)))])]));
}
function examIntro(id) {
  const step = COURSE.find(c => c.id === id), steps = examSteps(P, id), n = steps.filter(s => s.kind !== "story").length;
  show(page("", [el("div", { cls: "top" }, "Екзамен"), el("section", { cls: "lead" }, title(step.name.replace(/ · /g, "\u00a0· ")), el("p", { cls: "uk" }, n + " " + plural(n, "питання", "питання", "питань") + ". Щоб здати, треба " + pct(EXAM_PASS) + " правильних."))], [exit(course),
    el("div", { cls: "note" }, el("div", { cls: "mid" }, el("p", {}, "Без підказок і других спроб. Правильну відповідь покаже після кожного питання."), el("p", { cls: "dim" }, "Вийдеш посеред екзамену — спроба не рахується.")), el("div", { cls: "foot" }, btn("main", "Почати екзамен", () => exam(id, steps))))]));
}
function exam(id, steps) {
  const got = [], go = i => i === steps.length ? finish() : task(steps[i], i, steps.length, r => { got.push({ step: steps[i], ...(r || { skip: true }) }); go(i + 1); }, "exam");
  const finish = async () => { const r = finishExam(P, id, got); await save(); share(); examResult(id, r); };
  go(0);
}
function examResult(id, r) {
  const step = COURSE.find(c => c.id === id);
  show(page("", [el("div", { cls: "top" }, examName(step)), el("section", { cls: "head" }, el("div", { cls: "huge" + (r.pass ? " pass" : "") }, pct(r.share)), el("p", {}, r.pass ? r.first ? "Здав з першого разу" : "Здав" : "Не здав. Треба " + pct(EXAM_PASS) + ", потренуй помилки й пробуй ще")),
    r.weak.length ? el("section", {}, el("h2", {}, r.pass ? "Здав, але тут ще хитко" : "Де посипалось"), el("ul", { cls: "bars two" }, r.weak.map(t => el("li", {}, TOPIC[t].name)))) : null], [exit(home),
    el("div", { cls: "note" }, el("div", { cls: "mid" }, el("p", {}, r.pass ? "Блок закрито, наступний відкрито." : "Після уроку по помилках екзамен відкриється знову.")), el("div", { cls: "foot" }, r.pass ? btn("main", "Далі", course) : btn("main", "Урок по помилках", () => run(lesson(P), true)), btn("link", "На головну", home)))]));
}
function askExit(strict) {
  const d = el("dialog", { onclose: () => d.remove() }, el("h1", {}, strict ? "Вийти з екзамену?" : "Вийти з тесту?"), el("p", {}, strict ? "Ця спроба не зарахується, відповіді пропадуть." : "Відповіді пропадуть, тест почнеться спочатку."), el("div", { cls: "row" }, btn("main", "Лишитись", () => bye()), btn("side", "Вийти", () => { bye(); (strict ? course : home)(); })));
  const bye = () => { d.close(); d.remove(); };
  document.body.append(d); d.showModal();
}

// ---- одна вправа. done({ok, skip}) викликається після «Далі». exam: "test" — стартовий тест, "exam" — екзамен без підказок
function task(step, pos, all, done, exam, free) {
  const strict = exam === "exam", ex = step.ex ? EX[step.ex] : step.item, t = TOPIC[step.topic], lead = el("section", { cls: "lead" }), low = el("div", { cls: "low" }), note = el("div", { cls: "note", "aria-live": "polite" });
  show(page("task", [free ? el("div", { cls: "top tally" }, el("span", {}, "Зроблено ", el("b", {}, String(free.all))), el("span", {}, "Правильно ", el("b", {}, free.all ? pct(free.ok / free.all) : "—")), el("span", {}, "Поспіль ", el("b", {}, String(free.row)))) : el("div", { cls: "top" }, el("span", {}, (pos + 1) + " із " + all), prog(pos / all)), lead, low], [exit(exam ? () => askExit(strict) : () => { home(); share(); }), note]));
  const me = screenNo, answered = done; let finished = false, typed = "", spoil = () => {}, gone = false;
  done = r => { if (gone) return; gone = true; answered(r); };      // подвійний клік по «Далі» не має зарахувати урок двічі
  const auto = (text, ms) => setTimeout(() => me === screenNo && !finished && !listening && speak(text), ms);
  const noVoice = () => { if (finished) return; side(null); end(false, el("p", { cls: "err" }, "Нема англійського голосу."), true); };
  const label = text => lead.append(el("p", { cls: "dim" }, (step.review ? "Повторення. " : "") + text));
  const big = (text, ...kids) => { const q = el("p", { cls: "q" + (text.length > 110 ? " s" : text.length > 42 ? " m" : "") }, ...(kids.length ? kids : [text])); lead.append(q); return q; };
  const side = (mid, ...foot) => note.replaceChildren(el("div", { cls: "mid" }, mid), el("div", { cls: "foot" }, foot));
  // пояснення після кожної помилки, хоч десятої; у тесті — завжди. Вимова й слух — не про правило
  function reason(ok, skip, right) {
    if (skip) return []; const own = ex.topic && TOPIC[ex.topic], ear = ["say", "echo", "hear"].includes(step.kind); if (!ex.id || !own) return [ex.why && el("p", { cls: "why" }, ex.why)]; if (ok || ear) return [];
    return [...(typed ? slips(typed, right, ex.gap) : []).map(x => el("p", { cls: "why own" }, x)), ex.why && el("p", { cls: "why" }, ex.why), !strict && el("details", {}, el("summary", { cls: "link" }, "Нагадати правило"), own.rule.map(x => el("p", { cls: "why" }, x)))];
  }
  function end(ok, extra, skip) {
    if (finished) return; finished = true;
    if (listening) { listening = false; hush(); }
    const right = ex.en || (ex.q && ex.q.includes("___") ? ex.q.split("___").length === 3 ? ex.ok.split(" … ").reduce((s, x) => s.replace("___", x), ex.q) : ex.q.replace("___", ex.ok) : ex.ok), r = { ok, skip };
    spoil(ok, right);
    const b = btn("main", "Далі", () => done(r)), whole = !skip && (!ok || step.kind !== "gap" && step.kind !== "ask");
    side([skip ? el("p", { cls: "dim" }, "Пропущено, на результат не впливає") : el("p", { cls: "verdict" + (ok ? "" : " no") }, ok ? "Правильно" : "Неправильно"), whole && el("button", { cls: "right voiced", lang: "en", title: "Послухати", "aria-label": "Послухати: " + right, onclick: () => speak(right) }, el("span", {}, right), sound()), whole && (ex.word || step.kind === "hear" || step.kind === "echo") && ex.uk && el("p", { cls: "dim" }, ex.uk), extra, ...reason(ok, skip, right)],
      !skip && !whole && btn("link", "Послухати", () => speak(right)), !ok && !skip && !strict && step.kind === "type" && btn("link", "Мій варіант теж правильний", () => { P.mine = [...(P.mine || []), { id: step.ex || ex.id, text: typed, at: Date.now() }].slice(-200); done({ ok: true }); }), b);
    b.focus({ preventScroll: innerWidth > 860 }); keys = null; if (!ok && !skip && !strict && ex.word) speak(right);      // схибив на слові — одразу почуй, як воно звучить
  }
  const dunno = () => exam && btn("link", "Не знаю", () => { low.querySelectorAll("button,input").forEach(x => x.disabled = true); end(false); });
  // мікрофон: натиснув — говориш, натиснув ще раз — onText(почуте)
  function recorder(info, onText, near) {
    const b = el("button", { cls: "mic", "aria-label": "Говорити" }, svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', 36));
    const off = () => { listening = false; b.classList.remove("on"); b.setAttribute("aria-label", "Говорити"); };
    if (!mic.on) { info.textContent = mic.why; b.disabled = true; return b; }
    if (mic.web) { b.onclick = () => webEar(b, info, off, onText, near); return b; }
    b.onclick = async () => {
      stopVoice(); b.disabled = true;
      try {
        if (!listening) { await api("listen/start", {}); if (me !== screenNo || finished) return void api("listen/stop", {}).catch(() => {}); listening = true; b.classList.add("on"); b.setAttribute("aria-label", "Готово"); info.textContent = "Слухаю. Натисни, коли договориш"; b.disabled = false; return; }
        off(); info.textContent = "Розбираю, що почув… Перший раз довше.";
        const r = await api("listen/stop", { text: true }); if (me !== screenNo || finished) return;
        if (r.error) throw new Error(r.error);
        b.disabled = false; if (!r.text) { info.textContent = "Нічого не почув. Скажи ще раз."; return; }
        onText(r.text);
      } catch (e) { off(); b.disabled = false; info.textContent = "Мікрофон не спрацював: " + e.message; }
    };
    return b;
  }
  // на телефоні слухає сам телефон: натиснув — говориш, замовк або натиснув ще раз — готово
  const EAR = { "not-allowed": "Нема доступу до мікрофона. Дозволь його в налаштуваннях телефона", "service-not-allowed": "Увімкни диктування: Параметри → Загальні → Клавіатура → Диктування", "audio-capture": "Мікрофон зайнятий іншою програмою", network: "Для розпізнавання потрібен інтернет", "no-speech": "Нічого не почув. Скажи ще раз.", aborted: "Айфон обірвав запис. Спробуй ще раз або скажи через клавіатуру" };
  function byKeys(onText) {      // запасний шлях: диктування клавіатури телефона
    if (low.querySelector("input")) return;
    const i = el("input", { type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", lang: "en", "aria-label": "Скажи через клавіатуру", placeholder: "Мікрофон на клавіатурі" }), go = () => { const t = i.value.trim(); if (t && !finished) { i.value = ""; onText(t); if (!finished && !i.isConnected) byKeys(onText); } };
    i.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); go(); } };
    low.append(el("div", { cls: "keys" }, el("p", { cls: "dim" }, "Торкнись рядка, перемкни клавіатуру на англійську, натисни на ній мікрофон і скажи."), i, btn("side", "Готово", go)));
  }
  // Айфон: якщо запис обірвати командою, наступні спроби глухнуть (помилка Safari). Тому там чекаємо, поки він закінчить сам,
  // а перед записом пускаємо коротку беззвучну фразу. Обриваємо лише тоді, коли сам не закінчив.
  const wake = go => {
    if (!IPHONE || !window.speechSynthesis) return go();
    let gone = false; const once = () => { if (!gone) { gone = true; go(); } }, u = new SpeechSynthesisUtterance("a"); u.volume = 0; u.rate = 2; u.lang = "en-US"; u.onend = u.onerror = once;
    try { speechSynthesis.speak(u); } catch (e) { return once(); } setTimeout(once, 900);
  };
  // з кількох варіантів почутого береться найближчий до потрібного; без потрібного — перший
  function pickHeard(results, near) {
    let text = ""; for (const r of results) { const all = Array.from(r, x => (text + " " + x.transcript).replace(/\s+/g, " ").trim()); let best = all[0]; if (near) for (const t of all) if (near(t) > near(best)) best = t; text = best; }
    return text;
  }
  function webEar(b, info, off, onText, near) {
    if (listening) return b.stopEar();
    stopVoice(); let text = "", fail = "", over = false, begun = false, asked = false, quiet, deaf; const ear = new HearNow(); ear.lang = "en-US"; ear.continuous = !IPHONE; ear.interimResults = true; ear.maxAlternatives = 5;
    const clear = () => [quiet, deaf, slow].forEach(clearTimeout), gone = () => me !== screenNo || finished;
    const finish = () => {
      if (over) return; over = true; clear(); if (gone()) return;
      off(); b.classList.remove("wait"); b.disabled = false; if (text) return onText(text);
      info.textContent = EAR[fail] || (fail ? "Мікрофон не спрацював: " + fail : EAR["no-speech"]); if (IPHONE || (fail && fail !== "no-speech")) byKeys(onText);
    };
    const cut = () => { try { ear.stop(); } catch (e) { /* уже зупинився */ } setTimeout(finish, 1500); };
    const stop = () => { if (asked) return; asked = true; b.disabled = true; info.textContent = "Розбираю…"; clearTimeout(quiet); if (IPHONE && begun) quiet = setTimeout(cut, 3000); else cut(); };
    const slow = setTimeout(() => { if (!begun) { fail = fail || "телефон не відповів, спробуй ще раз"; try { ear.abort(); } catch (e) { /* не почався */ } finish(); } }, 30000);      // спершу людина читає вікно з дозволом, тож не поспішаємо
    // «Говори» лише тоді, коли мікрофон справді ввімкнувся, інакше губиться початок фрази
    const ready = () => { if (begun || over || gone()) return; begun = true; b.classList.remove("wait"); b.classList.add("on"); info.textContent = "Говори! Договориш — просто замовкни"; deaf = setTimeout(() => { fail = "no-speech"; cut(); }, 12000); };
    ear.onaudiostart = ready; ear.onstart = () => setTimeout(ready, 500);
    ear.onresult = e => { ready(); clearTimeout(deaf); text = pickHeard(e.results, near); if (asked) return; clearTimeout(quiet); quiet = setTimeout(IPHONE ? cut : stop, IPHONE ? 5000 : 2500); };
    ear.onerror = e => { fail = e.error; }; ear.onend = finish;
    hush = () => { over = true; clear(); try { ear.abort(); } catch (e) { /* уже зупинився */ } }; b.stopEar = stop;
    listening = true; b.classList.add("wait"); b.setAttribute("aria-label", "Готово"); info.textContent = "Секунду, вмикаю мікрофон…";
    wake(() => { if (over || gone()) return; if (asked) return finish(); try { ear.start(); } catch (e) { fail = e.message; finish(); } });
  }
  const heardBox = (...kids) => low.replaceChildren(el("div", { cls: "answer", lang: "en" }, el("h2", { lang: "uk" }, "Почуто"), kids));
  const kind = {
    rule() {      // нова тема: спершу відео або довгий урок текстом, потім правило коротко
      const v = t.video, mark = "video_" + t.id, text = () => {
        const b = btn("main", "Зрозуміло, далі", () => done(null));
        lead.classList.remove("long"); lead.replaceChildren(title(t.name), el("div", { cls: "rule" }, t.rule.map(x => el("p", {}, x))));
        side([el("h2", {}, "Приклади"), t.ex.slice(0, 3).map(e => el("div", { cls: "ex" }, e.en, el("span", {}, e.uk)))], v && navigator.onLine && btn("link", "Відео, " + v.min + " хв", film), t.lesson && btn("link", "Докладний урок текстом", read), b); scrollTo(0, 0); b.focus({ preventScroll: true });
      };
      const leave = () => { (P.seen = P.seen || {})[mark] = Date.now(); save(); task(step, pos, all, answered, exam, free); };
      const said = x => x.en.replace(/^«.*?» — /, "");      // у переказі чужих слів читаємо лише саме речення
      const read = () => {
        const b = btn("main", "Далі, до правила", leave);
        lead.replaceChildren(title(t.name), el("div", { cls: "lesson" }, t.lesson.map(x => x.h ? el("h3", {}, x.h) : x.no ? el("p", { cls: "slip", lang: "en" }, pair(x.no, x.en)) : x.en ? el("button", { cls: "say", onclick: () => speak(said(x)) }, el("span", { lang: "en" }, x.en), el("span", { cls: "dim" }, x.uk)) : el("p", {}, x.p)))); lead.classList.add("long");
        side(el("p", { cls: "dim" }, "Читай не поспішаючи. Натисни на приклад, щоб почути."), v && navigator.onLine && btn("link", "Краще відео, " + v.min + " хв", film), b); scrollTo(0, 0);
      };
      const film = () => {
        lead.classList.remove("long");
        const b = btn("main", "Далі, до правила", leave);
        lead.replaceChildren(el("h1", { cls: "small" }, t.name), el("div", { cls: "film" }, el("iframe", { src: "https://www.youtube-nocookie.com/embed/" + v.id + "?rel=0&playsinline=1", title: "Урок: " + t.name, allow: "autoplay; encrypted-media; fullscreen; picture-in-picture", allowfullscreen: true, referrerpolicy: "strict-origin-when-cross-origin" })));
        side([el("p", {}, "Спершу подивись, " + v.min + " " + plural(v.min, "хвилина", "хвилини", "хвилин") + ". Записувати не треба: далі буде те саме коротко й вправи."), el("p", { cls: "dim" }, "Канал: " + v.by)], el("a", { cls: "link", href: "https://www.youtube.com/watch?v=" + v.id, target: "_blank", rel: "noreferrer" }, "Відкрити на YouTube"), t.lesson && btn("side", "Не можу дивитись, дай текстом", read), b);
      };
      if ((P.seen || {})[mark]) text(); else if (v && navigator.onLine) film(); else if (t.lesson) read(); else text();
    },
    words() {
      const b = btn("main", "Запам'ятав, далі", () => done(null));
      lead.append(title("Нові слова", "small")); low.append(el("div", { cls: "opts list" }, step.ids.map(id => el("button", { title: "Послухати", onclick: () => speak(EX[id].en) }, el("span", { cls: "voiced", lang: "en" }, EX[id].en, sound()), el("span", { cls: "dim" }, EX[id].uk)))));
      side(el("p", { cls: "dim" }, "Натисни на динамік або слово, щоб почути."), b); b.focus({ preventScroll: true });
    },
    pick() { const set = CONTENT.words.find(w => w.id === ex.topic).ex; label("Як це буде англійською?"); big(ex.uk); side(null, dunno()); kind.choice([ex.en, ...shuffle(set.filter(e => e.id !== ex.id)).slice(0, 3).map(e => e.en)]); low.querySelectorAll(".opts > button").forEach(x => { const cell = el("div", { cls: "hearable" }); x.replaceWith(cell); cell.append(x, el("button", { cls: "sound", "aria-label": "Послухати " + x.val, title: "Послухати", onclick: () => speak(x.val) }, sound())); }); },
    ask() { label(STORY[step.story].name); big(ex.q); side(!strict && el("details", {}, el("summary", { cls: "link" }, "Показати текст"), el("p", { cls: "why" }, STORY[step.story].text)), btn("link", "Послухати ще раз", () => speak(STORY[step.story].text)), dunno()); kind.choice([ex.ok, ...ex.wrong]); },
    line() {
      const l = step.line, b = btn("main", "Відповісти", () => done(null)), uk = btn("link", "Показати переклад", () => uk.replaceWith(el("p", { cls: "uk" }, l.uk)));
      label(TALK[step.talk].name + ". Тобі кажуть"); big(l.en); lead.append(uk); side(null, btn("link", "Послухати ще раз", () => speak(l.en)), b); b.focus({ preventScroll: true }); auto(l.en, 250);
    },
    story() {
      const s = STORY[step.story], b = btn("main", "До питань", () => done(null)), txt = btn("link", "Показати текст", () => txt.replaceWith(el("p", { cls: "story", lang: "en" }, s.text)));
      label("Послухай"); lead.append(title(s.name)); if (!strict || silent()) lead.append(txt);
      side(el("p", { cls: "dim" }, strict ? "Слухай скільки треба, далі будуть питання." : "Спершу послухай, текст відкрий, якщо не вловив."), btn("link", "Слухати", () => speak(s.text)), !strict && btn("link", "Повільно", () => speak(s.text, true)), btn("link", "Стоп", stopVoice), b);
      if (silent()) txt.click(); else auto(s.text, 400);
    },
    choice(items, one, onPick) {
      const ex_ok = items[0], long = Math.max(...items.map(x => x.length));
      const btns = shuffle(items).map((x, i) => { const b = el("button", { onclick: () => { if (finished) return; b.classList.add(x === ex_ok ? "good" : "bad"); if (onPick) onPick(x); end(x === ex_ok); } }, el("span", { cls: "dim" }, String(i + 1)), el("span", {}, x)); b.val = x; return b; });
      const was = spoil; spoil = (ok, right) => { was(ok, right); btns.forEach(y => { y.disabled = true; if (y.val === ex_ok) y.classList.add("good"); }); };
      low.append(el("div", { cls: "opts" + (one || long > 38 ? " one" : long > 15 ? " two" : "") }, btns)); keys = e => { const b = btns[+e.key - 1]; if (b && !finished) b.click(); };
    },
    gap() {
      const parts = holed(ex).split("___"), want = parts.length === 3 ? ex.ok.split(" … ") : [ex.gap || ex.ok], blanks = want.map(() => el("span", { cls: "blank" }, "\u00a0")); let mine = null;
      label("Встав пропущене"); big(holed(ex), parts.flatMap((p, i) => [p, blanks[i]])); if (ex.uk) lead.append(el("p", { cls: "uk" }, ex.uk)); side(null, dunno());
      spoil = () => blanks.forEach((b, i) => { const w = mine && mine[i]; if (w && w !== want[i]) b.replaceWith(over(w, want[i])); else { b.textContent = want[i]; b.classList.add("ok"); } });
      kind.choice([ex.gap || ex.ok, ...ex.wrong], false, x => mine = parts.length === 3 ? x.split(" … ") : [x]);
    },
    fix() {
      const at = ex.parts.findIndex(p => p.wrong), tail = ex.parts[at].text.slice(ex.bad.length), q = big(ex.parts.map(p => p.text).join(" "), []), words = ex.parts.map((p, i) => el("button", { cls: "word", onclick: () => choose(i) }, p.text));
      const choose = i => {
        if (finished || q.classList.contains("found")) return; words.forEach(w => w.disabled = true);
        if (i !== at) { words[i].classList.add("miss"); return end(false, el("p", { cls: "why" }, "Помилка була в іншому слові.")); }
        q.classList.add("found"); words[at].classList.add("hit"); side(el("p", { cls: "dim" }, "Так, тут. А як правильно?")); kind.choice([ex.good, ...ex.options.filter(x => x !== ex.good)]);
      };
      q.append(...words.flatMap(w => [w, " "])); lead.prepend(el("p", { cls: "dim" }, "Знайди помилку")); if (ex.uk) lead.append(el("p", { cls: "uk" }, ex.uk));
      side(el("p", { cls: "dim" }, "Одне слово тут не те. Натисни на нього."));
      spoil = () => words[at].replaceWith(over(ex.bad, ex.good), tail);
    },
    hear() {
      const text = ex.en || ex.ok, choose = ex.wrong && !ex.en;
      label("На слух"); lead.append(title(choose ? "Послухай і вибери, що почув" : "Послухай і запиши"));
      mute = noVoice; if (silent()) return mute();
      const again = [btn("side", "Послухати ще раз", () => speak(text)), !strict && btn("link", "Повільно", () => speak(text, true)), dunno()];
      if (choose) { side(null, ...again); kind.choice([ex.ok, ...ex.wrong], true); } else kind.input(again);
      auto(text, 250);
    },
    type() { label("Переклади"); big(ex.uk); kind.input([dunno()]); },
    flip() { label("Переверни в питання"); big(ex.from); lead.append(el("p", { cls: "uk" }, ex.uk)); kind.input([dunno()]); },
    input(more) {
      const i = el("input", { type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", "aria-label": "Відповідь англійською", lang: "en", placeholder: "Англійською" }), b = btn("main", "Перевірити");
      const go = () => { if (finished || !i.value.trim()) return; i.disabled = b.disabled = true; typed = i.value.trim(); end(step.kind === "hear" ? same(i.value, { en: ex.en }) : same(i.value, ex)); };
      spoil = (ok, right) => { if (ok) i.classList.add("good"); else if (i.value.trim()) i.replaceWith(el("p", { cls: "answer", lang: "en" }, fixed(i.value, right))); };
      b.onclick = go; i.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); go(); } }; low.append(i);
      // переклад можна сказати: почуте лягає в поле, його видно й можна виправити до перевірки
      const info = el("p", { cls: "dim info" }, "Напиши або скажи"), say = ["type", "flip"].includes(step.kind) && mic.on && recorder(info, said => { i.value = said; info.textContent = "Глянь, чи так почув, і перевіряй"; i.focus({ preventScroll: true }); }, said => same(said, ex) ? 1 : 0);
      side(null, ...more, say, say && info, b); i.focus({ preventScroll: true });
    },
    build() {
      const words = ex.en.replace(/[.,!?]/g, "").split(" "), line = el("div", { cls: "words line", lang: "en" }), pool = el("div", { cls: "words", lang: "en" }), b = btn("main", "Перевірити"); b.disabled = true;
      const move = w => { (w.parentNode === pool ? line : pool).append(w); b.disabled = pool.children.length > 0; };
      let mixed = shuffle(words); for (let n = 0; n < 9 && mixed.join() === words.join(); n++) mixed = shuffle(words);
      mixed.forEach(w => { const x = el("button", { onclick: () => finished || move(x) }, w); pool.append(x); });
      const mine = () => [...line.children].map(x => x.textContent).join(" ");
      spoil = (ok, right) => { const m = mine(); if (ok) low.replaceChildren(el("p", { cls: "answer done-ok", lang: "en" }, right)); else if (m) low.replaceChildren(el("p", { cls: "answer", lang: "en" }, fixed(m, right))); };
      b.onclick = () => { if (!finished) { typed = mine(); end(same(typed, ex)); } };
      label("Склади речення"); big(ex.uk); low.append(line, pool); side(el("p", { cls: "dim" }, "Натискай слова по порядку. Натиснеш ще раз — вернеться."), dunno(), b);
    },
    echo() { kind.say(true); },
    say(blind) {
      const text = ex.en || ex.ok, info = el("p", { cls: "dim info" }, "Натисни й говори"), secret = blind || step.hide; let tries = 0;
      const hint = secret && !strict && btn("link", blind ? "Показати фразу" : "Підказати", () => hint.replaceWith(el("p", { cls: "uk" }, text)));
      label(blind ? "Повтори почуте" : secret ? "Відповідай англійською" : "Скажи вголос");
      if (blind) { lead.append(title("Послухай і повтори вголос")); mute = noVoice; if (silent()) return mute(); auto(text, 250); } else big(secret ? ex.uk : text);
      if (hint) lead.append(hint); else if (!secret && ex.uk) lead.append(el("p", { cls: "uk" }, ex.uk));
      const b = recorder(info, said => {
        const h = heard(text, said); tries++; heardBox(fixed(said, text));
        if (h.ok || tries >= 3 || exam) return end(h.ok);
        if (hint) hint.click(); info.textContent = "Не все розібрав, спробуй ще раз";
      }, said => heard(text, said).share);
      side(null, b, info, (blind || !strict) && btn("link", blind ? "Послухати ще раз" : "Послухати", () => listening || speak(text)), btn("link", "Зараз не можу говорити", () => end(false, null, true)), dunno());
    },
    free() {
      const info = el("p", { cls: "dim info" }, "Натисни й відповідай як можеш"), uk = btn("link", "Показати переклад", () => uk.replaceWith(el("p", { cls: "uk" }, ex.uk))); let said = "";
      const go = btn("main", "Пропустити", async () => { if (finished) return; finished = true; if (said) { saveFree(P, ex.id, said); await save(); } if (me === screenNo) done({ skip: true }); });
      label("Відповідай своїми словами"); big(ex.en); lead.append(uk);
      const listen = btn("link", "Послухати питання", () => listening || speak(ex.en)), sample = () => [el("h2", {}, "Можна було так"), el("p", { cls: "right", lang: "en" }, ex.ok), el("p", { cls: "dim" }, "Це лише приклад, оцінки тут нема.")];
      const b = recorder(info, text => { said = text; heardBox(text); go.textContent = "Далі"; info.textContent = "Сказати ще раз"; side(sample(), b, info, go); });
      side(null, b, info, listen, !mic.on && btn("link", "Показати приклад", e => { e.target.remove(); note.querySelector(".mid").replaceChildren(...sample()); }), go);
      auto(ex.en, 250);
    },
  };
  kind[step.kind]();
}

// ---- вільний режим: вправи без кінця, день зараховує лише урок
const FREE_TEXT = { mix: "Усього потроху", flip: "Зробити зі звичайного речення питання", phrases: "Написати або сказати самому", words: "Нові й забуті", rules: "Правило, потім вправи на нього", tasks: "Вставити, скласти, записати", fixes: "Знайти помилку й виправити", talk: "Сказати й повторити вголос" };
function freeHome() {
  const d = P.days[dayKey()] || {};
  show(page("", [nav("Вільно"), el("section", { cls: "lead" }, title("Вільний режим"), el("p", { cls: "uk" }, "Вправи йдуть одна за одною, поки не вийдеш.")), el("div", { cls: "opts list modes" }, FREE_MODES.map(m => el("button", { onclick: () => freeRun(m.id) }, el("span", {}, m.name), el("span", { cls: "dim" }, FREE_TEXT[m.id] || ""))))], [el("div", { cls: "top" }, "Англійська"), run7(),
    el("section", { cls: "block" }, el("h2", {}, "Сьогодні"), el("div", { cls: "lvl" }, el("b", {}, String(d.min || 0)), el("span", {}, plural(d.min || 0, "хвилина", "хвилини", "хвилин"))), el("p", { cls: "dim", style: "margin-top:12px" }, "Серію днів продовжує лише урок."))]));
}
function freeRun(mode) {
  const got = { all: 0, ok: 0, row: 0 }, last = [], were = []; let round = [], from = Date.now(), ms = 0;
  const go = () => {
    let step;
    if (mode === "rules") { if (!round.length) { round = ruleRound(P, were.slice(-5)); were.push(round[0].topic); } step = round.shift(); } else step = freeStep(P, mode, last.slice(-10));
    const id = step.ex || step.item && step.item.id; if (id) last.push(id);
    task(step, 0, 1, r => {
      const now = Date.now(), d = P.days[dayKey()] = P.days[dayKey()] || { done: 0, ok: 0, all: 0, min: 0 };
      ms += Math.min(now - from, 12e4); from = now; while (ms >= 6e4) { ms -= 6e4; d.min++; }      // відійшов від ноута — рахує щонайбільше дві хвилини
      if (r && !r.skip) { got.all++; d.all++; if (r.ok) { got.ok++; got.row++; d.ok++; } else got.row = 0; answerFree(P, step, r.ok); }
      save(); go();
    }, undefined, got);
  };
  go();
}

// ---- тест і урок
function test() {
  const q = CONTENT.test.map((x, i) => [x, i]).sort((a, b) => LEVELS.indexOf(a[0].level) - LEVELS.indexOf(b[0].level) || a[1] - b[1]).map(x => x[0]), got = [];
  const go = i => i === q.length ? finish() : task({ kind: q[i].kind, item: q[i] }, i, q.length, r => { got.push({ level: q[i].level, topic: q[i].topic, kind: q[i].kind, ...r }); go(i + 1); }, "test");
  const finish = async () => { const r = grade(got); applyTest(P, r); await save(); share(); result(r); };
  go(0);
}
const LEVEL_TEXT = { A0: "Починаємо з бази", A1: "База є", A2: "Прості речі даються", B1: "Середній рівень", B2: "Впевнений рівень" };
function result(r) {
  const w = weak(P).slice(0, 3), rows = [...LEVELS.map(l => ["Рівень " + l, r.by[l]]), ["На слух", r.kinds.hear], ["Говоріння", r.kinds.say]].filter(x => x[1]).map(([n, x]) => [n, x.ok / x.all]), low = Math.min(...rows.map(x => x[1]));
  const topics = CONTENT.topics.filter(t => r.topics[t.id]);
  show(page("", [el("div", { cls: "top" }, "Результат тесту"), el("section", { cls: "head" }, el("div", { cls: "huge" }, r.level), el("p", {}, LEVEL_TEXT[r.level])), el("ul", { cls: "bars" }, rows.map(([n, x]) => row(n, x, x === low && x < 0.7))),
    el("h2", { cls: "more" }, "По темах"), el("ul", { cls: "bars two" }, topics.map(t => { const x = r.topics[t.id].ok / r.topics[t.id].all; return el("li", { cls: x < 0.5 ? "low" : "" }, t.name, el("b", {}, pct(x))); }))], [exit(home),
    el("div", { cls: "note" }, el("div", { cls: "mid" }, w.length ? [el("h2", {}, "З чого почнемо"), w.map(t => el("p", { cls: "right" }, t.name))] : null, el("p", { cls: "dim" }, "Тест короткий, тож це орієнтир. Уроки самі підлаштуються під те, де помиляєшся.")), el("div", { cls: "foot" }, btn("main", "Почати перший урок", () => run(lesson(P), true)), btn("link", "На головну", home)))]));
}
function run(steps, isLesson) {
  const again = []; let from = Date.now(), ms = 0, ok = 0, all = 0; steps = steps.slice();
  const go = i => {
    if (i === steps.length) return finish();
    task(steps[i], i, steps.length, r => {
      ms += Math.min(Date.now() - from, 3e5); from = Date.now();                                     // відійшов — рахує щонайбільше п'ять хвилин
      if (r && !r.skip) {
        if (!steps[i].again) { all++; if (r.ok) ok++; if (steps[i].ex) answer(P, steps[i].ex, r.ok); save(); }
        if (!r.ok && steps[i].ex && !steps[i].again && again.length < 8) { again.push(1); steps.push({ ...steps[i], again: true, review: true }); }    // помилився — ще раз у кінці
      }
      go(i + 1);
    });
  };
  const finish = async () => {
    const d = P.days[dayKey()] = P.days[dayKey()] || { done: 0, ok: 0, all: 0, min: 0 }, min = Math.max(1, Math.round(ms / 6e4));
    for (const s of steps) { const id = s.talk || s.story; if (id) (P.seen = P.seen || {})[id] = Date.now(); }
    if (isLesson) { d.done++; P.lessons = (P.lessons || 0) + 1; }                                  // день зараховує урок, окреме тренування лише додає хвилини
    d.ok += ok; d.all += all; d.min += min; await save(); share();
    show(page("", [el("div", { cls: "top" }, isLesson ? "Урок" : "Тренування"), el("section", { cls: "lead" }, title(isLesson ? "Урок пройдено" : "Готово"), el("div", { cls: "nums", style: "margin-top:48px" }, num(all ? pct(ok / all) : "—", "правильно з першого разу"), num(min, plural(min, "хвилина", "хвилини", "хвилин")))), failed && el("p", { cls: "err" }, server ? "Прогрес не зберігся у файл. Перезапусти програму." : "Прогрес не зберігся: у телефоні нема місця.")], [exit(home), run7(),
      el("div", { cls: "note" }, el("div", { cls: "mid" }), el("div", { cls: "foot" }, btn("main", "На головну", home)))]));
  };
  go(0);
}
document.addEventListener("keydown", e => { if (keys && !e.ctrlKey && !e.altKey && !e.metaKey && /^[1-4]$/.test(e.key) && !document.querySelector("dialog")) keys(e); });
let shown = dayKey(); addEventListener("focus", () => { if (shown !== dayKey()) { shown = dayKey(); if (app.querySelector(".page.home")) home(); } });
if (!window.NO_START) load().then(() => { home(); return share(); }).then(ok => ok && app.querySelector(".page.home") && home());
