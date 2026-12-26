// Вільний режим: речення складаються на ходу з дієслів, осіб і часів. Без кінця й без поділу на уроки.
// дієслово: 5 форм | додаток | інфінітив | теперішній: я, ти, він, ми, вони | минулий: він, вона, вони | додаток | для «зараз», якщо українською інше слово: я, ти, він, ми, вони
const VERBS = `
play,plays,playing,played,played|poker|грати|граю,граєш,грає,граємо,грають|грав,грала,грали|в покер
drink,drinks,drinking,drank,drunk|coffee|пити|п'ю,п'єш,п'є,п'ємо,п'ють|пив,пила,пили|каву
read,reads,reading,read,read|books|читати|читаю,читаєш,читає,читаємо,читають|читав,читала,читали|книжки
write,writes,writing,wrote,written|letters|писати|пишу,пишеш,пише,пишемо,пишуть|писав,писала,писали|листи
learn,learns,learning,learned,learned|English|вчити|вчу,вчиш,вчить,вчимо,вчать|вчив,вчила,вчили|англійську
work,works,working,worked,worked|at night|працювати|працюю,працюєш,працює,працюємо,працюють|працював,працювала,працювали|вночі
cook,cooks,cooking,cooked,cooked|dinner|готувати|готую,готуєш,готує,готуємо,готують|готував,готувала,готували|вечерю
buy,buys,buying,bought,bought|food|купувати|купую,купуєш,купує,купуємо,купують|купував,купувала,купували|їжу
sell,sells,selling,sold,sold|clothes|продавати|продаю,продаєш,продає,продаємо,продають|продавав,продавала,продавали|одяг
watch,watches,watching,watched,watched|films|дивитися|дивлюся,дивишся,дивиться,дивимося,дивляться|дивився,дивилася,дивилися|фільми
swim,swims,swimming,swam,swum|in the sea|плавати|плаваю,плаваєш,плаває,плаваємо,плавають|плавав,плавала,плавали|в морі
eat,eats,eating,ate,eaten|fish|їсти|їм,їси,їсть,їмо,їдять|їв,їла,їли|рибу
drive,drives,driving,drove,driven|a car|водити|воджу,водиш,водить,водимо,водять|водив,водила,водили|машину|веду,ведеш,веде,ведемо,ведуть
ride,rides,riding,rode,ridden|a scooter|їздити|їжджу,їздиш,їздить,їздимо,їздять|їздив,їздила,їздили|на скутері|їду,їдеш,їде,їдемо,їдуть
call,calls,calling,called,called|the doctor|дзвонити|дзвоню,дзвониш,дзвонить,дзвонимо,дзвонять|дзвонив,дзвонила,дзвонили|лікарю
help,helps,helping,helped,helped|the neighbours|допомагати|допомагаю,допомагаєш,допомагає,допомагаємо,допомагають|допомагав,допомагала,допомагали|сусідам
speak,speaks,speaking,spoke,spoken|English|говорити|говорю,говориш,говорить,говоримо,говорять|говорив,говорила,говорили|англійською
run,runs,running,ran,run|in the park|бігати|бігаю,бігаєш,бігає,бігаємо,бігають|бігав,бігала,бігали|в парку
sleep,sleeps,sleeping,slept,slept|on the floor|спати|сплю,спиш,спить,спимо,сплять|спав,спала,спали|на підлозі
sing,sings,singing,sang,sung|songs|співати|співаю,співаєш,співає,співаємо,співають|співав,співала,співали|пісні
fix,fixes,fixing,fixed,fixed|computers|лагодити|лагоджу,лагодиш,лагодить,лагодимо,лагодять|лагодив,лагодила,лагодили|комп'ютери
clean,cleans,cleaning,cleaned,cleaned|the kitchen|прибирати|прибираю,прибираєш,прибирає,прибираємо,прибирають|прибирав,прибирала,прибирали|кухню
listen,listens,listening,listened,listened|to music|слухати|слухаю,слухаєш,слухає,слухаємо,слухають|слухав,слухала,слухали|музику
travel,travels,travelling,travelled,travelled|by train|подорожувати|подорожую,подорожуєш,подорожує,подорожуємо,подорожують|подорожував,подорожувала,подорожували|поїздом
smoke,smokes,smoking,smoked,smoked|at home|курити|курю,куриш,курить,куримо,курять|курив,курила,курили|вдома
wear,wears,wearing,wore,worn|a hat|носити|ношу,носиш,носить,носимо,носять|носив,носила,носили|шапку
pay,pays,paying,paid,paid|in cash|платити|плачу,платиш,платить,платимо,платять|платив,платила,платили|готівкою
teach,teaches,teaching,taught,taught|children|навчати|навчаю,навчаєш,навчає,навчаємо,навчають|навчав,навчала,навчали|дітей
draw,draws,drawing,drew,drawn|maps|малювати|малюю,малюєш,малює,малюємо,малюють|малював,малювала,малювали|мапи
sit,sits,sitting,sat,sat|by the window|сидіти|сиджу,сидиш,сидить,сидимо,сидять|сидів,сиділа,сиділи|біля вікна
train,trains,training,trained,trained|in the morning|тренуватися|тренуюся,тренуєшся,тренується,тренуємося,тренуються|тренувався,тренувалася,тренувалися|зранку
argue,argues,arguing,argued,argued|with the boss|сперечатися|сперечаюся,сперечаєшся,сперечається,сперечаємося,сперечаються|сперечався,сперечалася,сперечалися|з начальником`.trim().split("\n").map(r => { const [f, o, inf, pr, pa, uo, at] = r.split("|"); return { f: f.split(","), o, inf, pr: pr.split(","), pa: pa.split(","), uo, at: (at || pr).split(",") }; });
// те саме іншими словами: форми дієслова або додаток. Такі відповіді теж правильні
const TWIN = { learn: [["study,studies,studying,studied,studied"], ["learn,learns,learning,learnt,learnt"]], cook: [["make,makes,making,made,made"]], fix: [["repair,repairs,repairing,repaired,repaired"]], call: [["phone,phones,phoning,phoned,phoned"]], travel: [["travel,travels,traveling,traveled,traveled"]], buy: [["", "groceries"]], watch: [["", "movies"]], help: [["", "the neighbors"]], teach: [["", "kids"]], pay: [["", "cash"], ["", "with cash"]], drive: [["", "the car"]], clean: [["", "up the kitchen"]] };
const twins = v => (TWIN[v.f[0]] || []).map(([f, o]) => ({ ...v, f: f ? f.split(",") : v.f, o: o || v.o }));
// особа: англійською, be, теперішній, минулий, кому, хотіти, могти, збиратися, мусити
const WHO = [["I", "am", 0, 0, "мені", "хочу", "можу", "збираюся", "мушу", "я"], ["you", "are", 1, 0, "тобі", "хочеш", "можеш", "збираєшся", "мусиш", "ти"], ["he", "is", 2, 0, "йому", "хоче", "може", "збирається", "мусить", "він"],
  ["she", "is", 2, 1, "їй", "хоче", "може", "збирається", "мусить", "вона"], ["we", "are", 3, 2, "нам", "хочемо", "можемо", "збираємося", "мусимо", "ми"], ["they", "are", 4, 2, "їм", "хочуть", "можуть", "збираються", "мусять", "вони"]];
const WILL = ["буду", "будеш", "буде", "будемо", "будуть"];
const cap = s => s[0].toUpperCase() + s.slice(1);
// «в» після приголосного — «у»
const smooth = s => s.replace(/([^\sаеєиіїоуюя']) в (?=[а-яіїєґ])/gi, "$1 у ");

// зразок: тема, форма дієслова; mode: + твердження, - заперечення, ? питання. Повертає [англійською, українською, слово для пропуску, інші правильні]
const PATTERNS = {
  now(v, w, m) { const [s, be] = w, u = w[9], t = v.at[w[2]], g = v.f[2]; return ["continuous", { "+": [`${s} ${be} ${g} ${v.o} now`, `${u} зараз ${t} ${v.uo}`, g, [`now ${s} ${be} ${g} ${v.o}`, `${s} ${be} ${g} ${v.o} right now`, `${s} ${be} now ${g} ${v.o}`, `right now ${s} ${be} ${g} ${v.o}`, `${s} ${be} ${g} ${v.o} at the moment`]], "-": [`${s} ${be} not ${g} ${v.o} now`, `${u} зараз не ${t} ${v.uo}`, g, [`${s} ${be} not ${g} ${v.o} right now`, `now ${s} ${be} not ${g} ${v.o}`, `right now ${s} ${be} not ${g} ${v.o}`, `${s} ${be} not ${g} ${v.o} at the moment`]], "?": [`${be} ${s} ${g} ${v.o} now`, `${u} зараз ${t} ${v.uo}`, be, [`${be} ${s} ${g} ${v.o} right now`, `${be} ${s} now ${g} ${v.o}`, `${be} ${s} ${g} ${v.o} at the moment`]] }[m]]; },
  usual(v, w, m) { const [s] = w, u = w[9], h = w[2] === 2, t = v.pr[w[2]], d = h ? "does" : "do"; return ["present", { "+": [`${s} ${h ? v.f[1] : v.f[0]} ${v.o} every day`, `${u} ${t} ${v.uo} щодня`, h ? v.f[1] : v.f[0], [`every day ${s} ${h ? v.f[1] : v.f[0]} ${v.o}`]], "-": [`${s} ${d} not ${v.f[0]} ${v.o} every day`, `${u} не ${t} ${v.uo} щодня`, d, []], "?": [`${d} ${s} ${v.f[0]} ${v.o} every day`, `${u} ${t} ${v.uo} щодня`, d, []] }[m]]; },
  past(v, w, m) { const [s, be] = w, u = w[9], t = v.pa[w[3]], was = be === "are" ? "were" : "was", g = v.f[2]; return ["past", { "+": [`${s} ${v.f[3]} ${v.o} yesterday`, `учора ${u} ${t} ${v.uo}`, v.f[3], [`yesterday ${s} ${v.f[3]} ${v.o}`, `${s} ${was} ${g} ${v.o} yesterday`, `yesterday ${s} ${was} ${g} ${v.o}`]], "-": [`${s} did not ${v.f[0]} ${v.o} yesterday`, `учора ${u} не ${t} ${v.uo}`, v.f[0], [`yesterday ${s} did not ${v.f[0]} ${v.o}`, `${s} ${was} not ${g} ${v.o} yesterday`, `yesterday ${s} ${was} not ${g} ${v.o}`]], "?": [`did ${s} ${v.f[0]} ${v.o} yesterday`, `${u} учора ${t} ${v.uo}`, v.f[0], [`${was} ${s} ${g} ${v.o} yesterday`]] }[m]]; },
  will(v, w, m) { const [s, be] = w, u = w[9], t = WILL[w[2]] + " " + v.inf, b = v.f[0]; return ["future", { "+": [`${s} will ${b} ${v.o} tomorrow`, `завтра ${u} ${t} ${v.uo}`, b, [`tomorrow ${s} will ${b} ${v.o}`, `${s} ${be} going to ${b} ${v.o} tomorrow`, `tomorrow ${s} ${be} going to ${b} ${v.o}`, `${s} will be ${v.f[2]} ${v.o} tomorrow`, `tomorrow ${s} will be ${v.f[2]} ${v.o}`]], "-": [`${s} will not ${b} ${v.o} tomorrow`, `завтра ${u} не ${t} ${v.uo}`, b, [`tomorrow ${s} will not ${b} ${v.o}`, `${s} ${be} not going to ${b} ${v.o} tomorrow`, `tomorrow ${s} ${be} not going to ${b} ${v.o}`, `${s} will not be ${v.f[2]} ${v.o} tomorrow`]], "?": [`will ${s} ${b} ${v.o} tomorrow`, `${u} завтра ${t} ${v.uo}`, b, [`${be} ${s} going to ${b} ${v.o} tomorrow`, `will ${s} be ${v.f[2]} ${v.o} tomorrow`]] }[m]]; },
  going(v, w, m) { const [s, be] = w, u = w[9], b = v.f[0]; return ["future", { "+": [`${s} ${be} going to ${b} ${v.o}`, `${u} ${w[7]} ${v.inf} ${v.uo}`, b, [`${s} ${be} planning to ${b} ${v.o}`]], "-": [`${s} ${be} not going to ${b} ${v.o}`, `${u} не ${w[7]} ${v.inf} ${v.uo}`, b, [`${s} ${be} not planning to ${b} ${v.o}`]], "?": [`${be} ${s} going to ${b} ${v.o}`, `${u} ${w[7]} ${v.inf} ${v.uo}`, be, [`${be} ${s} planning to ${b} ${v.o}`]] }[m]]; },
  ever(v, w, m) { const [s] = w, u = w[9], h = w[2] === 2 ? "has" : "have", t = v.pa[w[3]]; return ["perfect", m === "?" ? [`${h} ${s} ever ${v.f[4]} ${v.o}`, `${u} колись ${t} ${v.uo}`, v.f[4], [`did ${s} ever ${v.f[0]} ${v.o}`, `${h} ${s} ${v.f[4]} ${v.o} before`]] : [`${s} ${h} never ${v.f[4]} ${v.o}`, `${u} ніколи не ${t} ${v.uo}`, v.f[4], [`${s} never ${v.f[3]} ${v.o}`]]]; },
  can(v, w, m) { const [s, be] = w, u = w[9], b = v.f[0]; return ["modals", { "+": [`${s} can ${b} ${v.o}`, `${u} ${w[6]} ${v.inf} ${v.uo}`, b, [`${s} ${be} able to ${b} ${v.o}`]], "-": [`${s} cannot ${b} ${v.o}`, `${u} не ${w[6]} ${v.inf} ${v.uo}`, b, [`${s} ${be} not able to ${b} ${v.o}`]], "?": [`can ${s} ${b} ${v.o}`, `${u} ${w[6]} ${v.inf} ${v.uo}`, b, [`${be} ${s} able to ${b} ${v.o}`, `could ${s} ${b} ${v.o}`, ...(s === "I" ? [`may I ${b} ${v.o}`] : [])]] }[m]]; },
  must(v, w, m) { const [s] = w, u = w[9], h = w[2] === 2, b = v.f[0], d = h ? "does" : "do"; return ["modals", { "+": [`${s} ${h ? "has" : "have"} to ${b} ${v.o}`, `${u} ${w[8]} ${v.inf} ${v.uo}`, b, [`${s} must ${b} ${v.o}`, `${s} ${h ? "needs" : "need"} to ${b} ${v.o}`]], "-": [`${s} ${d} not have to ${b} ${v.o}`, `${u} не ${w[8]} ${v.inf} ${v.uo}`, d, [`${s} ${d} not need to ${b} ${v.o}`, `${s} need not ${b} ${v.o}`]], "?": [`${d} ${s} have to ${b} ${v.o}`, `${u} ${w[8]} ${v.inf} ${v.uo}`, d, [`must ${s} ${b} ${v.o}`, `${d} ${s} need to ${b} ${v.o}`]] }[m]]; },
  should(v, w, m) { const [s] = w, b = v.f[0]; return ["modals", { "+": [`${s} should ${b} ${v.o}`, `${w[4]} варто ${v.inf} ${v.uo}`, b, [`${s} ought to ${b} ${v.o}`]], "-": [`${s} should not ${b} ${v.o}`, `${w[4]} не варто ${v.inf} ${v.uo}`, b, [`${s} ought not to ${b} ${v.o}`]], "?": [`should ${s} ${b} ${v.o}`, `${w[4]} варто ${v.inf} ${v.uo}`, b, []] }[m]]; },
  want(v, w, m) { const [s] = w, u = w[9], h = w[2] === 2, b = v.f[0], d = h ? "does" : "do"; return ["gerund", { "+": [`${s} ${h ? "wants" : "want"} to ${b} ${v.o}`, `${u} ${w[5]} ${v.inf} ${v.uo}`, b, []], "-": [`${s} ${d} not want to ${b} ${v.o}`, `${u} не ${w[5]} ${v.inf} ${v.uo}`, d, []], "?": [`${d} ${s} want to ${b} ${v.o}`, `${u} ${w[5]} ${v.inf} ${v.uo}`, d, []] }[m]]; },
  used(v, w, m) { const [s] = w, u = w[9], b = v.f[0], t = v.pa[w[3]]; return ["usedto", m === "?" ? [`did ${s} use to ${b} ${v.o}`, `${u} раніше ${t} ${v.uo}`, b, [`did ${s} ${b} ${v.o} before`]] : [`${s} used to ${b} ${v.o}`, `раніше ${u} ${t} ${v.uo}`, b, [`${s} ${v.f[3]} ${v.o} before`]]]; },
};
const rnd = a => a[Math.random() * a.length | 0];
const reI = s => s.replace(/\bi\b/g, "I").replace(/\benglish\b/g, "English");
// чому саме так — для складених речень
function genWhy(name, v, w, m) {
  const [s, be] = w, one = w[2] === 2, who = `${s} — це ${w[9]}`, d = one ? "does" : "do", b = v.f[0], was = be === "are" ? "were" : "was";
  if (name === "now") return `Відбувається просто зараз, тому дві частини: ${be} і дія з -ing. ${cap(who)}, тому саме ${be}. Разом: ${m === "?" ? be + " " + s : s + " " + be + (m === "-" ? " not" : "")} ${v.f[2]}.`;
  if (name === "usual") return m === "+" ? one ? `Щодня — це звичка. ${cap(who)}, хтось один, тому до дії йде s: ${s} ${v.f[1]}.` : `Щодня — це звичка. ${cap(who)}, тому дія без s: ${s} ${b}. Буква s буває лише про він, вона.` : `${m === "?" ? "Питання про дію починає помічник" : "Щоб сказати «не» про дію, перед not потрібен помічник"}. ${cap(who)}, тому ${d}. Сама дія після нього проста, без s: ${b}.`;
  if (name === "past") return m === "+" ? `Вчора — минуле, тому ${v.f[3]}, а не ${b}. Форма однакова для всіх: і я, і він.` : `Минуле вже сидить у did, тому дія лишається простою: ${b}, а не ${v.f[3] === b ? v.f[2] : v.f[3]}.`;
  if (name === "will") return `Завтра — майбутнє, його показує will. Після will дія завжди проста: ${b}, без to, без s і без -ing.`;
  if (name === "going") return `«${cap(w[7])}» — це ${be} going to і проста дія: ${b}. ${cap(who)}, тому ${be}.${m === "?" ? " У питанні воно стає на початок." : ""}`;
  if (name === "ever") return `${m === "?" ? "«Чи колись» — ever" : "«Ніколи в житті» — never"}, а з ним ${one ? "has" : "have"} і особлива форма дії: ${v.f[4]}. ${cap(who)}, тому ${one ? "has" : "have"}.`;
  if (name === "can") return `Can — «${w[6]}». Після нього дія завжди проста: ${b}, без to і без s, хто б це не робив.`;
  if (name === "should") return `Should — «варто». Після нього дія завжди проста: ${b}, без to і без s.`;
  if (name === "must") return `«${cap(w[8])}» — ${one && m === "+" ? "has" : "have"} to і проста дія: ${b}. ${m === "+" ? cap(who) + ", тому " + (one ? "has" : "have") + "." : cap(who) + ", тому помічник " + d + ", а після нього завжди have."}`;
  if (name === "want") return `Want просить після себе to і просту дію: to ${b}. ${cap(who)}, тому ${m === "+" ? one ? "wants, з s" : "want, без s" : "помічник " + d + ", а після нього просто want"}.`;
  return m === "?" ? `Минуле вже сидить у did, тому use to без d, а далі проста дія: ${b}.` : `«Раніше так було, тепер ні» — used to і проста дія: ${b}, без -ing.`;
}
function make(name, v, w, m) {
  const [topic, [en, uk, gap, own]] = PATTERNS[name](v, w, m), alt = [...new Set([...own, ...twins(v).flatMap(t => { const r = PATTERNS[name](t, w, m)[1]; return [r[0], ...r[3]]; })])].filter(x => x !== en), end = m === "?" ? "?" : ".", full = reI(cap(en)) + end, first = en.startsWith(gap + " "), g = first ? cap(gap) : gap;
  // хибні варіанти: інші форми того самого слова, що тут точно не підходять
  const pool = ["am", "is", "are"].includes(gap) ? ["am", "is", "are", "do", "does"] : ["do", "does"].includes(gap) ? ["do", "does", "is", "are"] : [...(name === "usual" ? v.f.filter(x => x !== v.f[3]) : v.f), "to " + v.f[0], (name === "usual" && w[2] === 2 ? "are " : "is ") + v.f[2]];
  const wrong = shuffle([...new Set(pool)].filter(x => x !== gap)).slice(0, 3).map(x => first ? cap(x) : x);
  return { id: ["g", name, v.f[0], w[0], m].join(":"), en: full, uk: smooth(cap(uk)) + end, gap: g, wrong, alt: alt.map(x => reI(cap(x)) + end), topic, gen: true, why: genWhy(name, v, w, m) };
}
const genCount = () => VERBS.length * WHO.length * Object.keys(PATTERNS).reduce((n, k) => n + (k === "ever" || k === "used" ? 2 : 3), 0);
const PT = Object.fromEntries(Object.keys(PATTERNS).map(n => [n, make(n, VERBS[0], WHO[0], "+").topic]));      // зразок → тема
// теми для вільного режиму: хто починає з нуля, отримує лише пояснене в уроках, а до першого уроку — найпершу тему
function openTopics(p) {
  const near = CONTENT.topics.filter(t => rank(t) <= reach(p)); if (!novice(p)) return near;
  const met = near.filter(t => (p.topics[t.id] || {}).n > 0); return met.length ? met : near.slice(0, 1);
}
function genItem(p, topic) {           // слабші теми трапляються частіше; null — на відкриті теми зразків нема
  const open = new Set(openTopics(p).map(t => t.id)), names = Object.keys(PATTERNS).filter(n => topic ? PT[n] === topic : open.has(PT[n])); if (!names.length) return null;
  const pick = names.map(n => [n, 1.2 - strength(p, PT[n])]); let r = Math.random() * pick.reduce((s, x) => s + x[1], 0);
  const name = (pick.find(x => (r -= x[1]) <= 0) || pick[0])[0];
  const m = name === "ever" || name === "used" ? rnd(["+", "?"]) : rnd(["+", "+", "-", "?"]), who = m === "?" && !["can", "should"].includes(name) ? WHO.slice(1) : WHO;     // «Чи я зараз сплю?» ніхто не питає
  return make(name, rnd(VERBS), rnd(who), m);
}
// «Виправки»: речення з помилкою. bad — що стоїть, good — що має бути, parts — шматки, один з них хибний
function fixItem(ex) {
  const re = new RegExp("(?<![\\w'])" + ex.gap.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\w'])"), at = ex.en.search(re), bad = rnd(ex.wrong), cut = s => s.trim().split(/\s+/).filter(Boolean);
  const before = cut(ex.en.slice(0, at)), after = cut(ex.en.slice(at + ex.gap.length)); let tail = "";
  if (after.length && /^[.,?!]+$/.test(after[0])) tail = after.shift();
  return { ...ex, bad, good: ex.gap, parts: [...before.map(text => ({ text })), { text: bad + tail, wrong: true }, ...after.map(text => ({ text }))], options: shuffle([ex.gap, ...ex.wrong.filter(x => x !== bad)]) };
}
// «Переверни»: звичайне речення → питання, ті самі слова в іншому порядку
const FLIP_WHO = [["I", "am", "я", 0], ["you", "are", "ти", 0], ["he", "is", "він", 0], ["she", "is", "вона", 1], ["we", "are", "ми", 2], ["they", "are", "вони", 2], ["my brother", "is", "мій брат", 0], ["your sister", "is", "твоя сестра", 1], ["your friends", "are", "твої друзі", 2], ["these people", "are", "ці люди", 2]];
const FLIP_HOW = [["tired", "втомлений", "втомлена", "втомлені"], ["ready", "готовий", "готова", "готові"], ["hungry", "голодний", "голодна", "голодні"], ["sad", "сумний", "сумна", "сумні"], ["busy", "зайнятий", "зайнята", "зайняті"], ["at home", "вдома", "вдома", "вдома"], ["upstairs", "нагорі", "нагорі", "нагорі"], ["here", "тут", "тут", "тут"]];
function flipItem([s, be, u, g], how, why) {
  const st = how[0], en = (why ? "Why " + be : cap(be)) + " " + s + " " + st + "?";
  return { id: ["flip", s, st, why ? 1 : 0].join(":"), topic: "be", gen: true, flip: true, en, from: cap(s) + " " + be + " " + st + ".", uk: (why ? "Чому " + u : cap(u)) + " " + how[g + 1] + "?", gap: be, alt: st === "at home" ? [en.replace("at home", "home")] : [],
    why: `Було ${s} ${be}, стало ${be} ${s}. Слова ті самі, лише помінялись місцями: так англійською питають.${why ? ` Why стає спереду, а після нього все одно ${be} ${s}.` : ""}` };
}
const FLIPS = FLIP_WHO.flatMap(w => FLIP_HOW.flatMap(h => [flipItem(w, h, false), flipItem(w, h, true)]));
const flipSteps = n => shuffle(FLIPS).filter((x, i, a) => a.findIndex(y => y.from.split(" ")[0] === x.from.split(" ")[0]) === i).slice(0, n).map(item => ({ kind: "flip", item }));
const FREE_MODES = [{ id: "mix", name: "Усе підряд" }, { id: "flip", name: "Переверни" }, { id: "words", name: "Слова" }, { id: "rules", name: "Правила" }, { id: "tasks", name: "Вправи" }, { id: "phrases", name: "Переклад фраз" }, { id: "fixes", name: "Виправки" }, { id: "talk", name: "Говоріння" }];
// наступне завдання вільного режиму; last — id кількох останніх, щоб не повторювались поспіль
function freeStep(p, mode, last = []) {
  const fresh = f => { let x; for (let i = 0; i < 30; i++) { x = f(); if (!last.includes(x.id)) break; } return x; }, topics = openTopics(p), course = () => rnd(rnd(topics).ex), any = () => Math.random() < 0.7 && genItem(p) || EX[course().id];
  if (mode === "mix") mode = rnd(["words", "tasks", "tasks", "phrases", "phrases", "fixes", "talk"]);
  if (mode === "flip") return { kind: "flip", item: fresh(() => rnd(FLIPS)) };
  if (mode === "words") { const all = CONTENT.words.filter(w => rank(w) <= reach(p)).flatMap(w => w.ex), e = fresh(() => { const a = rnd(all), b = rnd(all), box = x => (p.cards[x.id] || { box: 0 }).box; return box(a) <= box(b) ? a : b; }); return { kind: rnd(["pick", "type"]), ex: e.id }; }
  if (mode === "fixes") { const e = fresh(any); return { kind: "fix", item: fixItem(e) }; }
  const kind = mode === "talk" ? rnd(["say", "echo", "say"]) : mode === "rules" ? "gap" : mode === "phrases" ? "type" : rnd(["gap", "build", "type", "hear"]);
  const e = fresh(any); return { kind, ...(e.gen ? { item: e } : { ex: e.id }), hide: mode === "talk" && Math.random() < 0.5 };
}
// «Правила»: картка правила, потім шість вправ саме на нього
function ruleRound(p, last = []) {
  const near = openTopics(p), list = near.filter(t => !last.includes(t.id)), t = rnd((list.length ? list : near).sort((a, b) => strength(p, a.id) - strength(p, b.id)).slice(0, 6)), can = Object.values(PT).includes(t.id);
  const ids = shuffle(t.ex.map(e => e.id)); return [{ kind: "rule", topic: t.id }, ...Array.from({ length: 6 }, (_, i) => can && i % 2 ? { kind: "fix", item: fixItem(genItem(p, t.id)) } : { kind: ["gap", "build", "type"][i % 3], ex: ids[i] })];
}
// складене речення не йде в повторення, лише рухає силу теми
function answerFree(p, step, ok) { if (step.ex) return answer(p, step.ex, ok); const t = step.item && p.topics[step.item.topic]; if (t) { t.s += ((ok ? 1 : 0) - t.s) * 0.04; t.n++; } }
