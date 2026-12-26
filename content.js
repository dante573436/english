// Збирає tools/build_content.py, руками не правити
const CONTENT = {
 "topics": [
  {
   "id": "be",
   "level": "A1",
   "name": "Am, is, are: «є» в англійській",
   "rule": [
    "Українською кажемо «я втомлений», і все. В англійській так не можна: між «я» і «втомлений» завжди має стояти слово «є». Виходить «я є втомлений»: I am tired.",
    "Це «є» буває трьох видів. Am — лише про себе: I am. Is — про когось одного: he is, she is, my friend is. Are — про кількох і про «ти»: they are, my friends are, you are.",
    "Щоб заперечити, додай not: She is not here — її тут нема. Щоб спитати, постав «є» на початок: Are you ready? — ти готовий?",
    "У розмові це склеюють: I am = I'm, he is = he's, they are = they're."
   ],
   "video": {
    "id": "Stcpwg_j-nM",
    "min": 10,
    "by": "Легка англійська"
   },
   "lesson": [
    {
     "p": "Почнімо з головної різниці між мовами. Українською ти кажеш «я вдома», «він лікар», «ми готові», і жодної дії в реченні нема. Англійська так не вміє: їй завжди потрібне слово-дія. Коли її нема, ставлять «є»."
    },
    {
     "h": "Три вигляди одного слова"
    },
    {
     "p": "Am кажуть лише про себе. Is — про когось або щось одне. Are — про кількох і завжди про «ти» та «ви»."
    },
    {
     "en": "I am at home.",
     "uk": "Я вдома."
    },
    {
     "en": "My brother is a doctor.",
     "uk": "Мій брат лікар."
    },
    {
     "en": "The room is cold.",
     "uk": "У кімнаті холодно."
    },
    {
     "en": "You are right.",
     "uk": "Ти правий."
    },
    {
     "en": "We are ready.",
     "uk": "Ми готові."
    },
    {
     "p": "Не знаєш, що вибрати, — порахуй. Один — is. Більше одного — are. Я — am."
    },
    {
     "h": "Як сказати «не»"
    },
    {
     "p": "Просто додай not одразу після «є»."
    },
    {
     "en": "I am not hungry.",
     "uk": "Я не голодний."
    },
    {
     "en": "They are not here.",
     "uk": "Їх тут нема."
    },
    {
     "h": "Як спитати"
    },
    {
     "p": "Поміняй місцями: спершу «є», потім хто."
    },
    {
     "en": "You are tired.",
     "uk": "Ти втомлений."
    },
    {
     "en": "Are you tired?",
     "uk": "Ти втомлений?"
    },
    {
     "en": "Is it far?",
     "uk": "Це далеко?"
    },
    {
     "h": "Як кажуть насправді"
    },
    {
     "p": "У розмові слова зливаються: I'm, you're, he's, she's, it's, we're, they're. Так говорять усі, це не недбалість."
    },
    {
     "en": "I'm fine.",
     "uk": "У мене все добре."
    },
    {
     "en": "She isn't at work.",
     "uk": "Вона не на роботі."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "I tired.",
     "en": "I am tired."
    },
    {
     "no": "My friends is here.",
     "en": "My friends are here."
    },
    {
     "no": "You is right.",
     "en": "You are right."
    }
   ],
   "ex": [
    {
     "id": "be0",
     "uk": "Я втомлений.",
     "en": "I am tired.",
     "gap": "am",
     "wrong": [
      "is",
      "are",
      "be"
     ],
     "alt": [],
     "why": "Українською «я втомлений», а англійською обов'язково «я є втомлений». Про себе це «є» завжди am: I am. Is і are до I не ставлять ніколи."
    },
    {
     "id": "be1",
     "uk": "Вона вдома.",
     "en": "She is at home.",
     "gap": "is",
     "wrong": [
      "are",
      "am",
      "be"
     ],
     "alt": [
      "She is home"
     ],
     "why": "She — це вона, одна людина. Про когось одного «є» — це is: she is, he is. Are — коли їх кілька."
    },
    {
     "id": "be2",
     "uk": "Ми готові.",
     "en": "We are ready.",
     "gap": "are",
     "wrong": [
      "is",
      "am",
      "be"
     ],
     "alt": [],
     "why": "We — це ми, нас кілька. Коли кілька, «є» — це are: we are. Is — лише про одного."
    },
    {
     "id": "be3",
     "uk": "Він мій брат.",
     "en": "He is my brother.",
     "gap": "is",
     "wrong": [
      "are",
      "am",
      "has"
     ],
     "alt": [],
     "why": "He — це він, один. Про одного кажуть is: he is. Has — це «має», а він не «має брата», він сам і є брат."
    },
    {
     "id": "be4",
     "uk": "Ти голодний?",
     "en": "Are you hungry?",
     "gap": "Are",
     "wrong": [
      "Is",
      "Do",
      "Am"
     ],
     "alt": [],
     "why": "Питання: слово «є» стає на початок. You — це ти, а з you завжди are, навіть коли людина одна. Do сюди не можна: do питає про дію, а «голодний» — не дія."
    },
    {
     "id": "be5",
     "uk": "Вони не з Канади.",
     "en": "They are not from Canada.",
     "gap": "are",
     "wrong": [
      "is",
      "do",
      "does"
     ],
     "alt": [
      "They do not come from Canada"
     ],
     "why": "They — це вони, їх кілька, тому are. Українською «вони не з Канади», а англійською «вони є не з Канади»: без are речення нема. Not стає після are."
    },
    {
     "id": "be6",
     "uk": "Сьогодні холодно.",
     "en": "It is cold today.",
     "gap": "is",
     "wrong": [
      "are",
      "has",
      "be"
     ],
     "alt": [
      "Today it is cold"
     ],
     "why": "«Сьогодні холодно» англійською — «воно є холодно»: it is cold. It — одне, тому is. Has — це «має», тут ніхто нічого не має."
    },
    {
     "id": "be7",
     "uk": "Я не готовий.",
     "en": "I am not ready.",
     "gap": "am",
     "wrong": [
      "do",
      "is",
      "are"
     ],
     "alt": [],
     "why": "Про себе «є» — завжди am. Щоб заперечити, постав not після нього: I am not. Do not кажуть лише з діями, а «готовий» — не дія."
    },
    {
     "id": "be8",
     "uk": "Ви брати?",
     "en": "Are you brothers?",
     "gap": "Are",
     "wrong": [
      "Is",
      "Do",
      "Am"
     ],
     "alt": [],
     "why": "Питання: «є» на початок. You завжди з are — і «ти», і «ви». Do не годиться, бо «брати» — не дія."
    },
    {
     "id": "be9",
     "uk": "Моя мама — вчителька.",
     "en": "My mother is a teacher.",
     "gap": "is",
     "wrong": [
      "are",
      "am",
      "has"
     ],
     "alt": [
      "My mom is a teacher",
      "My mum is a teacher"
     ],
     "why": "Моя мама — одна людина, її можна замінити на «вона». Вона — she is, тож і my mother is. Has — «має», а вона не має вчительку, вона нею є."
    },
    {
     "id": "be10",
     "uk": "Ці ключі не мої.",
     "en": "These keys are not mine.",
     "gap": "are",
     "wrong": [
      "is",
      "am",
      "do"
     ],
     "alt": [
      "These are not my keys"
     ],
     "why": "Keys — це ключі, їх кілька: буква s на кінці це показує. These — «ці». Кілька — завжди are. Is було б про один ключ: this key is."
    },
    {
     "id": "be11",
     "uk": "Мені двадцять сім.",
     "en": "I am twenty-seven.",
     "gap": "am",
     "wrong": [
      "have",
      "is",
      "are"
     ],
     "alt": [
      "I am twenty-seven years old",
      "I am 27",
      "I am 27 years old"
     ],
     "why": "Вік англійською не «мають», а ним «є»: дослівно «я є двадцять сім». Про себе — am. Have тут звучить як «я маю двадцять сім»."
    },
    {
     "id": "be12",
     "uk": "Чому вона сумна?",
     "en": "Why is she sad?",
     "gap": "is",
     "wrong": [
      "are",
      "does",
      "has"
     ],
     "alt": [],
     "why": "Вона одна, тому is. У питанні «є» стає перед «вона»: why is she. Does не можна, бо «сумна» — не дія, а який хто є."
    },
    {
     "id": "be13",
     "uk": "Ми з України.",
     "en": "We are from Ukraine.",
     "gap": "from",
     "wrong": [
      "of",
      "in",
      "out"
     ],
     "alt": [
      "We come from Ukraine"
     ],
     "why": "«З» у значенні «звідки ти родом» — це from. Of — це «чий, чого», in — «в», out — «назовні». Ми — we, тому поряд are."
    }
   ]
  },
  {
   "id": "present",
   "level": "A1",
   "name": "Що буває зазвичай: I play",
   "rule": [
    "Так кажуть про те, що буває зазвичай: щодня, часто, ніколи. I drink coffee — я п'ю каву (взагалі п'ю, а не просто зараз).",
    "Якщо це робить хтось один — він, вона, тато, кіт, — додай до дії -s: I play, але my brother plays. Після ch, sh, s, x ставлять -es, бо інакше не вимовиш: he watches.",
    "Щоб спитати, постав на початок do: Do you play? — ти граєш? Про когось одного — does: Does he play? — він грає?",
    "Щоб заперечити — don't або doesn't: I don't play, he doesn't play. Буква s уже сидить у does, тому на самій дії її більше нема: не «he doesn't plays»."
   ],
   "video": {
    "id": "JWb_lhI5HfA",
    "min": 9,
    "by": "Легка англійська"
   },
   "lesson": [
    {
     "p": "Цей спосіб потрібен, коли говориш про те, що буває взагалі: звички, розклад, смаки, факти. Не про цю мить, а про життя."
    },
    {
     "en": "I work at night.",
     "uk": "Я працюю вночі."
    },
    {
     "en": "We live in a small town.",
     "uk": "Ми живемо в маленькому місті."
    },
    {
     "en": "Dogs like meat.",
     "uk": "Собаки люблять м'ясо."
    },
    {
     "h": "Маленька s"
    },
    {
     "p": "Коли це робить хтось один — він, вона, воно, мама, друг, — до дії додають s. Це єдине закінчення, яке треба пам'ятати, і саме його всі забувають."
    },
    {
     "en": "I play.",
     "uk": "Я граю."
    },
    {
     "en": "He plays.",
     "uk": "Він грає."
    },
    {
     "en": "My mother cooks well.",
     "uk": "Моя мама добре готує."
    },
    {
     "p": "Після ch, sh, s, x додають es, бо інакше не вимовиш."
    },
    {
     "en": "She watches films.",
     "uk": "Вона дивиться фільми."
    },
    {
     "p": "Одне слово-виняток: have — «мати» — для когось одного стає has."
    },
    {
     "en": "He has a car.",
     "uk": "У нього є машина."
    },
    {
     "h": "Як спитати"
    },
    {
     "p": "Потрібен помічник do, а для когось одного — does. Він нічого не означає, лише показує, що це питання."
    },
    {
     "en": "Do you smoke?",
     "uk": "Ти куриш?"
    },
    {
     "en": "Does she know him?",
     "uk": "Вона його знає?"
    },
    {
     "h": "Як сказати «не»"
    },
    {
     "en": "I don't eat fish.",
     "uk": "Я не їм рибу."
    },
    {
     "en": "He doesn't work here.",
     "uk": "Він тут не працює."
    },
    {
     "p": "Дивись: s перейшла до does, тому на самій дії її вже нема."
    },
    {
     "h": "Як часто"
    },
    {
     "p": "Слова always — завжди, usually — зазвичай, often — часто, sometimes — інколи, never — ніколи ставлять перед дією."
    },
    {
     "en": "I never drink coffee.",
     "uk": "Я ніколи не п'ю каву."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "He play every day.",
     "en": "He plays every day."
    },
    {
     "no": "He doesn't plays.",
     "en": "He doesn't play."
    },
    {
     "no": "Are you like music?",
     "en": "Do you like music?"
    }
   ],
   "ex": [
    {
     "id": "present0",
     "uk": "Я прокидаюся о п'ятій.",
     "en": "I wake up at five.",
     "gap": "wake",
     "wrong": [
      "wakes",
      "waking",
      "woke"
     ],
     "alt": [
      "I get up at five",
      "I wake up at five o'clock.",
      "I get up at five o'clock"
     ],
     "why": "I — це я. Коли дію робиш ти сам, вона без жодних закінчень: I wake. Буква s (wakes) з'являється лише про він, вона, воно."
    },
    {
     "id": "present1",
     "uk": "Мій брат продає одяг.",
     "en": "My brother sells clothes.",
     "gap": "sells",
     "wrong": [
      "sell",
      "selling",
      "is sell"
     ],
     "alt": [
      "My brother sells clothing"
     ],
     "why": "Мій брат — один, це «він». Коли дію робить хтось один, до неї додають s: he sells, my brother sells. Is сюди не ліпи: воно з'єднується лише з дією на -ing."
    },
    {
     "id": "present2",
     "uk": "Ти граєш щодня?",
     "en": "Do you play every day?",
     "gap": "Do",
     "wrong": [
      "Does",
      "Are",
      "Is"
     ],
     "alt": [],
     "why": "Питання про дію починають із do: воно каже «зараз буде питання». You — ти, тому do. Does — лише про він, вона. Are не можна, бо play — це дія."
    },
    {
     "id": "present3",
     "uk": "Він не п'є каву.",
     "en": "He does not drink coffee.",
     "gap": "does",
     "wrong": [
      "do",
      "is",
      "has"
     ],
     "alt": [],
     "why": "Щоб сказати «не робить», перед not потрібен помічник. Про він, вона це does: he does not. Сама дія після нього без s: drink. Do not — це про я, ти, ми, вони."
    },
    {
     "id": "present4",
     "uk": "Ми живемо разом.",
     "en": "We live together.",
     "gap": "live",
     "wrong": [
      "lives",
      "living",
      "are live"
     ],
     "alt": [],
     "why": "We — ми, нас кілька, тому дія без s: we live. Lives — лише про одного: he lives. Are біля звичайної дії не ставлять."
    },
    {
     "id": "present5",
     "uk": "Вона часто мені телефонує.",
     "en": "She often calls me.",
     "gap": "calls",
     "wrong": [
      "call",
      "calling",
      "is call"
     ],
     "alt": [
      "She often phones me",
      "She calls me often",
      "She often rings me",
      "She often telephones me"
     ],
     "why": "She — вона, одна, тому до дії додаємо s: calls. She call — найчастіша помилка: загубилась s. Is тут зайве."
    },
    {
     "id": "present6",
     "uk": "Де ти працюєш?",
     "en": "Where do you work?",
     "gap": "do",
     "wrong": [
      "does",
      "are",
      "is"
     ],
     "alt": [],
     "why": "Питаєш про дію — потрібен помічник do. Ти — you, тому do, а не does. Порядок: де + do + ти + працюєш."
    },
    {
     "id": "present7",
     "uk": "Я ніколи не спізнююся.",
     "en": "I am never late.",
     "gap": "am",
     "wrong": [
      "do",
      "is",
      "have"
     ],
     "alt": [
      "I never come late",
      "I never arrive late"
     ],
     "why": "Late — «той, що спізнюється», це не дія, а стан, тому потрібне «є». Про себе — am. Do чи have тут не працюють. Never стає одразу після am."
    },
    {
     "id": "present8",
     "uk": "Мій друг живе на Балі.",
     "en": "My friend lives in Bali.",
     "gap": "lives",
     "wrong": [
      "live",
      "living",
      "is live"
     ],
     "alt": [
      "My friend lives on Bali"
     ],
     "why": "Мій друг — один, тобто «він». До дії додаємо s: lives. Is live не буває: is дружить лише з дією на -ing."
    },
    {
     "id": "present9",
     "uk": "Магазин відчиняється о дев'ятій.",
     "en": "The shop opens at nine.",
     "gap": "opens",
     "wrong": [
      "open",
      "opening",
      "is open"
     ],
     "alt": [
      "The store opens at nine",
      "The shop opens at nine o'clock.",
      "The store opens at nine o'clock",
      "The store opens at nine.",
      "The store opens at nine o'clock."
     ],
     "why": "Магазин — одна річ, це «воно» (it). З одним до дії йде s: opens. Is open означало б «є відчинений», а тут саме відчиняється."
    },
    {
     "id": "present10",
     "uk": "Вони не їдять м'яса.",
     "en": "They do not eat meat.",
     "gap": "do",
     "wrong": [
      "does",
      "are",
      "not"
     ],
     "alt": [
      "They do not eat any meat"
     ],
     "why": "They — вони, кілька, тому помічник do: they do not. Does — про одного. Самого not мало, а are не можна, бо eat — дія."
    },
    {
     "id": "present11",
     "uk": "Вона вчить англійську?",
     "en": "Does she learn English?",
     "gap": "Does",
     "wrong": [
      "Do",
      "Is",
      "Has"
     ],
     "alt": [
      "Is she learning English",
      "Does she study English",
      "Is she studying English"
     ],
     "why": "Питання про дію: спершу помічник. Вона — одна, тому does. Букву s помічник забрав собі, тож далі просто learn, без s."
    },
    {
     "id": "present12",
     "uk": "Я зазвичай обідаю вдома.",
     "en": "I usually have lunch at home.",
     "gap": "have",
     "wrong": [
      "has",
      "having",
      "am have"
     ],
     "alt": [
      "I usually eat lunch at home",
      "Usually I have lunch at home",
      "Usually I eat lunch at home"
     ],
     "why": "I — я, тому дія без закінчень: have. Has — це про він, вона. Am біля звичайної дії не ставлять. Have lunch — «обідати», дослівно «мати обід»."
    },
    {
     "id": "present13",
     "uk": "Він завжди забуває імена.",
     "en": "He always forgets names.",
     "gap": "forgets",
     "wrong": [
      "forget",
      "forgetting",
      "is forget"
     ],
     "alt": [],
     "why": "He — він, один, тому дія з s: forgets. Слово always (завжди) підказує, що це звичка, а звички кажуть саме так, без is і без -ing."
    }
   ]
  },
  {
   "id": "articles",
   "level": "A1",
   "name": "A, an, the",
   "rule": [
    "В англійській перед предметом зазвичай стоїть маленьке слово: a або the. Українською їх нема, тому спершу дивно.",
    "A — це «якийсь, один із багатьох». Кажеш про щось уперше: I have a friend — у мене є друг. Якщо далі йде голосний звук, кажуть an, бо так легше вимовити: an apple.",
    "The — це «той самий», обидва розуміють, який саме: Close the door — зачини двері (ці, в кімнаті).",
    "Говориш про щось узагалі, у множині — не став нічого: I like dogs — я люблю собак, будь-яких."
   ],
   "video": {
    "id": "Bqo9H7w49y8",
    "min": 8,
    "by": "Легка англійська"
   },
   "lesson": [
    {
     "p": "Українською ми кажемо просто «машина». Англійською майже завжди треба уточнити, яка: «якась» чи «та сама». Для цього й потрібні a та the."
    },
    {
     "h": "A — «якийсь один»"
    },
    {
     "p": "Кажеш про щось уперше або байдуже, яке саме. Дослівно це «один»."
    },
    {
     "en": "I need a pen.",
     "uk": "Мені потрібна ручка (будь-яка)."
    },
    {
     "en": "She has a dog.",
     "uk": "У неї є собака."
    },
    {
     "p": "Так само про професію."
    },
    {
     "en": "He is a teacher.",
     "uk": "Він учитель."
    },
    {
     "h": "An — те саме, але зручніше"
    },
    {
     "p": "Якщо далі чути голосний звук, a перетворюється на an. Важливий звук, а не буква."
    },
    {
     "en": "an apple",
     "uk": "яблуко"
    },
    {
     "en": "an hour",
     "uk": "година (h тут не вимовляють)"
    },
    {
     "h": "The — «той самий»"
    },
    {
     "p": "Обидва знають, про що мова: бо вже згадували, бо воно одне або бо його видно."
    },
    {
     "en": "I bought a phone. The phone is good.",
     "uk": "Я купив телефон. Телефон хороший."
    },
    {
     "en": "Where is the kitchen?",
     "uk": "Де кухня? (у цьому домі вона одна)"
    },
    {
     "en": "The sun is hot.",
     "uk": "Сонце гаряче."
    },
    {
     "h": "Коли нічого не треба"
    },
    {
     "p": "Перед іменами й більшістю міст і країн. А також коли говориш про багато чого взагалі або про те, що не рахують."
    },
    {
     "en": "I live in Ukraine.",
     "uk": "Я живу в Україні."
    },
    {
     "en": "I like cars.",
     "uk": "Я люблю машини."
    },
    {
     "en": "Water is important.",
     "uk": "Вода важлива."
    },
    {
     "p": "Якщо вже є my, your, this, то a чи the не ставлять."
    },
    {
     "en": "This is my house.",
     "uk": "Це мій дім."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "I have car.",
     "en": "I have a car."
    },
    {
     "no": "It is a my phone.",
     "en": "It is my phone."
    },
    {
     "no": "I saw a elephant.",
     "en": "I saw an elephant."
    }
   ],
   "ex": [
    {
     "id": "articles0",
     "uk": "У мене є друг в Італії.",
     "en": "I have a friend in Italy.",
     "gap": "a",
     "wrong": [
      "an",
      "the",
      "some"
     ],
     "alt": [
      "I have got a friend in Italy"
     ],
     "why": "Кажеш про друга вперше, і це «якийсь один друг» — a. Friend починається з приголосного, тому a, а не an. The було б, якби ми вже знали, про якого друга мова."
    },
    {
     "id": "articles1",
     "uk": "Зачини двері, будь ласка.",
     "en": "Close the door, please.",
     "gap": "the",
     "wrong": [
      "a",
      "an",
      "some"
     ],
     "alt": [
      "Please close the door",
      "Shut the door, please",
      "Please shut the door"
     ],
     "why": "Обидва розуміють, які саме двері: ті, що тут. Коли зрозуміло, який саме предмет, кажуть the. A door — це «якісь двері, будь-які»."
    },
    {
     "id": "articles2",
     "uk": "Вона їсть яблуко.",
     "en": "She is eating an apple.",
     "gap": "an",
     "wrong": [
      "a",
      "any",
      "these"
     ],
     "alt": [
      "She eats an apple"
     ],
     "why": "Якесь одне яблуко — потрібне a. Але apple починається з голосного звука, а «а епл» важко вимовити, тому додають n: an apple."
    },
    {
     "id": "articles3",
     "uk": "Де ключі?",
     "en": "Where are the keys?",
     "gap": "the",
     "wrong": [
      "a",
      "an",
      "one"
     ],
     "alt": [],
     "why": "Ти шукаєш не якісь ключі, а ті самі, свої, — тому the. A й an узагалі не можна: вони про одну річ, а ключів кілька."
    },
    {
     "id": "articles4",
     "uk": "Це була гарна ідея.",
     "en": "It was a good idea.",
     "gap": "a",
     "wrong": [
      "an",
      "the",
      "some"
     ],
     "alt": [
      "That was a good idea",
      "This was a good idea",
      "It was a nice idea",
      "That was a nice idea"
     ],
     "why": "«Одна з хороших ідей» — a. Дивись на слово, що йде одразу після: good починається з приголосного, тому a, а не an."
    },
    {
     "id": "articles5",
     "uk": "Сонце дуже яскраве.",
     "en": "The sun is very bright.",
     "gap": "The",
     "wrong": [
      "A",
      "An",
      "Some"
     ],
     "alt": [],
     "why": "Сонце одне, усі знають, яке, тому завжди the sun. A sun — це «якесь одне із сонць»."
    },
    {
     "id": "articles6",
     "uk": "Я чекав годину.",
     "en": "I waited for an hour.",
     "gap": "an",
     "wrong": [
      "a",
      "the",
      "some"
     ],
     "alt": [
      "I waited an hour",
      "I was waiting for an hour"
     ],
     "why": "Година — hour, але h тут не читається: звучить «ауер», тобто з голосного. Тому an. Важить те, як слово звучить, а не як пишеться."
    },
    {
     "id": "articles7",
     "uk": "Він купив машину. Машина стара.",
     "en": "He bought a car. The car is old.",
     "gap": "The",
     "wrong": [
      "A",
      "An",
      "Some"
     ],
     "alt": [
      "He has bought a car. The car is old"
     ],
     "why": "Перший раз — a car, якась машина. Другий раз ми вже знаємо, яка: та, що він купив. Тому the car. Так завжди: спершу a, далі the."
    },
    {
     "id": "articles8",
     "uk": "Вона лікарка.",
     "en": "She is a doctor.",
     "gap": "a",
     "wrong": [
      "an",
      "the",
      "some"
     ],
     "alt": [],
     "why": "Коли кажеш, ким хтось працює, перед професією ставлять a: a doctor, дослівно «вона є один із лікарів». Українською цього слова нема, тому його й забувають."
    },
    {
     "id": "articles9",
     "uk": "Я люблю каву.",
     "en": "I like coffee.",
     "gap": "like",
     "wrong": [
      "like the",
      "like a",
      "like an"
     ],
     "alt": [
      "I love coffee"
     ],
     "why": "Ти любиш каву взагалі, будь-яку, а не якусь одну чашку. Коли щось узагалі, не ставимо нічого: ні a, ні the."
    },
    {
     "id": "articles10",
     "uk": "Мені потрібна парасолька.",
     "en": "I need an umbrella.",
     "gap": "an",
     "wrong": [
      "a",
      "any",
      "many"
     ],
     "alt": [],
     "why": "Якась одна парасоля — a, але umbrella починається з голосного звука («амбрела»), тому an."
    },
    {
     "id": "articles11",
     "uk": "Де тут туалет?",
     "en": "Where is the toilet?",
     "gap": "the",
     "wrong": [
      "a",
      "an",
      "some"
     ],
     "alt": [
      "Where is the bathroom",
      "Where is the restroom",
      "Where is the toilet here",
      "Where is the bathroom here",
      "Where is the restroom here"
     ],
     "why": "Ти питаєш про той туалет, що є в цьому закладі, тобто зрозуміло, який, — the. A toilet — «якийсь туалет десь»."
    },
    {
     "id": "articles12",
     "uk": "Він чесна людина.",
     "en": "He is an honest man.",
     "gap": "an",
     "wrong": [
      "a",
      "the",
      "some"
     ],
     "alt": [
      "He is an honest person"
     ],
     "why": "У слові honest буква h не читається: «онест». Звучить із голосного, тому an. Дивимось на слово одразу після, а не на man."
    },
    {
     "id": "articles13",
     "uk": "Місяць сьогодні великий.",
     "en": "The moon is big tonight.",
     "gap": "The",
     "wrong": [
      "A",
      "An",
      "Some"
     ],
     "alt": [
      "The moon is big today",
      "Tonight the moon is big",
      "Today the moon is big"
     ],
     "why": "Місяць на небі один, усі знають, який, — завжди the moon. Те саме, що й the sun."
    }
   ]
  },
  {
   "id": "there",
   "level": "A1",
   "name": "Де що є: there is, there are",
   "rule": [
    "Коли українською починаєш з «є», «стоїть», «лежить», «на столі є…», англійською починай зі слова there: There is a table in the room — у кімнаті є стіл.",
    "Одна річ — there is. Кілька — there are: There are two chairs — є два стільці.",
    "Спитати — міняєш місцями: Is there a bank here? — тут є банк? Заперечити: There is no water — води нема. There are no seats — місць нема."
   ],
   "video": {
    "id": "gfYPmtlpNhI",
    "min": 7,
    "by": "Легка англійська"
   },
   "lesson": [
    {
     "p": "Коли ти розповідаєш, що де є, українською кажеш: «на столі книжка», «поруч є магазин». Англійською таке речення починають зі слова there. Перекладати його не треба, це просто початок."
    },
    {
     "h": "Одне чи кілька"
    },
    {
     "p": "Одна річ — there is, кілька — there are."
    },
    {
     "en": "There is a book on the table.",
     "uk": "На столі книжка."
    },
    {
     "en": "There are three rooms in the house.",
     "uk": "У будинку три кімнати."
    },
    {
     "en": "There's a shop near here.",
     "uk": "Тут поруч є магазин."
    },
    {
     "p": "Порядок такий: there is, потім що саме, і лише в кінці — де. Українською ми часто робимо навпаки."
    },
    {
     "p": "Те, чого не рахують поштучно, — як одне."
    },
    {
     "en": "There is milk in the fridge.",
     "uk": "У холодильнику є молоко."
    },
    {
     "h": "Як спитати"
    },
    {
     "p": "Поміняй місцями."
    },
    {
     "en": "Is there a bus stop here?",
     "uk": "Тут є зупинка?"
    },
    {
     "en": "Are there any questions?",
     "uk": "Є питання?"
    },
    {
     "en": "Yes, there is.",
     "uk": "Так, є."
    },
    {
     "h": "Як сказати «нема»"
    },
    {
     "p": "Найпростіше — слово no."
    },
    {
     "en": "There is no hot water.",
     "uk": "Гарячої води нема."
    },
    {
     "en": "There are no free tables.",
     "uk": "Вільних столиків нема."
    },
    {
     "en": "There isn't any bread.",
     "uk": "Хліба нема."
    },
    {
     "h": "Не сплутай"
    },
    {
     "p": "There is a car — «є якась машина», кажеш про неї вперше. It is a car — «це машина», пояснюєш, що воно таке."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "In the room is a table.",
     "en": "There is a table in the room."
    },
    {
     "no": "There is two chairs.",
     "en": "There are two chairs."
    },
    {
     "no": "Have here a bank?",
     "en": "Is there a bank here?"
    }
   ],
   "ex": [
    {
     "id": "there0",
     "uk": "На столі є чашка.",
     "en": "There is a cup on the table.",
     "gap": "is",
     "wrong": [
      "are",
      "have",
      "be"
     ],
     "alt": [
      "On the table there is a cup",
      "There is a cup on the desk"
     ],
     "why": "«На столі є чашка» — починаємо з there. Чашка одна, тому is. Якби чашок було кілька, було б there are. Have — це «мати», а стіл чашку не «має»."
    },
    {
     "id": "there1",
     "uk": "Тут поруч є банк?",
     "en": "Is there a bank near here?",
     "gap": "Is",
     "wrong": [
      "Are",
      "Does",
      "Has"
     ],
     "alt": [
      "Is there a bank nearby",
      "Is there a bank around here",
      "Is there a bank close by",
      "Is there a bank here"
     ],
     "why": "Питаєш, чи є щось десь: is стає на початок, перед there. Банк один, тому is, а не are. Does — лише для питань про дію."
    },
    {
     "id": "there2",
     "uk": "У місті багато кафе.",
     "en": "There are many cafes in the city.",
     "gap": "are",
     "wrong": [
      "is",
      "have",
      "has"
     ],
     "alt": [
      "There are a lot of cafes in the city",
      "There are many cafes in town",
      "There are lots of cafes in the city",
      "There are a lot of cafes in town",
      "The city has many cafes",
      "The city has a lot of cafes",
      "In the city there are many cafes"
     ],
     "why": "Кав'ярень багато — отже are. Дивись на те, чого є: cafes — кілька, тому there are. Have кажуть, коли хтось щось має."
    },
    {
     "id": "there3",
     "uk": "У холодильнику нічого нема.",
     "en": "There is nothing in the fridge.",
     "gap": "There",
     "wrong": [
      "It",
      "They",
      "Here"
     ],
     "alt": [
      "There is not anything in the fridge",
      "The fridge is empty"
     ],
     "why": "Коли кажеш, що десь щось є або нема, починай із there. It — це «воно» про щось уже відоме, а тут ми вперше кажемо, що там лежить."
    },
    {
     "id": "there4",
     "uk": "Скільки людей у кімнаті?",
     "en": "How many people are there in the room?",
     "gap": "there",
     "wrong": [
      "they",
      "it",
      "this"
     ],
     "alt": [
      "How many people are in the room",
      "How many people are here in the room"
     ],
     "why": "Питання «скільки їх є»: there нікуди не дівається, лише стає після are: are there. They — «вони», а тут треба саме «є»."
    },
    {
     "id": "there5",
     "uk": "Нема проблем.",
     "en": "There is no problem.",
     "gap": "no",
     "wrong": [
      "not",
      "none",
      "nothing"
     ],
     "alt": [
      "No problem",
      "There are no problems",
      "No problems"
     ],
     "why": "Перед предметом «нема, жодного» — це no: no problem. Not ставлять після «є»: there is not a problem. None кажуть саме, без предмета далі."
    },
    {
     "id": "there6",
     "uk": "Біля дому був парк.",
     "en": "There was a park near the house.",
     "gap": "was",
     "wrong": [
      "were",
      "is",
      "had"
     ],
     "alt": [
      "There was a park by the house",
      "There was a park next to the house",
      "Near the house there was a park",
      "There was a park near my house"
     ],
     "why": "Парк був колись — потрібне минуле: замість is кажемо was. Парк один, тому was, а не were. Had — це «мав»."
    },
    {
     "id": "there7",
     "uk": "Вільних місць нема.",
     "en": "There are no free seats.",
     "gap": "no",
     "wrong": [
      "not",
      "none",
      "any"
     ],
     "alt": [
      "There are not any free seats",
      "There are no available seats",
      "There are no seats available",
      "There are no empty seats",
      "No free seats"
     ],
     "why": "Seats — предмет, а перед предметом «жодних» — це no. None стоїть лише саме, без слова після. Any просило б not: there are not any seats."
    },
    {
     "id": "there8",
     "uk": "У моїй сім'ї троє людей.",
     "en": "There are three people in my family.",
     "gap": "are",
     "wrong": [
      "is",
      "have",
      "be"
     ],
     "alt": [
      "In my family there are three people",
      "There are three of us in my family"
     ],
     "why": "Людей троє, кілька, тому are. Українською «у моїй сім'ї», і рука тягнеться до have, але тут «є троє людей»: there are."
    },
    {
     "id": "there9",
     "uk": "Під ліжком щось є.",
     "en": "There is something under the bed.",
     "gap": "There",
     "wrong": [
      "It",
      "They",
      "This"
     ],
     "alt": [
      "Under the bed there is something",
      "Something is under the bed"
     ],
     "why": "Під ліжком щось є — починаємо з there. It is something — це вже «воно є чимось», інше значення."
    },
    {
     "id": "there10",
     "uk": "Чи є ще кава?",
     "en": "Is there any coffee left?",
     "gap": "there",
     "wrong": [
      "it",
      "they",
      "this"
     ],
     "alt": [
      "Is there any more coffee",
      "Is there more coffee",
      "Is there still any coffee",
      "Is there still some coffee",
      "Is there still coffee"
     ],
     "why": "«Чи є ще кава?» — is, а за ним there. Слово there обов'язкове: саме воно означає «є десь»."
    },
    {
     "id": "there11",
     "uk": "Учора було багато людей.",
     "en": "There were many people yesterday.",
     "gap": "were",
     "wrong": [
      "was",
      "are",
      "had"
     ],
     "alt": [
      "There were a lot of people yesterday",
      "Yesterday there were many people",
      "Yesterday there were a lot of people",
      "There were lots of people yesterday"
     ],
     "why": "Учора — минуле, а людей багато. Про кількох у минулому кажуть were: there were. Was — про одного, are — про зараз."
    },
    {
     "id": "there12",
     "uk": "Скоро буде дощ.",
     "en": "There will be rain soon.",
     "gap": "be",
     "wrong": [
      "is",
      "are",
      "being"
     ],
     "alt": [
      "It will rain soon",
      "It is going to rain soon",
      "Soon there will be rain",
      "There will soon be rain",
      "Soon it will rain",
      "It will soon rain",
      "It is about to rain"
     ],
     "why": "Will — це майбутнє, а після нього слово завжди в найпростішому вигляді. Для is, am, are найпростіший вигляд — be. Тому will be."
    },
    {
     "id": "there13",
     "uk": "Тут нема чого робити.",
     "en": "There is nothing to do here.",
     "gap": "nothing",
     "wrong": [
      "anything",
      "not",
      "none"
     ],
     "alt": [
      "Here there is nothing to do",
      "There is not anything to do here"
     ],
     "why": "В англійському реченні «не» буває лише одне. Is тут без not, тому саме nothing (нічого) робить заперечення. Anything було б після not: there is not anything."
    }
   ]
  },
  {
   "id": "quantity",
   "level": "A1",
   "name": "Багато й трохи: many, much, some",
   "rule": [
    "«Багато» англійською буває різне. Можеш порахувати поштучно (друзі, книжки) — many: many friends. Не можеш (час, вода, гроші) — much: much time.",
    "Не хочеш думати — кажи a lot of. Воно підходить до всього: a lot of friends, a lot of money. Так у розмові найчастіше й кажуть.",
    "«Трохи, кілька» — some: I have some money — у мене є трохи грошей. У питаннях і запереченнях замість нього any: Do you have any money? I don't have any money."
   ],
   "video": {
    "id": "gfYPmtlpNhI",
    "min": 7,
    "by": "Легка англійська"
   },
   "lesson": [
    {
     "p": "Щоб сказати «багато», спершу спитай себе: чи можу я це порахувати поштучно?"
    },
    {
     "h": "Рахується і не рахується"
    },
    {
     "p": "Книжки, друзі, дні рахуються: одна, дві, три. Вода, час, гроші — ні: не скажеш «три води», доводиться казати «три склянки води». Гроші англійською теж не рахуються, рахують долари."
    },
    {
     "h": "Багато"
    },
    {
     "p": "Що рахується — many. Що не рахується — much."
    },
    {
     "en": "How many people are there?",
     "uk": "Скільки там людей?"
    },
    {
     "en": "How much time do we have?",
     "uk": "Скільки в нас часу?"
    },
    {
     "en": "How much is it?",
     "uk": "Скільки це коштує?"
    },
    {
     "p": "У звичайних реченнях, де ти щось стверджуєш, легше казати a lot of. Воно підходить до всього."
    },
    {
     "en": "I have a lot of work.",
     "uk": "У мене багато роботи."
    },
    {
     "en": "She has a lot of friends.",
     "uk": "У неї багато друзів."
    },
    {
     "p": "Much і many частіше живуть у питаннях і зі словом «не»."
    },
    {
     "en": "I don't have much money.",
     "uk": "У мене небагато грошей."
    },
    {
     "h": "Мало"
    },
    {
     "p": "Що рахується — a few, кілька. Що не рахується — a little, трохи."
    },
    {
     "en": "I need a few days.",
     "uk": "Мені треба кілька днів."
    },
    {
     "en": "Just a little sugar.",
     "uk": "Лише трохи цукру."
    },
    {
     "h": "Some і any"
    },
    {
     "p": "Some — «трохи, якісь». Any кажуть у питаннях і з «не»."
    },
    {
     "en": "There is some coffee.",
     "uk": "Є трохи кави."
    },
    {
     "en": "Do you have any plans?",
     "uk": "У тебе є якісь плани?"
    },
    {
     "en": "I don't have any questions.",
     "uk": "У мене немає питань."
    },
    {
     "p": "Коли щось пропонуєш, кажи some навіть у питанні."
    },
    {
     "en": "Would you like some tea?",
     "uk": "Хочеш чаю?"
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "much friends",
     "en": "many friends"
    },
    {
     "no": "many money",
     "en": "a lot of money"
    },
    {
     "no": "I don't have some time.",
     "en": "I don't have any time."
    }
   ],
   "ex": [
    {
     "id": "quantity0",
     "uk": "У мене багато роботи.",
     "en": "I have a lot of work.",
     "gap": "a lot of",
     "wrong": [
      "many",
      "a few",
      "any"
     ],
     "alt": [
      "I have lots of work",
      "I have much work",
      "I have plenty of work",
      "I have a lot of work to do"
     ],
     "why": "A lot of — «багато», і підходить до всього. Many — лише до того, що рахують поштучно, а роботу (work) поштучно не рахують. A few теж тільки для поштучного."
    },
    {
     "id": "quantity1",
     "uk": "У нас небагато часу.",
     "en": "We do not have much time.",
     "gap": "much",
     "wrong": [
      "many",
      "a few",
      "some"
     ],
     "alt": [
      "We do not have a lot of time",
      "We have little time",
      "We have not got much time"
     ],
     "why": "Час не порахуєш поштучно: не скажеш «три часи». Для такого — much. Many — для того, що рахують: many friends."
    },
    {
     "id": "quantity2",
     "uk": "Скільки це коштує?",
     "en": "How much is it?",
     "gap": "much",
     "wrong": [
      "many",
      "more",
      "long"
     ],
     "alt": [
      "How much does it cost",
      "How much is this",
      "How much does this cost",
      "How much is that",
      "How much does that cost"
     ],
     "why": "«Скільки коштує» — це how much, бо йдеться про гроші, а їх як купу не рахують поштучно. Просто запам'ятай цілим: How much is it?"
    },
    {
     "id": "quantity3",
     "uk": "Скільки в тебе братів?",
     "en": "How many brothers do you have?",
     "gap": "many",
     "wrong": [
      "much",
      "more",
      "any"
     ],
     "alt": [
      "How many brothers have you got"
     ],
     "why": "Братів можна порахувати: один, два, три. Тому many. Much — для того, що не рахують: час, вода, гроші."
    },
    {
     "id": "quantity4",
     "uk": "У тебе є питання?",
     "en": "Do you have any questions?",
     "gap": "any",
     "wrong": [
      "much",
      "a",
      "every"
     ],
     "alt": [
      "Have you got any questions",
      "Do you have a question",
      "Do you have questions",
      "Have you got a question",
      "Do you have some questions"
     ],
     "why": "У питаннях «якісь, хоч які-небудь» — це any. Much не можна, бо питання рахують поштучно, а a — лише про одне, тут questions кілька."
    },
    {
     "id": "quantity5",
     "uk": "Мені треба трохи води.",
     "en": "I need some water.",
     "gap": "some",
     "wrong": [
      "many",
      "a",
      "any"
     ],
     "alt": [
      "I need a little water",
      "I need a bit of water",
      "I need a little bit of water"
     ],
     "why": "Воду поштучно не рахують, тому a (одна) і many не можна. «Трохи, якоїсь» у звичайному реченні — some. Any чекає питання або not."
    },
    {
     "id": "quantity6",
     "uk": "У мене мало друзів тут.",
     "en": "I have few friends here.",
     "gap": "few",
     "wrong": [
      "little",
      "much",
      "any"
     ],
     "alt": [
      "I do not have many friends here",
      "I have only a few friends here",
      "I only have a few friends here",
      "Here I have few friends"
     ],
     "why": "Друзів рахують, тому few — «мало». Little теж «мало», але для того, що не рахують: little time."
    },
    {
     "id": "quantity7",
     "uk": "Грошей не лишилось.",
     "en": "There is no money left.",
     "gap": "no",
     "wrong": [
      "not",
      "any",
      "none"
     ],
     "alt": [
      "There is not any money left",
      "There is no more money",
      "No money left",
      "No money is left",
      "We have no money left",
      "I have no money left"
     ],
     "why": "Перед предметом «зовсім нема» — це no: no money. Not стояло б з is і просило б any: there is not any money. None — лише без слова після."
    },
    {
     "id": "quantity8",
     "uk": "Він випиває забагато кави.",
     "en": "He drinks too much coffee.",
     "gap": "much",
     "wrong": [
      "many",
      "lot",
      "more"
     ],
     "alt": [],
     "why": "Каву як напій не рахують, тому «забагато» — too much. Too many — про поштучне: too many people. A lot після too не ставлять."
    },
    {
     "id": "quantity9",
     "uk": "Скільки годин ти спиш?",
     "en": "How many hours do you sleep?",
     "gap": "many",
     "wrong": [
      "much",
      "long",
      "more"
     ],
     "alt": [
      "How long do you sleep"
     ],
     "why": "Години рахують: одна, дві, вісім. Тому many. How much — для того, що не рахують. How long — окреме питання, без слова hours."
    },
    {
     "id": "quantity10",
     "uk": "Я маю кілька ідей.",
     "en": "I have a few ideas.",
     "gap": "a few",
     "wrong": [
      "a little",
      "much",
      "any"
     ],
     "alt": [
      "I have some ideas",
      "I have several ideas",
      "I have got a few ideas",
      "I have got some ideas",
      "I have a couple of ideas"
     ],
     "why": "A few — «кілька», для того, що рахують: ideas. A little — «трохи», для того, що не рахують: молоко, час."
    },
    {
     "id": "quantity11",
     "uk": "Залишилось трохи молока.",
     "en": "There is a little milk left.",
     "gap": "a little",
     "wrong": [
      "a few",
      "many",
      "any"
     ],
     "alt": [
      "There is some milk left",
      "There is a bit of milk left",
      "There is a little bit of milk left",
      "There is still some milk left",
      "A little milk is left"
     ],
     "why": "Молоко поштучно не рахують, тому a little — «трохи». A few — «кілька», і лише для поштучного: a few ideas."
    },
    {
     "id": "quantity12",
     "uk": "Він не має друзів тут.",
     "en": "He does not have any friends here.",
     "gap": "any",
     "wrong": [
      "some",
      "no",
      "much"
     ],
     "alt": [
      "He has no friends here",
      "He does not have friends here",
      "He has not got any friends here",
      "Here he does not have any friends"
     ],
     "why": "Коли в реченні вже є not, «жодних» — це any. No було б другим «не», а англійською «не» буває лише одне. Some — для звичайних речень без not."
    },
    {
     "id": "quantity13",
     "uk": "Купи хліба, будь ласка.",
     "en": "Buy some bread, please.",
     "gap": "some",
     "wrong": [
      "a",
      "many",
      "few"
     ],
     "alt": [
      "Please buy some bread",
      "Buy bread, please",
      "Please buy bread",
      "Get some bread, please"
     ],
     "why": "Хліб англійською не рахують поштучно, тому не a bread. «Трохи, якогось» — some bread. Many й few теж лише для поштучного."
    }
   ]
  },
  {
   "id": "continuous",
   "level": "A2",
   "name": "Просто зараз: I am playing",
   "rule": [
    "Так кажуть про те, що відбувається просто зараз, поки ми говоримо: I am playing — я зараз граю.",
    "Складається з двох частин: «є» (am, is, are) і дія з -ing на кінці. She is sleeping — вона зараз спить. Забудеш одну з частин — буде помилка.",
    "Відчуй різницю: I play every day — граю щодня, звичка. I am playing — граю ось цієї миті, не відволікай.",
    "Слова know (знати), want (хотіти), like (любити), need (потребувати) з -ing не кажуть, навіть коли це зараз: I know, а не «I am knowing»."
   ],
   "video": {
    "id": "5OdRqOithV4",
    "min": 9,
    "by": "Легка англійська"
   },
   "lesson": [
    {
     "p": "Цей спосіб — про дію, яка йде саме зараз. Уяви, що ти знімаєш відео й коментуєш: «він біжить», «вона дзвонить», «я їм»."
    },
    {
     "h": "З чого складається"
    },
    {
     "p": "Потрібні дві частини: am, is або are — і дія із закінченням ing. Обидві обов'язкові."
    },
    {
     "en": "I am working.",
     "uk": "Я зараз працюю."
    },
    {
     "en": "She is talking on the phone.",
     "uk": "Вона зараз говорить по телефону."
    },
    {
     "en": "They are waiting for us.",
     "uk": "Вони на нас чекають."
    },
    {
     "h": "Маленькі зміни на письмі"
    },
    {
     "p": "Німа e на кінці зникає: make — making, drive — driving. У коротких словах остання буква подвоюється: run — running, sit — sitting."
    },
    {
     "h": "Питання і «не»"
    },
    {
     "p": "Усе як з am, is, are: переставляєш або додаєш not."
    },
    {
     "en": "Are you listening?",
     "uk": "Ти слухаєш?"
    },
    {
     "en": "What are you doing?",
     "uk": "Що ти робиш?"
    },
    {
     "en": "I'm not sleeping.",
     "uk": "Я не сплю."
    },
    {
     "h": "Звичка чи зараз"
    },
    {
     "p": "Порівняй."
    },
    {
     "en": "I drink tea.",
     "uk": "Я п'ю чай (узагалі)."
    },
    {
     "en": "I'm drinking tea.",
     "uk": "Я п'ю чай (ось, із чашкою)."
    },
    {
     "p": "Слова now — зараз, at the moment — цієї миті, look — глянь підказують, що це про зараз."
    },
    {
     "p": "Так само кажуть про домовлене на найближчий час."
    },
    {
     "en": "I'm meeting a friend tomorrow.",
     "uk": "Завтра я зустрічаюся з другом."
    },
    {
     "h": "Слова, які цього не люблять"
    },
    {
     "p": "Know, understand, want, need, like, love — це не дії, а стани. Їх кажуть без ing."
    },
    {
     "en": "I need help.",
     "uk": "Мені потрібна допомога."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "I working now.",
     "en": "I am working now."
    },
    {
     "no": "She is sleep.",
     "en": "She is sleeping."
    },
    {
     "no": "I am wanting coffee.",
     "en": "I want coffee."
    }
   ],
   "ex": [
    {
     "id": "continuous0",
     "uk": "Я зараз працюю.",
     "en": "I am working now.",
     "gap": "working",
     "wrong": [
      "work",
      "works",
      "worked"
     ],
     "alt": [
      "I am working right now",
      "Now I am working",
      "I am now working",
      "I am working at the moment",
      "Right now I am working"
     ],
     "why": "Now — зараз. Те, що відбувається в цю мить, складається з двох частин: am + дія з -ing. Am тут уже стоїть, бракує -ing: working."
    },
    {
     "id": "continuous1",
     "uk": "Що ти робиш?",
     "en": "What are you doing?",
     "gap": "doing",
     "wrong": [
      "do",
      "does",
      "done"
     ],
     "alt": [],
     "why": "Питаємо, що робиш саме зараз. Are вже є, отже дія має бути з -ing: doing. Без -ing друга половина загублена."
    },
    {
     "id": "continuous2",
     "uk": "Вона розмовляє по телефону.",
     "en": "She is talking on the phone.",
     "gap": "is",
     "wrong": [
      "are",
      "does",
      "has"
     ],
     "alt": [
      "She is speaking on the phone",
      "She is on the phone"
     ],
     "why": "Вона зараз говорить: «є» + talking. Вона одна, тому is. Does не дружить з -ing: воно йде лише з простою дією, does she talk."
    },
    {
     "id": "continuous3",
     "uk": "Вони зараз не сплять.",
     "en": "They are not sleeping.",
     "gap": "sleeping",
     "wrong": [
      "sleep",
      "sleeps",
      "slept"
     ],
     "alt": [
      "They are not sleeping now",
      "They are not sleeping right now",
      "They are not asleep",
      "They are not asleep now",
      "Now they are not sleeping"
     ],
     "why": "Зараз не сплять: are not + дія з -ing. Якщо бачиш am, is або are перед дією, на кінці дії має бути -ing."
    },
    {
     "id": "continuous4",
     "uk": "Дивись, іде дощ!",
     "en": "Look, it is raining!",
     "gap": "raining",
     "wrong": [
      "rain",
      "rains",
      "rained"
     ],
     "alt": [],
     "why": "Look — «дивись»: це відбувається просто зараз. Is уже стоїть, отже rain отримує -ing: raining."
    },
    {
     "id": "continuous5",
     "uk": "Я знаю відповідь.",
     "en": "I know the answer.",
     "gap": "know",
     "wrong": [
      "am knowing",
      "knowing",
      "knows"
     ],
     "alt": [],
     "why": "Know (знати) — не процес, на нього не можна подивитись. Такі слова з -ing не кажуть, навіть коли це зараз: просто I know. Без s, бо я."
    },
    {
     "id": "continuous6",
     "uk": "Чому ти смієшся?",
     "en": "Why are you laughing?",
     "gap": "are",
     "wrong": [
      "do",
      "is",
      "does"
     ],
     "alt": [],
     "why": "Laughing — з -ing, отже перед ним має бути «є». Ти — you, тому are. Do ходить лише з простою дією: do you laugh."
    },
    {
     "id": "continuous7",
     "uk": "Ми чекаємо на друга.",
     "en": "We are waiting for a friend.",
     "gap": "waiting",
     "wrong": [
      "wait",
      "waits",
      "waited"
     ],
     "alt": [
      "We are waiting for our friend",
      "We are waiting for the friend"
     ],
     "why": "Чекаємо зараз: are + waiting. Після are дія обов'язково з -ing."
    },
    {
     "id": "continuous8",
     "uk": "Хто співає?",
     "en": "Who is singing?",
     "gap": "singing",
     "wrong": [
      "sings",
      "sing",
      "sang"
     ],
     "alt": [
      "Who sings"
     ],
     "why": "Is уже стоїть, тому дія з -ing: singing. Who sings теж буває, але без is, і це вже «хто взагалі співає»."
    },
    {
     "id": "continuous9",
     "uk": "Він шукає роботу.",
     "en": "He is looking for a job.",
     "gap": "looking",
     "wrong": [
      "look",
      "looks",
      "looked"
     ],
     "alt": [
      "He is looking for work",
      "He is searching for a job",
      "He is searching for work"
     ],
     "why": "Він шукає зараз, у ці дні: is + looking. He is look не буває: після is дія завжди з -ing."
    },
    {
     "id": "continuous10",
     "uk": "Цього тижня я не працюю.",
     "en": "I am not working this week.",
     "gap": "working",
     "wrong": [
      "work",
      "works",
      "worked"
     ],
     "alt": [
      "This week I am not working",
      "I do not work this week",
      "This week I do not work"
     ],
     "why": "This week — цього тижня, тимчасово. Це теж «зараз», просто ширше. Am not вже є, додаємо working."
    },
    {
     "id": "continuous11",
     "uk": "Ти мене слухаєш?",
     "en": "Are you listening to me?",
     "gap": "listening",
     "wrong": [
      "listen",
      "listens",
      "listened"
     ],
     "alt": [],
     "why": "Питаєш про цю мить: are + ти + listening. Are на початку вимагає -ing на кінці дії."
    },
    {
     "id": "continuous12",
     "uk": "Стає темно.",
     "en": "It is getting dark.",
     "gap": "getting",
     "wrong": [
      "get",
      "gets",
      "got"
     ],
     "alt": [],
     "why": "Темнішає просто зараз, на очах: is + getting. Після is дія з -ing. Get тут означає «ставати»."
    },
    {
     "id": "continuous13",
     "uk": "Вона хоче пити.",
     "en": "She wants to drink.",
     "gap": "wants",
     "wrong": [
      "is wanting",
      "want",
      "wanting"
     ],
     "alt": [
      "She is thirsty",
      "She wants something to drink"
     ],
     "why": "Want (хотіти) з -ing не кажуть, навіть коли хоче зараз. Тому проста форма. Вона одна, тому з s: wants."
    }
   ]
  },
  {
   "id": "past",
   "level": "A2",
   "name": "Було й закінчилось: I played",
   "rule": [
    "Так кажуть про те, що було й закінчилось: вчора, торік, дві години тому.",
    "Зазвичай просто додай -ed: play — played, work — worked. Але найчастіші слова мають свою форму, її треба запам'ятати: go — went (пішов), see — saw (побачив), buy — bought (купив).",
    "Щоб спитати, постав на початок did: Did you call? — ти дзвонив? Щоб заперечити — didn't: I didn't call — я не дзвонив.",
    "Минуле вже сидить у did, тому сама дія повертається у звичайний вигляд: I went, але I didn't go. Не «didn't went»."
   ],
   "video": {
    "id": "Imrzf4EKPoc",
    "min": 16,
    "by": "Легка англійська"
   },
   "lesson": [
    {
     "p": "Дія була, закінчилась, крапка. Вчора, торік, уранці, у дитинстві — усе це сюди."
    },
    {
     "h": "Звичайні слова"
    },
    {
     "p": "До них додають ed, і для всіх однаково: я, він, вони — без різниці."
    },
    {
     "en": "I worked yesterday.",
     "uk": "Учора я працював."
    },
    {
     "en": "She called me.",
     "uk": "Вона мені подзвонила."
    },
    {
     "en": "We stayed at home.",
     "uk": "Ми лишилися вдома."
    },
    {
     "h": "Норовливі слова"
    },
    {
     "p": "Найчастіші слова мають свою минулу форму. Правила нема, їх запам'ятовують помалу, у фразах. Ось ті, що трапляються щодня: go — went, have — had, do — did, see — saw, get — got, say — said, make — made, take — took, come — came, buy — bought."
    },
    {
     "en": "I went to the shop.",
     "uk": "Я пішов у магазин."
    },
    {
     "en": "He said yes.",
     "uk": "Він сказав «так»."
    },
    {
     "en": "We had a good day.",
     "uk": "У нас був гарний день."
    },
    {
     "h": "Окремо про «був»"
    },
    {
     "p": "Для am, is, are минуле таке: was — про одного, were — про кількох і про «ти»."
    },
    {
     "en": "I was tired.",
     "uk": "Я був утомлений."
    },
    {
     "en": "They were at home.",
     "uk": "Вони були вдома."
    },
    {
     "h": "Як спитати й заперечити"
    },
    {
     "p": "Помічник did бере минуле на себе, а дія вертається у звичайний вигляд."
    },
    {
     "en": "Did you see it?",
     "uk": "Ти це бачив?"
    },
    {
     "en": "Where did you go?",
     "uk": "Куди ти ходив?"
    },
    {
     "en": "I didn't know.",
     "uk": "Я не знав."
    },
    {
     "p": "З was і were помічник не потрібен."
    },
    {
     "en": "Were you there?",
     "uk": "Ти там був?"
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "I didn't went.",
     "en": "I didn't go."
    },
    {
     "no": "Did you saw him?",
     "en": "Did you see him?"
    },
    {
     "no": "He goed home.",
     "en": "He went home."
    }
   ],
   "ex": [
    {
     "id": "past0",
     "uk": "Учора я пішов спати рано.",
     "en": "I went to bed early yesterday.",
     "gap": "went",
     "wrong": [
      "go",
      "goed",
      "gone"
     ],
     "alt": [
      "Yesterday I went to bed early",
      "I went to sleep early yesterday",
      "Yesterday I went to sleep early"
     ],
     "why": "Yesterday — вчора, тож дія минула. Go у минулому має свою форму: went. Goed не існує. Gone — інша форма, самостійно не ходить, лише з have."
    },
    {
     "id": "past1",
     "uk": "Ти бачив цей фільм?",
     "en": "Did you see this film?",
     "gap": "see",
     "wrong": [
      "saw",
      "seen",
      "seeing"
     ],
     "alt": [
      "Did you see this movie",
      "Have you seen this film",
      "Have you seen this movie",
      "Did you watch this film",
      "Did you watch this movie",
      "Have you watched this film",
      "Did you see this movie?",
      "Have you watched this movie"
     ],
     "why": "Минуле вже сидить у did. Двічі його не показують, тому дія повертається в звичайний вигляд: see. Did you saw — дві минулі форми, зайве."
    },
    {
     "id": "past2",
     "uk": "Ми купили квитки минулого тижня.",
     "en": "We bought the tickets last week.",
     "gap": "bought",
     "wrong": [
      "buy",
      "buyed",
      "buying"
     ],
     "alt": [
      "We bought tickets last week",
      "Last week we bought tickets",
      "Last week we bought the tickets"
     ],
     "why": "Last week — минулого тижня. Buy у минулому — bought, це треба просто запам'ятати. Слова buyed не існує."
    },
    {
     "id": "past3",
     "uk": "Я не знав про це.",
     "en": "I did not know about it.",
     "gap": "did",
     "wrong": [
      "do",
      "was",
      "have"
     ],
     "alt": [
      "I did not know about that",
      "I did not know about this",
      "I did not know that",
      "I did not know this",
      "I did not know it"
     ],
     "why": "Заперечення в минулому — did not. Do not — це про зараз. Was not не годиться, бо know — дія, а was замінює лише «є»."
    },
    {
     "id": "past4",
     "uk": "Вона приїхала два дні тому.",
     "en": "She came two days ago.",
     "gap": "came",
     "wrong": [
      "come",
      "comes",
      "coming"
     ],
     "alt": [
      "She arrived two days ago",
      "Two days ago she came",
      "Two days ago she arrived"
     ],
     "why": "Ago — «тому», отже минуле. Come у минулому — came. Просто come — це про звичку, а вона вже прийшла."
    },
    {
     "id": "past5",
     "uk": "Де ти був учора?",
     "en": "Where were you yesterday?",
     "gap": "were",
     "wrong": [
      "was",
      "did",
      "are"
     ],
     "alt": [],
     "why": "«Де ти був» — тут нема дії, лише «є», тільки в минулому. Для are це were. You завжди з were, навіть коли людина одна. Did потрібне лише з дією."
    },
    {
     "id": "past6",
     "uk": "Він програв усі гроші.",
     "en": "He lost all the money.",
     "gap": "lost",
     "wrong": [
      "lose",
      "losed",
      "losing"
     ],
     "alt": [
      "He lost all his money",
      "He lost all of the money",
      "He lost all of his money",
      "He has lost all the money",
      "He has lost all his money"
     ],
     "why": "Він уже загубив, це минуле. Lose має свою форму: lost. Losed не існує."
    },
    {
     "id": "past7",
     "uk": "Було дуже смішно.",
     "en": "It was very funny.",
     "gap": "was",
     "wrong": [
      "were",
      "did",
      "is"
     ],
     "alt": [
      "That was very funny",
      "It was really funny"
     ],
     "why": "«Було» про одне (it) — was. Were — про кількох і про you. Did не можна, бо «смішно» — не дія."
    },
    {
     "id": "past8",
     "uk": "Я зустрів його в Києві.",
     "en": "I met him in Kyiv.",
     "gap": "met",
     "wrong": [
      "meet",
      "meeted",
      "meeting"
     ],
     "alt": [
      "I met him in Kiev"
     ],
     "why": "Минуле. Meet має свою форму: met. Meeted не існує. Просто запам'ятай пару: meet — met."
    },
    {
     "id": "past9",
     "uk": "О котрій ти прокинувся?",
     "en": "What time did you wake up?",
     "gap": "did",
     "wrong": [
      "do",
      "were",
      "have"
     ],
     "alt": [
      "When did you wake up",
      "At what time did you wake up",
      "What time did you get up",
      "When did you get up"
     ],
     "why": "Питання про дію в минулому починає помічник did. Далі дія звичайна: wake. Do питало б про звичку, а were не дружить із дією."
    },
    {
     "id": "past10",
     "uk": "Він нічого не сказав.",
     "en": "He did not say anything.",
     "gap": "say",
     "wrong": [
      "said",
      "says",
      "saying"
     ],
     "alt": [
      "He said nothing"
     ],
     "why": "Did not уже показало, що це минуле, тому дія звичайна: say. Did not said — минуле двічі, так не можна."
    },
    {
     "id": "past11",
     "uk": "Ми грали всю ніч.",
     "en": "We played all night.",
     "gap": "played",
     "wrong": [
      "play",
      "plays",
      "playing"
     ],
     "alt": [
      "We were playing all night",
      "We played the whole night",
      "We played all night long"
     ],
     "why": "All night — всю ніч, і це вже закінчилось. Play — звичайне слово, просто додаємо -ed: played."
    },
    {
     "id": "past12",
     "uk": "Вона дала мені гарну пораду.",
     "en": "She gave me good advice.",
     "gap": "gave",
     "wrong": [
      "give",
      "gived",
      "given"
     ],
     "alt": [
      "She gave me some good advice",
      "She gave me a good piece of advice",
      "She gave me a piece of good advice"
     ],
     "why": "Вона вже дала, це минуле. Give має свою форму: gave. Gived не існує, а given самостійно не ходить, лише з have."
    },
    {
     "id": "past13",
     "uk": "Я був удома, бо захворів.",
     "en": "I was at home because I was ill.",
     "gap": "because",
     "wrong": [
      "so",
      "but",
      "although"
     ],
     "alt": [
      "I was at home because I got ill",
      "I was at home because I was sick",
      "I was home because I was sick",
      "I was at home because I got sick",
      "I was at home because I fell ill",
      "I was home because I was ill",
      "I was home because I got ill",
      "I was home because I got sick"
     ],
     "why": "Because — «бо, тому що»: далі йде причина. So — «тому», після нього йде наслідок. But — «але», although — «хоча»."
    }
   ]
  },
  {
   "id": "future",
   "level": "A2",
   "name": "Що буде: going to і will",
   "rule": [
    "Майбутнє кажуть двома способами. Якщо ти вже вирішив, є план, — be going to: I am going to move — я збираюсь переїхати.",
    "Так само, коли вже видно, що зараз станеться: It is going to rain — зараз піде дощ, он які хмари.",
    "Якщо вирішив щойно, обіцяєш або припускаєш, — will: I'll help you — я тобі допоможу. I will call you — я подзвоню.",
    "Після will дія завжди у звичайному вигляді: she will come. Без to і без -s."
   ],
   "video": {
    "id": "EofbQI83hMI",
    "min": 12,
    "by": "Легка англійська"
   },
   "lesson": [
    {
     "p": "В англійській нема одного «майбутнього». Є два звичайні способи, і різниця між ними проста: коли ти це вирішив."
    },
    {
     "h": "Уже вирішив або вже видно"
    },
    {
     "p": "Be going to — це «збираюся». План є ще до розмови."
    },
    {
     "en": "I am going to buy a car.",
     "uk": "Я збираюся купити машину."
    },
    {
     "en": "She is going to call you.",
     "uk": "Вона збирається тобі подзвонити."
    },
    {
     "p": "Сюди ж те, що от-от станеться, і це видно."
    },
    {
     "en": "Careful! You're going to fall.",
     "uk": "Обережно! Ти зараз упадеш."
    },
    {
     "p": "Питання і «не» — через am, is, are."
    },
    {
     "en": "Are you going to eat that?",
     "uk": "Ти збираєшся це їсти?"
    },
    {
     "en": "I'm not going to wait.",
     "uk": "Я не збираюся чекати."
    },
    {
     "h": "Вирішив щойно, обіцяєш, гадаєш"
    },
    {
     "p": "Will — для рішень на місці, обіцянок і здогадів. Коротко пишуть 'll."
    },
    {
     "en": "The phone is ringing. I'll answer it.",
     "uk": "Телефон дзвонить. Я візьму."
    },
    {
     "en": "I'll be there at five.",
     "uk": "Я буду там о п'ятій."
    },
    {
     "en": "I think he will win.",
     "uk": "Думаю, він виграє."
    },
    {
     "p": "«Не» — won't."
    },
    {
     "en": "I won't tell anyone.",
     "uk": "Я нікому не скажу."
    },
    {
     "en": "Will you help me?",
     "uk": "Допоможеш мені?"
    },
    {
     "h": "Приємна новина"
    },
    {
     "p": "Will однаковий для всіх, без жодних s: I will, he will, they will. А після нього дія у звичайному вигляді."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "I will to go.",
     "en": "I will go."
    },
    {
     "no": "He will comes.",
     "en": "He will come."
    },
    {
     "no": "I going to sleep.",
     "en": "I am going to sleep."
    }
   ],
   "ex": [
    {
     "id": "future0",
     "uk": "Я збираюся переїхати на Балі.",
     "en": "I am going to move to Bali.",
     "gap": "going",
     "wrong": [
      "go",
      "will",
      "went"
     ],
     "alt": [
      "I am planning to move to Bali",
      "I am moving to Bali"
     ],
     "why": "«Збираюсь» — це цілий вираз: am going to + дія. Am уже стоїть, тому саме going. Без -ing воно розвалюється."
    },
    {
     "id": "future1",
     "uk": "Я тобі допоможу.",
     "en": "I will help you.",
     "gap": "help",
     "wrong": [
      "to help",
      "helping",
      "helps"
     ],
     "alt": [
      "I am going to help you"
     ],
     "why": "Після will дія у найпростішому вигляді: help. Ні to, ні -ing, ні s. Will уже все сказало про майбутнє."
    },
    {
     "id": "future2",
     "uk": "Що ти збираєшся робити завтра?",
     "en": "What are you going to do tomorrow?",
     "gap": "are",
     "wrong": [
      "do",
      "will",
      "is"
     ],
     "alt": [
      "What are you planning to do tomorrow",
      "What are you doing tomorrow"
     ],
     "why": "«Збираєшся» — are going to. У ньому сидить «є», і в питанні воно йде перед «ти». You — отже are. Do чи will з going to не поєднують."
    },
    {
     "id": "future3",
     "uk": "Думаю, він виграє.",
     "en": "I think he will win.",
     "gap": "will",
     "wrong": [
      "is",
      "does",
      "going"
     ],
     "alt": [
      "I think that he will win",
      "I think he is going to win"
     ],
     "why": "«Він виграє», припущення про майбутнє — will + проста дія. Is чи does перед win не дають майбутнього."
    },
    {
     "id": "future4",
     "uk": "Вона не прийде.",
     "en": "She will not come.",
     "gap": "come",
     "wrong": [
      "comes",
      "to come",
      "coming"
     ],
     "alt": [
      "She is not going to come",
      "She is not coming"
     ],
     "why": "Після will (і will not) дія завжди проста: come. Навіть про «вона» без s, бо will однакове для всіх."
    },
    {
     "id": "future5",
     "uk": "Ми будемо грати вранці.",
     "en": "We are going to play in the morning.",
     "gap": "to",
     "wrong": [
      "will",
      "for",
      "be"
     ],
     "alt": [
      "We will play in the morning",
      "In the morning we are going to play",
      "In the morning we will play",
      "We will be playing in the morning",
      "We are playing in the morning"
     ],
     "why": "Вираз «збираємось» — going to, далі дія. To тут обов'язкове: воно з'єднує going з дією play."
    },
    {
     "id": "future6",
     "uk": "Я подзвоню тобі пізніше.",
     "en": "I will call you later.",
     "gap": "call",
     "wrong": [
      "calling",
      "to call",
      "calls"
     ],
     "alt": [
      "I will phone you later",
      "I will ring you later",
      "Later I will call you",
      "I will give you a call later"
     ],
     "why": "Після will дія проста: call. To потрібне після going, а після will — ніколи."
    },
    {
     "id": "future7",
     "uk": "Ти будеш там?",
     "en": "Will you be there?",
     "gap": "be",
     "wrong": [
      "are",
      "is",
      "being"
     ],
     "alt": [
      "Are you going to be there"
     ],
     "why": "Will + найпростіша форма. Для слів am, is, are найпростіша форма — be. Тому will you be, а не will you are."
    },
    {
     "id": "future8",
     "uk": "Завтра буде сонячно.",
     "en": "It will be sunny tomorrow.",
     "gap": "be",
     "wrong": [
      "is",
      "being",
      "was"
     ],
     "alt": [
      "Tomorrow it will be sunny",
      "It is going to be sunny tomorrow",
      "Tomorrow it is going to be sunny",
      "Tomorrow will be sunny"
     ],
     "why": "Після will «є» перетворюється на be. It will is не буває: is — це про зараз, а will — про майбутнє."
    },
    {
     "id": "future9",
     "uk": "Я не збираюся здаватися.",
     "en": "I am not going to give up.",
     "gap": "going",
     "wrong": [
      "go",
      "will",
      "went"
     ],
     "alt": [
      "I will not give up",
      "I do not intend to give up"
     ],
     "why": "Am not going to — «не збираюсь». Після am стоїть саме going, з -ing. Give up — «здаватись»."
    },
    {
     "id": "future10",
     "uk": "Обіцяю, я не забуду.",
     "en": "I promise I will not forget.",
     "gap": "will not",
     "wrong": [
      "do not",
      "am not",
      "did not"
     ],
     "alt": [
      "I promise that I will not forget",
      "I promise not to forget",
      "I will not forget, I promise"
     ],
     "why": "Обіцянка на майбутнє — will, заперечення — will not. Do not — це про звичку: «я зазвичай не забуваю»."
    },
    {
     "id": "future11",
     "uk": "Ми збираємося купити квитки.",
     "en": "We are going to buy tickets.",
     "gap": "to buy",
     "wrong": [
      "buy",
      "buying",
      "bought"
     ],
     "alt": [
      "We are going to buy the tickets"
     ],
     "why": "Going просить після себе to і просту дію: going to buy. Без to «збираємось» не працює."
    },
    {
     "id": "future12",
     "uk": "Коли ти повернешся?",
     "en": "When will you come back?",
     "gap": "will",
     "wrong": [
      "do",
      "are",
      "did"
     ],
     "alt": [
      "When will you be back",
      "When will you return",
      "When are you coming back",
      "When are you going to come back",
      "When will you get back"
     ],
     "why": "Питаєш про майбутнє — помічник will, і він стоїть перед «ти». Do — про звичку, did — про минуле."
    },
    {
     "id": "future13",
     "uk": "Я візьму рибу, будь ласка.",
     "en": "I will have the fish, please.",
     "gap": "have",
     "wrong": [
      "having",
      "has",
      "had"
     ],
     "alt": [
      "I will take the fish, please",
      "I will have fish, please",
      "I will take fish, please",
      "I will have the fish",
      "I will take the fish"
     ],
     "why": "У кафе вирішуєш щойно, на місці, тому will. А після will дія проста: have. Has і having після нього не бувають."
    }
   ]
  },
  {
   "id": "compare",
   "level": "A2",
   "name": "Порівняння",
   "rule": [
    "Щоб сказати «дешевший, вищий, швидший», до короткого слова додай -er: cheap — cheaper. «Ніж» — це than: cheaper than my phone — дешевший, ніж мій телефон.",
    "Якщо слово довге, постав перед ним more: more expensive — дорожчий.",
    "«Най-»: коротке — the …-est, довге — the most …: the cheapest — найдешевший, the most expensive — найдорожчий.",
    "Два слова живуть за своїми законами, просто запам'ятай: good — better — the best (хороший, кращий, найкращий) і bad — worse — the worst (поганий, гірший, найгірший)."
   ],
   "video": {
    "id": "EGeNdjur31Q",
    "min": 8,
    "by": "Легка англійська"
   },
   "lesson": [
    {
     "p": "Порівнюємо дві речі або вибираємо найкращу з багатьох."
    },
    {
     "h": "Дві речі: «-іший»"
    },
    {
     "p": "До короткого слова додають er. «Ніж» — than."
    },
    {
     "en": "This room is smaller.",
     "uk": "Ця кімната менша."
    },
    {
     "en": "My phone is older than yours.",
     "uk": "Мій телефон старіший, ніж твій."
    },
    {
     "p": "Довге слово не чіпають, а перед ним ставлять more."
    },
    {
     "en": "This hotel is more expensive.",
     "uk": "Цей готель дорожчий."
    },
    {
     "p": "Слова на y міняють її на i: easy — easier, happy — happier. Короткі часом подвоюють букву: big — bigger, hot — hotter."
    },
    {
     "h": "Найбільше з усіх: «най-»"
    },
    {
     "p": "Коротке — the і est. Довге — the most."
    },
    {
     "en": "It is the cheapest ticket.",
     "uk": "Це найдешевший квиток."
    },
    {
     "en": "She is the most famous singer.",
     "uk": "Вона найвідоміша співачка."
    },
    {
     "p": "The потрібне майже завжди: найкращий — він один, той самий."
    },
    {
     "h": "Винятки"
    },
    {
     "en": "good, better, the best",
     "uk": "хороший, кращий, найкращий"
    },
    {
     "en": "bad, worse, the worst",
     "uk": "поганий, гірший, найгірший"
    },
    {
     "en": "far, further, the furthest",
     "uk": "далекий, дальший, найдальший"
    },
    {
     "h": "Такий самий"
    },
    {
     "p": "As … as — «такий же, як»."
    },
    {
     "en": "He is as tall as me.",
     "uk": "Він такий же високий, як я."
    },
    {
     "en": "It's not as easy as I thought.",
     "uk": "Це не так легко, як я думав."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "more cheaper",
     "en": "cheaper"
    },
    {
     "no": "gooder",
     "en": "better"
    },
    {
     "no": "better then me",
     "en": "better than me"
    }
   ],
   "ex": [
    {
     "id": "compare0",
     "uk": "Цей готель дешевший.",
     "en": "This hotel is cheaper.",
     "gap": "cheaper",
     "wrong": [
      "cheap",
      "more cheap",
      "cheapest"
     ],
     "alt": [],
     "why": "«Дешевший» — cheap + er: cheaper. Коротким словам more не треба, -er уже й означає «більш»."
    },
    {
     "id": "compare1",
     "uk": "Моя кімната більша, ніж твоя.",
     "en": "My room is bigger than yours.",
     "gap": "than",
     "wrong": [
      "then",
      "as",
      "that"
     ],
     "alt": [
      "My room is larger than yours"
     ],
     "why": "«Ніж» після порівняння — than. Then схоже на вигляд, але це «потім». As кажуть, коли однаково: as big as."
    },
    {
     "id": "compare2",
     "uk": "Це найкращий день тижня.",
     "en": "It is the best day of the week.",
     "gap": "best",
     "wrong": [
      "better",
      "good",
      "most good"
     ],
     "alt": [
      "This is the best day of the week"
     ],
     "why": "«Найкращий» — the best. Good міняється по-своєму: good, better, best. Better — «кращий» із двох, а тут один з усіх."
    },
    {
     "id": "compare3",
     "uk": "Англійська легша за польську.",
     "en": "English is easier than Polish.",
     "gap": "easier",
     "wrong": [
      "easy",
      "more easy",
      "easiest"
     ],
     "alt": [],
     "why": "Easy — коротке слово, тому -er, а y міняється на i: easier. More easy не кажуть. Easiest — «найлегший», а тут порівнюємо дві мови."
    },
    {
     "id": "compare4",
     "uk": "Сьогодні гірше, ніж учора.",
     "en": "Today is worse than yesterday.",
     "gap": "worse",
     "wrong": [
      "bad",
      "worst",
      "badder"
     ],
     "alt": [
      "It is worse today than yesterday",
      "It is worse today than it was yesterday"
     ],
     "why": "«Гірший» — worse. Bad міняється по-своєму: bad, worse, worst. Badder не існує, а worst — «найгірший»."
    },
    {
     "id": "compare5",
     "uk": "Це найдорожчий ресторан у місті.",
     "en": "It is the most expensive restaurant in the city.",
     "gap": "most",
     "wrong": [
      "more",
      "much",
      "very"
     ],
     "alt": [
      "This is the most expensive restaurant in the city",
      "This is the most expensive restaurant in town"
     ],
     "why": "Expensive — довге слово, до нього -est не ліплять, а ставлять the most: «найдорожчий». More — «дорожчий», лише проти когось одного."
    },
    {
     "id": "compare6",
     "uk": "Він такий самий високий, як я.",
     "en": "He is as tall as me.",
     "gap": "as tall as",
     "wrong": [
      "taller as",
      "so tall than",
      "tall like"
     ],
     "alt": [
      "He is as tall as I am",
      "He is just as tall as me",
      "He is the same height as me"
     ],
     "why": "«Такий самий, як» — as … as, з двох боків, а слово між ними просте: tall. Taller уже просить than: taller than me."
    },
    {
     "id": "compare7",
     "uk": "Мені потрібно більше часу.",
     "en": "I need more time.",
     "gap": "more",
     "wrong": [
      "most",
      "much more than",
      "many"
     ],
     "alt": [],
     "why": "«Більше часу» — more time. Most — «найбільше», many — просто «багато», ще й лише для того, що рахують."
    },
    {
     "id": "compare8",
     "uk": "Він грає краще за мене.",
     "en": "He plays better than me.",
     "gap": "better",
     "wrong": [
      "good",
      "best",
      "more good"
     ],
     "alt": [
      "He plays better than I do"
     ],
     "why": "«Краще» — better, це від good, запам'ятай окремо. More good не існує. Best — «найкраще»."
    },
    {
     "id": "compare9",
     "uk": "Це легше, ніж здається.",
     "en": "It is easier than it looks.",
     "gap": "than",
     "wrong": [
      "then",
      "as",
      "that"
     ],
     "alt": [
      "It is easier than it seems",
      "This is easier than it looks",
      "This is easier than it seems"
     ],
     "why": "Easier — «легше», після нього завжди than, «ніж». Then — це «потім», їх постійно плутають."
    },
    {
     "id": "compare10",
     "uk": "Літо тепліше за весну.",
     "en": "Summer is warmer than spring.",
     "gap": "warmer",
     "wrong": [
      "warm",
      "more warm",
      "warmest"
     ],
     "alt": [
      "The summer is warmer than the spring",
      "Summer is warmer than the spring"
     ],
     "why": "Warm — коротке слово: warmer, «тепліший». Warmest — «найтепліший», а тут порівнюємо лише дві пори року."
    },
    {
     "id": "compare11",
     "uk": "Це був найгірший фільм року.",
     "en": "It was the worst film of the year.",
     "gap": "worst",
     "wrong": [
      "worse",
      "bad",
      "baddest"
     ],
     "alt": [
      "It was the worst movie of the year",
      "This was the worst film of the year",
      "That was the worst film of the year",
      "It was the worst movie of the year.",
      "This was the worst movie of the year",
      "That was the worst movie of the year"
     ],
     "why": "Найгірший з усіх за рік — the worst. Worse — «гірший» з двох. The перед пропуском підказує, що буде «най-»."
    },
    {
     "id": "compare12",
     "uk": "Говори трохи голосніше.",
     "en": "Speak a little louder.",
     "gap": "louder",
     "wrong": [
      "loud",
      "loudest",
      "more loud"
     ],
     "alt": [
      "Speak a bit louder",
      "Speak a little more loudly",
      "Speak up a little",
      "Speak up a bit",
      "Talk a little louder",
      "Talk a bit louder"
     ],
     "why": "«Трохи голосніше» — порівнюємо з тим, як було. Loud коротке: louder. Без more."
    },
    {
     "id": "compare13",
     "uk": "Чим більше граєш, тим краще.",
     "en": "The more you play, the better.",
     "gap": "The more",
     "wrong": [
      "More",
      "The most",
      "Much"
     ],
     "alt": [],
     "why": "«Чим більше, тим краще» — the more…, the better. The стоїть в обох половинах, такий уже зразок: запам'ятай цілим."
    }
   ]
  },
  {
   "id": "prepositions",
   "level": "A2",
   "name": "Де й коли: in, on, at",
   "rule": [
    "Коли щось буде? Година — at: at five, о п'ятій. День — on: on Monday, у понеділок. Місяць або рік — in: in June, in 2026.",
    "Де щось є? Всередині — in: in the room, у кімнаті. На поверхні — on: on the table, на столі. Просто «в тому місці» — at: at the airport, в аеропорту.",
    "Кілька фраз просто запам'ятай цілими: at home — вдома, at night — вночі, in the morning — вранці."
   ],
   "video": {
    "id": "FjPzPcfLS10",
    "min": 11,
    "by": "Легка англійська"
   },
   "lesson": [
    {
     "p": "Три крихітні слова — in, on, at — кажуть і про час, і про місце. Уяви мішень: in — найширше коло, on — вужче, at — точка в центрі."
    },
    {
     "h": "Час"
    },
    {
     "p": "In — великий шматок: рік, місяць, пора року."
    },
    {
     "en": "in 2020",
     "uk": "у 2020 році"
    },
    {
     "en": "in winter",
     "uk": "узимку"
    },
    {
     "p": "On — конкретний день."
    },
    {
     "en": "on Friday",
     "uk": "у п'ятницю"
    },
    {
     "en": "on my birthday",
     "uk": "на мій день народження"
    },
    {
     "p": "At — точний момент."
    },
    {
     "en": "at seven o'clock",
     "uk": "о сьомій годині"
    },
    {
     "en": "at midnight",
     "uk": "опівночі"
    },
    {
     "p": "Кілька штук просто запам'ятай: in the morning — вранці, in the evening — увечері, але at night — вночі."
    },
    {
     "h": "Місце"
    },
    {
     "p": "In — усередині чогось, а також у місті чи країні."
    },
    {
     "en": "The keys are in my bag.",
     "uk": "Ключі в моїй сумці."
    },
    {
     "en": "I live in Kyiv.",
     "uk": "Я живу в Києві."
    },
    {
     "p": "On — на поверхні."
    },
    {
     "en": "The phone is on the table.",
     "uk": "Телефон на столі."
    },
    {
     "en": "The picture is on the wall.",
     "uk": "Картина на стіні."
    },
    {
     "p": "At — у якомусь пункті, де щось відбувається."
    },
    {
     "en": "I'm at work.",
     "uk": "Я на роботі."
    },
    {
     "en": "She is at the bus stop.",
     "uk": "Вона на зупинці."
    },
    {
     "en": "I'm at home.",
     "uk": "Я вдома."
    },
    {
     "h": "Коли нічого не треба"
    },
    {
     "p": "Перед today, tomorrow, yesterday, а також перед this, last і next."
    },
    {
     "en": "See you next week.",
     "uk": "Побачимось наступного тижня."
    },
    {
     "p": "Іти кудись — to: go to work. Але go home — додому — без to."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "in Monday",
     "en": "on Monday"
    },
    {
     "no": "at the morning",
     "en": "in the morning"
    },
    {
     "no": "on next week",
     "en": "next week"
    }
   ],
   "ex": [
    {
     "id": "prepositions0",
     "uk": "Гра починається о шостій.",
     "en": "The game starts at six.",
     "gap": "at",
     "wrong": [
      "in",
      "on",
      "to"
     ],
     "alt": [
      "The game begins at six",
      "The match starts at six",
      "The game starts at six o'clock.",
      "The game begins at six o'clock",
      "The match starts at six o'clock"
     ],
     "why": "Точна година — at: at six. On — для дня, in — для місяця й року."
    },
    {
     "id": "prepositions1",
     "uk": "Побачимось у понеділок.",
     "en": "See you on Monday.",
     "gap": "on",
     "wrong": [
      "in",
      "at",
      "to"
     ],
     "alt": [
      "I will see you on Monday",
      "See you Monday",
      "We will see each other on Monday",
      "Let's meet on Monday",
      "We will meet on Monday"
     ],
     "why": "День тижня — on: on Monday. In — для місяця, at — для години."
    },
    {
     "id": "prepositions2",
     "uk": "Мій день народження в червні.",
     "en": "My birthday is in June.",
     "gap": "in",
     "wrong": [
      "on",
      "at",
      "to"
     ],
     "alt": [],
     "why": "Місяць — in: in June. On було б із днем: on Monday, on the fifth of June."
    },
    {
     "id": "prepositions3",
     "uk": "Ключі на столі.",
     "en": "The keys are on the table.",
     "gap": "on",
     "wrong": [
      "in",
      "at",
      "to"
     ],
     "alt": [
      "The keys are on the desk"
     ],
     "why": "Ключі лежать на поверхні стола, зверху, — on. In — усередині, at — просто «біля, у тому місці»."
    },
    {
     "id": "prepositions4",
     "uk": "Він чекає в аеропорту.",
     "en": "He is waiting at the airport.",
     "gap": "at",
     "wrong": [
      "on",
      "to",
      "for"
     ],
     "alt": [
      "He is waiting in the airport"
     ],
     "why": "Просто «в тому місці», де чекають, — at: at the airport. To — лише коли рухаєшся туди."
    },
    {
     "id": "prepositions5",
     "uk": "Я погано сплю вночі.",
     "en": "I sleep badly at night.",
     "gap": "at",
     "wrong": [
      "in",
      "on",
      "by"
     ],
     "alt": [
      "I do not sleep well at night",
      "I sleep poorly at night",
      "At night I sleep badly"
     ],
     "why": "At night — «вночі». Це треба запам'ятати цілим, бо інші частини дня з in: in the morning, in the evening."
    },
    {
     "id": "prepositions6",
     "uk": "Ми живемо в маленькому місті.",
     "en": "We live in a small town.",
     "gap": "in",
     "wrong": [
      "on",
      "at",
      "to"
     ],
     "alt": [
      "We live in a small city",
      "We live in a little town"
     ],
     "why": "Місто — велике місце, ми всередині нього, тому in. On — на поверхні."
    },
    {
     "id": "prepositions7",
     "uk": "Вона слухає музику.",
     "en": "She is listening to music.",
     "gap": "to",
     "wrong": [
      "at",
      "on",
      "for"
     ],
     "alt": [
      "She listens to music",
      "She is listening to the music"
     ],
     "why": "Listen завжди тягне за собою to: listen to music. Українською «слухати музику» без «до», тому to й забувають."
    },
    {
     "id": "prepositions8",
     "uk": "Кіт під столом.",
     "en": "The cat is under the table.",
     "gap": "under",
     "wrong": [
      "on",
      "in",
      "at"
     ],
     "alt": [],
     "why": "Кіт під столом — under. On було б «на столі», in — «усередині»."
    },
    {
     "id": "prepositions9",
     "uk": "Я народився в 1999 році.",
     "en": "I was born in 1999.",
     "gap": "in",
     "wrong": [
      "on",
      "at",
      "to"
     ],
     "alt": [],
     "why": "Рік — in: in 1999. On — для дня, at — для години."
    },
    {
     "id": "prepositions10",
     "uk": "Зустрінемось біля входу.",
     "en": "Let's meet at the entrance.",
     "gap": "at",
     "wrong": [
      "on",
      "to",
      "for"
     ],
     "alt": [
      "Let us meet at the entrance",
      "Let's meet near the entrance",
      "Let's meet by the entrance",
      "We will meet at the entrance",
      "See you at the entrance",
      "Let's meet next to the entrance"
     ],
     "why": "Точка, де зустрічаємось, — at: at the entrance. On — «на поверхні», for — «для»."
    },
    {
     "id": "prepositions11",
     "uk": "Картина на стіні.",
     "en": "The picture is on the wall.",
     "gap": "on",
     "wrong": [
      "in",
      "at",
      "to"
     ],
     "alt": [
      "The painting is on the wall",
      "There is a picture on the wall"
     ],
     "why": "Картина висить на поверхні стіни — on. Українською теж «на стіні». In the wall — це замурована всередині."
    },
    {
     "id": "prepositions12",
     "uk": "Він іде на роботу.",
     "en": "He is going to work.",
     "gap": "to",
     "wrong": [
      "at",
      "in",
      "on"
     ],
     "alt": [
      "He is walking to work",
      "He goes to work",
      "He is on his way to work"
     ],
     "why": "Іде туди, рух у напрямку, — to: go to work. At work — «на роботі», коли вже там."
    },
    {
     "id": "prepositions13",
     "uk": "Магазин між банком і аптекою.",
     "en": "The shop is between the bank and the pharmacy.",
     "gap": "between",
     "wrong": [
      "among",
      "under",
      "behind"
     ],
     "alt": [
      "The store is between the bank and the pharmacy",
      "The store is between the bank and the pharmacy."
     ],
     "why": "Між двома речами — between: банк і аптека. Among — серед багатьох. Under — під, behind — позаду."
    }
   ]
  },
  {
   "id": "wh",
   "level": "A2",
   "name": "Як питати: порядок слів",
   "rule": [
    "Питання будують за порядком: питальне слово, потім помічник, потім хто, потім дія. Where did you go? — куди ти ходив? Дослівно: «куди — did — ти — ходити».",
    "Помічник залежить від часу: зазвичай — do або does, у минулому — did, а якщо в реченні є «є» — то am, is, are: Where are you? — де ти?",
    "Питаєш, хто саме це зробив, — помічник не потрібен: Who called you? — хто тобі дзвонив?",
    "Маленьке слово на кшталт for чи with іде в самий кінець: What are you waiting for? — на що ти чекаєш?"
   ],
   "video": {
    "id": "1la58YfNd00",
    "min": 8,
    "by": "Легка англійська"
   },
   "lesson": [
    {
     "p": "Щоб поставити питання, запам'ятай один порядок: питальне слово, помічник, хто, дія. Він працює майже завжди."
    },
    {
     "h": "Питальні слова"
    },
    {
     "p": "What — що, який. Where — де, куди. When — коли. Who — хто. Why — чому. How — як. How much — скільки."
    },
    {
     "h": "Який помічник"
    },
    {
     "p": "Про звичку — do або does."
    },
    {
     "en": "Where do you live?",
     "uk": "Де ти живеш?"
    },
    {
     "en": "What does he want?",
     "uk": "Чого він хоче?"
    },
    {
     "p": "Про минуле — did."
    },
    {
     "en": "When did you call?",
     "uk": "Коли ти дзвонив?"
    },
    {
     "en": "Why did she leave?",
     "uk": "Чому вона пішла?"
    },
    {
     "p": "Якщо в реченні є am, is, are, was, were, will або can, вони самі стають помічником."
    },
    {
     "en": "Where are my keys?",
     "uk": "Де мої ключі?"
    },
    {
     "en": "What are you reading?",
     "uk": "Що ти читаєш?"
    },
    {
     "en": "When will you come?",
     "uk": "Коли ти прийдеш?"
    },
    {
     "en": "How can I help?",
     "uk": "Чим я можу допомогти?"
    },
    {
     "h": "Коли помічник зайвий"
    },
    {
     "p": "Якщо питаєш саме про того, хто робить, порядок звичайний."
    },
    {
     "en": "Who called?",
     "uk": "Хто дзвонив?"
    },
    {
     "en": "What happened?",
     "uk": "Що сталося?"
    },
    {
     "p": "Порівняй."
    },
    {
     "en": "Who loves Anna?",
     "uk": "Хто любить Анну?"
    },
    {
     "en": "Who does Anna love?",
     "uk": "Кого любить Анна?"
    },
    {
     "h": "Маленьке слово в кінці"
    },
    {
     "p": "Українською кажемо «з ким», «про що», слово стоїть на початку. Англійською воно йде в кінець."
    },
    {
     "en": "Who are you talking to?",
     "uk": "З ким ти говориш?"
    },
    {
     "en": "What is it about?",
     "uk": "Про що це?"
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "Where you live?",
     "en": "Where do you live?"
    },
    {
     "no": "What did he said?",
     "en": "What did he say?"
    },
    {
     "no": "Why you are sad?",
     "en": "Why are you sad?"
    }
   ],
   "ex": [
    {
     "id": "wh0",
     "uk": "Хто тобі дзвонив?",
     "en": "Who called you?",
     "gap": "called",
     "wrong": [
      "did call",
      "call",
      "calling"
     ],
     "alt": [
      "Who phoned you",
      "Who rang you",
      "Who was calling you"
     ],
     "why": "Питаєш, хто саме це зробив, — помічник не потрібен: who стає на місце того, хто діє. Це минуле, тому called. Did call тут зайве."
    },
    {
     "id": "wh1",
     "uk": "Чому ти запізнився?",
     "en": "Why were you late?",
     "gap": "were",
     "wrong": [
      "did",
      "do",
      "was"
     ],
     "alt": [
      "Why are you late",
      "Why did you come late",
      "Why did you arrive late"
     ],
     "why": "Late — не дія, тому потрібне «є», але в минулому: were. You завжди з were. Did потрібне лише для дії."
    },
    {
     "id": "wh2",
     "uk": "На що ти чекаєш?",
     "en": "What are you waiting for?",
     "gap": "for",
     "wrong": [
      "to",
      "of",
      "at"
     ],
     "alt": [],
     "why": "Чекати на когось — wait for. У питанні what тікає вперед, а for лишається в самому кінці. Без нього виходить «що ти чекаєш» без «на»."
    },
    {
     "id": "wh3",
     "uk": "Як часто ти граєш?",
     "en": "How often do you play?",
     "gap": "often",
     "wrong": [
      "much",
      "long",
      "many"
     ],
     "alt": [],
     "why": "How often — «як часто». Much, many — про кількість, long — про тривалість."
    },
    {
     "id": "wh4",
     "uk": "Скільки часу це займе?",
     "en": "How long will it take?",
     "gap": "long",
     "wrong": [
      "much",
      "often",
      "many"
     ],
     "alt": [
      "How much time will it take",
      "How long is it going to take"
     ],
     "why": "How long — «як довго». How often — «як часто», how many просить після себе предмет."
    },
    {
     "id": "wh5",
     "uk": "З ким ти говорив?",
     "en": "Who did you talk to?",
     "gap": "to",
     "wrong": [
      "for",
      "at",
      "about"
     ],
     "alt": [
      "Who did you speak to",
      "Who were you talking to",
      "Who did you talk with",
      "Who did you speak with",
      "Who were you speaking to",
      "Who were you talking with",
      "Whom did you talk to",
      "With whom did you talk",
      "With whom did you speak"
     ],
     "why": "Говорити з кимось — talk to. Who пішло вперед, а to лишилось у кінці. Talk about — це вже «про що»."
    },
    {
     "id": "wh6",
     "uk": "Що сталося?",
     "en": "What happened?",
     "gap": "happened",
     "wrong": [
      "did happen",
      "happen",
      "happens"
     ],
     "alt": [
      "What has happened"
     ],
     "why": "«Що сталося»: what саме й «діє», тому did не потрібне. Минуле, отже happened."
    },
    {
     "id": "wh7",
     "uk": "Чия це машина?",
     "en": "Whose car is this?",
     "gap": "Whose",
     "wrong": [
      "Who",
      "Who's",
      "Which"
     ],
     "alt": [
      "Whose car is it",
      "Whose car is that",
      "Whose is this car",
      "Who does this car belong to"
     ],
     "why": "Whose — «чия». Who's звучить так само, але це who is, «хто є». Who — просто «хто»."
    },
    {
     "id": "wh8",
     "uk": "Де вона живе?",
     "en": "Where does she live?",
     "gap": "does",
     "wrong": [
      "do",
      "is",
      "has"
     ],
     "alt": [],
     "why": "Live — дія, тому потрібен помічник. Вона одна — does. S він уже забрав, тож далі просто live."
    },
    {
     "id": "wh9",
     "uk": "Коли починається гра?",
     "en": "When does the game start?",
     "gap": "start",
     "wrong": [
      "starts",
      "started",
      "starting"
     ],
     "alt": [
      "What time does the game start",
      "When does the game begin",
      "What time does the game begin",
      "When does the match start"
     ],
     "why": "Does уже стоїть і забрав букву s собі, тому дія проста: start. Does starts — s двічі, зайва."
    },
    {
     "id": "wh10",
     "uk": "Який колір тобі подобається?",
     "en": "Which colour do you like?",
     "gap": "Which",
     "wrong": [
      "Who",
      "How",
      "Where"
     ],
     "alt": [
      "What colour do you like",
      "What color do you like",
      "Which color do you like",
      "Which color do you like?"
     ],
     "why": "Вибираєш із кількох кольорів — which, «який саме». Who — про людей, how — «як»."
    },
    {
     "id": "wh11",
     "uk": "Хто це зробив?",
     "en": "Who did this?",
     "gap": "did",
     "wrong": [
      "do",
      "does",
      "was"
     ],
     "alt": [
      "Who did it",
      "Who has done this",
      "Who did that",
      "Who has done it"
     ],
     "why": "«Хто це зробив»: питаємо, хто діяв, тож помічника нема, одразу минула форма від do — did. Do — про зараз."
    },
    {
     "id": "wh12",
     "uk": "Про що ти думаєш?",
     "en": "What are you thinking about?",
     "gap": "about",
     "wrong": [
      "for",
      "to",
      "at"
     ],
     "alt": [
      "What are you thinking of"
     ],
     "why": "Думати про щось — think about. What пішло на початок, а about лишилось у кінці."
    },
    {
     "id": "wh13",
     "uk": "Чому він не прийшов?",
     "en": "Why did he not come?",
     "gap": "come",
     "wrong": [
      "came",
      "comes",
      "coming"
     ],
     "alt": [
      "Why didn't he come",
      "Why has he not come",
      "Why hasn't he come"
     ],
     "why": "Did уже показує минуле, тому дія проста: come. Did he came — минуле двічі, так не можна."
    }
   ]
  },
  {
   "id": "perfect",
   "level": "B1",
   "name": "Уже сталося: I have done",
   "rule": [
    "Так кажуть, коли щось сталося раніше, але важливе зараз: I have lost my keys — я загубив ключі, і їх досі нема.",
    "Складається з have (про когось одного — has) і особливої форми дії: lose — lost, see — seen, do — done. Для звичайних слів це та сама форма на -ed: worked.",
    "Так само про досвід за все життя: I have never been there — я ніколи там не був. І про те, що почалось тоді й триває досі: I have lived here since 2019 — живу тут з 2019-го.",
    "Щойно називаєш, коли саме це було, — кажи просте минуле: I lost my keys yesterday."
   ],
   "video": {
    "id": "gU1KxcJ7uHo",
    "min": 15,
    "by": "Легка англійська"
   },
   "lesson": [
    {
     "p": "Українською «я загубив ключі» — це просто минуле. Англійська питає: тобі важливо, коли це було, чи що маємо тепер? Якщо тепер — потрібне have."
    },
    {
     "h": "З чого складається"
    },
    {
     "p": "Have, а для когось одного has — і третя форма дії. У звичайних слів це та сама форма з ed. У норовливих своя: go — gone, see — seen, do — done, eat — eaten, be — been."
    },
    {
     "en": "I have finished.",
     "uk": "Я закінчив (можна йти)."
    },
    {
     "en": "She has lost her phone.",
     "uk": "Вона загубила телефон (і зараз без нього)."
    },
    {
     "p": "Коротко: I've, he's, they've."
    },
    {
     "h": "Коли так кажуть"
    },
    {
     "p": "Перше: є результат зараз."
    },
    {
     "en": "I've made dinner.",
     "uk": "Я приготував вечерю (іди їсти)."
    },
    {
     "p": "Друге: досвід за життя, байдуже, коли саме."
    },
    {
     "en": "Have you ever been to Italy?",
     "uk": "Ти колись був в Італії?"
    },
    {
     "en": "I've never tried it.",
     "uk": "Я ніколи цього не куштував."
    },
    {
     "p": "Третє: почалось у минулому і триває досі."
    },
    {
     "en": "We have known each other for ten years.",
     "uk": "Ми знайомі десять років."
    },
    {
     "en": "I've worked here since May.",
     "uk": "Я працюю тут із травня."
    },
    {
     "p": "For — скільки часу. Since — відколи."
    },
    {
     "h": "Підказки"
    },
    {
     "p": "Just — щойно, already — уже, yet — ще або вже в питаннях."
    },
    {
     "en": "Have you eaten yet?",
     "uk": "Ти вже їв?"
    },
    {
     "h": "Коли так НЕ кажуть"
    },
    {
     "p": "Назвав, коли це було, — бери просте минуле."
    },
    {
     "en": "I saw him yesterday.",
     "uk": "Я бачив його вчора."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "I have seen him yesterday.",
     "en": "I saw him yesterday."
    },
    {
     "no": "She have gone.",
     "en": "She has gone."
    },
    {
     "no": "I live here since 2020.",
     "en": "I have lived here since 2020."
    }
   ],
   "ex": [
    {
     "id": "perfect0",
     "uk": "Я загубив ключі.",
     "en": "I have lost my keys.",
     "gap": "lost",
     "wrong": [
      "lose",
      "losed",
      "losing"
     ],
     "alt": [
      "I lost my keys",
      "I have lost the keys",
      "I lost the keys"
     ],
     "why": "Have + особлива форма дії. Lose — lost. Загубив раніше, а важливо зараз: ключів досі нема. Losed не існує."
    },
    {
     "id": "perfect1",
     "uk": "Ти колись був на Балі?",
     "en": "Have you ever been to Bali?",
     "gap": "been",
     "wrong": [
      "be",
      "was",
      "went"
     ],
     "alt": [
      "Have you ever been in Bali"
     ],
     "why": "Have you ever — «чи ти колись». Після have потрібна особлива форма: для «бути» це been. Was після have не ставлять."
    },
    {
     "id": "perfect2",
     "uk": "Вона вже пішла.",
     "en": "She has already left.",
     "gap": "has",
     "wrong": [
      "have",
      "is",
      "did"
     ],
     "alt": [
      "She already left",
      "She has already gone",
      "She has left already",
      "She left already",
      "She is already gone",
      "She has gone already"
     ],
     "why": "Вона одна, тому has, а не have. Is не годиться: «пішла» збирається з has + left. Did не дружить з already left."
    },
    {
     "id": "perfect3",
     "uk": "Я ще не закінчив.",
     "en": "I have not finished yet.",
     "gap": "yet",
     "wrong": [
      "already",
      "ever",
      "still"
     ],
     "alt": [
      "I have not finished",
      "I still have not finished",
      "I have not yet finished",
      "I have not finished it yet",
      "I am not finished yet",
      "I did not finish yet"
     ],
     "why": "Yet — «ще» в запереченні, стоїть у кінці: not finished yet. Already — «вже», для звичайних речень. Still стояло б раніше, не в кінці."
    },
    {
     "id": "perfect4",
     "uk": "Ми знайомі десять років.",
     "en": "We have known each other for ten years.",
     "gap": "for",
     "wrong": [
      "since",
      "during",
      "from"
     ],
     "alt": [],
     "why": "«Протягом десяти років» — for: далі йде, скільки часу. Since — «відколи», далі йде момент: since 2015."
    },
    {
     "id": "perfect5",
     "uk": "Він ніколи не бачив океану.",
     "en": "He has never seen the ocean.",
     "gap": "seen",
     "wrong": [
      "saw",
      "see",
      "seeing"
     ],
     "alt": [
      "He has never seen an ocean"
     ],
     "why": "Has never + особлива форма: see — seen. Saw — просте минуле, після has воно не ходить."
    },
    {
     "id": "perfect6",
     "uk": "Я живу тут із 2015 року.",
     "en": "I have lived here since 2015.",
     "gap": "since",
     "wrong": [
      "for",
      "from",
      "in"
     ],
     "alt": [
      "I have been living here since 2015"
     ],
     "why": "Since — «відколи», бо 2015 — це момент, коли почалось. For — коли кажеш, скільки тривало: for ten years."
    },
    {
     "id": "perfect7",
     "uk": "Я щойно поїв.",
     "en": "I have just eaten.",
     "gap": "eaten",
     "wrong": [
      "ate",
      "eat",
      "eating"
     ],
     "alt": [
      "I just ate"
     ],
     "why": "Have just — «щойно». Після have форма eaten. Ate — просте минуле, воно без have: I ate."
    },
    {
     "id": "perfect8",
     "uk": "Ти вже поїв?",
     "en": "Have you eaten yet?",
     "gap": "eaten",
     "wrong": [
      "ate",
      "eat",
      "eating"
     ],
     "alt": [
      "Have you already eaten",
      "Did you eat already",
      "Have you eaten already",
      "Did you already eat"
     ],
     "why": "Після have дія в особливій формі: eat — eaten. Ate ходить саме, без have."
    },
    {
     "id": "perfect9",
     "uk": "Він щойно подзвонив.",
     "en": "He has just called.",
     "gap": "just",
     "wrong": [
      "yet",
      "ever",
      "since"
     ],
     "alt": [
      "He just called",
      "He has just phoned",
      "He has just rung"
     ],
     "why": "Just — «щойно», стоїть між has і дією. Yet — у кінці, з not. Ever — «колись», у питаннях."
    },
    {
     "id": "perfect10",
     "uk": "Ми ніколи не зустрічались.",
     "en": "We have never met.",
     "gap": "met",
     "wrong": [
      "meet",
      "meeting",
      "meets"
     ],
     "alt": [
      "We have never met before",
      "We have never met each other",
      "We never met"
     ],
     "why": "Have never + особлива форма: meet — met. Meet проста, після have не годиться."
    },
    {
     "id": "perfect11",
     "uk": "Вона зламала руку.",
     "en": "She has broken her arm.",
     "gap": "broken",
     "wrong": [
      "broke",
      "break",
      "breaking"
     ],
     "alt": [
      "She broke her arm",
      "She has broken an arm",
      "She broke an arm",
      "She has broken her hand",
      "She broke her hand"
     ],
     "why": "Has + особлива форма: break — broken. Broke — просте минуле, без has: she broke."
    },
    {
     "id": "perfect12",
     "uk": "Скільки ти вже чекаєш?",
     "en": "How long have you been waiting?",
     "gap": "been",
     "wrong": [
      "be",
      "being",
      "was"
     ],
     "alt": [
      "How long have you waited"
     ],
     "why": "«Скільки вже чекаєш» — почав раніше й досі чекаєш: have been waiting. Після have «бути» має форму been."
    },
    {
     "id": "perfect13",
     "uk": "Це найкраща кава, яку я пив.",
     "en": "This is the best coffee I have ever had.",
     "gap": "ever",
     "wrong": [
      "never",
      "already",
      "yet"
     ],
     "alt": [
      "This is the best coffee that I have ever had",
      "It is the best coffee I have ever had",
      "This is the best coffee I have ever drunk",
      "This is the best coffee that I have ever drunk",
      "It is the best coffee I have ever drunk",
      "This is the best coffee I have ever tasted"
     ],
     "why": "Ever — «будь-коли»: найкраща кава з усіх, що я колись пив. Never — «ніколи», і вийшло б навпаки. Yet — «ще», у кінці."
    }
   ]
  },
  {
   "id": "modals",
   "level": "B1",
   "name": "Можу, варто, мушу: can, should, must",
   "rule": [
    "Can — можу, вмію: I can swim. Should — варто, раджу: You should sleep — тобі б поспати. Must і have to — мушу: I have to work — мені треба працювати.",
    "Після can, should, must дія йде одразу, без to: You should go. А в have to це to вже є: I have to go. Про когось одного: he has to go.",
    "Тут легко обпектись: You must not go — тобі не можна йти, заборонено. You don't have to go — можеш не йти, це не обов'язково."
   ],
   "video": {
    "id": "QdmqOJ9xQYI",
    "min": 11,
    "by": "Green Forest"
   },
   "lesson": [
    {
     "p": "Є кілька слів, які додають до дії ставлення: можу, варто, мушу. Вони однакові для всіх, і після них дія йде гола: без to і без s."
    },
    {
     "h": "Can — можу, вмію, дозволено"
    },
    {
     "en": "I can drive.",
     "uk": "Я вмію водити."
    },
    {
     "en": "Can I sit here?",
     "uk": "Можна тут сісти?"
    },
    {
     "en": "I can't hear you.",
     "uk": "Я тебе не чую."
    },
    {
     "p": "У минулому — could."
    },
    {
     "en": "I couldn't sleep.",
     "uk": "Я не міг заснути."
    },
    {
     "h": "Should — варто, раджу"
    },
    {
     "en": "You should drink more water.",
     "uk": "Тобі варто пити більше води."
    },
    {
     "en": "You shouldn't worry.",
     "uk": "Не варто хвилюватися."
    },
    {
     "h": "Must і have to — мушу"
    },
    {
     "p": "Must — коли це твоє власне переконання або суворе правило. Have to — коли змушують обставини. У розмові have to кажуть частіше."
    },
    {
     "en": "I must stop smoking.",
     "uk": "Я мушу кинути курити."
    },
    {
     "en": "I have to get up early.",
     "uk": "Мені доводиться рано вставати."
    },
    {
     "en": "She has to work on Sunday.",
     "uk": "Їй треба працювати в неділю."
    },
    {
     "p": "Have to живе за звичайними правилами: питання через do, минуле — had to."
    },
    {
     "en": "Do you have to go?",
     "uk": "Тобі треба йти?"
    },
    {
     "en": "I had to wait.",
     "uk": "Мені довелося чекати."
    },
    {
     "h": "Головна пастка"
    },
    {
     "en": "You must not touch it.",
     "uk": "Не можна цього чіпати."
    },
    {
     "en": "You don't have to pay.",
     "uk": "Можеш не платити."
    },
    {
     "p": "Перше — заборона. Друге — необов'язково. Це зовсім різні речі."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "He can swims.",
     "en": "He can swim."
    },
    {
     "no": "You should to rest.",
     "en": "You should rest."
    },
    {
     "no": "I must to go.",
     "en": "I must go."
    }
   ],
   "ex": [
    {
     "id": "modals0",
     "uk": "Тобі варто більше спати.",
     "en": "You should sleep more.",
     "gap": "should",
     "wrong": [
      "must to",
      "ought",
      "have"
     ],
     "alt": [
      "You should get more sleep",
      "You ought to sleep more"
     ],
     "why": "Should — «варто, слід», і одразу проста дія: should sleep. Must і так без to, тому must to не буває. Ought і have просили б to."
    },
    {
     "id": "modals1",
     "uk": "Я мушу прокинутись рано.",
     "en": "I have to wake up early.",
     "gap": "to",
     "wrong": [
      "must",
      "for",
      "be"
     ],
     "alt": [
      "I must wake up early",
      "I have to get up early",
      "I must get up early",
      "I need to wake up early",
      "I need to get up early"
     ],
     "why": "Have to — «мушу, доводиться», це одне ціле. Без to have означає просто «маю»."
    },
    {
     "id": "modals2",
     "uk": "Можна поставити запитання?",
     "en": "Can I ask a question?",
     "gap": "ask",
     "wrong": [
      "to ask",
      "asking",
      "asks"
     ],
     "alt": [
      "May I ask a question",
      "Can I ask you a question",
      "May I ask you a question",
      "Could I ask a question",
      "Could I ask you a question"
     ],
     "why": "Після can дія проста: ask. To і -ing після can, must, should не ставлять ніколи."
    },
    {
     "id": "modals3",
     "uk": "Тобі не обов'язково приходити.",
     "en": "You do not have to come.",
     "gap": "have to",
     "wrong": [
      "must",
      "should",
      "can"
     ],
     "alt": [
      "You do not need to come",
      "You need not come"
     ],
     "why": "Do not have to — «не обов'язково, можеш не приходити». Must not — «заборонено». І do не можна ставити перед must, should чи can."
    },
    {
     "id": "modals4",
     "uk": "Тут не можна курити.",
     "en": "You must not smoke here.",
     "gap": "must not",
     "wrong": [
      "do not have to",
      "not must",
      "are not"
     ],
     "alt": [
      "You cannot smoke here",
      "You are not allowed to smoke here",
      "Smoking is not allowed here",
      "You may not smoke here",
      "Smoking is forbidden here",
      "It is forbidden to smoke here"
     ],
     "why": "Must not — «заборонено». Do not have to — «не обов'язково», а палити тут саме не можна. Not стає після must."
    },
    {
     "id": "modals5",
     "uk": "Він, мабуть, спить.",
     "en": "He must be sleeping.",
     "gap": "must be",
     "wrong": [
      "must",
      "should",
      "has"
     ],
     "alt": [
      "He is probably sleeping",
      "He must be asleep",
      "He is probably asleep",
      "Maybe he is sleeping",
      "Perhaps he is sleeping"
     ],
     "why": "«Мабуть, спить» — ти майже впевнений: must be + sleeping. Перед sleeping обов'язково «є», а після must воно має форму be."
    },
    {
     "id": "modals6",
     "uk": "Ти міг би говорити повільніше?",
     "en": "Could you speak more slowly?",
     "gap": "speak",
     "wrong": [
      "to speak",
      "speaking",
      "spoke"
     ],
     "alt": [
      "Could you speak slower",
      "Can you speak more slowly",
      "Can you speak slower",
      "Could you talk more slowly",
      "Could you talk slower",
      "Can you talk more slowly",
      "Can you talk slower"
     ],
     "why": "Could you — ввічливе «чи не могли б ви». Після could дія проста: speak."
    },
    {
     "id": "modals7",
     "uk": "Їй довелося чекати.",
     "en": "She had to wait.",
     "gap": "had to",
     "wrong": [
      "must",
      "has to",
      "should"
     ],
     "alt": [],
     "why": "Минуле від must і have to — had to: «мусила». Саме must минулого не має."
    },
    {
     "id": "modals8",
     "uk": "Ти не повинен йому вірити.",
     "en": "You should not trust him.",
     "gap": "not",
     "wrong": [
      "do not",
      "to not",
      "no"
     ],
     "alt": [
      "You should not believe him",
      "You must not trust him",
      "You must not believe him"
     ],
     "why": "Після should одразу not: should not. Do сюди не треба: should сам собі помічник."
    },
    {
     "id": "modals9",
     "uk": "Я не вмію плавати.",
     "en": "I cannot swim.",
     "gap": "swim",
     "wrong": [
      "to swim",
      "swimming",
      "swam"
     ],
     "alt": [
      "I do not know how to swim"
     ],
     "why": "Після cannot дія проста: swim. Без to і без -ing."
    },
    {
     "id": "modals10",
     "uk": "Нам, можливо, доведеться зачекати.",
     "en": "We might have to wait.",
     "gap": "have",
     "wrong": [
      "has",
      "had",
      "having"
     ],
     "alt": [
      "We may have to wait",
      "Maybe we will have to wait",
      "Perhaps we will have to wait",
      "We may need to wait",
      "We might need to wait"
     ],
     "why": "Might — «можливо». Після нього дія проста, тому have, а не has чи had."
    },
    {
     "id": "modals11",
     "uk": "Ти вмієш водити?",
     "en": "Can you drive?",
     "gap": "Can",
     "wrong": [
      "Are",
      "Have",
      "Is"
     ],
     "alt": [
      "Can you drive a car",
      "Do you know how to drive",
      "Do you know how to drive a car",
      "Do you drive"
     ],
     "why": "«Вмієш, можеш» — can. У питанні воно стає на початок. Are не можна, бо drive — дія без -ing."
    },
    {
     "id": "modals12",
     "uk": "Вона не може бути вдома.",
     "en": "She cannot be at home.",
     "gap": "be",
     "wrong": [
      "is",
      "to be",
      "been"
     ],
     "alt": [
      "She cannot be home"
     ],
     "why": "Cannot be — «не може бути, щоб». Після can слово «є» має форму be. Без to."
    },
    {
     "id": "modals13",
     "uk": "Чи мушу я платити зараз?",
     "en": "Do I have to pay now?",
     "gap": "have",
     "wrong": [
      "must",
      "should",
      "has"
     ],
     "alt": [
      "Must I pay now",
      "Do I need to pay now"
     ],
     "why": "«Чи мушу» — do I have to. Після do дія проста: have. Must і should із do не поєднують."
    }
   ]
  },
  {
   "id": "first",
   "level": "B1",
   "name": "Якщо так буде: if I win",
   "rule": [
    "Про те, що цілком може статися: «якщо виграю, подзвоню». If I win, I will call you.",
    "У частині з «якщо» will не ставлять, хоч ідеться про майбутнє: If it rains — якщо піде дощ, а не «If it will rain». А в другій частині will якраз потрібен.",
    "Так само після when — коли, before — перед тим як, until — поки не: I'll call you when I get home — подзвоню, коли буду вдома."
   ],
   "video": {
    "id": "Bi4zOSEdrhk",
    "min": 8,
    "by": "Englishdom"
   },
   "lesson": [
    {
     "p": "«Якщо буде дощ, я лишусь удома». Це цілком можливо, тому кажемо як про реальне майбутнє."
    },
    {
     "h": "Як складати"
    },
    {
     "p": "Дві частини. Після if — «якщо» — звичайний вигляд, як про звички. У другій частині — will."
    },
    {
     "en": "If it rains, I will stay at home.",
     "uk": "Якщо піде дощ, я лишуся вдома."
    },
    {
     "en": "If you help me, we'll finish faster.",
     "uk": "Якщо допоможеш, закінчимо швидше."
    },
    {
     "en": "If he calls, I'll tell you.",
     "uk": "Якщо він подзвонить, я тобі скажу."
    },
    {
     "p": "Українською обидві частини в майбутньому: «якщо подзвонить, скажу». Англійською майбутнє лише в одній. Це й треба перебороти."
    },
    {
     "h": "Частини можна міняти місцями"
    },
    {
     "p": "Тоді кома не потрібна."
    },
    {
     "en": "I'll be angry if you're late.",
     "uk": "Я розізлюся, якщо ти запізнишся."
    },
    {
     "h": "Не обов'язково will"
    },
    {
     "p": "Може бути can, should або просто прохання."
    },
    {
     "en": "If you're tired, go to bed.",
     "uk": "Якщо втомився, іди спати."
    },
    {
     "en": "If you want, we can walk.",
     "uk": "Якщо хочеш, можемо пройтися."
    },
    {
     "h": "If not"
    },
    {
     "p": "Unless — «якщо не»."
    },
    {
     "en": "I won't go unless you go.",
     "uk": "Я не піду, якщо ти не підеш."
    },
    {
     "h": "Те саме правило з «коли»"
    },
    {
     "p": "When — коли, before — перш ніж, after — після того як, until — поки не, as soon as — щойно."
    },
    {
     "en": "I'll text you when I arrive.",
     "uk": "Напишу тобі, коли приїду."
    },
    {
     "en": "Wait until I come back.",
     "uk": "Зачекай, поки я не повернуся."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "If it will rain, I will stay.",
     "en": "If it rains, I will stay."
    },
    {
     "no": "When I will come home, I'll call.",
     "en": "When I come home, I'll call."
    }
   ],
   "ex": [
    {
     "id": "first0",
     "uk": "Якщо я виграю, то подзвоню тобі.",
     "en": "If I win, I will call you.",
     "gap": "win",
     "wrong": [
      "will win",
      "won",
      "winning"
     ],
     "alt": [
      "I will call you if I win",
      "If I win, I will phone you"
     ],
     "why": "Після if майбутнє кажуть без will: if I win, хоч мова про потім. Will живе в другій половині: I will call."
    },
    {
     "id": "first1",
     "uk": "Якщо піде дощ, ми залишимось удома.",
     "en": "If it rains, we will stay at home.",
     "gap": "rains",
     "wrong": [
      "will rain",
      "rained",
      "rain"
     ],
     "alt": [
      "If it rains, we will stay home",
      "We will stay at home if it rains",
      "We will stay home if it rains"
     ],
     "why": "Після if — без will. Дощ — it, один, тому s: rains. Українською «якщо піде», тому рука й тягнеться до will."
    },
    {
     "id": "first2",
     "uk": "Я напишу, коли приїду.",
     "en": "I will write when I arrive.",
     "gap": "arrive",
     "wrong": [
      "will arrive",
      "arrived",
      "arriving"
     ],
     "alt": [
      "I will text you when I arrive",
      "I will text when I arrive",
      "I will write to you when I arrive",
      "When I arrive, I will write",
      "I will write when I get there",
      "I will write to you when I get there",
      "I will text you when I get there",
      "I will text when I get there",
      "When I arrive, I will text you",
      "I will write you when I arrive",
      "I will write when I come"
     ],
     "why": "Після when, як і після if, will не ставлять: when I arrive. Майбутнє вже показане в першій половині: I will write."
    },
    {
     "id": "first3",
     "uk": "Що ти робитимеш, якщо програєш?",
     "en": "What will you do if you lose?",
     "gap": "will",
     "wrong": [
      "do",
      "are",
      "would"
     ],
     "alt": [
      "If you lose, what will you do",
      "What are you going to do if you lose"
     ],
     "why": "Will стоїть у тій половині, де наслідок: «що ти робитимеш». Would — про вигадане, а програти справді можна."
    },
    {
     "id": "first4",
     "uk": "Якщо не поспішиш, ми запізнимось.",
     "en": "If you do not hurry, we will be late.",
     "gap": "do not",
     "wrong": [
      "will not",
      "are not",
      "did not"
     ],
     "alt": [
      "We will be late if you do not hurry",
      "If you do not hurry up, we will be late",
      "We will be late if you do not hurry up",
      "Unless you hurry, we will be late"
     ],
     "why": "Після if will не ставлять, тому do not, а не will not. Did not — про минуле або вигадане."
    },
    {
     "id": "first5",
     "uk": "Зачекай, поки я закінчу.",
     "en": "Wait until I finish.",
     "gap": "finish",
     "wrong": [
      "will finish",
      "finished",
      "finishing"
     ],
     "alt": [
      "Wait till I finish",
      "Wait until I have finished",
      "Wait until I am finished",
      "Wait until I am done",
      "Wait for me to finish"
     ],
     "why": "Після until («доки») — без will: until I finish. Те саме правило, що й для if та when."
    },
    {
     "id": "first6",
     "uk": "Якщо буде час, я прийду.",
     "en": "If I have time, I will come.",
     "gap": "have",
     "wrong": [
      "will have",
      "had",
      "having"
     ],
     "alt": [
      "I will come if I have time",
      "If there is time, I will come",
      "I will come if there is time"
     ],
     "why": "Після if — без will: if I have time. Will сидить у другій половині: I will come."
    },
    {
     "id": "first7",
     "uk": "Вона засмутиться, якщо ти забудеш.",
     "en": "She will be upset if you forget.",
     "gap": "forget",
     "wrong": [
      "will forget",
      "forgot",
      "forgetting"
     ],
     "alt": [
      "If you forget, she will be upset",
      "She will get upset if you forget",
      "If you forget, she will get upset",
      "She will be sad if you forget"
     ],
     "why": "Після if проста форма без will: if you forget. Будеш засмучена — це наслідок, тому will be там."
    },
    {
     "id": "first8",
     "uk": "Якщо побачиш її, передай вітання.",
     "en": "If you see her, say hello.",
     "gap": "see",
     "wrong": [
      "will see",
      "saw",
      "seen"
     ],
     "alt": [
      "If you see her, say hi",
      "Say hello if you see her",
      "Say hello to her if you see her",
      "If you see her, say hello to her",
      "If you see her, give her my regards",
      "If you see her, send my regards"
     ],
     "why": "Після if — без will: if you see. Навіть якщо побачиш її завтра."
    },
    {
     "id": "first9",
     "uk": "Коли закінчиться гра, я піду спати.",
     "en": "When the game ends, I will go to bed.",
     "gap": "ends",
     "wrong": [
      "will end",
      "ended",
      "ending"
     ],
     "alt": [
      "I will go to bed when the game ends",
      "When the game ends, I will go to sleep",
      "When the game is over, I will go to bed",
      "When the game finishes, I will go to bed",
      "I will go to bed when the game is over",
      "I will go to sleep when the game ends",
      "When the game is over, I will go to sleep"
     ],
     "why": "Після when — без will. Гра одна, це it, тому s: ends."
    },
    {
     "id": "first10",
     "uk": "Я не прийду, якщо буду втомлений.",
     "en": "I will not come if I am tired.",
     "gap": "am",
     "wrong": [
      "will be",
      "was",
      "were"
     ],
     "alt": [
      "If I am tired, I will not come"
     ],
     "why": "Після if — без will, тому «є» лишається звичайним: про себе am. Will be стояло б у другій половині."
    },
    {
     "id": "first11",
     "uk": "Якщо вивчиш це, буде легше.",
     "en": "If you learn this, it will be easier.",
     "gap": "learn",
     "wrong": [
      "will learn",
      "learned",
      "learning"
     ],
     "alt": [
      "It will be easier if you learn this",
      "If you learn it, it will be easier",
      "It will be easier if you learn it"
     ],
     "why": "Після if — без will: learn. Наслідок окремо: it will be easier."
    },
    {
     "id": "first12",
     "uk": "Подзвони, перш ніж виїдеш.",
     "en": "Call me before you leave.",
     "gap": "leave",
     "wrong": [
      "will leave",
      "left",
      "leaving"
     ],
     "alt": [
      "Call before you leave",
      "Before you leave, call me",
      "Phone me before you leave",
      "Call me before you go",
      "Call before you go",
      "Call me before leaving"
     ],
     "why": "Before («перш ніж») працює як if і when: без will після нього. Before you leave."
    },
    {
     "id": "first13",
     "uk": "Якщо не спробуєш, не дізнаєшся.",
     "en": "If you do not try, you will never know.",
     "gap": "try",
     "wrong": [
      "will try",
      "tried",
      "trying"
     ],
     "alt": [
      "If you do not try, you will not know",
      "You will never know if you do not try",
      "If you do not try, you will not find out",
      "You will not know if you do not try",
      "Unless you try, you will never know",
      "You will not find out if you do not try"
     ],
     "why": "Після if — без will: if you do not try. А do not просить просту дію: try."
    }
   ]
  },
  {
   "id": "pastcont",
   "level": "B1",
   "name": "Тоді якраз робив: I was playing",
   "rule": [
    "Так кажуть про те, що тривало в якийсь момент у минулому: At eight I was playing — о восьмій я грав, був якраз посеред гри.",
    "Складається з was або were і дії з -ing. Один — was: I was, he was. Кілька або «ти» — were: they were, you were.",
    "Часто щось коротке перебиває щось довге: I was sleeping when you called — я спав, коли ти подзвонив.",
    "While — «поки»: While I was cooking, she was reading — поки я готував, вона читала."
   ],
   "video": {
    "id": "Et6StJUoV7w",
    "min": 11,
    "by": "Легка англійська"
   },
   "lesson": [
    {
     "p": "Просте минуле — це знімок: зробив, і все. А тут — відео: дія тривала, і ми потрапили в її середину."
    },
    {
     "h": "З чого складається"
    },
    {
     "p": "Was — про одного, were — про кількох і про «ти». Далі дія з ing."
    },
    {
     "en": "I was cooking.",
     "uk": "Я готував."
    },
    {
     "en": "They were laughing.",
     "uk": "Вони сміялися."
    },
    {
     "en": "What were you doing at nine?",
     "uk": "Що ти робив о дев'ятій?"
    },
    {
     "en": "I wasn't listening.",
     "uk": "Я не слухав."
    },
    {
     "h": "Момент у минулому"
    },
    {
     "en": "At this time yesterday I was flying.",
     "uk": "Учора о цій порі я летів."
    },
    {
     "h": "Довге й коротке"
    },
    {
     "p": "Найчастіше так кажуть, коли довгу дію щось перебило. Довга — was і ing, коротка — просте минуле."
    },
    {
     "en": "I was having a shower when the phone rang.",
     "uk": "Я був у душі, коли задзвонив телефон."
    },
    {
     "en": "She was driving when she saw him.",
     "uk": "Вона їхала, коли побачила його."
    },
    {
     "p": "When зазвичай ставлять перед коротким, while — «поки» — перед довгим."
    },
    {
     "en": "While I was waiting, I read the news.",
     "uk": "Поки чекав, я читав новини."
    },
    {
     "h": "Дві довгі разом"
    },
    {
     "en": "While he was sleeping, I was working.",
     "uk": "Поки він спав, я працював."
    },
    {
     "h": "Відчуй різницю"
    },
    {
     "en": "When she came, we ate.",
     "uk": "Коли вона прийшла, ми поїли (спершу прийшла, потім їли)."
    },
    {
     "en": "When she came, we were eating.",
     "uk": "Коли вона прийшла, ми їли (вже почали)."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "I was sleep.",
     "en": "I was sleeping."
    },
    {
     "no": "You was waiting.",
     "en": "You were waiting."
    },
    {
     "no": "I was knowing him.",
     "en": "I knew him."
    }
   ],
   "ex": [
    {
     "id": "pastcont0",
     "uk": "Я спав, коли ти подзвонив.",
     "en": "I was sleeping when you called.",
     "gap": "sleeping",
     "wrong": [
      "slept",
      "sleep",
      "sleeps"
     ],
     "alt": [
      "When you called, I was sleeping",
      "I was asleep when you called",
      "When you called, I was asleep",
      "I was sleeping when you phoned"
     ],
     "why": "Дія тривала, коли сталась інша: was + sleeping. Was уже стоїть, тож дія з -ing. Slept — без was."
    },
    {
     "id": "pastcont1",
     "uk": "Що ти робив о восьмій?",
     "en": "What were you doing at eight?",
     "gap": "were",
     "wrong": [
      "did",
      "was",
      "are"
     ],
     "alt": [
      "What were you doing at eight o'clock?"
     ],
     "why": "Doing — з -ing, отже перед ним потрібне «є», у минулому. You — завжди were. Did ходить лише з простою дією."
    },
    {
     "id": "pastcont2",
     "uk": "Ішов дощ, коли ми вийшли.",
     "en": "It was raining when we left.",
     "gap": "was",
     "wrong": [
      "did",
      "were",
      "is"
     ],
     "alt": [
      "It was raining when we went out",
      "When we left, it was raining",
      "When we went out, it was raining",
      "It was raining when we went outside",
      "It was raining when we came out"
     ],
     "why": "Дощ — it, один, і це минуле, тому was. Were — про кількох. Did не дружить з -ing."
    },
    {
     "id": "pastcont3",
     "uk": "Вони не слухали.",
     "en": "They were not listening.",
     "gap": "listening",
     "wrong": [
      "listen",
      "listened",
      "listens"
     ],
     "alt": [
      "They did not listen"
     ],
     "why": "Were not + дія з -ing: listening. Після were просту дію не ставлять."
    },
    {
     "id": "pastcont4",
     "uk": "Поки я готував, він дивився фільм.",
     "en": "While I was cooking, he was watching a film.",
     "gap": "While",
     "wrong": [
      "During",
      "For",
      "Until"
     ],
     "alt": [
      "While I was cooking, he was watching a movie",
      "He was watching a film while I was cooking",
      "While I was cooking, he watched a film",
      "While I cooked, he watched a film",
      "When I was cooking, he was watching a film",
      "While I was cooking, he was watching a movie.",
      "He was watching a movie while I was cooking",
      "While I was cooking, he watched a movie",
      "While I cooked, he watched a movie",
      "When I was cooking, he was watching a movie"
     ],
     "why": "While — «поки», після нього дія, що тривала. During теж «під час», але просить предмет: during the film. For — «протягом»."
    },
    {
     "id": "pastcont5",
     "uk": "Я йшов додому й побачив його.",
     "en": "I was walking home and I saw him.",
     "gap": "saw",
     "wrong": [
      "see",
      "seen",
      "was seeing"
     ],
     "alt": [
      "I was walking home and saw him",
      "I was going home and saw him",
      "I was walking home when I saw him",
      "I was going home and I saw him",
      "I was going home when I saw him",
      "While I was walking home, I saw him",
      "I was on my way home when I saw him",
      "I was on my way home and saw him"
     ],
     "why": "Ішов — тривало, побачив — одна мить. Мить кажуть простим минулим: saw. Seen саме не ходить."
    },
    {
     "id": "pastcont6",
     "uk": "Вона плакала?",
     "en": "Was she crying?",
     "gap": "crying",
     "wrong": [
      "cry",
      "cried",
      "cries"
     ],
     "alt": [
      "Did she cry",
      "Has she been crying"
     ],
     "why": "Was на початку, отже дія з -ing: crying. Проста форма cry пішла б з did."
    },
    {
     "id": "pastcont7",
     "uk": "Ми саме говорили про тебе.",
     "en": "We were just talking about you.",
     "gap": "talking",
     "wrong": [
      "talked",
      "talk",
      "talks"
     ],
     "alt": [
      "We were just speaking about you"
     ],
     "why": "Were + talking: саме цієї миті говорили. Just стоїть посередині й нічого не міняє."
    },
    {
     "id": "pastcont8",
     "uk": "О сьомій я снідав.",
     "en": "I was having breakfast at seven.",
     "gap": "having",
     "wrong": [
      "have",
      "had",
      "has"
     ],
     "alt": [
      "At seven I was having breakfast",
      "I was eating breakfast at seven",
      "At seven I was eating breakfast",
      "I had breakfast at seven",
      "At seven I had breakfast",
      "I was having breakfast at seven o'clock.",
      "I was eating breakfast at seven o'clock",
      "I had breakfast at seven o'clock"
     ],
     "why": "О сьомій дія тривала: was + having. Had — без was."
    },
    {
     "id": "pastcont9",
     "uk": "Він зламав ногу, коли катався на лижах.",
     "en": "He broke his leg while he was skiing.",
     "gap": "broke",
     "wrong": [
      "was breaking",
      "break",
      "broken"
     ],
     "alt": [
      "He broke his leg when he was skiing",
      "He broke his leg while skiing",
      "While he was skiing, he broke his leg",
      "When he was skiing, he broke his leg",
      "He broke his leg skiing",
      "He broke his leg when skiing"
     ],
     "why": "Зламав — одна мить посеред довгої дії. Мить — просте минуле: broke. Катання тривало, тому там was skiing."
    },
    {
     "id": "pastcont10",
     "uk": "Вони сварилися, коли я зайшов.",
     "en": "They were arguing when I came in.",
     "gap": "were",
     "wrong": [
      "was",
      "are",
      "did"
     ],
     "alt": [
      "They were fighting when I came in",
      "When I came in, they were arguing",
      "They were arguing when I entered",
      "They were arguing when I walked in",
      "They were quarrelling when I came in",
      "They were quarreling when I came in"
     ],
     "why": "They — вони, кілька, минуле — were. Was — про одного. Arguing з -ing просить саме were, а не did."
    },
    {
     "id": "pastcont11",
     "uk": "Я не спав, я думав.",
     "en": "I was not sleeping, I was thinking.",
     "gap": "thinking",
     "wrong": [
      "think",
      "thought",
      "thinks"
     ],
     "alt": [
      "I was not asleep, I was thinking",
      "I did not sleep, I was thinking",
      "I was thinking, I was not sleeping"
     ],
     "why": "Was + -ing в обох половинах: sleeping, thinking. Одна дія проти іншої, обидві тривали."
    },
    {
     "id": "pastcont12",
     "uk": "Куди ти йшов учора ввечері?",
     "en": "Where were you going last night?",
     "gap": "going",
     "wrong": [
      "go",
      "went",
      "gone"
     ],
     "alt": [
      "Where were you going yesterday evening"
     ],
     "why": "Were you + дія з -ing: going. Went не ходить після were."
    },
    {
     "id": "pastcont13",
     "uk": "Сонце світило, і співали птахи.",
     "en": "The sun was shining and the birds were singing.",
     "gap": "shining",
     "wrong": [
      "shine",
      "shone",
      "shines"
     ],
     "alt": [
      "The sun was shining and birds were singing",
      "The birds were singing and the sun was shining",
      "The sun shone and the birds sang",
      "The sun was shining and the birds sang"
     ],
     "why": "Was + shining: сонце світило, це тривало. Після was дія з -ing."
    }
   ]
  },
  {
   "id": "usedto",
   "level": "B1",
   "name": "Колись було: used to",
   "rule": [
    "Used to — це «колись робив, а тепер ні»: I used to smoke — я колись курив, але кинув.",
    "Після нього дія у звичайному вигляді: I used to live there — я колись там жив.",
    "Спитати й заперечити — через did, і тоді буква d з кінця зникає: Did you use to play? — ти колись грав? I didn't use to like it — раніше мені це не подобалось.",
    "Не сплутай: I am used to it — це зовсім інше, «я до цього звик»."
   ],
   "video": {
    "id": "CLt7bidWd98",
    "min": 6,
    "by": "Репетитор Англійської"
   },
   "lesson": [
    {
     "p": "Used to — це про життя, яке було колись, а тепер інакше. Українською ми кажемо «колись», «раніше»."
    },
    {
     "h": "Як складати"
    },
    {
     "p": "Used to і дія у звичайному вигляді. Для всіх однаково."
    },
    {
     "en": "I used to play football.",
     "uk": "Я колись грав у футбол."
    },
    {
     "en": "She used to have long hair.",
     "uk": "Раніше в неї було довге волосся."
    },
    {
     "en": "We used to live near the sea.",
     "uk": "Ми колись жили біля моря."
    },
    {
     "p": "Тут уже сховано «а тепер ні», додавати це не треба."
    },
    {
     "h": "Питання і «не»"
    },
    {
     "p": "Помічник did забирає минуле, тому буква d зникає."
    },
    {
     "en": "Did you use to smoke?",
     "uk": "Ти колись курив?"
    },
    {
     "en": "I didn't use to like coffee.",
     "uk": "Раніше я не любив кави."
    },
    {
     "p": "Частіше замість «не» кажуть never."
    },
    {
     "en": "He never used to be late.",
     "uk": "Раніше він ніколи не запізнювався."
    },
    {
     "h": "Коли не підходить"
    },
    {
     "p": "Одноразова подія — це просте минуле, не used to."
    },
    {
     "en": "I went to Spain in 2018.",
     "uk": "Я їздив до Іспанії у 2018-му."
    },
    {
     "h": "Двійник із іншим змістом"
    },
    {
     "p": "Be used to — «бути звиклим». Є am, is, are, а далі предмет або дія з ing."
    },
    {
     "en": "I'm used to the noise.",
     "uk": "Я звик до шуму."
    },
    {
     "en": "I'm used to getting up early.",
     "uk": "Я звик рано вставати."
    },
    {
     "p": "Get used to — «звикати»."
    },
    {
     "en": "You'll get used to it.",
     "uk": "Ти звикнеш."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "I use to play tennis as a child.",
     "en": "I used to play tennis as a child."
    },
    {
     "no": "I used to playing.",
     "en": "I used to play."
    },
    {
     "no": "I am used to get up early.",
     "en": "I am used to getting up early."
    }
   ],
   "ex": [
    {
     "id": "usedto0",
     "uk": "Колись я працював на залізниці.",
     "en": "I used to work on the railway.",
     "gap": "used to",
     "wrong": [
      "use to",
      "am used to",
      "was used"
     ],
     "alt": [
      "I used to work for the railway",
      "I used to work on the railroad",
      "I used to work at the railway",
      "I once worked on the railway",
      "I worked on the railway before"
     ],
     "why": "«Раніше робив, тепер ні» — used to + проста дія. Am used to — зовсім інше: «я звик»."
    },
    {
     "id": "usedto1",
     "uk": "Раніше ми жили поруч.",
     "en": "We used to live nearby.",
     "gap": "live",
     "wrong": [
      "living",
      "lived",
      "lives"
     ],
     "alt": [
      "We used to live near each other",
      "We used to live next to each other",
      "We used to live next door",
      "We used to live close to each other",
      "We lived nearby before"
     ],
     "why": "Після used to («раніше») дія проста: live. -ing буває лише після be used to, «звик»."
    },
    {
     "id": "usedto2",
     "uk": "Вона раніше курила.",
     "en": "She used to smoke.",
     "gap": "smoke",
     "wrong": [
      "smoking",
      "smoked",
      "smokes"
     ],
     "alt": [
      "She smoked before",
      "She used to be a smoker"
     ],
     "why": "Used to + проста дія: smoke. «Раніше курила, тепер ні»."
    },
    {
     "id": "usedto3",
     "uk": "Ти раніше грав у футбол?",
     "en": "Did you use to play football?",
     "gap": "use to",
     "wrong": [
      "used to",
      "using to",
      "used"
     ],
     "alt": [
      "Did you play football before",
      "Did you use to play soccer",
      "Have you played football before"
     ],
     "why": "Did уже показує минуле, тому used втрачає d: use to. Те саме, що did go, а не did went."
    },
    {
     "id": "usedto4",
     "uk": "Я звик рано вставати.",
     "en": "I am used to getting up early.",
     "gap": "getting",
     "wrong": [
      "get",
      "got",
      "gets"
     ],
     "alt": [
      "I am used to waking up early",
      "I got used to getting up early",
      "I have got used to getting up early",
      "I got used to waking up early",
      "I have got used to waking up early"
     ],
     "why": "Am used to — «я звик до». Після нього дія з -ing: getting. А used to без am — «раніше», і там дія проста."
    },
    {
     "id": "usedto5",
     "uk": "Тут колись був кінотеатр.",
     "en": "There used to be a cinema here.",
     "gap": "be",
     "wrong": [
      "being",
      "is",
      "been"
     ],
     "alt": [
      "There used to be a movie theater here",
      "There used to be a movie theatre here",
      "There was a cinema here before",
      "There was a cinema here once",
      "There was once a cinema here",
      "Here there used to be a cinema"
     ],
     "why": "There used to be — «раніше був». Після used to «є» має форму be."
    },
    {
     "id": "usedto6",
     "uk": "Він раніше не пив каву.",
     "en": "He did not use to drink coffee.",
     "gap": "use to",
     "wrong": [
      "used to",
      "using",
      "uses to"
     ],
     "alt": [
      "He never used to drink coffee",
      "He did not drink coffee before"
     ],
     "why": "Did not забирає минуле собі, тому use to, без d."
    },
    {
     "id": "usedto7",
     "uk": "Я ніяк не звикну до холоду.",
     "en": "I cannot get used to the cold.",
     "gap": "get used",
     "wrong": [
      "used",
      "get use",
      "got used"
     ],
     "alt": [
      "I just cannot get used to the cold",
      "I still cannot get used to the cold"
     ],
     "why": "«Звикнути» — get used to. Після cannot дія проста: get. Used лишається з d, бо тут воно означає «звиклий»."
    },
    {
     "id": "usedto8",
     "uk": "Я раніше боявся собак.",
     "en": "I used to be afraid of dogs.",
     "gap": "be",
     "wrong": [
      "being",
      "was",
      "am"
     ],
     "alt": [
      "I was afraid of dogs before",
      "I used to be scared of dogs",
      "I was scared of dogs before"
     ],
     "why": "Used to + проста форма. Для «є» це be: used to be afraid."
    },
    {
     "id": "usedto9",
     "uk": "Вона звикла працювати вночі.",
     "en": "She is used to working at night.",
     "gap": "working",
     "wrong": [
      "work",
      "worked",
      "works"
     ],
     "alt": [
      "She got used to working at night",
      "She has got used to working at night",
      "She is used to working nights"
     ],
     "why": "Is used to — «вона звикла». Тут після to дія з -ing: working. Підказка — is перед used."
    },
    {
     "id": "usedto10",
     "uk": "Де ти раніше жив?",
     "en": "Where did you use to live?",
     "gap": "use to",
     "wrong": [
      "used to",
      "using",
      "uses to"
     ],
     "alt": [
      "Where did you live before",
      "Where were you living before"
     ],
     "why": "Did вже є, тому use to, без d. Порядок: де + did + ти + use to + жив."
    },
    {
     "id": "usedto11",
     "uk": "Ми раніше бачились щодня.",
     "en": "We used to see each other every day.",
     "gap": "see",
     "wrong": [
      "seeing",
      "saw",
      "seen"
     ],
     "alt": [
      "We used to meet every day",
      "We saw each other every day before"
     ],
     "why": "Used to + проста дія: see. «Раніше бачились щодня»."
    },
    {
     "id": "usedto12",
     "uk": "Ти скоро до цього звикнеш.",
     "en": "You will soon get used to it.",
     "gap": "get",
     "wrong": [
      "getting",
      "have",
      "got"
     ],
     "alt": [
      "You will get used to it soon",
      "Soon you will get used to it",
      "You will soon be used to it",
      "You will be used to it soon",
      "You will soon get used to this",
      "You will get used to this soon"
     ],
     "why": "Will + проста дія: get. Get used to — «звикнути»."
    },
    {
     "id": "usedto13",
     "uk": "Він раніше грав на гітарі.",
     "en": "He used to play the guitar.",
     "gap": "play",
     "wrong": [
      "playing",
      "played",
      "plays"
     ],
     "alt": [
      "He used to play guitar",
      "He played the guitar before",
      "He played guitar before"
     ],
     "why": "Used to + проста дія: play. «Раніше грав». Без -ing, бо перед used нема is."
    }
   ]
  },
  {
   "id": "relative",
   "level": "B1",
   "name": "Який, яка, які: who, which, that",
   "rule": [
    "Це слово «який, яка, які» в реченні на кшталт «чоловік, який дзвонив». Про людей — who: the man who called. Про речі — which: the car which broke.",
    "That підходить і до людей, і до речей. Не знаєш, що вибрати, — кажи that: the man that called.",
    "Про місце — where: the city where I live — місто, де я живу. «Чий» — whose: the man whose car was stolen — чоловік, у якого вкрали машину.",
    "Інколи це слово можна викинути: the film I saw — фільм, який я бачив."
   ],
   "video": {
    "id": "4bl88s7KhY0",
    "min": 5,
    "by": "EdEra"
   },
   "lesson": [
    {
     "p": "Маєш два короткі речення про одне й те саме. Їх можна склеїти словом «який»."
    },
    {
     "en": "I have a friend. He lives in Canada.",
     "uk": "У мене є друг. Він живе в Канаді."
    },
    {
     "en": "I have a friend who lives in Canada.",
     "uk": "У мене є друг, який живе в Канаді."
    },
    {
     "p": "Дивись: he зникло, замість нього стало who. Разом вони не живуть."
    },
    {
     "h": "Люди й речі"
    },
    {
     "p": "Who — про людей. Which — про речі й тварин. That — про будь-що, і в розмові його чують найчастіше."
    },
    {
     "en": "The woman who called was angry.",
     "uk": "Жінка, яка дзвонила, була сердита."
    },
    {
     "en": "I need a phone which works.",
     "uk": "Мені потрібен телефон, який працює."
    },
    {
     "en": "It's the song that I love.",
     "uk": "Це пісня, яку я люблю."
    },
    {
     "h": "Місце, час, чий"
    },
    {
     "en": "This is the house where I grew up.",
     "uk": "Це дім, де я виріс."
    },
    {
     "en": "I remember the day when we met.",
     "uk": "Я пам'ятаю день, коли ми познайомились."
    },
    {
     "en": "I know a man whose son is a pilot.",
     "uk": "Я знаю чоловіка, чий син пілот."
    },
    {
     "h": "Коли можна викинути"
    },
    {
     "p": "Якщо після that одразу йде хтось (I, she, my brother), слово можна пропустити."
    },
    {
     "en": "The book I read was boring.",
     "uk": "Книжка, яку я читав, була нудна."
    },
    {
     "p": "Якщо ж одразу йде дія, пропускати не можна."
    },
    {
     "en": "The man who called me.",
     "uk": "Чоловік, який мені дзвонив."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "The man which called.",
     "en": "The man who called."
    },
    {
     "no": "The film that I saw it.",
     "en": "The film that I saw."
    },
    {
     "no": "The girl she works here.",
     "en": "The girl who works here."
    }
   ],
   "ex": [
    {
     "id": "relative0",
     "uk": "Це хлопець, який мені допоміг.",
     "en": "This is the guy who helped me.",
     "gap": "who",
     "wrong": [
      "which",
      "whose",
      "what"
     ],
     "alt": [
      "This is the guy that helped me",
      "This is the boy who helped me",
      "He is the guy who helped me",
      "This is the boy that helped me",
      "He is the guy that helped me",
      "This is the man who helped me"
     ],
     "why": "«Який» про людину — who. Which — про речі, whose — «чий», what так не вживають."
    },
    {
     "id": "relative1",
     "uk": "Фільм, який я бачив, був нудний.",
     "en": "The film I saw was boring.",
     "gap": "saw",
     "wrong": [
      "seen",
      "see",
      "was seen"
     ],
     "alt": [
      "The film that I saw was boring",
      "The film which I saw was boring",
      "The movie I saw was boring",
      "The movie that I saw was boring",
      "The film I watched was boring",
      "The film that I watched was boring",
      "The movie I saw was boring.",
      "The movie which I saw was boring",
      "The movie I watched was boring",
      "The movie that I watched was boring"
     ],
     "why": "The film I saw — «фільм, який я бачив»; слово «який» можна викинути. Дія звичайна, минула: saw. Seen саме не ходить."
    },
    {
     "id": "relative2",
     "uk": "Це місто, де я народився.",
     "en": "This is the city where I was born.",
     "gap": "where",
     "wrong": [
      "which",
      "what",
      "who"
     ],
     "alt": [
      "This is the town where I was born",
      "It is the city where I was born",
      "This is the city I was born in",
      "This is the city in which I was born",
      "This is the town I was born in"
     ],
     "why": "«Де» про місце — where: місто, де я народився. Which замінює саму річ, а тут треба «в якому»."
    },
    {
     "id": "relative3",
     "uk": "Я знаю людину, чий син живе в Празі.",
     "en": "I know a man whose son lives in Prague.",
     "gap": "whose",
     "wrong": [
      "who",
      "which",
      "who's"
     ],
     "alt": [
      "I know a person whose son lives in Prague",
      "I know someone whose son lives in Prague",
      "I know somebody whose son lives in Prague",
      "I know the man whose son lives in Prague"
     ],
     "why": "Whose — «чий»: чий син живе. Who's — це who is, «хто є», лише звучить так само."
    },
    {
     "id": "relative4",
     "uk": "Усе, що мені треба, — це відпочинок.",
     "en": "All I need is rest.",
     "gap": "need",
     "wrong": [
      "needs",
      "needed",
      "am need"
     ],
     "alt": [
      "All that I need is rest",
      "All I need is some rest",
      "All that I need is some rest",
      "Everything I need is rest",
      "The only thing I need is rest"
     ],
     "why": "Need роблю я, тому без s: all I need — «усе, що мені треба». Is далі стосується вже слова all."
    },
    {
     "id": "relative5",
     "uk": "Книжка, яку ти мені дав, чудова.",
     "en": "The book you gave me is great.",
     "gap": "gave",
     "wrong": [
      "give",
      "given",
      "was given"
     ],
     "alt": [
      "The book that you gave me is great",
      "The book which you gave me is great",
      "The book you gave me is wonderful",
      "The book that you gave me is wonderful",
      "The book you gave me is excellent",
      "The book you gave me is amazing"
     ],
     "why": "The book you gave me — «книжка, яку ти дав». Дав — минуле: gave. Given саме не ходить."
    },
    {
     "id": "relative6",
     "uk": "Люди, які живуть тут, дуже привітні.",
     "en": "People who live here are very friendly.",
     "gap": "who",
     "wrong": [
      "which",
      "whose",
      "what"
     ],
     "alt": [
      "The people who live here are very friendly",
      "People that live here are very friendly",
      "The people that live here are very friendly",
      "The people living here are very friendly",
      "People living here are very friendly"
     ],
     "why": "Люди — who. Which — про речі. People тут кілька, тому live без s."
    },
    {
     "id": "relative7",
     "uk": "Ось ключ, що відчиняє ці двері.",
     "en": "Here is the key that opens this door.",
     "gap": "that",
     "wrong": [
      "who",
      "what",
      "where"
     ],
     "alt": [
      "Here is the key which opens this door",
      "This is the key that opens this door",
      "This is the key which opens this door",
      "Here is the key to this door"
     ],
     "why": "Ключ — річ, тому that (або which). Who — лише про людей, what після предмета не ставлять."
    },
    {
     "id": "relative8",
     "uk": "Жінка, що живе поруч, лікарка.",
     "en": "The woman who lives next door is a doctor.",
     "gap": "who",
     "wrong": [
      "which",
      "whose",
      "what"
     ],
     "alt": [
      "The woman that lives next door is a doctor",
      "The woman living next door is a doctor",
      "The woman who lives nearby is a doctor",
      "The woman that lives nearby is a doctor"
     ],
     "why": "Жінка — людина, тому who. Which — про речі, whose — «чия»."
    },
    {
     "id": "relative9",
     "uk": "Це те, що мені треба.",
     "en": "This is what I need.",
     "gap": "what",
     "wrong": [
      "that",
      "which",
      "who"
     ],
     "alt": [
      "That is what I need",
      "It is what I need"
     ],
     "why": "What — «те, що», два слова в одному. That просило б перед собою предмет: the thing that I need."
    },
    {
     "id": "relative10",
     "uk": "Я шукаю роботу, яку можна робити з дому.",
     "en": "I am looking for a job that I can do from home.",
     "gap": "that",
     "wrong": [
      "who",
      "what",
      "where"
     ],
     "alt": [
      "I am looking for a job I can do from home",
      "I am looking for a job which I can do from home",
      "I am looking for work that I can do from home",
      "I am looking for work I can do from home",
      "I am looking for a job that can be done from home"
     ],
     "why": "Робота — річ, перед нами предмет job, тому that. What не ставлять після предмета, where не підходить: роблю її саму."
    },
    {
     "id": "relative11",
     "uk": "Ресторан, де ми їли, закрився.",
     "en": "The restaurant where we ate has closed.",
     "gap": "where",
     "wrong": [
      "which",
      "that",
      "what"
     ],
     "alt": [
      "The restaurant where we ate closed",
      "The restaurant where we ate is closed",
      "The restaurant we ate at has closed",
      "The restaurant we ate in has closed"
     ],
     "why": "Ресторан, де їли, — місце, тому where. Which замінило б саму річ: which we liked."
    },
    {
     "id": "relative12",
     "uk": "Пам'ятаєш день, коли ми познайомились?",
     "en": "Do you remember the day when we met?",
     "gap": "when",
     "wrong": [
      "which",
      "where",
      "what"
     ],
     "alt": [
      "Do you remember the day we met",
      "Do you remember the day that we met",
      "Do you remember the day we first met"
     ],
     "why": "День, коли — when. Where — про місце. What після предмета не ставлять."
    },
    {
     "id": "relative13",
     "uk": "Це друг, якому я довіряю.",
     "en": "He is a friend I trust.",
     "gap": "trust",
     "wrong": [
      "trust him",
      "trusts",
      "trusting"
     ],
     "alt": [
      "This is a friend I trust",
      "He is a friend that I trust",
      "This is a friend that I trust",
      "He is a friend who I trust",
      "He is a friend whom I trust",
      "This is a friend who I trust",
      "This is a friend whom I trust",
      "This is the friend I trust",
      "This is the friend that I trust"
     ],
     "why": "A friend I trust — «друг, якому я довіряю». Слово friend уже сказане, тому him удруге не треба."
    }
   ]
  },
  {
   "id": "quantwords",
   "level": "B1",
   "name": "Занадто й достатньо: too, enough",
   "rule": [
    "Too — «занадто», і це погано: It is too cold — занадто холодно.",
    "Enough — «достатньо». Воно стоїть після ознаки: warm enough — достатньо тепло. Але перед предметом: enough money — достатньо грошей.",
    "So і such — «такий, настільки». So — коли далі сама ознака: so good — такий хороший. Such — коли далі є ще й предмет: such a good day — такий хороший день."
   ],
   "video": {
    "id": "QZhFeGX5LxQ",
    "min": 4,
    "by": "EdEra"
   },
   "lesson": [
    {
     "p": "Чотири маленькі слова про «скільки»: занадто, достатньо, такий, настільки."
    },
    {
     "h": "Too — занадто"
    },
    {
     "p": "Більше, ніж треба, і це заважає. Не плутай із very — «дуже», яке не скаржиться."
    },
    {
     "en": "It's very hot.",
     "uk": "Дуже спекотно (може, мені й подобається)."
    },
    {
     "en": "It's too hot.",
     "uk": "Занадто спекотно (не можу)."
    },
    {
     "p": "Перед предметом: too many — що рахується, too much — що ні."
    },
    {
     "en": "There are too many people.",
     "uk": "Тут забагато людей."
    },
    {
     "en": "I ate too much sugar.",
     "uk": "Я з'їв забагато цукру."
    },
    {
     "h": "Enough — достатньо"
    },
    {
     "p": "Після ознаки, але перед предметом."
    },
    {
     "en": "He is old enough.",
     "uk": "Він достатньо дорослий."
    },
    {
     "en": "We have enough food.",
     "uk": "У нас достатньо їжі."
    },
    {
     "p": "Далі можна пояснити, для чого."
    },
    {
     "en": "It's too late to call.",
     "uk": "Запізно дзвонити."
    },
    {
     "en": "I'm not rich enough to buy it.",
     "uk": "Я недостатньо багатий, щоб це купити."
    },
    {
     "h": "So — такий, настільки"
    },
    {
     "p": "Далі лише ознака, без предмета."
    },
    {
     "en": "I'm so tired.",
     "uk": "Я такий втомлений."
    },
    {
     "h": "Such — такий"
    },
    {
     "p": "Далі ознака разом із предметом. Для одного предмета ще й a."
    },
    {
     "en": "It was such a long day.",
     "uk": "Це був такий довгий день."
    },
    {
     "en": "They are such nice people.",
     "uk": "Вони такі приємні люди."
    },
    {
     "p": "Обидва можуть тягнути за собою наслідок."
    },
    {
     "en": "It was so loud that I left.",
     "uk": "Було так голосно, що я пішов."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "enough warm",
     "en": "warm enough"
    },
    {
     "no": "It was so good day.",
     "en": "It was such a good day."
    },
    {
     "no": "too much people",
     "en": "too many people"
    }
   ],
   "ex": [
    {
     "id": "quantwords0",
     "uk": "Занадто пізно.",
     "en": "It is too late.",
     "gap": "too",
     "wrong": [
      "enough",
      "much",
      "so much"
     ],
     "alt": [],
     "why": "Too — «надто»: too late, надто пізно. Стоїть перед словом. Enough — «досить», much сюди не пасує."
    },
    {
     "id": "quantwords1",
     "uk": "Він недостатньо сильний.",
     "en": "He is not strong enough.",
     "gap": "enough",
     "wrong": [
      "too",
      "so",
      "such"
     ],
     "alt": [],
     "why": "Enough після «який» стає позаду: strong enough, «досить сильний». Too й so стояли б перед strong."
    },
    {
     "id": "quantwords2",
     "uk": "У нас досить грошей.",
     "en": "We have enough money.",
     "gap": "enough",
     "wrong": [
      "too",
      "so",
      "such"
     ],
     "alt": [
      "We have got enough money"
     ],
     "why": "Перед предметом enough стоїть спереду: enough money, «досить грошей». Too просило б ще much: too much money."
    },
    {
     "id": "quantwords3",
     "uk": "Це був такий гарний день!",
     "en": "It was such a good day!",
     "gap": "such",
     "wrong": [
      "so",
      "too",
      "very"
     ],
     "alt": [
      "It was such a nice day",
      "It was such a beautiful day",
      "That was such a good day",
      "This was such a good day",
      "It was such a lovely day",
      "It was such a great day"
     ],
     "why": "Such — коли далі є предмет: such a good day. So — коли предмета нема: so good."
    },
    {
     "id": "quantwords4",
     "uk": "Я так втомився!",
     "en": "I am so tired!",
     "gap": "so",
     "wrong": [
      "such",
      "enough",
      "such a"
     ],
     "alt": [
      "I got so tired"
     ],
     "why": "Далі лише «який», без предмета, тому so: so tired. Such просить предмет: such a day."
    },
    {
     "id": "quantwords5",
     "uk": "Тут забагато людей.",
     "en": "There are too many people here.",
     "gap": "many",
     "wrong": [
      "much",
      "more",
      "enough"
     ],
     "alt": [
      "There are too many people",
      "Here there are too many people",
      "It is too crowded here"
     ],
     "why": "Людей рахують, тому too many. Too much — для того, що не рахують: too much work."
    },
    {
     "id": "quantwords6",
     "uk": "Ця кава надто гаряча, щоб пити.",
     "en": "This coffee is too hot to drink.",
     "gap": "to",
     "wrong": [
      "for",
      "that",
      "of"
     ],
     "alt": [
      "The coffee is too hot to drink"
     ],
     "why": "Too hot to drink — «надто гаряча, щоб пити». «Щоб» перед дією тут — to."
    },
    {
     "id": "quantwords7",
     "uk": "Він говорить так швидко, що я не розумію.",
     "en": "He speaks so fast that I do not understand.",
     "gap": "so",
     "wrong": [
      "such",
      "too",
      "very"
     ],
     "alt": [
      "He speaks so quickly that I do not understand",
      "He speaks so fast that I cannot understand",
      "He talks so fast that I do not understand",
      "He speaks so fast I do not understand",
      "He speaks so fast that I do not understand him",
      "He speaks so fast that I cannot understand him",
      "He talks so fast that I cannot understand"
     ],
     "why": "So … that — «так …, що». Далі «швидко», без предмета, тому so. Too потребувало б to, а such — предмета."
    },
    {
     "id": "quantwords8",
     "uk": "Ти їдеш занадто швидко.",
     "en": "You are driving too fast.",
     "gap": "too",
     "wrong": [
      "enough",
      "such",
      "very much"
     ],
     "alt": [
      "You drive too fast",
      "You are going too fast"
     ],
     "why": "Too fast — «надто швидко». Enough стояло б після: fast enough. Very much перед fast не кажуть."
    },
    {
     "id": "quantwords9",
     "uk": "Вона досить доросла, щоб вирішувати.",
     "en": "She is old enough to decide.",
     "gap": "old enough",
     "wrong": [
      "enough old",
      "too old",
      "so old"
     ],
     "alt": [
      "She is old enough to make decisions",
      "She is mature enough to decide"
     ],
     "why": "Enough стає після «який»: old enough, «досить доросла». Перед ним — помилка, хоч українською саме так."
    },
    {
     "id": "quantwords10",
     "uk": "Це було так смішно!",
     "en": "It was so funny!",
     "gap": "so",
     "wrong": [
      "such",
      "enough",
      "such a"
     ],
     "alt": [
      "That was so funny",
      "This was so funny"
     ],
     "why": "Далі «смішно», предмета нема, тому so. Such a просило б предмет: such a funny film."
    },
    {
     "id": "quantwords11",
     "uk": "У нього забагато роботи.",
     "en": "He has too much work.",
     "gap": "much",
     "wrong": [
      "many",
      "more",
      "enough"
     ],
     "alt": [
      "He has got too much work",
      "He has too much work to do"
     ],
     "why": "Work поштучно не рахують, тому too much. Many — для поштучного."
    },
    {
     "id": "quantwords12",
     "uk": "Це такий довгий день.",
     "en": "It is such a long day.",
     "gap": "such a",
     "wrong": [
      "so",
      "such",
      "so a"
     ],
     "alt": [
      "This is such a long day"
     ],
     "why": "Далі є предмет — day, він один, тому such a. So a не буває: so — лише перед «який» без предмета."
    },
    {
     "id": "quantwords13",
     "uk": "Тут недостатньо світла.",
     "en": "There is not enough light here.",
     "gap": "enough",
     "wrong": [
      "too",
      "many",
      "so"
     ],
     "alt": [
      "There is not enough light",
      "Here there is not enough light",
      "It is not light enough here"
     ],
     "why": "Перед предметом light — enough: «досить світла». Many — лише для поштучного."
    }
   ]
  },
  {
   "id": "second",
   "level": "B2",
   "name": "Якби зараз: if I had",
   "rule": [
    "Про те, чого насправді нема, про мрію: «якби я мав гроші, я б подорожував». If I had money, I would travel.",
    "Фокус у тому, що після if ставлять минулу форму, хоча йдеться про зараз: had, knew, lived. Вона тут показує, що це вигадка.",
    "«Б» — це would: I would travel — я б подорожував. Воно стоїть у другій частині, не там, де if.",
    "На твоєму місці — If I were you: If I were you, I would wait — на твоєму місці я б зачекав."
   ],
   "video": {
    "id": "7nDsWBv93fo",
    "min": 5,
    "by": "Репетитор Англійської"
   },
   "lesson": [
    {
     "p": "«Якби я мав крила». Крил нема, це уява. Англійська показує вигадку просто: відсуває слова на крок у минуле, хоча мова про зараз."
    },
    {
     "h": "Як складати"
    },
    {
     "p": "Після if — минула форма. У другій частині would — наше «б» — і звичайна дія."
    },
    {
     "en": "If I had a car, I would drive to work.",
     "uk": "Якби я мав машину, я б їздив на роботу машиною."
    },
    {
     "en": "If she knew, she would tell us.",
     "uk": "Якби вона знала, вона б нам сказала."
    },
    {
     "en": "I'd help if I could.",
     "uk": "Я б допоміг, якби міг."
    },
    {
     "p": "'d — це скорочене would."
    },
    {
     "h": "Не лякайся минулого"
    },
    {
     "p": "If I had a car — це не «коли я мав». Машини нема зараз. Минула форма тут — сигнал «насправді ні»."
    },
    {
     "h": "Окремо про «був»"
    },
    {
     "p": "Для всіх кажуть were, навіть про себе."
    },
    {
     "en": "If I were rich, I'd buy an island.",
     "uk": "Якби я був багатий, я б купив острів."
    },
    {
     "en": "If I were you, I'd say no.",
     "uk": "На твоєму місці я б відмовився."
    },
    {
     "p": "У розмові почуєш і If I was, але were безпечніше."
    },
    {
     "h": "Питання для фантазії"
    },
    {
     "en": "What would you do if you won?",
     "uk": "Що б ти зробив, якби виграв?"
    },
    {
     "en": "Where would you live if you could choose?",
     "uk": "Де б ти жив, якби міг вибирати?"
    },
    {
     "h": "Реальне чи вигадка"
    },
    {
     "en": "If I win, I'll call you.",
     "uk": "Якщо виграю, подзвоню (може бути)."
    },
    {
     "en": "If I won, I'd call you.",
     "uk": "Якби я виграв, подзвонив би (навряд)."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "If I would have money, I would travel.",
     "en": "If I had money, I would travel."
    },
    {
     "no": "If I had time, I will go.",
     "en": "If I had time, I would go."
    }
   ],
   "ex": [
    {
     "id": "second0",
     "uk": "Якби я мав гроші, я б подорожував.",
     "en": "If I had money, I would travel.",
     "gap": "had",
     "wrong": [
      "have",
      "would have",
      "has"
     ],
     "alt": [
      "If I had the money, I would travel",
      "I would travel if I had money",
      "I would travel if I had the money"
     ],
     "why": "Вигадуємо те, чого нема, — після if беремо минулу форму: had. Would живе в другій половині, після if його не ставлять."
    },
    {
     "id": "second1",
     "uk": "На твоєму місці я б відпочив.",
     "en": "If I were you, I would rest.",
     "gap": "were",
     "wrong": [
      "am",
      "would be",
      "be"
     ],
     "alt": [
      "If I was you, I would rest",
      "If I were you, I would take a rest",
      "I would rest if I were you",
      "In your place, I would rest",
      "If I were you, I would get some rest",
      "If I were you, I would have a rest"
     ],
     "why": "«На твоєму місці» — if I were you. У вигаданому кажуть were навіть про себе. Запам'ятай цілим."
    },
    {
     "id": "second2",
     "uk": "Що б ти зробив, якби виграв мільйон?",
     "en": "What would you do if you won a million?",
     "gap": "won",
     "wrong": [
      "win",
      "would win",
      "have won"
     ],
     "alt": [
      "If you won a million, what would you do",
      "What would you do if you won one million"
     ],
     "why": "Мільйон вигаданий, тому після if минула форма: won. Would уже стоїть у питанні, вдруге після if не треба."
    },
    {
     "id": "second3",
     "uk": "Якби він знав, він би сказав.",
     "en": "If he knew, he would tell us.",
     "gap": "knew",
     "wrong": [
      "knows",
      "would know",
      "known"
     ],
     "alt": [
      "If he knew, he would say",
      "If he knew, he would tell me",
      "He would tell us if he knew",
      "He would say if he knew",
      "He would tell me if he knew",
      "If he had known, he would have told us",
      "If he had known, he would have told me",
      "If he had known, he would have said"
     ],
     "why": "Він не знає, ми вигадуємо, тому минула форма: knew. Would — лише в другій половині: he would tell."
    },
    {
     "id": "second4",
     "uk": "Я б жив біля океану, якби міг.",
     "en": "I would live near the ocean if I could.",
     "gap": "could",
     "wrong": [
      "can",
      "would",
      "will"
     ],
     "alt": [
      "I would live by the ocean if I could",
      "If I could, I would live near the ocean",
      "If I could, I would live by the ocean"
     ],
     "why": "Після if вигадане — минула форма. Від can це could: «якби міг»."
    },
    {
     "id": "second5",
     "uk": "Якби не дощ, ми б гуляли.",
     "en": "If it were not raining, we would go for a walk.",
     "gap": "would",
     "wrong": [
      "will",
      "did",
      "had"
     ],
     "alt": [
      "If it was not raining, we would go for a walk",
      "If it were not for the rain, we would go for a walk",
      "If it was not for the rain, we would go for a walk",
      "If it were not raining, we would be walking",
      "If it were not for the rain, we would be walking"
     ],
     "why": "Вигаданий наслідок — would + проста дія: would go. Will — про те, що справді може статись, а дощ іде вже зараз."
    },
    {
     "id": "second6",
     "uk": "Вона б погодилась, якби ти запитав.",
     "en": "She would agree if you asked.",
     "gap": "asked",
     "wrong": [
      "ask",
      "would ask",
      "asking"
     ],
     "alt": [
      "If you asked, she would agree",
      "She would have agreed if you had asked",
      "If you had asked, she would have agreed"
     ],
     "why": "Після if — минула форма: asked. «Погодилась би» — would agree, воно вже є в першій половині."
    },
    {
     "id": "second7",
     "uk": "Якби я не працював, мені було б нудно.",
     "en": "If I did not work, I would be bored.",
     "gap": "did not",
     "wrong": [
      "do not",
      "would not",
      "was not"
     ],
     "alt": [
      "I would be bored if I did not work",
      "If I were not working, I would be bored",
      "If I was not working, I would be bored",
      "If I did not work, I would get bored",
      "I would get bored if I did not work"
     ],
     "why": "Вигадане після if — минуле, тож заперечення did not. Would not — лише у половині з наслідком."
    },
    {
     "id": "second8",
     "uk": "Якби я був багатим, я б купив човен.",
     "en": "If I were rich, I would buy a boat.",
     "gap": "would buy",
     "wrong": [
      "will buy",
      "bought",
      "buy"
     ],
     "alt": [
      "If I was rich, I would buy a boat",
      "I would buy a boat if I were rich",
      "I would buy a boat if I was rich"
     ],
     "why": "«Купив би» — would + проста дія: would buy. Will buy — коли це справді станеться."
    },
    {
     "id": "second9",
     "uk": "Де б ти жив, якби міг вибрати?",
     "en": "Where would you live if you could choose?",
     "gap": "would",
     "wrong": [
      "will",
      "do",
      "did"
     ],
     "alt": [
      "If you could choose, where would you live",
      "Where would you live if you had a choice",
      "Where would you live if you had the choice"
     ],
     "why": "«Де б ти жив» — вигадане, тому would. Will питало б про справжній план."
    },
    {
     "id": "second10",
     "uk": "Якби я говорив англійською вільно, я б переїхав.",
     "en": "If I spoke English fluently, I would move.",
     "gap": "spoke",
     "wrong": [
      "speak",
      "would speak",
      "spoken"
     ],
     "alt": [
      "I would move if I spoke English fluently",
      "If I spoke fluent English, I would move",
      "I would move if I spoke fluent English",
      "If I were fluent in English, I would move"
     ],
     "why": "Після if вигадане — минула форма: spoke. Would move — у другій половині."
    },
    {
     "id": "second11",
     "uk": "Він би допоміг, якби мав час.",
     "en": "He would help if he had time.",
     "gap": "had",
     "wrong": [
      "has",
      "would have",
      "have"
     ],
     "alt": [
      "If he had time, he would help",
      "He would help if he had the time",
      "He would have helped if he had had time",
      "If he had had time, he would have helped"
     ],
     "why": "Після if — минула форма: had. Часу насправді нема. Would стоїть у першій половині: would help."
    },
    {
     "id": "second12",
     "uk": "Якби ти не курив, почувався б краще.",
     "en": "If you did not smoke, you would feel better.",
     "gap": "feel",
     "wrong": [
      "felt",
      "feels",
      "have feel"
     ],
     "alt": [
      "You would feel better if you did not smoke"
     ],
     "why": "Після would дія проста: feel. Минула форма лише після if: did not smoke."
    },
    {
     "id": "second13",
     "uk": "Я б не робив цього.",
     "en": "I would not do that.",
     "gap": "do",
     "wrong": [
      "did",
      "to do",
      "doing"
     ],
     "alt": [
      "I would not do this",
      "I would not do it"
     ],
     "why": "Після would (і would not) дія проста: do. Без to, без -ing."
    }
   ]
  },
  {
   "id": "passive",
   "level": "B2",
   "name": "Що зробили: it was made",
   "rule": [
    "Коли важливо, що сталося, а не хто це зробив: The car was stolen — машину вкрали. Хто саме — невідомо або байдуже.",
    "Складається з «є» в потрібному часі та особливої форми дії: is made — роблять, was made — зробили, will be made — зроблять.",
    "Хочеш додати, хто це зробив, — слово by: It was written by my friend — це написав мій друг."
   ],
   "video": {
    "id": "-sbI6wvbG5o",
    "min": 4,
    "by": "EdEra"
   },
   "lesson": [
    {
     "p": "Зазвичай ми кажемо, хто що робить: «Том помив машину». А коли Том не важливий: «машину помили». Українська робить це легко, англійській потрібна конструкція."
    },
    {
     "h": "Як складати"
    },
    {
     "p": "Потрібне «є» в тому часі, про який мова, і третя форма дії."
    },
    {
     "en": "The rooms are cleaned every day.",
     "uk": "Кімнати прибирають щодня."
    },
    {
     "en": "The bridge was built in 1950.",
     "uk": "Міст збудували 1950 року."
    },
    {
     "en": "You will be paid on Friday.",
     "uk": "Тобі заплатять у п'ятницю."
    },
    {
     "en": "The road is being repaired.",
     "uk": "Дорогу ремонтують (зараз)."
    },
    {
     "p": "Третя форма не міняється ніколи, міняється лише «є»."
    },
    {
     "h": "Коли так кажуть"
    },
    {
     "p": "Невідомо, хто це зробив."
    },
    {
     "en": "My bike was stolen.",
     "uk": "Мій велосипед украли."
    },
    {
     "p": "Або й так зрозуміло."
    },
    {
     "en": "He was arrested.",
     "uk": "Його заарештували."
    },
    {
     "p": "Або важливіша річ, а не людина."
    },
    {
     "en": "This phone was made in China.",
     "uk": "Цей телефон зробили в Китаї."
    },
    {
     "h": "Якщо треба сказати, хто"
    },
    {
     "p": "Додай by."
    },
    {
     "en": "The song was written by a teenager.",
     "uk": "Пісню написав підліток."
    },
    {
     "h": "Питання і «не»"
    },
    {
     "en": "Was it delivered?",
     "uk": "Це доставили?"
    },
    {
     "en": "It wasn't finished.",
     "uk": "Це не закінчили."
    },
    {
     "h": "Народився"
    },
    {
     "p": "Англійською теж так: «був народжений»."
    },
    {
     "en": "I was born in Chernihiv.",
     "uk": "Я народився в Чернігові."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "The car stolen.",
     "en": "The car was stolen."
    },
    {
     "no": "It was make in Italy.",
     "en": "It was made in Italy."
    },
    {
     "no": "I born in 1995.",
     "en": "I was born in 1995."
    }
   ],
   "ex": [
    {
     "id": "passive0",
     "uk": "Машину вкрали.",
     "en": "The car was stolen.",
     "gap": "stolen",
     "wrong": [
      "stole",
      "steal",
      "stealing"
     ],
     "alt": [
      "The car has been stolen",
      "The car got stolen",
      "Someone stole the car",
      "Somebody stole the car",
      "They stole the car"
     ],
     "why": "Машину вкрали: вона сама нічого не робила. Тоді «є» + особлива форма: was stolen. Stole — «вкрав», коли кажуть, хто."
    },
    {
     "id": "passive1",
     "uk": "Це зроблено в Італії.",
     "en": "It is made in Italy.",
     "gap": "made",
     "wrong": [
      "make",
      "making",
      "makes"
     ],
     "alt": [
      "This is made in Italy",
      "It was made in Italy",
      "This was made in Italy"
     ],
     "why": "«Зроблено» — is made. Make після is не ставлять: воно каже, хто робить."
    },
    {
     "id": "passive2",
     "uk": "Цю книжку написав мій друг.",
     "en": "This book was written by my friend.",
     "gap": "by",
     "wrong": [
      "from",
      "with",
      "of"
     ],
     "alt": [
      "My friend wrote this book",
      "This book was written by a friend of mine"
     ],
     "why": "«Ким» — by: written by my friend. With — «чим» або «з ким», from — «звідки»."
    },
    {
     "id": "passive3",
     "uk": "Рейс скасували.",
     "en": "The flight was cancelled.",
     "gap": "was",
     "wrong": [
      "has",
      "did",
      "were"
     ],
     "alt": [
      "The flight has been cancelled",
      "The flight was canceled",
      "The flight has been canceled",
      "The flight was canceled."
     ],
     "why": "Рейс один, минуле: was + cancelled. Has просило б been, а did — просту дію й того, хто скасував."
    },
    {
     "id": "passive4",
     "uk": "Гроші надішлють завтра.",
     "en": "The money will be sent tomorrow.",
     "gap": "be",
     "wrong": [
      "is",
      "been",
      "to"
     ],
     "alt": [
      "Tomorrow the money will be sent",
      "They will send the money tomorrow"
     ],
     "why": "Після will «є» має форму be: will be sent, «буде відправлено»."
    },
    {
     "id": "passive5",
     "uk": "Мене запросили на весілля.",
     "en": "I was invited to a wedding.",
     "gap": "invited",
     "wrong": [
      "invite",
      "inviting",
      "invites"
     ],
     "alt": [
      "I was invited to the wedding",
      "I have been invited to a wedding",
      "I have been invited to the wedding",
      "They invited me to a wedding",
      "They invited me to the wedding"
     ],
     "why": "Мене запросили: was + invited. Форма на -ed, бо запрошував не я."
    },
    {
     "id": "passive6",
     "uk": "Тут розмовляють англійською.",
     "en": "English is spoken here.",
     "gap": "spoken",
     "wrong": [
      "spoke",
      "speak",
      "speaking"
     ],
     "alt": [
      "They speak English here",
      "People speak English here",
      "Here they speak English",
      "Here English is spoken"
     ],
     "why": "«Говорять» без того, хто саме: is spoken. Spoke — «говорив», коли відомо хто."
    },
    {
     "id": "passive7",
     "uk": "Кімнату ще не прибрали.",
     "en": "The room has not been cleaned yet.",
     "gap": "been",
     "wrong": [
      "be",
      "being",
      "was"
     ],
     "alt": [
      "The room was not cleaned yet",
      "The room has not yet been cleaned",
      "They have not cleaned the room yet",
      "The room still has not been cleaned",
      "The room is not cleaned yet"
     ],
     "why": "Has + been + особлива форма: «ще не прибрали». Після has «бути» — це been."
    },
    {
     "id": "passive8",
     "uk": "Квартиру продали минулого місяця.",
     "en": "The flat was sold last month.",
     "gap": "sold",
     "wrong": [
      "sell",
      "selled",
      "selling"
     ],
     "alt": [
      "The apartment was sold last month",
      "Last month the flat was sold",
      "They sold the flat last month",
      "Last month they sold the flat",
      "The apartment was sold last month.",
      "Last month the apartment was sold",
      "They sold the apartment last month",
      "Last month they sold the apartment"
     ],
     "why": "Sell має свою форму: sold. Selled не існує. Was sold — «була продана»."
    },
    {
     "id": "passive9",
     "uk": "Кава росте тут? Ні, її привозять.",
     "en": "Is coffee grown here? No, it is imported.",
     "gap": "imported",
     "wrong": [
      "import",
      "importing",
      "imports"
     ],
     "alt": [
      "Does coffee grow here? No, it is imported",
      "Does coffee grow here? No, it is brought here",
      "Is coffee grown here? No, it is brought here",
      "Does coffee grow here? No, they import it"
     ],
     "why": "Її привозять, вона сама не їде: is imported. Після is — форма на -ed."
    },
    {
     "id": "passive10",
     "uk": "Мене ще не запитували.",
     "en": "I have not been asked yet.",
     "gap": "asked",
     "wrong": [
      "ask",
      "asking",
      "asks"
     ],
     "alt": [
      "I was not asked yet",
      "I have not yet been asked",
      "They have not asked me yet",
      "Nobody has asked me yet",
      "I still have not been asked"
     ],
     "why": "Have not been + особлива форма: asked. Asking означало б, що питав ти сам."
    },
    {
     "id": "passive11",
     "uk": "Двері відчиняють о восьмій.",
     "en": "The doors are opened at eight.",
     "gap": "are opened",
     "wrong": [
      "open are",
      "is opened",
      "be opened"
     ],
     "alt": [
      "The doors open at eight",
      "The door is opened at eight",
      "The door opens at eight",
      "They open the doors at eight",
      "They open the door at eight",
      "The doors are opened at eight o'clock.",
      "The doors open at eight o'clock",
      "The door is opened at eight o'clock",
      "The door opens at eight o'clock",
      "They open the doors at eight o'clock",
      "They open the door at eight o'clock"
     ],
     "why": "Дверей кілька — are, і їх відчиняють: are opened. Is — про одне, а be саме, без will чи must, не ходить."
    },
    {
     "id": "passive12",
     "uk": "Нас попередили про бурю.",
     "en": "We were warned about the storm.",
     "gap": "were",
     "wrong": [
      "was",
      "have",
      "did"
     ],
     "alt": [
      "We have been warned about the storm",
      "They warned us about the storm",
      "We were warned about a storm"
     ],
     "why": "We — кілька, минуле — were. Warned — «попереджені», нас хтось попередив."
    },
    {
     "id": "passive13",
     "uk": "Проблему треба вирішити.",
     "en": "The problem must be solved.",
     "gap": "be solved",
     "wrong": [
      "solve",
      "been solved",
      "solved"
     ],
     "alt": [
      "The problem has to be solved",
      "The problem should be solved",
      "The problem needs to be solved",
      "We must solve the problem",
      "We need to solve the problem",
      "We have to solve the problem"
     ],
     "why": "Після must «є» має форму be: must be solved, «має бути вирішена». Solve само — це коли хтось вирішує."
    }
   ]
  },
  {
   "id": "gerund",
   "level": "B2",
   "name": "To do чи doing",
   "rule": [
    "Коли дві дії йдуть поспіль («хочу вчитися», «люблю грати»), друга має вигляд або to do, або doing. Залежить від першого слова.",
    "Після want — хотіти, decide — вирішити, hope — сподіватися, plan — планувати кажи to: I want to learn — я хочу вчитися.",
    "Після enjoy — отримувати задоволення, finish — закінчити, avoid — уникати кажи -ing: I enjoy playing. Так само після коротких слів at, of, for: I am good at cooking — я добре готую.",
    "Stop smoking — кинути курити. Stop to smoke — зупинитися, щоб покурити. Різниця велика."
   ],
   "video": {
    "id": "3cQD-_isc20",
    "min": 13,
    "by": "Lily the Teacher"
   },
   "lesson": [
    {
     "p": "«Хочу поїхати», «люблю їздити». Українською друга дія однакова, а англійська питає, яке слово стоїть першим."
    },
    {
     "h": "Після цих — to"
    },
    {
     "p": "Здебільшого це плани й бажання, те, що попереду: want — хотіти, need — потребувати, decide — вирішити, plan — планувати, hope — сподіватися, promise — обіцяти, learn — вчитися."
    },
    {
     "en": "I want to sleep.",
     "uk": "Я хочу спати."
    },
    {
     "en": "She decided to stay.",
     "uk": "Вона вирішила лишитися."
    },
    {
     "en": "He promised to call.",
     "uk": "Він пообіцяв подзвонити."
    },
    {
     "h": "Після цих — ing"
    },
    {
     "p": "Enjoy — отримувати задоволення, finish — закінчити, avoid — уникати, mind — бути проти, keep — продовжувати, suggest — пропонувати."
    },
    {
     "en": "I enjoy cooking.",
     "uk": "Мені подобається готувати."
    },
    {
     "en": "Do you mind waiting?",
     "uk": "Ти не проти зачекати?"
    },
    {
     "en": "He keeps asking.",
     "uk": "Він усе питає."
    },
    {
     "h": "Після маленьких слів — теж ing"
    },
    {
     "p": "At, of, for, about, without, before, after."
    },
    {
     "en": "I'm tired of waiting.",
     "uk": "Я втомився чекати."
    },
    {
     "en": "Thanks for helping.",
     "uk": "Дякую за допомогу."
    },
    {
     "h": "Байдуже"
    },
    {
     "p": "Після like, love, hate, start можна і так, і так."
    },
    {
     "en": "It started to rain.",
     "uk": "Почався дощ."
    },
    {
     "en": "It started raining.",
     "uk": "Почався дощ."
    },
    {
     "h": "Зміст міняється"
    },
    {
     "en": "I stopped smoking.",
     "uk": "Я кинув курити."
    },
    {
     "en": "I stopped to smoke.",
     "uk": "Я зупинився, щоб покурити."
    },
    {
     "en": "Remember to lock the door.",
     "uk": "Не забудь замкнути двері."
    },
    {
     "en": "I remember locking the door.",
     "uk": "Я пам'ятаю, що замикав двері."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "I want go home.",
     "en": "I want to go home."
    },
    {
     "no": "I enjoy to read.",
     "en": "I enjoy reading."
    },
    {
     "no": "I'm good at swim.",
     "en": "I'm good at swimming."
    }
   ],
   "ex": [
    {
     "id": "gerund0",
     "uk": "Мені подобається готувати.",
     "en": "I enjoy cooking.",
     "gap": "cooking",
     "wrong": [
      "to cook",
      "cook",
      "cooked"
     ],
     "alt": [
      "I like cooking",
      "I like to cook",
      "I love cooking",
      "I love to cook"
     ],
     "why": "Після enjoy дія завжди з -ing: enjoy cooking. Після одних слів іде -ing, після інших — to; enjoy з перших."
    },
    {
     "id": "gerund1",
     "uk": "Я вирішив залишитись.",
     "en": "I decided to stay.",
     "gap": "to stay",
     "wrong": [
      "staying",
      "stay",
      "stayed"
     ],
     "alt": [
      "I have decided to stay"
     ],
     "why": "Після decide — to: decided to stay. Так кажуть про рішення й плани: want to, hope to, plan to."
    },
    {
     "id": "gerund2",
     "uk": "Він кинув курити.",
     "en": "He stopped smoking.",
     "gap": "smoking",
     "wrong": [
      "to smoke",
      "smoke",
      "smoked"
     ],
     "alt": [
      "He quit smoking",
      "He has stopped smoking",
      "He gave up smoking",
      "He has quit smoking",
      "He has given up smoking"
     ],
     "why": "Stop + -ing — «кинути робити»: stopped smoking. Stopped to smoke — навпаки: зупинився, щоб закурити."
    },
    {
     "id": "gerund3",
     "uk": "Вона добре говорить на публіці, але боїться.",
     "en": "She is good at speaking in public, but she is afraid.",
     "gap": "speaking",
     "wrong": [
      "speak",
      "to speak",
      "spoke"
     ],
     "alt": [
      "She is good at public speaking, but she is afraid",
      "She speaks well in public, but she is afraid",
      "She is good at speaking in public, but she is scared",
      "She speaks well in public, but she is scared"
     ],
     "why": "Після маленьких слів at, in, of, for, without дія лише з -ing: good at speaking."
    },
    {
     "id": "gerund4",
     "uk": "Ти не проти відчинити вікно?",
     "en": "Do you mind opening the window?",
     "gap": "opening",
     "wrong": [
      "to open",
      "open",
      "opened"
     ],
     "alt": [
      "Would you mind opening the window",
      "Do you mind opening a window",
      "Would you mind opening a window"
     ],
     "why": "Після mind — -ing: do you mind opening, «чи не проти відчинити». To після mind не буває."
    },
    {
     "id": "gerund5",
     "uk": "Я сподіваюся побачити тебе скоро.",
     "en": "I hope to see you soon.",
     "gap": "to see",
     "wrong": [
      "seeing",
      "see",
      "saw"
     ],
     "alt": [
      "I hope I will see you soon",
      "I hope that I will see you soon",
      "I hope I see you soon"
     ],
     "why": "Після hope — to: hope to see. Це про майбутнє, як і want to, plan to."
    },
    {
     "id": "gerund6",
     "uk": "Уникай грати втомленим.",
     "en": "Avoid playing when you are tired.",
     "gap": "playing",
     "wrong": [
      "to play",
      "play",
      "played"
     ],
     "alt": [
      "Avoid playing tired",
      "Avoid playing when tired",
      "Avoid playing while tired",
      "Avoid playing while you are tired",
      "Do not play when you are tired"
     ],
     "why": "Після avoid («уникати») — -ing: avoid playing."
    },
    {
     "id": "gerund7",
     "uk": "Дякую, що допоміг мені.",
     "en": "Thank you for helping me.",
     "gap": "helping",
     "wrong": [
      "help",
      "to help",
      "helped"
     ],
     "alt": [
      "Thanks for helping me",
      "Thank you for your help",
      "Thanks for your help"
     ],
     "why": "For — маленьке слово, після таких дія з -ing: thank you for helping."
    },
    {
     "id": "gerund8",
     "uk": "Я не можу дозволити собі купити машину.",
     "en": "I cannot afford to buy a car.",
     "gap": "to buy",
     "wrong": [
      "buying",
      "buy",
      "bought"
     ],
     "alt": [
      "I cannot afford a car"
     ],
     "why": "Після afford («дозволити собі») — to: afford to buy."
    },
    {
     "id": "gerund9",
     "uk": "Вона закінчила читати книжку.",
     "en": "She finished reading the book.",
     "gap": "reading",
     "wrong": [
      "to read",
      "read",
      "reads"
     ],
     "alt": [
      "She has finished reading the book",
      "She finished reading a book",
      "She has finished reading a book",
      "She finished the book",
      "She has finished the book"
     ],
     "why": "Після finish — -ing: finished reading. Як і з enjoy та stop."
    },
    {
     "id": "gerund10",
     "uk": "Він погодився мені допомогти.",
     "en": "He agreed to help me.",
     "gap": "to help",
     "wrong": [
      "helping",
      "help",
      "helped"
     ],
     "alt": [
      "He has agreed to help me"
     ],
     "why": "Після agree («погодитись») — to: agreed to help. Як decide й hope."
    },
    {
     "id": "gerund11",
     "uk": "Я скучаю за прогулянками біля моря.",
     "en": "I miss walking by the sea.",
     "gap": "walking",
     "wrong": [
      "to walk",
      "walk",
      "walked"
     ],
     "alt": [
      "I miss walks by the sea",
      "I miss walking along the sea",
      "I miss walks along the sea",
      "I miss walking near the sea",
      "I miss my walks by the sea"
     ],
     "why": "Після miss («сумувати за») — -ing: miss walking."
    },
    {
     "id": "gerund12",
     "uk": "Вона пішла, не попрощавшись.",
     "en": "She left without saying goodbye.",
     "gap": "saying",
     "wrong": [
      "say",
      "to say",
      "said"
     ],
     "alt": [
      "She left without saying bye",
      "She went away without saying goodbye"
     ],
     "why": "Without («без») — маленьке слово, після нього дія з -ing: without saying."
    },
    {
     "id": "gerund13",
     "uk": "Важко пояснити.",
     "en": "It is hard to explain.",
     "gap": "to explain",
     "wrong": [
      "explaining",
      "explain",
      "explained"
     ],
     "alt": [
      "It is difficult to explain",
      "This is hard to explain",
      "That is hard to explain",
      "It is hard to explain it",
      "This is difficult to explain"
     ],
     "why": "It is hard + to: «важко пояснити». Після «легко, важко, приємно» дія йде з to."
    }
   ]
  },
  {
   "id": "reported",
   "level": "B2",
   "name": "Переказ чужих слів",
   "rule": [
    "Переказуєш, що хтось сказав, — усе зсувається на крок у минуле. Він каже: «I am busy». Ти переказуєш: He said he was busy — він сказав, що зайнятий.",
    "Will стає would, can стає could: «I will call» — He said he would call — він сказав, що подзвонить.",
    "Tell — сказати комусь, тому одразу кажи кому: He told me. Say — просто сказати: He said. Не «he said me»."
   ],
   "video": {
    "id": "bV9Bmrsa-Q0",
    "min": 9,
    "by": "Englishdom"
   },
   "lesson": [
    {
     "p": "Переказуєш чужі слова не дослівно, а своїми: «він сказав, що…». Англійська при цьому відсуває все на крок назад."
    },
    {
     "h": "Зсув"
    },
    {
     "en": "«I am tired» — She said she was tired.",
     "uk": "Вона сказала, що втомлена."
    },
    {
     "en": "«I live here» — He said he lived there.",
     "uk": "Він сказав, що живе там."
    },
    {
     "en": "«I will help» — He said he would help.",
     "uk": "Він сказав, що допоможе."
    },
    {
     "en": "«I can come» — She said she could come.",
     "uk": "Вона сказала, що може прийти."
    },
    {
     "en": "«I lost it» — He said he had lost it.",
     "uk": "Він сказав, що загубив це."
    },
    {
     "p": "Українською ми час не міняємо, тому це треба відчути окремо."
    },
    {
     "h": "Міняється і погляд"
    },
    {
     "p": "I стає he або she, my — his або her, here — there, tomorrow — the next day."
    },
    {
     "h": "Коли зсув не потрібен"
    },
    {
     "p": "Якщо це досі правда, можна лишити як є."
    },
    {
     "en": "He said he lives in Lviv.",
     "uk": "Він сказав, що живе у Львові."
    },
    {
     "h": "Say чи tell"
    },
    {
     "p": "Tell — завжди комусь: told me, told her. Say — без «кому»."
    },
    {
     "en": "He told me he was busy.",
     "uk": "Він сказав мені, що зайнятий."
    },
    {
     "en": "He said he was busy.",
     "uk": "Він сказав, що зайнятий."
    },
    {
     "h": "Переказати питання"
    },
    {
     "p": "Порядок стає звичайним, як у розповіді, без do і did."
    },
    {
     "en": "«Where do you live?» — She asked where I lived.",
     "uk": "Вона спитала, де я живу."
    },
    {
     "en": "«Are you ready?» — He asked if I was ready.",
     "uk": "Він спитав, чи я готовий."
    },
    {
     "h": "Переказати прохання"
    },
    {
     "en": "She told me to wait.",
     "uk": "Вона сказала мені чекати."
    },
    {
     "en": "He asked me not to call.",
     "uk": "Він попросив мене не дзвонити."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "He said me the truth.",
     "en": "He told me the truth."
    },
    {
     "no": "She asked where did I live.",
     "en": "She asked where I lived."
    }
   ],
   "ex": [
    {
     "id": "reported0",
     "uk": "Він сказав, що зайнятий.",
     "en": "He said he was busy.",
     "gap": "was",
     "wrong": [
      "were",
      "be",
      "has"
     ],
     "alt": [
      "He said that he was busy",
      "He said he is busy"
     ],
     "why": "Переказуєш чужі слова — час відступає на крок назад: він сказав «I am busy», а ти кажеш he was busy."
    },
    {
     "id": "reported1",
     "uk": "Вона сказала мені, що прийде.",
     "en": "She told me she would come.",
     "gap": "told",
     "wrong": [
      "said",
      "say",
      "tells to"
     ],
     "alt": [
      "She told me that she would come",
      "She told me she was coming",
      "She told me she was going to come",
      "She told me she will come",
      "She told me that she will come"
     ],
     "why": "Tell — «сказати комусь», і одразу хто: told me. Said одразу з людиною не ставлять: треба said to me."
    },
    {
     "id": "reported2",
     "uk": "Він запитав, де я живу.",
     "en": "He asked where I lived.",
     "gap": "I lived",
     "wrong": [
      "did I live",
      "do I live",
      "lived I"
     ],
     "alt": [
      "He asked me where I lived",
      "He asked where I live",
      "He asked me where I live"
     ],
     "why": "Переказане питання — вже не питання: порядок звичайний, where I lived, і без did."
    },
    {
     "id": "reported3",
     "uk": "Вони сказали, що не можуть допомогти.",
     "en": "They said they could not help.",
     "gap": "could",
     "wrong": [
      "were",
      "had",
      "be"
     ],
     "alt": [
      "They said that they could not help",
      "They said they cannot help",
      "They said that they cannot help",
      "They told me they could not help",
      "They said they were not able to help"
     ],
     "why": "Can у переказі стає could: «we cannot» перетворюється на they could not."
    },
    {
     "id": "reported4",
     "uk": "Вона попросила мене зачекати.",
     "en": "She asked me to wait.",
     "gap": "to wait",
     "wrong": [
      "wait",
      "waiting",
      "that wait"
     ],
     "alt": [],
     "why": "Попросити когось щось зробити: ask + кого + to + дія. Asked me to wait."
    },
    {
     "id": "reported5",
     "uk": "Він сказав мені не хвилюватися.",
     "en": "He told me not to worry.",
     "gap": "not to",
     "wrong": [
      "do not",
      "to not do",
      "no"
     ],
     "alt": [
      "He said not to worry",
      "He told me to not worry"
     ],
     "why": "Попросити НЕ робити: not to + дія. Not стоїть перед to."
    },
    {
     "id": "reported6",
     "uk": "Я думав, ти спиш.",
     "en": "I thought you were sleeping.",
     "gap": "were",
     "wrong": [
      "are",
      "was",
      "did"
     ],
     "alt": [
      "I thought that you were sleeping",
      "I thought you were asleep",
      "I thought that you were asleep"
     ],
     "why": "Після I thought час теж відступає: are стає were. You завжди з were."
    },
    {
     "id": "reported7",
     "uk": "Вона запитала, чи я голодний.",
     "en": "She asked if I was hungry.",
     "gap": "if",
     "wrong": [
      "that",
      "do",
      "what"
     ],
     "alt": [
      "She asked me if I was hungry",
      "She asked whether I was hungry",
      "She asked me whether I was hungry",
      "She asked if I am hungry",
      "She asked me if I am hungry"
     ],
     "why": "«Чи» в переказаному питанні — if. That — «що», для звичайних речень, а do тут не потрібне."
    },
    {
     "id": "reported8",
     "uk": "Він сказав, що вже поїв.",
     "en": "He said he had already eaten.",
     "gap": "had",
     "wrong": [
      "was",
      "have",
      "did"
     ],
     "alt": [
      "He said that he had already eaten",
      "He said he had eaten already",
      "He said he has already eaten",
      "He said that he has already eaten",
      "He said he already ate"
     ],
     "why": "Сталось ще раніше, ніж він сказав: had + особлива форма. «I have eaten» у переказі — he had eaten."
    },
    {
     "id": "reported9",
     "uk": "Вона сказала, що дзвонила мені.",
     "en": "She said she had called me.",
     "gap": "called",
     "wrong": [
      "call",
      "calling",
      "calls"
     ],
     "alt": [
      "She said that she had called me",
      "She said she called me",
      "She said that she called me",
      "She said she had phoned me",
      "She told me she had called me"
     ],
     "why": "Had + особлива форма: called. Дзвонила раніше, ніж сказала про це."
    },
    {
     "id": "reported10",
     "uk": "Лікар сказав мені кинути курити.",
     "en": "The doctor told me to stop smoking.",
     "gap": "told",
     "wrong": [
      "said",
      "say",
      "tells to"
     ],
     "alt": [
      "The doctor told me to quit smoking",
      "The doctor told me to give up smoking"
     ],
     "why": "Сказав кому — tell: told me to stop. Said me не кажуть."
    },
    {
     "id": "reported11",
     "uk": "Я запитав, скільки це коштує.",
     "en": "I asked how much it cost.",
     "gap": "it cost",
     "wrong": [
      "did it cost",
      "does it cost",
      "cost it"
     ],
     "alt": [
      "I asked how much it was",
      "I asked how much it costs",
      "I asked how much that cost",
      "I asked how much this cost"
     ],
     "why": "Переказане питання має звичайний порядок: how much it cost. Did уже не потрібне."
    },
    {
     "id": "reported12",
     "uk": "Він пообіцяв, що подзвонить.",
     "en": "He promised he would call.",
     "gap": "would",
     "wrong": [
      "is",
      "has",
      "be"
     ],
     "alt": [
      "He promised to call",
      "He promised that he would call",
      "He promised to phone",
      "He promised he would phone",
      "He promised he will call",
      "He promised that he will call"
     ],
     "why": "Will у переказі стає would: «I will call» перетворюється на he would call."
    },
    {
     "id": "reported13",
     "uk": "Вони запитали, чи ми одружені.",
     "en": "They asked if we were married.",
     "gap": "were",
     "wrong": [
      "was",
      "did",
      "be"
     ],
     "alt": [
      "They asked whether we were married",
      "They asked us if we were married",
      "They asked us whether we were married",
      "They asked if we are married",
      "They asked whether we are married"
     ],
     "why": "Час відступає: are стає were. We — кілька, тому were, а не was."
    }
   ]
  },
  {
   "id": "third",
   "level": "B2",
   "name": "Якби тоді: if I had known",
   "rule": [
    "Про минуле, якого вже не зміниш: «якби я знав, я б лишився». Але я не знав і не лишився.",
    "Після if — had і особлива форма дії: If I had known — якби я знав. У другій частині — would have і та сама форма: I would have stayed — я б лишився.",
    "Should have — «треба було»: I should have called — треба було подзвонити. А я не подзвонив."
   ],
   "video": {
    "id": "TxofZuCC2Ac",
    "min": 7,
    "by": "Englishdom"
   },
   "lesson": [
    {
     "p": "Найсумніша граматика: «якби я тоді…». Нічого вже не зміниш, лишається уявляти, як могло бути."
    },
    {
     "h": "Як складати"
    },
    {
     "p": "Після if — had і третя форма. У другій частині — would have і третя форма."
    },
    {
     "en": "If I had left earlier, I would have caught the train.",
     "uk": "Якби я вийшов раніше, я б устиг на потяг."
    },
    {
     "en": "If you had asked, I would have helped.",
     "uk": "Якби ти попросив, я б допоміг."
    },
    {
     "p": "Насправді все навпаки: вийшов пізно, не встиг; не попросив, не допоміг."
    },
    {
     "h": "З «не»"
    },
    {
     "en": "If it hadn't rained, we would have gone out.",
     "uk": "Якби не дощ, ми б кудись пішли."
    },
    {
     "en": "I wouldn't have known without you.",
     "uk": "Без тебе я б не дізнався."
    },
    {
     "h": "Як це звучить"
    },
    {
     "p": "У розмові все стискається: If I'd known, I would've stayed. Шукай на слух саме такі уривки."
    },
    {
     "h": "Не лише would"
    },
    {
     "p": "Could have — міг би. Might have — може, й зробив би."
    },
    {
     "en": "We could have won.",
     "uk": "Ми могли виграти."
    },
    {
     "h": "Треба було"
    },
    {
     "p": "Should have — жаль про своє або докір іншому."
    },
    {
     "en": "I should have listened to you.",
     "uk": "Треба було тебе послухати."
    },
    {
     "en": "You shouldn't have said that.",
     "uk": "Не треба було цього казати."
    },
    {
     "h": "Три «якби» поруч"
    },
    {
     "en": "If I win, I'll celebrate.",
     "uk": "Якщо виграю, відсвяткую (можливо)."
    },
    {
     "en": "If I won, I'd celebrate.",
     "uk": "Якби виграв, відсвяткував би (мрія)."
    },
    {
     "en": "If I had won, I would have celebrated.",
     "uk": "Якби я тоді виграв, відсвяткував би (вже ні)."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "If I would have known.",
     "en": "If I had known."
    },
    {
     "no": "I should have went.",
     "en": "I should have gone."
    }
   ],
   "ex": [
    {
     "id": "third0",
     "uk": "Якби я тоді знав, я б лишився.",
     "en": "If I had known, I would have stayed.",
     "gap": "known",
     "wrong": [
      "knew",
      "know",
      "knowing"
     ],
     "alt": [
      "I would have stayed if I had known",
      "If I had known, I would have stayed then",
      "If I had known then, I would have stayed",
      "I would have stayed if I had known then",
      "I would have stayed then if I had known"
     ],
     "why": "Шкодуємо про минуле, якого не змінити: if I had + особлива форма. Know — known. Knew після had не ставлять."
    },
    {
     "id": "third1",
     "uk": "Якби ти тоді подзвонив, я б прийшов.",
     "en": "If you had called, I would have come.",
     "gap": "have come",
     "wrong": [
      "came",
      "come",
      "had come"
     ],
     "alt": [
      "I would have come if you had called",
      "If you had called, I would have come then",
      "If you had called then, I would have come",
      "I would have come if you had called then",
      "I would have come then if you had called"
     ],
     "why": "«Прийшов би» (але вже ні) — would have + особлива форма: come. Come тут таке саме, як і просте."
    },
    {
     "id": "third2",
     "uk": "Мені треба було піти раніше.",
     "en": "I should have left earlier.",
     "gap": "have left",
     "wrong": [
      "left",
      "leave",
      "had left"
     ],
     "alt": [
      "I should have gone earlier",
      "I should have left sooner",
      "I had to leave earlier",
      "I needed to leave earlier"
     ],
     "why": "«Треба було піти» — should have + особлива форма: left. Should left без have не буває."
    },
    {
     "id": "third3",
     "uk": "Якби тоді не затор, ми б встигли.",
     "en": "If there had been no traffic, we would have made it.",
     "gap": "had been",
     "wrong": [
      "was",
      "would be",
      "has been"
     ],
     "alt": [
      "We would have made it if there had been no traffic",
      "If it had not been for the traffic, we would have made it",
      "If it had not been for the traffic jam, we would have made it",
      "If there had been no traffic jam, we would have made it",
      "If there had not been a traffic jam, we would have made it",
      "If there had been no traffic, we would have made it then",
      "If there had been no traffic then, we would have made it",
      "We would have made it if there had been no traffic then",
      "We would have made it then if there had been no traffic",
      "If it had not been for the traffic, we would have made it then",
      "If it had not been for the traffic then, we would have made it",
      "If it had not been for the traffic jam, we would have made it then",
      "If it had not been for the traffic jam then, we would have made it",
      "If there had been no traffic jam, we would have made it then",
      "If there had been no traffic jam then, we would have made it",
      "If there had not been a traffic jam, we would have made it then",
      "If there had not been a traffic jam then, we would have made it"
     ],
     "why": "Після if про нездійснене минуле — had been. Would після if не ставлять."
    },
    {
     "id": "third4",
     "uk": "Ти міг мені сказати.",
     "en": "You could have told me.",
     "gap": "told",
     "wrong": [
      "tell",
      "said",
      "telling"
     ],
     "alt": [
      "You might have told me"
     ],
     "why": "Could have + особлива форма: tell — told. «Міг сказати, але не сказав»."
    },
    {
     "id": "third5",
     "uk": "Вона б тоді не погодилась.",
     "en": "She would not have agreed.",
     "gap": "agreed",
     "wrong": [
      "agree",
      "agreeing",
      "agrees"
     ],
     "alt": [
      "She would not have agreed then"
     ],
     "why": "Would not have + особлива форма: agreed."
    },
    {
     "id": "third6",
     "uk": "Що б ти зробив на моєму місці тоді?",
     "en": "What would you have done in my place?",
     "gap": "done",
     "wrong": [
      "did",
      "do",
      "doing"
     ],
     "alt": [
      "What would you have done if you had been me",
      "What would you have done in my position",
      "What would you have done in my shoes",
      "What would you have done if you were me",
      "What would you have done in my place then",
      "What would you have done if you had been me then",
      "What would you have done then if you had been me",
      "What would you have done in my position then",
      "What would you have done in my shoes then",
      "What would you have done if you were me then",
      "What would you have done then if you were me"
     ],
     "why": "Would have + особлива форма: do — done. Did після have не ходить."
    },
    {
     "id": "third7",
     "uk": "Не треба було пити стільки кави.",
     "en": "I should not have drunk so much coffee.",
     "gap": "have drunk",
     "wrong": [
      "drink",
      "drank",
      "had drunk"
     ],
     "alt": [
      "I should not have had so much coffee",
      "I should not have drunk that much coffee",
      "I should not have had that much coffee",
      "You should not have drunk so much coffee"
     ],
     "why": "«Не треба було пити» — should not have + drunk. Drank — просте минуле, воно без have."
    },
    {
     "id": "third8",
     "uk": "Якби він тоді спав більше, він би виграв.",
     "en": "If he had slept more, he would have won.",
     "gap": "slept",
     "wrong": [
      "sleep",
      "sleeping",
      "sleeps"
     ],
     "alt": [
      "He would have won if he had slept more",
      "If he had slept more, he would have won then",
      "If he had slept more then, he would have won",
      "He would have won if he had slept more then",
      "He would have won then if he had slept more"
     ],
     "why": "If he had + особлива форма: sleep — slept."
    },
    {
     "id": "third9",
     "uk": "Я б купив його, якби мав гроші тоді.",
     "en": "I would have bought it if I had had the money.",
     "gap": "bought",
     "wrong": [
      "buy",
      "buying",
      "buys"
     ],
     "alt": [
      "I would have bought it if I had had money",
      "If I had had the money, I would have bought it",
      "If I had had money, I would have bought it",
      "I would have bought it if I had had the money then",
      "I would have bought it then if I had had the money",
      "I would have bought it if I had had money then",
      "I would have bought it then if I had had money",
      "If I had had the money, I would have bought it then",
      "If I had had the money then, I would have bought it",
      "If I had had money, I would have bought it then",
      "If I had had money then, I would have bought it"
     ],
     "why": "Would have + особлива форма: buy — bought."
    },
    {
     "id": "third10",
     "uk": "Нам не варто було приїжджати.",
     "en": "We should not have come.",
     "gap": "come",
     "wrong": [
      "came",
      "coming",
      "comes"
     ],
     "alt": [
      "We should not have come here"
     ],
     "why": "Should not have + особлива форма від come — теж come. Came після have не ставлять."
    },
    {
     "id": "third11",
     "uk": "Якби я тоді не запізнився, я б її зустрів.",
     "en": "If I had not been late, I would have met her.",
     "gap": "been",
     "wrong": [
      "be",
      "was",
      "being"
     ],
     "alt": [
      "I would have met her if I had not been late",
      "If I had not been late, I would have met her then",
      "If I had not been late then, I would have met her",
      "I would have met her if I had not been late then",
      "I would have met her then if I had not been late"
     ],
     "why": "Had not + особлива форма від «бути» — been. Was після had не буває."
    },
    {
     "id": "third12",
     "uk": "Він тоді міг виграти.",
     "en": "He could have won.",
     "gap": "won",
     "wrong": [
      "win",
      "winning",
      "wins"
     ],
     "alt": [
      "He might have won",
      "He could have won then",
      "He might have won then"
     ],
     "why": "Could have + особлива форма: win — won. «Міг виграти, але не виграв»."
    },
    {
     "id": "third13",
     "uk": "Якби ти тоді слухав, ти б зрозумів.",
     "en": "If you had listened, you would have understood.",
     "gap": "understood",
     "wrong": [
      "understand",
      "understanding",
      "understands"
     ],
     "alt": [
      "You would have understood if you had listened",
      "If you had been listening, you would have understood",
      "You would have understood if you had been listening",
      "If you had listened, you would have understood then",
      "If you had listened then, you would have understood",
      "You would have understood if you had listened then",
      "You would have understood then if you had listened",
      "If you had been listening, you would have understood then",
      "If you had been listening then, you would have understood",
      "You would have understood if you had been listening then",
      "You would have understood then if you had been listening"
     ],
     "why": "Would have + особлива форма: understand — understood."
    }
   ]
  },
  {
   "id": "phrasal",
   "level": "B2",
   "name": "Дієслово з хвостиком: give up",
   "rule": [
    "Маленьке слово після дії повністю міняє зміст: give — давати, а give up — здатися. Look — дивитися, look for — шукати.",
    "Перекладати по частинах марно, вчи як одне слово, краще одразу у фразі: Don't give up — не здавайся.",
    "Слова it, me, him стають усередину: turn it off — вимкни це, pick me up — забери мене."
   ],
   "video": {
    "id": "6pzN1OMDR0E",
    "min": 7,
    "by": "Легка англійська"
   },
   "lesson": [
    {
     "p": "Англійці люблять брати просте слово, додавати до нього крихітне й отримувати зовсім новий зміст. Таких пар сотні, але щодня потрібні десь двадцять."
    },
    {
     "h": "Чому не можна перекладати по частинах"
    },
    {
     "p": "Give — давати, up — угору. А give up — здатися. Тож вчи одразу парою і краще цілою фразою."
    },
    {
     "en": "Don't give up.",
     "uk": "Не здавайся."
    },
    {
     "h": "Найпотрібніші"
    },
    {
     "en": "Wake up at seven.",
     "uk": "Прокидайся о сьомій."
    },
    {
     "en": "I get up early.",
     "uk": "Я рано встаю."
    },
    {
     "en": "Turn on the light.",
     "uk": "Увімкни світло."
    },
    {
     "en": "Turn off the phone.",
     "uk": "Вимкни телефон."
    },
    {
     "en": "I'm looking for my keys.",
     "uk": "Я шукаю ключі."
    },
    {
     "en": "Can you pick me up?",
     "uk": "Можеш мене забрати?"
    },
    {
     "en": "Let's find out.",
     "uk": "З'ясуймо."
    },
    {
     "en": "Go on, I'm listening.",
     "uk": "Продовжуй, я слухаю."
    },
    {
     "en": "The car broke down.",
     "uk": "Машина зламалася."
    },
    {
     "en": "We ran out of milk.",
     "uk": "У нас закінчилося молоко."
    },
    {
     "h": "Куди ставити предмет"
    },
    {
     "p": "Предмет може стояти і після пари, і всередині."
    },
    {
     "en": "Turn off the light.",
     "uk": "Вимкни світло."
    },
    {
     "en": "Turn the light off.",
     "uk": "Вимкни світло."
    },
    {
     "p": "А ось it, them, me, him — лише всередині."
    },
    {
     "en": "Turn it off.",
     "uk": "Вимкни це."
    },
    {
     "p": "Деякі пари не розриваються ніколи: look for, look after, run out of."
    },
    {
     "en": "Look after him.",
     "uk": "Подбай про нього."
    },
    {
     "h": "Час міняє перше слово"
    },
    {
     "en": "She gave up.",
     "uk": "Вона здалася."
    },
    {
     "en": "He is looking for a job.",
     "uk": "Він шукає роботу."
    },
    {
     "h": "Де всі помиляються"
    },
    {
     "no": "Turn off it.",
     "en": "Turn it off."
    },
    {
     "no": "I look my phone for.",
     "en": "I'm looking for my phone."
    }
   ],
   "ex": [
    {
     "id": "phrasal0",
     "uk": "Не здавайся!",
     "en": "Do not give up!",
     "gap": "up",
     "wrong": [
      "off",
      "out",
      "on"
     ],
     "alt": [
      "Never give up",
      "Do not give in",
      "Do not quit"
     ],
     "why": "Give up — «здаватись». Маленьке слово міняє значення дії, тому вчи парою: give up. Give out — «роздавати»."
    },
    {
     "id": "phrasal1",
     "uk": "Вимкни його, будь ласка.",
     "en": "Turn it off, please.",
     "gap": "off",
     "wrong": [
      "up",
      "on",
      "in"
     ],
     "alt": [
      "Please turn it off",
      "Switch it off, please",
      "Please switch it off"
     ],
     "why": "Turn off — «вимкнути». Turn on — навпаки, «ввімкнути». Turn up — «зробити гучніше»."
    },
    {
     "id": "phrasal2",
     "uk": "Я заберу тебе о шостій.",
     "en": "I will pick you up at six.",
     "gap": "up",
     "wrong": [
      "off",
      "out",
      "on"
     ],
     "alt": [
      "At six I will pick you up",
      "I am going to pick you up at six",
      "I will collect you at six",
      "I will pick you up at six o'clock.",
      "I am going to pick you up at six o'clock",
      "I will collect you at six o'clock"
     ],
     "why": "Pick up — «забрати, заїхати по когось». Pick out — «вибрати»."
    },
    {
     "id": "phrasal3",
     "uk": "Ми з'ясували правду.",
     "en": "We found out the truth.",
     "gap": "out",
     "wrong": [
      "up",
      "off",
      "on"
     ],
     "alt": [
      "We found the truth out",
      "We have found out the truth",
      "We learned the truth",
      "We discovered the truth"
     ],
     "why": "Find out — «дізнатись». Просто find — «знайти річ»."
    },
    {
     "id": "phrasal4",
     "uk": "Він не з'явився.",
     "en": "He did not show up.",
     "gap": "up",
     "wrong": [
      "off",
      "out",
      "on"
     ],
     "alt": [
      "He did not turn up",
      "He never showed up",
      "He did not appear"
     ],
     "why": "Show up — «з'явитись, прийти». Show off — «хизуватись»."
    },
    {
     "id": "phrasal5",
     "uk": "Продовжуй, не зупиняйся.",
     "en": "Go on, do not stop.",
     "gap": "on",
     "wrong": [
      "up",
      "off",
      "out"
     ],
     "alt": [
      "Carry on, do not stop",
      "Keep going, do not stop",
      "Continue, do not stop",
      "Do not stop, go on"
     ],
     "why": "Go on — «продовжувати». Go off — «спрацювати» (про будильник), go out — «вийти кудись»."
    },
    {
     "id": "phrasal6",
     "uk": "Я чекаю цього з нетерпінням.",
     "en": "I am looking forward to it.",
     "gap": "forward",
     "wrong": [
      "for",
      "ahead",
      "up"
     ],
     "alt": [
      "I look forward to it",
      "I am looking forward to this",
      "I cannot wait for it",
      "I cannot wait"
     ],
     "why": "Look forward to — «чекати з нетерпінням», дослівно «дивитись уперед». Look for — «шукати», look up — «знайти в довіднику»."
    },
    {
     "id": "phrasal7",
     "uk": "У нас закінчився час.",
     "en": "We have run out of time.",
     "gap": "out",
     "wrong": [
      "off",
      "up",
      "away"
     ],
     "alt": [
      "We ran out of time",
      "We are out of time",
      "Our time is up",
      "Our time has run out",
      "We have no time left"
     ],
     "why": "Run out of — «закінчилось»: run out of time, час вийшов. Run away — «втекти»."
    },
    {
     "id": "phrasal8",
     "uk": "Увімкни світло.",
     "en": "Turn on the light.",
     "gap": "on",
     "wrong": [
      "off",
      "up",
      "in"
     ],
     "alt": [
      "Turn the light on",
      "Switch on the light",
      "Switch the light on",
      "Turn on the lights",
      "Switch on the lights",
      "Turn the lights on",
      "Put the light on",
      "Put on the light"
     ],
     "why": "Turn on — «ввімкнути». Turn off — «вимкнути». On — працює, off — не працює."
    },
    {
     "id": "phrasal9",
     "uk": "Він кинув навчання.",
     "en": "He dropped out of school.",
     "gap": "out",
     "wrong": [
      "off",
      "up",
      "away"
     ],
     "alt": [
      "He quit school",
      "He left school",
      "He dropped out",
      "He dropped out of university",
      "He dropped out of college",
      "He quit his studies"
     ],
     "why": "Drop out of — «кинути навчання», дослівно «випасти з». Drop off — «підвезти й висадити»."
    },
    {
     "id": "phrasal10",
     "uk": "Ми відклали зустріч.",
     "en": "We put off the meeting.",
     "gap": "off",
     "wrong": [
      "out",
      "on",
      "in"
     ],
     "alt": [
      "We put the meeting off",
      "We postponed the meeting",
      "We have put off the meeting",
      "We have postponed the meeting"
     ],
     "why": "Put off — «відкласти на потім». Put on — «вдягнути», put out — «загасити»."
    },
    {
     "id": "phrasal11",
     "uk": "Подбай про себе.",
     "en": "Look after yourself.",
     "gap": "after",
     "wrong": [
      "for",
      "at",
      "up"
     ],
     "alt": [
      "Take care of yourself",
      "Take care"
     ],
     "why": "Look after — «доглядати, берегти». Look for — «шукати», look at — «дивитись на»."
    },
    {
     "id": "phrasal12",
     "uk": "Літак злетів вчасно.",
     "en": "The plane took off on time.",
     "gap": "off",
     "wrong": [
      "up",
      "out",
      "on"
     ],
     "alt": [
      "The plane left on time",
      "The flight took off on time"
     ],
     "why": "Take off — «злетіти» про літак. Take on — «взятись», take out — «винести»."
    },
    {
     "id": "phrasal13",
     "uk": "Мені треба позбутися цих речей.",
     "en": "I need to get rid of these things.",
     "gap": "rid",
     "wrong": [
      "off",
      "out",
      "away"
     ],
     "alt": [
      "I have to get rid of these things",
      "I must get rid of these things"
     ],
     "why": "Get rid of — «позбутись». Rid само майже не вживають, вчи цілим."
    }
   ]
  }
 ],
 "words": [
  {
   "id": "b_who",
   "level": "A1",
   "name": "Хто і чий",
   "ex": [
    {
     "en": "I",
     "uk": "я",
     "id": "b_who_0",
     "alt": []
    },
    {
     "en": "you",
     "uk": "ти",
     "id": "b_who_1",
     "alt": []
    },
    {
     "en": "he",
     "uk": "він",
     "id": "b_who_2",
     "alt": []
    },
    {
     "en": "she",
     "uk": "вона",
     "id": "b_who_3",
     "alt": []
    },
    {
     "en": "we",
     "uk": "ми",
     "id": "b_who_4",
     "alt": []
    },
    {
     "en": "they",
     "uk": "вони",
     "id": "b_who_5",
     "alt": []
    },
    {
     "en": "it",
     "uk": "воно",
     "id": "b_who_6",
     "alt": []
    },
    {
     "en": "my",
     "uk": "мій",
     "id": "b_who_7",
     "alt": []
    },
    {
     "en": "your",
     "uk": "твій",
     "id": "b_who_8",
     "alt": []
    },
    {
     "en": "his",
     "uk": "його",
     "id": "b_who_9",
     "alt": []
    },
    {
     "en": "her",
     "uk": "її",
     "id": "b_who_10",
     "alt": []
    },
    {
     "en": "our",
     "uk": "наш",
     "id": "b_who_11",
     "alt": []
    }
   ]
  },
  {
   "id": "b_do",
   "level": "A1",
   "name": "Найперші дії",
   "ex": [
    {
     "en": "to be",
     "uk": "бути",
     "id": "b_do_0",
     "alt": [
      "be"
     ]
    },
    {
     "en": "to have",
     "uk": "мати",
     "id": "b_do_1",
     "alt": [
      "have"
     ]
    },
    {
     "en": "to do",
     "uk": "робити",
     "id": "b_do_2",
     "alt": [
      "do",
      "to make",
      "make"
     ]
    },
    {
     "en": "to want",
     "uk": "хотіти",
     "id": "b_do_3",
     "alt": [
      "want"
     ]
    },
    {
     "en": "to know",
     "uk": "знати",
     "id": "b_do_4",
     "alt": [
      "know"
     ]
    },
    {
     "en": "to say",
     "uk": "казати",
     "id": "b_do_5",
     "alt": [
      "say",
      "to tell",
      "tell",
      "to speak",
      "speak"
     ]
    },
    {
     "en": "to sleep",
     "uk": "спати",
     "id": "b_do_6",
     "alt": [
      "sleep"
     ]
    },
    {
     "en": "to live",
     "uk": "жити",
     "id": "b_do_7",
     "alt": [
      "live"
     ]
    },
    {
     "en": "to work",
     "uk": "працювати",
     "id": "b_do_8",
     "alt": [
      "work"
     ]
    },
    {
     "en": "to play",
     "uk": "грати",
     "id": "b_do_9",
     "alt": [
      "play"
     ]
    },
    {
     "en": "to love",
     "uk": "кохати",
     "id": "b_do_10",
     "alt": [
      "love",
      "to adore",
      "adore"
     ]
    },
    {
     "en": "to call",
     "uk": "телефонувати",
     "id": "b_do_11",
     "alt": [
      "call",
      "to phone",
      "phone",
      "to ring",
      "ring"
     ]
    }
   ]
  },
  {
   "id": "b_state",
   "level": "A1",
   "name": "Який",
   "ex": [
    {
     "en": "good",
     "uk": "хороший",
     "id": "b_state_0",
     "alt": [
      "nice",
      "fine"
     ]
    },
    {
     "en": "bad",
     "uk": "поганий",
     "id": "b_state_1",
     "alt": []
    },
    {
     "en": "happy",
     "uk": "щасливий",
     "id": "b_state_2",
     "alt": [
      "glad"
     ]
    },
    {
     "en": "sad",
     "uk": "сумний",
     "id": "b_state_3",
     "alt": []
    },
    {
     "en": "hungry",
     "uk": "голодний",
     "id": "b_state_4",
     "alt": []
    },
    {
     "en": "ready",
     "uk": "готовий",
     "id": "b_state_5",
     "alt": []
    },
    {
     "en": "sick",
     "uk": "хворий",
     "id": "b_state_6",
     "alt": [
      "ill"
     ]
    },
    {
     "en": "beautiful",
     "uk": "красивий",
     "id": "b_state_7",
     "alt": [
      "pretty"
     ]
    },
    {
     "en": "young",
     "uk": "молодий",
     "id": "b_state_8",
     "alt": []
    },
    {
     "en": "strong",
     "uk": "сильний",
     "id": "b_state_9",
     "alt": []
    },
    {
     "en": "free",
     "uk": "вільний",
     "id": "b_state_10",
     "alt": []
    },
    {
     "en": "important",
     "uk": "важливий",
     "id": "b_state_11",
     "alt": []
    }
   ]
  },
  {
   "id": "b_ask",
   "level": "A1",
   "name": "Питання і зв'язки",
   "ex": [
    {
     "en": "what",
     "uk": "що",
     "id": "b_ask_0",
     "alt": []
    },
    {
     "en": "who",
     "uk": "хто",
     "id": "b_ask_1",
     "alt": []
    },
    {
     "en": "where",
     "uk": "де",
     "id": "b_ask_2",
     "alt": []
    },
    {
     "en": "when",
     "uk": "коли",
     "id": "b_ask_3",
     "alt": []
    },
    {
     "en": "why",
     "uk": "чому",
     "id": "b_ask_4",
     "alt": []
    },
    {
     "en": "how",
     "uk": "як",
     "id": "b_ask_5",
     "alt": []
    },
    {
     "en": "which",
     "uk": "котрий",
     "id": "b_ask_6",
     "alt": [
      "what"
     ]
    },
    {
     "en": "because",
     "uk": "тому що",
     "id": "b_ask_7",
     "alt": [
      "since"
     ]
    },
    {
     "en": "and",
     "uk": "і",
     "id": "b_ask_8",
     "alt": []
    },
    {
     "en": "or",
     "uk": "або",
     "id": "b_ask_9",
     "alt": []
    },
    {
     "en": "but",
     "uk": "але",
     "id": "b_ask_10",
     "alt": []
    },
    {
     "en": "if",
     "uk": "якщо",
     "id": "b_ask_11",
     "alt": []
    }
   ]
  },
  {
   "id": "b_say",
   "level": "A1",
   "name": "Фрази на щодень",
   "ex": [
    {
     "en": "hello",
     "uk": "привіт",
     "id": "b_say_0",
     "alt": [
      "hi",
      "hey"
     ]
    },
    {
     "en": "thank you",
     "uk": "дякую",
     "id": "b_say_1",
     "alt": [
      "thanks"
     ]
    },
    {
     "en": "please",
     "uk": "будь ласка",
     "id": "b_say_2",
     "alt": []
    },
    {
     "en": "sorry",
     "uk": "вибач",
     "id": "b_say_3",
     "alt": [
      "excuse me",
      "I am sorry"
     ]
    },
    {
     "en": "how are you",
     "uk": "як справи",
     "id": "b_say_4",
     "alt": [
      "how is it going",
      "how are things"
     ]
    },
    {
     "en": "see you",
     "uk": "побачимось",
     "id": "b_say_5",
     "alt": [
      "see you later"
     ]
    },
    {
     "en": "good night",
     "uk": "на добраніч",
     "id": "b_say_6",
     "alt": []
    },
    {
     "en": "of course",
     "uk": "звісно",
     "id": "b_say_7",
     "alt": [
      "sure"
     ]
    },
    {
     "en": "let's go",
     "uk": "ходімо",
     "id": "b_say_8",
     "alt": []
    },
    {
     "en": "wait a minute",
     "uk": "зачекай хвилинку",
     "id": "b_say_9",
     "alt": [
      "wait a second",
      "one minute",
      "wait a moment",
      "just a minute"
     ]
    },
    {
     "en": "I do not know",
     "uk": "я не знаю",
     "id": "b_say_10",
     "alt": [
      "I have no idea"
     ]
    },
    {
     "en": "I do not understand",
     "uk": "я не розумію",
     "id": "b_say_11",
     "alt": []
    }
   ]
  },
  {
   "id": "b_here",
   "level": "A1",
   "name": "Тут і зараз",
   "ex": [
    {
     "en": "here",
     "uk": "тут",
     "id": "b_here_0",
     "alt": []
    },
    {
     "en": "there",
     "uk": "там",
     "id": "b_here_1",
     "alt": [
      "over there"
     ]
    },
    {
     "en": "now",
     "uk": "зараз",
     "id": "b_here_2",
     "alt": []
    },
    {
     "en": "this",
     "uk": "цей",
     "id": "b_here_3",
     "alt": []
    },
    {
     "en": "that",
     "uk": "той",
     "id": "b_here_4",
     "alt": []
    },
    {
     "en": "these",
     "uk": "ці",
     "id": "b_here_5",
     "alt": []
    },
    {
     "en": "those",
     "uk": "ті",
     "id": "b_here_6",
     "alt": []
    },
    {
     "en": "at home",
     "uk": "вдома",
     "id": "b_here_7",
     "alt": [
      "home"
     ]
    },
    {
     "en": "outside",
     "uk": "надворі",
     "id": "b_here_8",
     "alt": [
      "outdoors"
     ]
    },
    {
     "en": "near",
     "uk": "біля",
     "id": "b_here_9",
     "alt": [
      "by",
      "next to"
     ]
    },
    {
     "en": "left",
     "uk": "ліворуч",
     "id": "b_here_10",
     "alt": [
      "on the left",
      "to the left",
      "the left"
     ]
    },
    {
     "en": "right",
     "uk": "праворуч",
     "id": "b_here_11",
     "alt": [
      "on the right",
      "to the right",
      "the right"
     ]
    }
   ]
  },
  {
   "id": "b_things",
   "level": "A1",
   "name": "Щодня поруч",
   "ex": [
    {
     "en": "house",
     "uk": "будинок",
     "id": "b_things_0",
     "alt": [
      "home",
      "building"
     ]
    },
    {
     "en": "room",
     "uk": "кімната",
     "id": "b_things_1",
     "alt": []
    },
    {
     "en": "table",
     "uk": "стіл",
     "id": "b_things_2",
     "alt": []
    },
    {
     "en": "door",
     "uk": "двері",
     "id": "b_things_3",
     "alt": []
    },
    {
     "en": "phone",
     "uk": "телефон",
     "id": "b_things_4",
     "alt": []
    },
    {
     "en": "car",
     "uk": "машина",
     "id": "b_things_5",
     "alt": []
    },
    {
     "en": "money",
     "uk": "гроші",
     "id": "b_things_6",
     "alt": []
    },
    {
     "en": "water",
     "uk": "вода",
     "id": "b_things_7",
     "alt": []
    },
    {
     "en": "coffee",
     "uk": "кава",
     "id": "b_things_8",
     "alt": []
    },
    {
     "en": "food",
     "uk": "їжа",
     "id": "b_things_9",
     "alt": []
    },
    {
     "en": "time",
     "uk": "час",
     "id": "b_things_10",
     "alt": []
    },
    {
     "en": "day",
     "uk": "день",
     "id": "b_things_11",
     "alt": []
    }
   ]
  },
  {
   "id": "w_verbs1",
   "level": "A1",
   "name": "Дії: щодня",
   "ex": [
    {
     "en": "to eat",
     "uk": "їсти",
     "id": "w_verbs1_0",
     "alt": [
      "eat"
     ]
    },
    {
     "en": "to drink",
     "uk": "пити",
     "id": "w_verbs1_1",
     "alt": [
      "drink"
     ]
    },
    {
     "en": "to go",
     "uk": "йти",
     "id": "w_verbs1_2",
     "alt": [
      "go",
      "to walk",
      "walk"
     ]
    },
    {
     "en": "to come",
     "uk": "приходити",
     "id": "w_verbs1_3",
     "alt": [
      "come",
      "to arrive",
      "arrive"
     ]
    },
    {
     "en": "to give",
     "uk": "давати",
     "id": "w_verbs1_4",
     "alt": [
      "give"
     ]
    },
    {
     "en": "to take",
     "uk": "брати",
     "id": "w_verbs1_5",
     "alt": [
      "take"
     ]
    },
    {
     "en": "to see",
     "uk": "бачити",
     "id": "w_verbs1_6",
     "alt": [
      "see"
     ]
    },
    {
     "en": "to hear",
     "uk": "чути",
     "id": "w_verbs1_7",
     "alt": [
      "hear"
     ]
    },
    {
     "en": "to open",
     "uk": "відчиняти",
     "id": "w_verbs1_8",
     "alt": [
      "open"
     ]
    },
    {
     "en": "to close",
     "uk": "зачиняти",
     "id": "w_verbs1_9",
     "alt": [
      "close",
      "to shut",
      "shut"
     ]
    },
    {
     "en": "to wait",
     "uk": "чекати",
     "id": "w_verbs1_10",
     "alt": [
      "wait"
     ]
    },
    {
     "en": "to think",
     "uk": "думати",
     "id": "w_verbs1_11",
     "alt": [
      "think"
     ]
    }
   ]
  },
  {
   "id": "w_day",
   "level": "A1",
   "name": "Час і день",
   "ex": [
    {
     "en": "today",
     "uk": "сьогодні",
     "id": "w_day_0",
     "alt": []
    },
    {
     "en": "tomorrow",
     "uk": "завтра",
     "id": "w_day_1",
     "alt": []
    },
    {
     "en": "week",
     "uk": "тиждень",
     "id": "w_day_2",
     "alt": []
    },
    {
     "en": "month",
     "uk": "місяць",
     "id": "w_day_3",
     "alt": []
    },
    {
     "en": "early",
     "uk": "рано",
     "id": "w_day_4",
     "alt": []
    },
    {
     "en": "late",
     "uk": "пізно",
     "id": "w_day_5",
     "alt": []
    },
    {
     "en": "always",
     "uk": "завжди",
     "id": "w_day_6",
     "alt": []
    },
    {
     "en": "sometimes",
     "uk": "інколи",
     "id": "w_day_7",
     "alt": []
    },
    {
     "en": "never",
     "uk": "ніколи",
     "id": "w_day_8",
     "alt": []
    },
    {
     "en": "soon",
     "uk": "скоро",
     "id": "w_day_9",
     "alt": [
      "shortly"
     ]
    },
    {
     "en": "already",
     "uk": "вже",
     "id": "w_day_10",
     "alt": []
    },
    {
     "en": "again",
     "uk": "знову",
     "id": "w_day_11",
     "alt": []
    }
   ]
  },
  {
   "id": "b_family",
   "level": "A1",
   "name": "Рідні й інші",
   "ex": [
    {
     "en": "mother",
     "uk": "мама",
     "id": "b_family_0",
     "alt": [
      "mom",
      "mum"
     ]
    },
    {
     "en": "father",
     "uk": "тато",
     "id": "b_family_1",
     "alt": [
      "dad"
     ]
    },
    {
     "en": "sister",
     "uk": "сестра",
     "id": "b_family_2",
     "alt": []
    },
    {
     "en": "son",
     "uk": "син",
     "id": "b_family_3",
     "alt": []
    },
    {
     "en": "daughter",
     "uk": "дочка",
     "id": "b_family_4",
     "alt": []
    },
    {
     "en": "man",
     "uk": "чоловік",
     "id": "b_family_5",
     "alt": [
      "guy",
      "husband"
     ]
    },
    {
     "en": "woman",
     "uk": "жінка",
     "id": "b_family_6",
     "alt": []
    },
    {
     "en": "people",
     "uk": "люди",
     "id": "b_family_7",
     "alt": []
    },
    {
     "en": "name",
     "uk": "ім'я",
     "id": "b_family_8",
     "alt": []
    },
    {
     "en": "dog",
     "uk": "собака",
     "id": "b_family_9",
     "alt": [
      "a dog"
     ]
    },
    {
     "en": "cat",
     "uk": "кіт",
     "id": "b_family_10",
     "alt": []
    },
    {
     "en": "city",
     "uk": "місто",
     "id": "b_family_11",
     "alt": [
      "town"
     ]
    }
   ]
  },
  {
   "id": "b_num",
   "level": "A1",
   "name": "Числа",
   "ex": [
    {
     "en": "one",
     "uk": "один",
     "id": "b_num_0",
     "alt": []
    },
    {
     "en": "two",
     "uk": "два",
     "id": "b_num_1",
     "alt": []
    },
    {
     "en": "three",
     "uk": "три",
     "id": "b_num_2",
     "alt": []
    },
    {
     "en": "four",
     "uk": "чотири",
     "id": "b_num_3",
     "alt": []
    },
    {
     "en": "five",
     "uk": "п'ять",
     "id": "b_num_4",
     "alt": []
    },
    {
     "en": "six",
     "uk": "шість",
     "id": "b_num_5",
     "alt": []
    },
    {
     "en": "seven",
     "uk": "сім",
     "id": "b_num_6",
     "alt": []
    },
    {
     "en": "eight",
     "uk": "вісім",
     "id": "b_num_7",
     "alt": []
    },
    {
     "en": "nine",
     "uk": "дев'ять",
     "id": "b_num_8",
     "alt": []
    },
    {
     "en": "ten",
     "uk": "десять",
     "id": "b_num_9",
     "alt": []
    },
    {
     "en": "twenty",
     "uk": "двадцять",
     "id": "b_num_10",
     "alt": []
    },
    {
     "en": "hundred",
     "uk": "сто",
     "id": "b_num_11",
     "alt": [
      "one hundred",
      "a hundred"
     ]
    }
   ]
  },
  {
   "id": "w_verbs2",
   "level": "A1",
   "name": "Дії: ще",
   "ex": [
    {
     "en": "to buy",
     "uk": "купувати",
     "id": "w_verbs2_0",
     "alt": [
      "buy",
      "to purchase",
      "purchase"
     ]
    },
    {
     "en": "to sell",
     "uk": "продавати",
     "id": "w_verbs2_1",
     "alt": [
      "sell"
     ]
    },
    {
     "en": "to pay",
     "uk": "платити",
     "id": "w_verbs2_2",
     "alt": [
      "pay"
     ]
    },
    {
     "en": "to ask",
     "uk": "питати",
     "id": "w_verbs2_3",
     "alt": [
      "ask"
     ]
    },
    {
     "en": "to answer",
     "uk": "відповідати",
     "id": "w_verbs2_4",
     "alt": [
      "answer",
      "to reply",
      "reply"
     ]
    },
    {
     "en": "to write",
     "uk": "писати",
     "id": "w_verbs2_5",
     "alt": [
      "write"
     ]
    },
    {
     "en": "to read",
     "uk": "читати",
     "id": "w_verbs2_6",
     "alt": [
      "read"
     ]
    },
    {
     "en": "to learn",
     "uk": "вчити",
     "id": "w_verbs2_7",
     "alt": [
      "learn",
      "to study",
      "study"
     ]
    },
    {
     "en": "to help",
     "uk": "допомагати",
     "id": "w_verbs2_8",
     "alt": [
      "help"
     ]
    },
    {
     "en": "to need",
     "uk": "потребувати",
     "id": "w_verbs2_9",
     "alt": [
      "need"
     ]
    },
    {
     "en": "to find",
     "uk": "знаходити",
     "id": "w_verbs2_10",
     "alt": [
      "find"
     ]
    },
    {
     "en": "to lose",
     "uk": "губити",
     "id": "w_verbs2_11",
     "alt": [
      "lose"
     ]
    }
   ]
  },
  {
   "id": "w_opposites",
   "level": "A1",
   "name": "Навпаки",
   "ex": [
    {
     "en": "big",
     "uk": "великий",
     "id": "w_opposites_0",
     "alt": [
      "large"
     ]
    },
    {
     "en": "small",
     "uk": "маленький",
     "id": "w_opposites_1",
     "alt": [
      "little"
     ]
    },
    {
     "en": "long",
     "uk": "довгий",
     "id": "w_opposites_2",
     "alt": []
    },
    {
     "en": "short",
     "uk": "короткий",
     "id": "w_opposites_3",
     "alt": []
    },
    {
     "en": "old",
     "uk": "старий",
     "id": "w_opposites_4",
     "alt": []
    },
    {
     "en": "new",
     "uk": "новий",
     "id": "w_opposites_5",
     "alt": []
    },
    {
     "en": "easy",
     "uk": "легкий",
     "id": "w_opposites_6",
     "alt": [
      "simple",
      "light"
     ]
    },
    {
     "en": "difficult",
     "uk": "складний",
     "id": "w_opposites_7",
     "alt": [
      "hard",
      "complex",
      "complicated"
     ]
    },
    {
     "en": "fast",
     "uk": "швидкий",
     "id": "w_opposites_8",
     "alt": [
      "quick"
     ]
    },
    {
     "en": "slow",
     "uk": "повільний",
     "id": "w_opposites_9",
     "alt": []
    },
    {
     "en": "full",
     "uk": "повний",
     "id": "w_opposites_10",
     "alt": []
    },
    {
     "en": "empty",
     "uk": "порожній",
     "id": "w_opposites_11",
     "alt": []
    }
   ]
  },
  {
   "id": "w_people",
   "level": "A1",
   "name": "Люди",
   "ex": [
    {
     "en": "friend",
     "uk": "друг",
     "id": "w_people_0",
     "alt": []
    },
    {
     "en": "brother",
     "uk": "брат",
     "id": "w_people_1",
     "alt": []
    },
    {
     "en": "wife",
     "uk": "дружина",
     "id": "w_people_2",
     "alt": [
      "spouse"
     ]
    },
    {
     "en": "child",
     "uk": "дитина",
     "id": "w_people_3",
     "alt": [
      "kid"
     ]
    },
    {
     "en": "guest",
     "uk": "гість",
     "id": "w_people_4",
     "alt": [
      "visitor"
     ]
    },
    {
     "en": "stranger",
     "uk": "незнайомець",
     "id": "w_people_5",
     "alt": []
    },
    {
     "en": "kind",
     "uk": "добрий",
     "id": "w_people_6",
     "alt": [
      "good",
      "nice"
     ]
    },
    {
     "en": "lazy",
     "uk": "ледачий",
     "id": "w_people_7",
     "alt": []
    },
    {
     "en": "honest",
     "uk": "чесний",
     "id": "w_people_8",
     "alt": []
    },
    {
     "en": "shy",
     "uk": "сором'язливий",
     "id": "w_people_9",
     "alt": []
    },
    {
     "en": "angry",
     "uk": "злий",
     "id": "w_people_10",
     "alt": [
      "mad",
      "evil"
     ]
    },
    {
     "en": "funny",
     "uk": "смішний",
     "id": "w_people_11",
     "alt": []
    }
   ]
  },
  {
   "id": "w_food",
   "level": "A1",
   "name": "Їжа",
   "ex": [
    {
     "en": "bread",
     "uk": "хліб",
     "id": "w_food_0",
     "alt": []
    },
    {
     "en": "chicken",
     "uk": "курка",
     "id": "w_food_1",
     "alt": [
      "hen"
     ]
    },
    {
     "en": "rice",
     "uk": "рис",
     "id": "w_food_2",
     "alt": []
    },
    {
     "en": "vegetables",
     "uk": "овочі",
     "id": "w_food_3",
     "alt": [
      "veggies"
     ]
    },
    {
     "en": "salt",
     "uk": "сіль",
     "id": "w_food_4",
     "alt": []
    },
    {
     "en": "knife",
     "uk": "ніж",
     "id": "w_food_5",
     "alt": []
    },
    {
     "en": "breakfast",
     "uk": "сніданок",
     "id": "w_food_6",
     "alt": []
    },
    {
     "en": "bill",
     "uk": "рахунок",
     "id": "w_food_7",
     "alt": [
      "check"
     ]
    },
    {
     "en": "spicy",
     "uk": "гострий",
     "id": "w_food_8",
     "alt": [
      "hot"
     ]
    },
    {
     "en": "raw",
     "uk": "сирий",
     "id": "w_food_9",
     "alt": [
      "uncooked"
     ]
    },
    {
     "en": "delicious",
     "uk": "дуже смачний",
     "id": "w_food_10",
     "alt": [
      "very tasty",
      "tasty"
     ]
    },
    {
     "en": "thirsty",
     "uk": "спраглий",
     "id": "w_food_11",
     "alt": []
    }
   ]
  },
  {
   "id": "w_home",
   "level": "A1",
   "name": "Дім",
   "ex": [
    {
     "en": "kitchen",
     "uk": "кухня",
     "id": "w_home_0",
     "alt": []
    },
    {
     "en": "bedroom",
     "uk": "спальня",
     "id": "w_home_1",
     "alt": []
    },
    {
     "en": "window",
     "uk": "вікно",
     "id": "w_home_2",
     "alt": []
    },
    {
     "en": "floor",
     "uk": "підлога",
     "id": "w_home_3",
     "alt": []
    },
    {
     "en": "wall",
     "uk": "стіна",
     "id": "w_home_4",
     "alt": []
    },
    {
     "en": "key",
     "uk": "ключ",
     "id": "w_home_5",
     "alt": []
    },
    {
     "en": "neighbour",
     "uk": "сусід",
     "id": "w_home_6",
     "alt": [
      "neighbor"
     ]
    },
    {
     "en": "rent",
     "uk": "оренда",
     "id": "w_home_7",
     "alt": [
      "rental"
     ]
    },
    {
     "en": "furniture",
     "uk": "меблі",
     "id": "w_home_8",
     "alt": []
    },
    {
     "en": "upstairs",
     "uk": "нагорі",
     "id": "w_home_9",
     "alt": []
    },
    {
     "en": "noisy",
     "uk": "галасливий",
     "id": "w_home_10",
     "alt": [
      "loud"
     ]
    },
    {
     "en": "cosy",
     "uk": "затишний",
     "id": "w_home_11",
     "alt": [
      "cozy",
      "comfortable"
     ]
    }
   ]
  },
  {
   "id": "w_weather",
   "level": "A1",
   "name": "Погода",
   "ex": [
    {
     "en": "sun",
     "uk": "сонце",
     "id": "w_weather_0",
     "alt": []
    },
    {
     "en": "rain",
     "uk": "дощ",
     "id": "w_weather_1",
     "alt": []
    },
    {
     "en": "snow",
     "uk": "сніг",
     "id": "w_weather_2",
     "alt": []
    },
    {
     "en": "wind",
     "uk": "вітер",
     "id": "w_weather_3",
     "alt": []
    },
    {
     "en": "cloud",
     "uk": "хмара",
     "id": "w_weather_4",
     "alt": []
    },
    {
     "en": "warm",
     "uk": "теплий",
     "id": "w_weather_5",
     "alt": []
    },
    {
     "en": "hot",
     "uk": "гарячий",
     "id": "w_weather_6",
     "alt": []
    },
    {
     "en": "cold",
     "uk": "холодний",
     "id": "w_weather_7",
     "alt": []
    },
    {
     "en": "spring",
     "uk": "весна",
     "id": "w_weather_8",
     "alt": []
    },
    {
     "en": "summer",
     "uk": "літо",
     "id": "w_weather_9",
     "alt": []
    },
    {
     "en": "autumn",
     "uk": "осінь",
     "id": "w_weather_10",
     "alt": [
      "fall"
     ]
    },
    {
     "en": "winter",
     "uk": "зима",
     "id": "w_weather_11",
     "alt": []
    }
   ]
  },
  {
   "id": "w_clothes",
   "level": "A1",
   "name": "Одяг",
   "ex": [
    {
     "en": "shirt",
     "uk": "сорочка",
     "id": "w_clothes_0",
     "alt": []
    },
    {
     "en": "trousers",
     "uk": "штани",
     "id": "w_clothes_1",
     "alt": [
      "pants"
     ]
    },
    {
     "en": "shoes",
     "uk": "взуття",
     "id": "w_clothes_2",
     "alt": [
      "footwear"
     ]
    },
    {
     "en": "jacket",
     "uk": "куртка",
     "id": "w_clothes_3",
     "alt": [
      "coat"
     ]
    },
    {
     "en": "hat",
     "uk": "шапка",
     "id": "w_clothes_4",
     "alt": [
      "cap"
     ]
    },
    {
     "en": "dress",
     "uk": "сукня",
     "id": "w_clothes_5",
     "alt": []
    },
    {
     "en": "pocket",
     "uk": "кишеня",
     "id": "w_clothes_6",
     "alt": []
    },
    {
     "en": "size",
     "uk": "розмір",
     "id": "w_clothes_7",
     "alt": []
    },
    {
     "en": "socks",
     "uk": "шкарпетки",
     "id": "w_clothes_8",
     "alt": []
    },
    {
     "en": "to wear",
     "uk": "носити одяг",
     "id": "w_clothes_9",
     "alt": [
      "wear"
     ]
    },
    {
     "en": "clean",
     "uk": "чистий",
     "id": "w_clothes_10",
     "alt": []
    },
    {
     "en": "dirty",
     "uk": "брудний",
     "id": "w_clothes_11",
     "alt": []
    }
   ]
  },
  {
   "id": "w_travel",
   "level": "A2",
   "name": "Дорога",
   "ex": [
    {
     "en": "ticket",
     "uk": "квиток",
     "id": "w_travel_0",
     "alt": []
    },
    {
     "en": "flight",
     "uk": "рейс",
     "id": "w_travel_1",
     "alt": []
    },
    {
     "en": "luggage",
     "uk": "багаж",
     "id": "w_travel_2",
     "alt": [
      "baggage"
     ]
    },
    {
     "en": "border",
     "uk": "кордон",
     "id": "w_travel_3",
     "alt": []
    },
    {
     "en": "passport",
     "uk": "паспорт",
     "id": "w_travel_4",
     "alt": []
    },
    {
     "en": "delay",
     "uk": "затримка",
     "id": "w_travel_5",
     "alt": []
    },
    {
     "en": "arrival",
     "uk": "прибуття",
     "id": "w_travel_6",
     "alt": []
    },
    {
     "en": "departure",
     "uk": "відправлення",
     "id": "w_travel_7",
     "alt": []
    },
    {
     "en": "seat",
     "uk": "місце для сидіння",
     "id": "w_travel_8",
     "alt": []
    },
    {
     "en": "map",
     "uk": "карта місцевості",
     "id": "w_travel_9",
     "alt": []
    },
    {
     "en": "abroad",
     "uk": "за кордоном",
     "id": "w_travel_10",
     "alt": [
      "overseas"
     ]
    },
    {
     "en": "straight",
     "uk": "прямо",
     "id": "w_travel_11",
     "alt": [
      "straight ahead",
      "directly"
     ]
    }
   ]
  },
  {
   "id": "w_money",
   "level": "A2",
   "name": "Гроші",
   "ex": [
    {
     "en": "cash",
     "uk": "готівка",
     "id": "w_money_0",
     "alt": []
    },
    {
     "en": "change",
     "uk": "решта",
     "id": "w_money_1",
     "alt": []
    },
    {
     "en": "price",
     "uk": "ціна",
     "id": "w_money_2",
     "alt": [
      "cost"
     ]
    },
    {
     "en": "cheap",
     "uk": "дешевий",
     "id": "w_money_3",
     "alt": [
      "inexpensive"
     ]
    },
    {
     "en": "expensive",
     "uk": "дорогий",
     "id": "w_money_4",
     "alt": [
      "costly"
     ]
    },
    {
     "en": "savings",
     "uk": "заощадження",
     "id": "w_money_5",
     "alt": []
    },
    {
     "en": "debt",
     "uk": "борг",
     "id": "w_money_6",
     "alt": []
    },
    {
     "en": "income",
     "uk": "дохід",
     "id": "w_money_7",
     "alt": [
      "earnings"
     ]
    },
    {
     "en": "tax",
     "uk": "податок",
     "id": "w_money_8",
     "alt": []
    },
    {
     "en": "to earn",
     "uk": "заробляти",
     "id": "w_money_9",
     "alt": [
      "earn",
      "to make",
      "make"
     ]
    },
    {
     "en": "to spend",
     "uk": "витрачати",
     "id": "w_money_10",
     "alt": [
      "spend"
     ]
    },
    {
     "en": "to borrow",
     "uk": "позичати в когось",
     "id": "w_money_11",
     "alt": [
      "borrow"
     ]
    }
   ]
  },
  {
   "id": "w_work",
   "level": "A2",
   "name": "Робота",
   "ex": [
    {
     "en": "job",
     "uk": "робота",
     "id": "w_work_0",
     "alt": [
      "work"
     ]
    },
    {
     "en": "boss",
     "uk": "начальник",
     "id": "w_work_1",
     "alt": [
      "chief",
      "manager"
     ]
    },
    {
     "en": "salary",
     "uk": "зарплата",
     "id": "w_work_2",
     "alt": [
      "wage",
      "wages",
      "pay"
     ]
    },
    {
     "en": "meeting",
     "uk": "зустріч",
     "id": "w_work_3",
     "alt": [
      "appointment"
     ]
    },
    {
     "en": "skill",
     "uk": "навичка",
     "id": "w_work_4",
     "alt": []
    },
    {
     "en": "experience",
     "uk": "досвід",
     "id": "w_work_5",
     "alt": []
    },
    {
     "en": "busy",
     "uk": "зайнятий",
     "id": "w_work_6",
     "alt": []
    },
    {
     "en": "deadline",
     "uk": "крайній термін",
     "id": "w_work_7",
     "alt": [
      "due date"
     ]
    },
    {
     "en": "customer",
     "uk": "клієнт",
     "id": "w_work_8",
     "alt": [
      "client"
     ]
    },
    {
     "en": "remote",
     "uk": "віддалений",
     "id": "w_work_9",
     "alt": [
      "distant"
     ]
    },
    {
     "en": "to hire",
     "uk": "наймати",
     "id": "w_work_10",
     "alt": [
      "hire",
      "to employ",
      "employ"
     ]
    },
    {
     "en": "to quit",
     "uk": "звільнитися",
     "id": "w_work_11",
     "alt": [
      "quit",
      "to resign",
      "resign",
      "to leave",
      "leave"
     ]
    }
   ]
  },
  {
   "id": "w_health",
   "level": "A2",
   "name": "Здоров'я",
   "ex": [
    {
     "en": "headache",
     "uk": "головний біль",
     "id": "w_health_0",
     "alt": []
    },
    {
     "en": "fever",
     "uk": "температура",
     "id": "w_health_1",
     "alt": [
      "temperature"
     ]
    },
    {
     "en": "cough",
     "uk": "кашель",
     "id": "w_health_2",
     "alt": []
    },
    {
     "en": "medicine",
     "uk": "ліки",
     "id": "w_health_3",
     "alt": [
      "medication",
      "drug",
      "drugs",
      "medicines"
     ]
    },
    {
     "en": "pain",
     "uk": "біль",
     "id": "w_health_4",
     "alt": [
      "ache"
     ]
    },
    {
     "en": "doctor",
     "uk": "лікар",
     "id": "w_health_5",
     "alt": []
    },
    {
     "en": "healthy",
     "uk": "здоровий",
     "id": "w_health_6",
     "alt": []
    },
    {
     "en": "tired",
     "uk": "втомлений",
     "id": "w_health_7",
     "alt": []
    },
    {
     "en": "sleep",
     "uk": "сон",
     "id": "w_health_8",
     "alt": []
    },
    {
     "en": "to rest",
     "uk": "відпочивати",
     "id": "w_health_9",
     "alt": [
      "rest",
      "to relax",
      "relax"
     ]
    },
    {
     "en": "to breathe",
     "uk": "дихати",
     "id": "w_health_10",
     "alt": [
      "breathe"
     ]
    },
    {
     "en": "to hurt",
     "uk": "боліти",
     "id": "w_health_11",
     "alt": [
      "hurt",
      "to ache",
      "ache"
     ]
    }
   ]
  },
  {
   "id": "w_city",
   "level": "A2",
   "name": "Місто",
   "ex": [
    {
     "en": "street",
     "uk": "вулиця",
     "id": "w_city_0",
     "alt": []
    },
    {
     "en": "bridge",
     "uk": "міст",
     "id": "w_city_1",
     "alt": []
    },
    {
     "en": "crowd",
     "uk": "натовп",
     "id": "w_city_2",
     "alt": []
    },
    {
     "en": "traffic",
     "uk": "рух на дорозі",
     "id": "w_city_3",
     "alt": [
      "road traffic"
     ]
    },
    {
     "en": "corner",
     "uk": "ріг вулиці",
     "id": "w_city_4",
     "alt": [
      "street corner"
     ]
    },
    {
     "en": "square",
     "uk": "площа",
     "id": "w_city_5",
     "alt": []
    },
    {
     "en": "building",
     "uk": "будівля",
     "id": "w_city_6",
     "alt": []
    },
    {
     "en": "station",
     "uk": "станція",
     "id": "w_city_7",
     "alt": []
    },
    {
     "en": "nearby",
     "uk": "поруч",
     "id": "w_city_8",
     "alt": [
      "near",
      "close",
      "close by",
      "next to"
     ]
    },
    {
     "en": "crossing",
     "uk": "перехід",
     "id": "w_city_9",
     "alt": [
      "crosswalk",
      "pedestrian crossing"
     ]
    },
    {
     "en": "pharmacy",
     "uk": "аптека",
     "id": "w_city_10",
     "alt": [
      "drugstore",
      "chemist's",
      "chemist"
     ]
    },
    {
     "en": "crowded",
     "uk": "людний",
     "id": "w_city_11",
     "alt": [
      "busy"
     ]
    }
   ]
  },
  {
   "id": "w_sea",
   "level": "A2",
   "name": "Море й острів",
   "ex": [
    {
     "en": "beach",
     "uk": "пляж",
     "id": "w_sea_0",
     "alt": []
    },
    {
     "en": "wave",
     "uk": "хвиля",
     "id": "w_sea_1",
     "alt": []
    },
    {
     "en": "island",
     "uk": "острів",
     "id": "w_sea_2",
     "alt": [
      "isle"
     ]
    },
    {
     "en": "sand",
     "uk": "пісок",
     "id": "w_sea_3",
     "alt": []
    },
    {
     "en": "shade",
     "uk": "тінь",
     "id": "w_sea_4",
     "alt": [
      "shadow"
     ]
    },
    {
     "en": "sunrise",
     "uk": "схід сонця",
     "id": "w_sea_5",
     "alt": []
    },
    {
     "en": "sunset",
     "uk": "захід сонця",
     "id": "w_sea_6",
     "alt": []
    },
    {
     "en": "storm",
     "uk": "буря",
     "id": "w_sea_7",
     "alt": []
    },
    {
     "en": "humid",
     "uk": "вологий",
     "id": "w_sea_8",
     "alt": [
      "wet",
      "damp",
      "moist"
     ]
    },
    {
     "en": "to swim",
     "uk": "плавати",
     "id": "w_sea_9",
     "alt": [
      "swim"
     ]
    },
    {
     "en": "to rent",
     "uk": "орендувати",
     "id": "w_sea_10",
     "alt": [
      "rent",
      "to hire",
      "hire",
      "to lease",
      "lease"
     ]
    },
    {
     "en": "scooter",
     "uk": "скутер",
     "id": "w_sea_11",
     "alt": []
    }
   ]
  },
  {
   "id": "w_body",
   "level": "A2",
   "name": "Тіло",
   "ex": [
    {
     "en": "head",
     "uk": "голова",
     "id": "w_body_0",
     "alt": []
    },
    {
     "en": "hand",
     "uk": "кисть руки",
     "id": "w_body_1",
     "alt": []
    },
    {
     "en": "leg",
     "uk": "нога",
     "id": "w_body_2",
     "alt": [
      "foot"
     ]
    },
    {
     "en": "back",
     "uk": "спина",
     "id": "w_body_3",
     "alt": []
    },
    {
     "en": "neck",
     "uk": "шия",
     "id": "w_body_4",
     "alt": []
    },
    {
     "en": "shoulder",
     "uk": "плече",
     "id": "w_body_5",
     "alt": []
    },
    {
     "en": "stomach",
     "uk": "живіт",
     "id": "w_body_6",
     "alt": [
      "belly",
      "tummy"
     ]
    },
    {
     "en": "heart",
     "uk": "серце",
     "id": "w_body_7",
     "alt": []
    },
    {
     "en": "throat",
     "uk": "горло",
     "id": "w_body_8",
     "alt": []
    },
    {
     "en": "tooth",
     "uk": "зуб",
     "id": "w_body_9",
     "alt": []
    },
    {
     "en": "knee",
     "uk": "коліно",
     "id": "w_body_10",
     "alt": []
    },
    {
     "en": "skin",
     "uk": "шкіра",
     "id": "w_body_11",
     "alt": []
    }
   ]
  },
  {
   "id": "w_verbs3",
   "level": "A2",
   "name": "Дії: рух і зміни",
   "ex": [
    {
     "en": "to move",
     "uk": "рухатися",
     "id": "w_verbs3_0",
     "alt": [
      "move"
     ]
    },
    {
     "en": "to stay",
     "uk": "залишатися",
     "id": "w_verbs3_1",
     "alt": [
      "stay",
      "to remain",
      "remain"
     ]
    },
    {
     "en": "to leave",
     "uk": "вирушати",
     "id": "w_verbs3_2",
     "alt": [
      "leave",
      "to set off",
      "set off",
      "to depart",
      "depart"
     ]
    },
    {
     "en": "to arrive",
     "uk": "прибувати",
     "id": "w_verbs3_3",
     "alt": [
      "arrive"
     ]
    },
    {
     "en": "to return",
     "uk": "повертатися",
     "id": "w_verbs3_4",
     "alt": [
      "return",
      "to come back",
      "come back",
      "to go back",
      "go back",
      "to get back",
      "get back"
     ]
    },
    {
     "en": "to change",
     "uk": "змінювати",
     "id": "w_verbs3_5",
     "alt": [
      "change"
     ]
    },
    {
     "en": "to become",
     "uk": "ставати",
     "id": "w_verbs3_6",
     "alt": [
      "become"
     ]
    },
    {
     "en": "to grow",
     "uk": "рости",
     "id": "w_verbs3_7",
     "alt": [
      "grow"
     ]
    },
    {
     "en": "to break",
     "uk": "ламати",
     "id": "w_verbs3_8",
     "alt": [
      "break"
     ]
    },
    {
     "en": "to build",
     "uk": "будувати",
     "id": "w_verbs3_9",
     "alt": [
      "build"
     ]
    },
    {
     "en": "to carry",
     "uk": "нести",
     "id": "w_verbs3_10",
     "alt": [
      "carry"
     ]
    },
    {
     "en": "to follow",
     "uk": "іти слідом",
     "id": "w_verbs3_11",
     "alt": [
      "follow"
     ]
    }
   ]
  },
  {
   "id": "w_cooking",
   "level": "A2",
   "name": "На кухні",
   "ex": [
    {
     "en": "to cook",
     "uk": "готувати",
     "id": "w_cooking_0",
     "alt": [
      "cook",
      "to prepare",
      "prepare"
     ]
    },
    {
     "en": "to boil",
     "uk": "кип'ятити",
     "id": "w_cooking_1",
     "alt": [
      "boil",
      "to bring to the boil",
      "bring to the boil"
     ]
    },
    {
     "en": "to fry",
     "uk": "смажити",
     "id": "w_cooking_2",
     "alt": [
      "fry"
     ]
    },
    {
     "en": "to cut",
     "uk": "різати",
     "id": "w_cooking_3",
     "alt": [
      "cut",
      "to slice",
      "slice",
      "to chop",
      "chop"
     ]
    },
    {
     "en": "to mix",
     "uk": "змішувати",
     "id": "w_cooking_4",
     "alt": [
      "mix"
     ]
    },
    {
     "en": "pan",
     "uk": "сковорода",
     "id": "w_cooking_5",
     "alt": [
      "frying pan"
     ]
    },
    {
     "en": "oil",
     "uk": "олія",
     "id": "w_cooking_6",
     "alt": []
    },
    {
     "en": "garlic",
     "uk": "часник",
     "id": "w_cooking_7",
     "alt": []
    },
    {
     "en": "onion",
     "uk": "цибуля",
     "id": "w_cooking_8",
     "alt": []
    },
    {
     "en": "sour",
     "uk": "кислий",
     "id": "w_cooking_9",
     "alt": []
    },
    {
     "en": "fresh",
     "uk": "свіжий",
     "id": "w_cooking_10",
     "alt": []
    },
    {
     "en": "recipe",
     "uk": "рецепт",
     "id": "w_cooking_11",
     "alt": []
    }
   ]
  },
  {
   "id": "w_feel",
   "level": "B1",
   "name": "Стан і почуття",
   "ex": [
    {
     "en": "calm",
     "uk": "спокійний",
     "id": "w_feel_0",
     "alt": []
    },
    {
     "en": "anxious",
     "uk": "тривожний",
     "id": "w_feel_1",
     "alt": [
      "worried",
      "nervous"
     ]
    },
    {
     "en": "proud",
     "uk": "гордий",
     "id": "w_feel_2",
     "alt": []
    },
    {
     "en": "jealous",
     "uk": "ревнивий",
     "id": "w_feel_3",
     "alt": []
    },
    {
     "en": "bored",
     "uk": "знуджений",
     "id": "w_feel_4",
     "alt": []
    },
    {
     "en": "exhausted",
     "uk": "виснажений",
     "id": "w_feel_5",
     "alt": []
    },
    {
     "en": "confident",
     "uk": "впевнений",
     "id": "w_feel_6",
     "alt": [
      "sure"
     ]
    },
    {
     "en": "disappointed",
     "uk": "розчарований",
     "id": "w_feel_7",
     "alt": []
    },
    {
     "en": "grateful",
     "uk": "вдячний",
     "id": "w_feel_8",
     "alt": [
      "thankful"
     ]
    },
    {
     "en": "mood",
     "uk": "настрій",
     "id": "w_feel_9",
     "alt": []
    },
    {
     "en": "stress",
     "uk": "стрес",
     "id": "w_feel_10",
     "alt": []
    },
    {
     "en": "hope",
     "uk": "надія",
     "id": "w_feel_11",
     "alt": []
    }
   ]
  },
  {
   "id": "w_mind",
   "level": "B1",
   "name": "Думка й рішення",
   "ex": [
    {
     "en": "decision",
     "uk": "рішення",
     "id": "w_mind_0",
     "alt": []
    },
    {
     "en": "mistake",
     "uk": "помилка",
     "id": "w_mind_1",
     "alt": [
      "error"
     ]
    },
    {
     "en": "reason",
     "uk": "причина",
     "id": "w_mind_2",
     "alt": [
      "cause"
     ]
    },
    {
     "en": "advice",
     "uk": "порада",
     "id": "w_mind_3",
     "alt": [
      "tip",
      "piece of advice"
     ]
    },
    {
     "en": "goal",
     "uk": "ціль",
     "id": "w_mind_4",
     "alt": [
      "aim",
      "target",
      "purpose"
     ]
    },
    {
     "en": "doubt",
     "uk": "сумнів",
     "id": "w_mind_5",
     "alt": []
    },
    {
     "en": "habit",
     "uk": "звичка",
     "id": "w_mind_6",
     "alt": []
    },
    {
     "en": "focus",
     "uk": "зосередженість",
     "id": "w_mind_7",
     "alt": [
      "concentration"
     ]
    },
    {
     "en": "to avoid",
     "uk": "уникати",
     "id": "w_mind_8",
     "alt": [
      "avoid"
     ]
    },
    {
     "en": "to improve",
     "uk": "покращувати",
     "id": "w_mind_9",
     "alt": [
      "improve"
     ]
    },
    {
     "en": "to realize",
     "uk": "усвідомити",
     "id": "w_mind_10",
     "alt": [
      "realize",
      "to realise",
      "realise",
      "to understand",
      "understand"
     ]
    },
    {
     "en": "to regret",
     "uk": "шкодувати",
     "id": "w_mind_11",
     "alt": [
      "regret"
     ]
    }
   ]
  },
  {
   "id": "w_luck",
   "level": "B1",
   "name": "Гра й удача",
   "ex": [
    {
     "en": "luck",
     "uk": "удача",
     "id": "w_luck_0",
     "alt": []
    },
    {
     "en": "risk",
     "uk": "ризик",
     "id": "w_luck_1",
     "alt": []
    },
    {
     "en": "bet",
     "uk": "ставка",
     "id": "w_luck_2",
     "alt": [
      "wager",
      "stake"
     ]
    },
    {
     "en": "bluff",
     "uk": "блеф",
     "id": "w_luck_3",
     "alt": []
    },
    {
     "en": "loss",
     "uk": "програш",
     "id": "w_luck_4",
     "alt": []
    },
    {
     "en": "win",
     "uk": "виграш",
     "id": "w_luck_5",
     "alt": [
      "winnings",
      "gain"
     ]
    },
    {
     "en": "skillful",
     "uk": "вправний",
     "id": "w_luck_6",
     "alt": [
      "skilful",
      "skilled"
     ]
    },
    {
     "en": "opponent",
     "uk": "суперник",
     "id": "w_luck_7",
     "alt": [
      "rival"
     ]
    },
    {
     "en": "patience",
     "uk": "терпіння",
     "id": "w_luck_8",
     "alt": []
    },
    {
     "en": "chance",
     "uk": "шанс",
     "id": "w_luck_9",
     "alt": []
    },
    {
     "en": "fair",
     "uk": "чесний у грі",
     "id": "w_luck_10",
     "alt": []
    },
    {
     "en": "odds",
     "uk": "імовірність",
     "id": "w_luck_11",
     "alt": [
      "probability",
      "likelihood"
     ]
    }
   ]
  },
  {
   "id": "w_tech",
   "level": "B1",
   "name": "Техніка",
   "ex": [
    {
     "en": "screen",
     "uk": "екран",
     "id": "w_tech_0",
     "alt": []
    },
    {
     "en": "password",
     "uk": "пароль",
     "id": "w_tech_1",
     "alt": []
    },
    {
     "en": "update",
     "uk": "оновлення",
     "id": "w_tech_2",
     "alt": []
    },
    {
     "en": "file",
     "uk": "файл",
     "id": "w_tech_3",
     "alt": []
    },
    {
     "en": "button",
     "uk": "кнопка",
     "id": "w_tech_4",
     "alt": []
    },
    {
     "en": "device",
     "uk": "пристрій",
     "id": "w_tech_5",
     "alt": [
      "gadget"
     ]
    },
    {
     "en": "battery",
     "uk": "батарея",
     "id": "w_tech_6",
     "alt": []
    },
    {
     "en": "charger",
     "uk": "зарядка",
     "id": "w_tech_7",
     "alt": []
    },
    {
     "en": "link",
     "uk": "посилання",
     "id": "w_tech_8",
     "alt": []
    },
    {
     "en": "to download",
     "uk": "завантажувати",
     "id": "w_tech_9",
     "alt": [
      "download"
     ]
    },
    {
     "en": "to delete",
     "uk": "видаляти",
     "id": "w_tech_10",
     "alt": [
      "delete",
      "to remove",
      "remove"
     ]
    },
    {
     "en": "to fix",
     "uk": "лагодити",
     "id": "w_tech_11",
     "alt": [
      "fix",
      "to repair",
      "repair"
     ]
    }
   ]
  },
  {
   "id": "w_talk",
   "level": "B1",
   "name": "Щоб розмова не вмирала",
   "ex": [
    {
     "en": "actually",
     "uk": "насправді",
     "id": "w_talk_0",
     "alt": [
      "in fact",
      "really"
     ]
    },
    {
     "en": "anyway",
     "uk": "у будь-якому разі",
     "id": "w_talk_1",
     "alt": [
      "in any case",
      "anyhow"
     ]
    },
    {
     "en": "however",
     "uk": "однак",
     "id": "w_talk_2",
     "alt": [
      "but"
     ]
    },
    {
     "en": "probably",
     "uk": "ймовірно",
     "id": "w_talk_3",
     "alt": [
      "likely"
     ]
    },
    {
     "en": "exactly",
     "uk": "саме так",
     "id": "w_talk_4",
     "alt": [
      "precisely"
     ]
    },
    {
     "en": "although",
     "uk": "хоча",
     "id": "w_talk_5",
     "alt": [
      "though",
      "even though"
     ]
    },
    {
     "en": "instead",
     "uk": "натомість",
     "id": "w_talk_6",
     "alt": []
    },
    {
     "en": "unfortunately",
     "uk": "на жаль",
     "id": "w_talk_7",
     "alt": [
      "sadly"
     ]
    },
    {
     "en": "especially",
     "uk": "особливо",
     "id": "w_talk_8",
     "alt": [
      "particularly"
     ]
    },
    {
     "en": "finally",
     "uk": "нарешті",
     "id": "w_talk_9",
     "alt": [
      "at last"
     ]
    },
    {
     "en": "otherwise",
     "uk": "інакше",
     "id": "w_talk_10",
     "alt": [
      "or else"
     ]
    },
    {
     "en": "maybe",
     "uk": "можливо",
     "id": "w_talk_11",
     "alt": [
      "perhaps",
      "possibly"
     ]
    }
   ]
  },
  {
   "id": "w_rental",
   "level": "B1",
   "name": "Житло й договори",
   "ex": [
    {
     "en": "deposit",
     "uk": "застава",
     "id": "w_rental_0",
     "alt": []
    },
    {
     "en": "contract",
     "uk": "контракт",
     "id": "w_rental_1",
     "alt": [
      "agreement"
     ]
    },
    {
     "en": "landlord",
     "uk": "орендодавець",
     "id": "w_rental_2",
     "alt": []
    },
    {
     "en": "tenant",
     "uk": "орендар",
     "id": "w_rental_3",
     "alt": []
    },
    {
     "en": "repair",
     "uk": "ремонт",
     "id": "w_rental_4",
     "alt": [
      "renovation",
      "repairs"
     ]
    },
    {
     "en": "to sign",
     "uk": "підписувати",
     "id": "w_rental_5",
     "alt": [
      "sign"
     ]
    },
    {
     "en": "monthly",
     "uk": "щомісячний",
     "id": "w_rental_6",
     "alt": []
    },
    {
     "en": "electricity",
     "uk": "електрика",
     "id": "w_rental_7",
     "alt": []
    },
    {
     "en": "available",
     "uk": "доступний",
     "id": "w_rental_8",
     "alt": [
      "accessible"
     ]
    },
    {
     "en": "to include",
     "uk": "містити в собі",
     "id": "w_rental_9",
     "alt": [
      "include"
     ]
    },
    {
     "en": "fee",
     "uk": "комісія",
     "id": "w_rental_10",
     "alt": [
      "commission"
     ]
    },
    {
     "en": "agreement",
     "uk": "домовленість",
     "id": "w_rental_11",
     "alt": [
      "arrangement",
      "deal"
     ]
    }
   ]
  },
  {
   "id": "w_character",
   "level": "B1",
   "name": "Який він",
   "ex": [
    {
     "en": "patient",
     "uk": "терплячий",
     "id": "w_character_0",
     "alt": []
    },
    {
     "en": "stubborn",
     "uk": "впертий",
     "id": "w_character_1",
     "alt": []
    },
    {
     "en": "generous",
     "uk": "щедрий",
     "id": "w_character_2",
     "alt": []
    },
    {
     "en": "selfish",
     "uk": "егоїстичний",
     "id": "w_character_3",
     "alt": []
    },
    {
     "en": "brave",
     "uk": "хоробрий",
     "id": "w_character_4",
     "alt": [
      "courageous"
     ]
    },
    {
     "en": "polite",
     "uk": "ввічливий",
     "id": "w_character_5",
     "alt": []
    },
    {
     "en": "rude",
     "uk": "грубий",
     "id": "w_character_6",
     "alt": [
      "impolite"
     ]
    },
    {
     "en": "curious",
     "uk": "допитливий",
     "id": "w_character_7",
     "alt": []
    },
    {
     "en": "ambitious",
     "uk": "амбітний",
     "id": "w_character_8",
     "alt": []
    },
    {
     "en": "talkative",
     "uk": "балакучий",
     "id": "w_character_9",
     "alt": [
      "chatty"
     ]
    },
    {
     "en": "sensitive",
     "uk": "чутливий",
     "id": "w_character_10",
     "alt": []
    },
    {
     "en": "mature",
     "uk": "зрілий",
     "id": "w_character_11",
     "alt": []
    }
   ]
  },
  {
   "id": "w_verbs4",
   "level": "B1",
   "name": "Дії: голова й розмова",
   "ex": [
    {
     "en": "to explain",
     "uk": "пояснювати",
     "id": "w_verbs4_0",
     "alt": [
      "explain"
     ]
    },
    {
     "en": "to suggest",
     "uk": "пропонувати",
     "id": "w_verbs4_1",
     "alt": [
      "suggest",
      "to offer",
      "offer",
      "to propose",
      "propose"
     ]
    },
    {
     "en": "to agree",
     "uk": "погоджуватися",
     "id": "w_verbs4_2",
     "alt": [
      "agree"
     ]
    },
    {
     "en": "to argue",
     "uk": "сперечатися",
     "id": "w_verbs4_3",
     "alt": [
      "argue"
     ]
    },
    {
     "en": "to complain",
     "uk": "скаржитися",
     "id": "w_verbs4_4",
     "alt": [
      "complain"
     ]
    },
    {
     "en": "to promise",
     "uk": "обіцяти",
     "id": "w_verbs4_5",
     "alt": [
      "promise"
     ]
    },
    {
     "en": "to refuse",
     "uk": "відмовлятися",
     "id": "w_verbs4_6",
     "alt": [
      "refuse",
      "to decline",
      "decline"
     ]
    },
    {
     "en": "to notice",
     "uk": "помічати",
     "id": "w_verbs4_7",
     "alt": [
      "notice"
     ]
    },
    {
     "en": "to remind",
     "uk": "нагадувати",
     "id": "w_verbs4_8",
     "alt": [
      "remind"
     ]
    },
    {
     "en": "to expect",
     "uk": "очікувати",
     "id": "w_verbs4_9",
     "alt": [
      "expect"
     ]
    },
    {
     "en": "to believe",
     "uk": "вірити",
     "id": "w_verbs4_10",
     "alt": [
      "believe",
      "to trust",
      "trust"
     ]
    },
    {
     "en": "to guess",
     "uk": "здогадуватися",
     "id": "w_verbs4_11",
     "alt": [
      "guess"
     ]
    }
   ]
  },
  {
   "id": "w_freelance",
   "level": "B1",
   "name": "Працюю на себе",
   "ex": [
    {
     "en": "project",
     "uk": "проєкт",
     "id": "w_freelance_0",
     "alt": []
    },
    {
     "en": "invoice",
     "uk": "рахунок на оплату",
     "id": "w_freelance_1",
     "alt": []
    },
    {
     "en": "payment",
     "uk": "платіж",
     "id": "w_freelance_2",
     "alt": []
    },
    {
     "en": "feedback",
     "uk": "відгук",
     "id": "w_freelance_3",
     "alt": [
      "review"
     ]
    },
    {
     "en": "schedule",
     "uk": "розклад",
     "id": "w_freelance_4",
     "alt": [
      "timetable"
     ]
    },
    {
     "en": "client",
     "uk": "замовник",
     "id": "w_freelance_5",
     "alt": [
      "customer"
     ]
    },
    {
     "en": "to deliver",
     "uk": "здавати роботу",
     "id": "w_freelance_6",
     "alt": [
      "deliver",
      "to submit",
      "submit",
      "to hand in",
      "hand in"
     ]
    },
    {
     "en": "to charge",
     "uk": "брати плату",
     "id": "w_freelance_7",
     "alt": [
      "charge"
     ]
    },
    {
     "en": "to earn a living",
     "uk": "заробляти на життя",
     "id": "w_freelance_8",
     "alt": [
      "earn a living"
     ]
    },
    {
     "en": "estimate",
     "uk": "оцінка вартості",
     "id": "w_freelance_9",
     "alt": []
    },
    {
     "en": "freelance",
     "uk": "позаштатний",
     "id": "w_freelance_10",
     "alt": []
    },
    {
     "en": "workload",
     "uk": "навантаження",
     "id": "w_freelance_11",
     "alt": []
    }
   ]
  },
  {
   "id": "w_abstract",
   "level": "B2",
   "name": "Складніше",
   "ex": [
    {
     "en": "opportunity",
     "uk": "можливість",
     "id": "w_abstract_0",
     "alt": [
      "possibility",
      "chance"
     ]
    },
    {
     "en": "responsibility",
     "uk": "відповідальність",
     "id": "w_abstract_1",
     "alt": []
    },
    {
     "en": "attitude",
     "uk": "ставлення",
     "id": "w_abstract_2",
     "alt": []
    },
    {
     "en": "purpose",
     "uk": "мета",
     "id": "w_abstract_3",
     "alt": [
      "goal",
      "aim"
     ]
    },
    {
     "en": "challenge",
     "uk": "виклик",
     "id": "w_abstract_4",
     "alt": []
    },
    {
     "en": "evidence",
     "uk": "докази",
     "id": "w_abstract_5",
     "alt": [
      "proof"
     ]
    },
    {
     "en": "behaviour",
     "uk": "поведінка",
     "id": "w_abstract_6",
     "alt": [
      "behavior"
     ]
    },
    {
     "en": "environment",
     "uk": "середовище",
     "id": "w_abstract_7",
     "alt": []
    },
    {
     "en": "to achieve",
     "uk": "досягати",
     "id": "w_abstract_8",
     "alt": [
      "achieve",
      "to reach",
      "reach"
     ]
    },
    {
     "en": "to afford",
     "uk": "дозволити собі",
     "id": "w_abstract_9",
     "alt": [
      "afford"
     ]
    },
    {
     "en": "to insist",
     "uk": "наполягати",
     "id": "w_abstract_10",
     "alt": [
      "insist"
     ]
    },
    {
     "en": "reliable",
     "uk": "надійний",
     "id": "w_abstract_11",
     "alt": [
      "dependable"
     ]
    }
   ]
  },
  {
   "id": "w_success",
   "level": "B2",
   "name": "Дистанція",
   "ex": [
    {
     "en": "consistent",
     "uk": "послідовний",
     "id": "w_success_0",
     "alt": []
    },
    {
     "en": "setback",
     "uk": "невдача на шляху",
     "id": "w_success_1",
     "alt": []
    },
    {
     "en": "progress",
     "uk": "поступ",
     "id": "w_success_2",
     "alt": []
    },
    {
     "en": "effort",
     "uk": "зусилля",
     "id": "w_success_3",
     "alt": []
    },
    {
     "en": "discipline",
     "uk": "дисципліна",
     "id": "w_success_4",
     "alt": []
    },
    {
     "en": "long-term",
     "uk": "довгостроковий",
     "id": "w_success_5",
     "alt": []
    },
    {
     "en": "outcome",
     "uk": "підсумок",
     "id": "w_success_6",
     "alt": [
      "result"
     ]
    },
    {
     "en": "to overcome",
     "uk": "долати",
     "id": "w_success_7",
     "alt": [
      "overcome"
     ]
    },
    {
     "en": "to rely on",
     "uk": "покладатися на",
     "id": "w_success_8",
     "alt": [
      "rely on",
      "to count on",
      "count on",
      "to depend on",
      "depend on"
     ]
    },
    {
     "en": "to give in",
     "uk": "поступатися",
     "id": "w_success_9",
     "alt": [
      "give in",
      "to yield",
      "yield"
     ]
    },
    {
     "en": "stable",
     "uk": "стабільний",
     "id": "w_success_10",
     "alt": []
    },
    {
     "en": "resilient",
     "uk": "стійкий до ударів",
     "id": "w_success_11",
     "alt": []
    }
   ]
  },
  {
   "id": "w_opinion",
   "level": "B2",
   "name": "Висловити думку",
   "ex": [
    {
     "en": "in my opinion",
     "uk": "на мою думку",
     "id": "w_opinion_0",
     "alt": []
    },
    {
     "en": "on the other hand",
     "uk": "з іншого боку",
     "id": "w_opinion_1",
     "alt": []
    },
    {
     "en": "to be honest",
     "uk": "якщо чесно",
     "id": "w_opinion_2",
     "alt": [
      "be honest",
      "honestly",
      "frankly"
     ]
    },
    {
     "en": "as far as I know",
     "uk": "наскільки я знаю",
     "id": "w_opinion_3",
     "alt": []
    },
    {
     "en": "it depends",
     "uk": "залежить",
     "id": "w_opinion_4",
     "alt": []
    },
    {
     "en": "for instance",
     "uk": "наприклад",
     "id": "w_opinion_5",
     "alt": [
      "for example"
     ]
    },
    {
     "en": "therefore",
     "uk": "отже",
     "id": "w_opinion_6",
     "alt": [
      "so",
      "thus"
     ]
    },
    {
     "en": "despite",
     "uk": "попри",
     "id": "w_opinion_7",
     "alt": [
      "in spite of"
     ]
    },
    {
     "en": "whereas",
     "uk": "тоді як",
     "id": "w_opinion_8",
     "alt": [
      "while"
     ]
    },
    {
     "en": "in fact",
     "uk": "фактично",
     "id": "w_opinion_9",
     "alt": [
      "actually"
     ]
    },
    {
     "en": "to sum up",
     "uk": "підсумовуючи",
     "id": "w_opinion_10",
     "alt": [
      "sum up",
      "in summary",
      "summing up"
     ]
    },
    {
     "en": "as a result",
     "uk": "у результаті",
     "id": "w_opinion_11",
     "alt": []
    }
   ]
  }
 ],
 "talks": [
  {
   "id": "t_meet",
   "level": "A1",
   "name": "Знайомство",
   "ex": [
    {
     "id": "t_meet_0",
     "me": false,
     "en": "Hi! I don't think we've met. I'm Kate.",
     "uk": "Привіт! Здається, ми не знайомі. Я Кейт."
    },
    {
     "id": "t_meet_1",
     "me": true,
     "en": "Hi, Kate. I'm Max. Nice to meet you.",
     "uk": "Привіт, Кейт. Я Макс. Приємно познайомитись."
    },
    {
     "id": "t_meet_2",
     "me": false,
     "en": "Nice to meet you too. Where are you from?",
     "uk": "Мені теж. Звідки ти?"
    },
    {
     "id": "t_meet_3",
     "me": true,
     "en": "I'm from Ukraine. And you?",
     "uk": "Я з України. А ти?"
    },
    {
     "id": "t_meet_4",
     "me": false,
     "en": "I'm from Ireland. Are you here on holiday?",
     "uk": "Я з Ірландії. Ти тут на відпочинку?"
    },
    {
     "id": "t_meet_5",
     "me": true,
     "en": "Yes, I'm visiting a friend.",
     "uk": "Так, приїхав до друга."
    }
   ]
  },
  {
   "id": "t_cafe",
   "level": "A1",
   "name": "У кав'ярні",
   "ex": [
    {
     "id": "t_cafe_0",
     "me": false,
     "en": "Good morning! What can I get you?",
     "uk": "Доброго ранку! Що для вас?"
    },
    {
     "id": "t_cafe_1",
     "me": true,
     "en": "Can I have a coffee with milk, please?",
     "uk": "Можна каву з молоком, будь ласка?"
    },
    {
     "id": "t_cafe_2",
     "me": false,
     "en": "Sure. Anything to eat?",
     "uk": "Звісно. Щось поїсти?"
    },
    {
     "id": "t_cafe_3",
     "me": true,
     "en": "Yes, a sandwich with chicken, please.",
     "uk": "Так, сендвіч із куркою, будь ласка."
    },
    {
     "id": "t_cafe_4",
     "me": false,
     "en": "For here or to go?",
     "uk": "Тут чи з собою?"
    },
    {
     "id": "t_cafe_5",
     "me": true,
     "en": "To go, please. How much is it?",
     "uk": "З собою, будь ласка. Скільки з мене?"
    }
   ]
  },
  {
   "id": "t_way",
   "level": "A1",
   "name": "Як пройти",
   "ex": [
    {
     "id": "t_way_0",
     "me": true,
     "en": "Excuse me, where is the nearest pharmacy?",
     "uk": "Перепрошую, де найближча аптека?"
    },
    {
     "id": "t_way_1",
     "me": false,
     "en": "Go straight and turn left at the corner.",
     "uk": "Ідіть прямо й на розі поверніть ліворуч."
    },
    {
     "id": "t_way_2",
     "me": true,
     "en": "Is it far from here?",
     "uk": "Це далеко звідси?"
    },
    {
     "id": "t_way_3",
     "me": false,
     "en": "No, it's about five minutes on foot.",
     "uk": "Ні, хвилин п'ять пішки."
    },
    {
     "id": "t_way_4",
     "me": true,
     "en": "Thank you very much!",
     "uk": "Дуже дякую!"
    }
   ]
  },
  {
   "id": "t_shop",
   "level": "A1",
   "name": "У крамниці",
   "ex": [
    {
     "id": "t_shop_0",
     "me": false,
     "en": "Hello! Can I help you?",
     "uk": "Вітаю! Допомогти?"
    },
    {
     "id": "t_shop_1",
     "me": true,
     "en": "Yes, I'm looking for a black jacket.",
     "uk": "Так, я шукаю чорну куртку."
    },
    {
     "id": "t_shop_2",
     "me": false,
     "en": "What size are you?",
     "uk": "Який у вас розмір?"
    },
    {
     "id": "t_shop_3",
     "me": true,
     "en": "Medium, please. Can I try it on?",
     "uk": "Середній, будь ласка. Можна приміряти?"
    },
    {
     "id": "t_shop_4",
     "me": false,
     "en": "Of course. The mirror is over there.",
     "uk": "Звісно. Дзеркало он там."
    },
    {
     "id": "t_shop_5",
     "me": true,
     "en": "It fits well. I'll take it.",
     "uk": "Гарно сидить. Беру."
    }
   ]
  },
  {
   "id": "t_family",
   "level": "A1",
   "name": "Про сім'ю",
   "ex": [
    {
     "id": "t_family_0",
     "me": false,
     "en": "Do you have a big family?",
     "uk": "У тебе велика сім'я?"
    },
    {
     "id": "t_family_1",
     "me": true,
     "en": "No, I live with my mother and my sister.",
     "uk": "Ні, я живу з мамою і сестрою."
    },
    {
     "id": "t_family_2",
     "me": false,
     "en": "What does your sister do?",
     "uk": "Чим займається сестра?"
    },
    {
     "id": "t_family_3",
     "me": true,
     "en": "She works in a small bakery.",
     "uk": "Вона працює в маленькій пекарні."
    },
    {
     "id": "t_family_4",
     "me": false,
     "en": "And do you get on well?",
     "uk": "І ви ладнаєте?"
    },
    {
     "id": "t_family_5",
     "me": true,
     "en": "Yes, we are good friends.",
     "uk": "Так, ми добрі друзі."
    }
   ]
  },
  {
   "id": "t_airport",
   "level": "A2",
   "name": "В аеропорту",
   "ex": [
    {
     "id": "t_airport_0",
     "me": false,
     "en": "Good evening. May I see your passport, please?",
     "uk": "Добрий вечір. Можна ваш паспорт?"
    },
    {
     "id": "t_airport_1",
     "me": true,
     "en": "Here you are.",
     "uk": "Ось, прошу."
    },
    {
     "id": "t_airport_2",
     "me": false,
     "en": "What is the purpose of your visit?",
     "uk": "Яка мета вашого візиту?"
    },
    {
     "id": "t_airport_3",
     "me": true,
     "en": "I'm going to stay with my best friend.",
     "uk": "Я поживу в найкращого друга."
    },
    {
     "id": "t_airport_4",
     "me": false,
     "en": "How long are you going to stay?",
     "uk": "На скільки ви приїхали?"
    },
    {
     "id": "t_airport_5",
     "me": true,
     "en": "For three weeks. I have a return ticket.",
     "uk": "На три тижні. У мене є зворотний квиток."
    }
   ]
  },
  {
   "id": "t_hotel",
   "level": "A2",
   "name": "Заселення",
   "ex": [
    {
     "id": "t_hotel_0",
     "me": false,
     "en": "Welcome! Do you have a reservation?",
     "uk": "Вітаємо! У вас є бронювання?"
    },
    {
     "id": "t_hotel_1",
     "me": true,
     "en": "Yes, I booked a room for two nights.",
     "uk": "Так, я забронював кімнату на дві ночі."
    },
    {
     "id": "t_hotel_2",
     "me": false,
     "en": "Let me check. Yes, room twelve.",
     "uk": "Зараз гляну. Так, дванадцята кімната."
    },
    {
     "id": "t_hotel_3",
     "me": true,
     "en": "What time is breakfast?",
     "uk": "О котрій сніданок?"
    },
    {
     "id": "t_hotel_4",
     "me": false,
     "en": "From seven to ten.",
     "uk": "З сьомої до десятої."
    },
    {
     "id": "t_hotel_5",
     "me": true,
     "en": "And what is the wifi password?",
     "uk": "А який пароль від вайфаю?"
    }
   ]
  },
  {
   "id": "t_taxi",
   "level": "A2",
   "name": "Таксі",
   "ex": [
    {
     "id": "t_taxi_0",
     "me": false,
     "en": "Good evening. Where to?",
     "uk": "Добрий вечір. Куди?"
    },
    {
     "id": "t_taxi_1",
     "me": true,
     "en": "To the airport, please. I'm in a hurry.",
     "uk": "В аеропорт, будь ласка. Я поспішаю."
    },
    {
     "id": "t_taxi_2",
     "me": false,
     "en": "No problem. What time is your flight?",
     "uk": "Без проблем. О котрій рейс?"
    },
    {
     "id": "t_taxi_3",
     "me": true,
     "en": "At nine. How long will it take?",
     "uk": "О дев'ятій. Скільки їхати?"
    },
    {
     "id": "t_taxi_4",
     "me": false,
     "en": "About half an hour if there's no traffic.",
     "uk": "Пів години, якщо без заторів."
    },
    {
     "id": "t_taxi_5",
     "me": true,
     "en": "Great. Can I pay by card?",
     "uk": "Чудово. Можна карткою?"
    }
   ]
  },
  {
   "id": "t_plans",
   "level": "A2",
   "name": "Плани на вихідні",
   "ex": [
    {
     "id": "t_plans_0",
     "me": false,
     "en": "What are you doing this weekend?",
     "uk": "Що робиш на вихідних?"
    },
    {
     "id": "t_plans_1",
     "me": true,
     "en": "I'm working on Saturday, but Monday is free.",
     "uk": "У суботу працюю, а понеділок вільний."
    },
    {
     "id": "t_plans_2",
     "me": false,
     "en": "Shall we go to the mountains?",
     "uk": "Поїдемо в гори?"
    },
    {
     "id": "t_plans_3",
     "me": true,
     "en": "I'd love to. What should I bring?",
     "uk": "Залюбки. Що взяти?"
    },
    {
     "id": "t_plans_4",
     "me": false,
     "en": "Just warm clothes and some food.",
     "uk": "Лише теплий одяг і трохи їжі."
    },
    {
     "id": "t_plans_5",
     "me": true,
     "en": "Deal. Let's meet at eight.",
     "uk": "Домовились. Зустрінемось о восьмій."
    }
   ]
  },
  {
   "id": "t_phone",
   "level": "A2",
   "name": "Розмова по телефону",
   "ex": [
    {
     "id": "t_phone_0",
     "me": false,
     "en": "Hello, who's calling?",
     "uk": "Алло, хто це?"
    },
    {
     "id": "t_phone_1",
     "me": true,
     "en": "Hi, this is Max. Can I speak to Mark?",
     "uk": "Привіт, це Макс. Можна Марка?"
    },
    {
     "id": "t_phone_2",
     "me": false,
     "en": "I'm sorry, he's not here right now.",
     "uk": "На жаль, його зараз нема."
    },
    {
     "id": "t_phone_3",
     "me": true,
     "en": "Could you ask him to call me back?",
     "uk": "Можете попросити його передзвонити?"
    },
    {
     "id": "t_phone_4",
     "me": false,
     "en": "Sure. Does he have your number?",
     "uk": "Звісно. У нього є ваш номер?"
    },
    {
     "id": "t_phone_5",
     "me": true,
     "en": "Yes, he does. Thanks for your help.",
     "uk": "Так, є. Дякую за допомогу."
    }
   ]
  },
  {
   "id": "t_rent",
   "level": "B1",
   "name": "Оренда житла",
   "ex": [
    {
     "id": "t_rent_0",
     "me": false,
     "en": "Hello, are you calling about the flat?",
     "uk": "Вітаю, ви щодо квартири?"
    },
    {
     "id": "t_rent_1",
     "me": true,
     "en": "Yes, is it still available?",
     "uk": "Так, вона ще вільна?"
    },
    {
     "id": "t_rent_2",
     "me": false,
     "en": "It is. When would you like to see it?",
     "uk": "Так. Коли хочете подивитись?"
    },
    {
     "id": "t_rent_3",
     "me": true,
     "en": "Could I come tomorrow after lunch?",
     "uk": "Чи міг би я прийти завтра після обіду?"
    },
    {
     "id": "t_rent_4",
     "me": false,
     "en": "Of course. Do you have any questions?",
     "uk": "Звісно. Є питання?"
    },
    {
     "id": "t_rent_5",
     "me": true,
     "en": "How much is the rent, and what does it include?",
     "uk": "Скільки коштує оренда і що в неї входить?"
    }
   ]
  },
  {
   "id": "t_doctor",
   "level": "B1",
   "name": "У лікаря",
   "ex": [
    {
     "id": "t_doctor_0",
     "me": false,
     "en": "What seems to be the problem?",
     "uk": "Що вас турбує?"
    },
    {
     "id": "t_doctor_1",
     "me": true,
     "en": "I've had a headache for three days.",
     "uk": "У мене три дні болить голова."
    },
    {
     "id": "t_doctor_2",
     "me": false,
     "en": "Are you sleeping well?",
     "uk": "Ви добре спите?"
    },
    {
     "id": "t_doctor_3",
     "me": true,
     "en": "Not really. I have to wake up very early.",
     "uk": "Не дуже. Мені доводиться дуже рано вставати."
    },
    {
     "id": "t_doctor_4",
     "me": false,
     "en": "You should get more rest and drink more water.",
     "uk": "Вам варто більше відпочивати й пити більше води."
    },
    {
     "id": "t_doctor_5",
     "me": true,
     "en": "Do I need any medicine?",
     "uk": "Мені потрібні якісь ліки?"
    }
   ]
  },
  {
   "id": "t_problem",
   "level": "B1",
   "name": "Щось не так із замовленням",
   "ex": [
    {
     "id": "t_problem_0",
     "me": false,
     "en": "Is everything okay with your meal?",
     "uk": "З вашою стравою все гаразд?"
    },
    {
     "id": "t_problem_1",
     "me": true,
     "en": "I'm sorry, but this is not what I ordered.",
     "uk": "Вибачте, але це не те, що я замовляв."
    },
    {
     "id": "t_problem_2",
     "me": false,
     "en": "Oh, I'm so sorry. What did you order?",
     "uk": "Ой, перепрошую. Що ви замовляли?"
    },
    {
     "id": "t_problem_3",
     "me": true,
     "en": "I ordered the fish, and this is chicken.",
     "uk": "Я замовляв рибу, а це курка."
    },
    {
     "id": "t_problem_4",
     "me": false,
     "en": "I'll bring it right away.",
     "uk": "Зараз принесу."
    },
    {
     "id": "t_problem_5",
     "me": true,
     "en": "No problem, I'm not in a hurry.",
     "uk": "Нічого, я не поспішаю."
    }
   ]
  },
  {
   "id": "t_poker",
   "level": "B1",
   "name": "Чим ти займаєшся",
   "ex": [
    {
     "id": "t_poker_0",
     "me": false,
     "en": "So, what do you do for a living?",
     "uk": "То чим ти заробляєш на життя?"
    },
    {
     "id": "t_poker_1",
     "me": true,
     "en": "I play poker tournaments online.",
     "uk": "Я граю в покерні турніри онлайн."
    },
    {
     "id": "t_poker_2",
     "me": false,
     "en": "Really? Isn't it just luck?",
     "uk": "Та ну? Хіба це не просто удача?"
    },
    {
     "id": "t_poker_3",
     "me": true,
     "en": "In one game, yes, but in the long run it's about skill.",
     "uk": "В одній грі так, але на дистанції вирішує вміння."
    },
    {
     "id": "t_poker_4",
     "me": false,
     "en": "How often do you play?",
     "uk": "Як часто ти граєш?"
    },
    {
     "id": "t_poker_5",
     "me": true,
     "en": "Five days a week. I usually start very early.",
     "uk": "П'ять днів на тиждень. Зазвичай починаю дуже рано."
    }
   ]
  },
  {
   "id": "t_scooter",
   "level": "B1",
   "name": "Оренда скутера",
   "ex": [
    {
     "id": "t_scooter_0",
     "me": false,
     "en": "Hi! Looking for a scooter?",
     "uk": "Привіт! Шукаєш скутер?"
    },
    {
     "id": "t_scooter_1",
     "me": true,
     "en": "Yes, how much is it per week?",
     "uk": "Так, скільки за тиждень?"
    },
    {
     "id": "t_scooter_2",
     "me": false,
     "en": "Fifty dollars, helmet included.",
     "uk": "П'ятдесят доларів разом із шоломом."
    },
    {
     "id": "t_scooter_3",
     "me": true,
     "en": "Is there a discount if I rent it for a month?",
     "uk": "Чи є знижка, якщо взяти на місяць?"
    },
    {
     "id": "t_scooter_4",
     "me": false,
     "en": "I can give you twenty percent off.",
     "uk": "Можу скинути двадцять відсотків."
    },
    {
     "id": "t_scooter_5",
     "me": true,
     "en": "Sounds good. What happens if it breaks down?",
     "uk": "Звучить добре. А що, як він зламається?"
    }
   ]
  },
  {
   "id": "t_neighbour",
   "level": "B1",
   "name": "Галасливий сусід",
   "ex": [
    {
     "id": "t_neighbour_0",
     "me": false,
     "en": "Hi, is something wrong?",
     "uk": "Привіт, щось не так?"
    },
    {
     "id": "t_neighbour_1",
     "me": true,
     "en": "Sorry to bother you, but the music is too loud.",
     "uk": "Вибач, що турбую, але музика надто гучна."
    },
    {
     "id": "t_neighbour_2",
     "me": false,
     "en": "Oh, I didn't realize you could hear it.",
     "uk": "Ой, я не думав, що тобі чути."
    },
    {
     "id": "t_neighbour_3",
     "me": true,
     "en": "I have to get up at five tomorrow.",
     "uk": "Мені завтра вставати о п'ятій."
    },
    {
     "id": "t_neighbour_4",
     "me": false,
     "en": "I'll turn it down right away.",
     "uk": "Зараз зроблю тихіше."
    },
    {
     "id": "t_neighbour_5",
     "me": true,
     "en": "Thanks, I really appreciate it.",
     "uk": "Дякую, дуже ціную."
    }
   ]
  },
  {
   "id": "t_client",
   "level": "B1",
   "name": "Перший клієнт",
   "ex": [
    {
     "id": "t_client_0",
     "me": false,
     "en": "I saw your work, and I like it.",
     "uk": "Я бачив вашу роботу, мені подобається."
    },
    {
     "id": "t_client_1",
     "me": true,
     "en": "Thank you. What exactly do you need?",
     "uk": "Дякую. Що саме вам потрібно?"
    },
    {
     "id": "t_client_2",
     "me": false,
     "en": "A small program for my business.",
     "uk": "Невелика програма для мого бізнесу."
    },
    {
     "id": "t_client_3",
     "me": true,
     "en": "When do you need it to be ready?",
     "uk": "До коли вона має бути готова?"
    },
    {
     "id": "t_client_4",
     "me": false,
     "en": "In two weeks. How much would it cost?",
     "uk": "За два тижні. Скільки це коштуватиме?"
    },
    {
     "id": "t_client_5",
     "me": true,
     "en": "I'll send you an estimate tomorrow.",
     "uk": "Завтра надішлю вам оцінку."
    }
   ]
  },
  {
   "id": "t_visa",
   "level": "B1",
   "name": "Продовжити візу",
   "ex": [
    {
     "id": "t_visa_0",
     "me": false,
     "en": "Good morning. How can I help you?",
     "uk": "Доброго ранку. Чим можу допомогти?"
    },
    {
     "id": "t_visa_1",
     "me": true,
     "en": "I'd like to extend my visa.",
     "uk": "Я хотів би продовжити візу."
    },
    {
     "id": "t_visa_2",
     "me": false,
     "en": "When does it run out?",
     "uk": "Коли вона закінчується?"
    },
    {
     "id": "t_visa_3",
     "me": true,
     "en": "In ten days. Is it too late to apply?",
     "uk": "За десять днів. Подаватися вже пізно?"
    },
    {
     "id": "t_visa_4",
     "me": false,
     "en": "No, but you have to bring your passport and a photo.",
     "uk": "Ні, але треба принести паспорт і фото."
    },
    {
     "id": "t_visa_5",
     "me": true,
     "en": "How long does it usually take?",
     "uk": "Скільки це зазвичай триває?"
    },
    {
     "id": "t_visa_6",
     "me": false,
     "en": "About a week, if there are no problems.",
     "uk": "Десь тиждень, якщо не буде проблем."
    },
    {
     "id": "t_visa_7",
     "me": true,
     "en": "Great, I'll come back this afternoon.",
     "uk": "Чудово, я повернуся після обіду."
    }
   ]
  },
  {
   "id": "t_internet",
   "level": "B1",
   "name": "Зник інтернет",
   "ex": [
    {
     "id": "t_internet_0",
     "me": false,
     "en": "Hello, is everything all right in the house?",
     "uk": "Вітаю, у будинку все гаразд?"
    },
    {
     "id": "t_internet_1",
     "me": true,
     "en": "Not really. The internet has been down since the morning.",
     "uk": "Не зовсім. Інтернету нема з самого ранку."
    },
    {
     "id": "t_internet_2",
     "me": false,
     "en": "Have you tried turning the router off and on?",
     "uk": "Ви пробували вимкнути й увімкнути роутер?"
    },
    {
     "id": "t_internet_3",
     "me": true,
     "en": "Yes, I've tried it twice.",
     "uk": "Так, пробував двічі."
    },
    {
     "id": "t_internet_4",
     "me": false,
     "en": "I can send someone tomorrow.",
     "uk": "Можу когось прислати завтра."
    },
    {
     "id": "t_internet_5",
     "me": true,
     "en": "I work online, so I need it today.",
     "uk": "Я працюю онлайн, тому він мені потрібен сьогодні."
    },
    {
     "id": "t_internet_6",
     "me": false,
     "en": "Then I'll call them right now.",
     "uk": "Тоді я зараз же їм зателефоную."
    },
    {
     "id": "t_internet_7",
     "me": true,
     "en": "Thank you. I'll work from a café until then.",
     "uk": "Дякую. А поки попрацюю в кав'ярні."
    }
   ]
  },
  {
   "id": "t_arrival",
   "level": "B1",
   "name": "Перший день на острові",
   "ex": [
    {
     "id": "t_arrival_0",
     "me": false,
     "en": "So, how was the flight?",
     "uk": "Ну, як політ?"
    },
    {
     "id": "t_arrival_1",
     "me": true,
     "en": "Long, but I slept most of the way.",
     "uk": "Довгий, але я проспав майже всю дорогу."
    },
    {
     "id": "t_arrival_2",
     "me": false,
     "en": "Are you hungry, or do you want to see the sea first?",
     "uk": "Ти голодний чи спершу хочеш побачити море?"
    },
    {
     "id": "t_arrival_3",
     "me": true,
     "en": "Let's eat first. I haven't eaten since last night.",
     "uk": "Спершу поїмо. Я не їв від учорашнього вечора."
    },
    {
     "id": "t_arrival_4",
     "me": false,
     "en": "I know a place where the locals eat.",
     "uk": "Я знаю місце, де їдять місцеві."
    },
    {
     "id": "t_arrival_5",
     "me": true,
     "en": "Perfect. Is it far from here?",
     "uk": "Ідеально. Це далеко звідси?"
    },
    {
     "id": "t_arrival_6",
     "me": false,
     "en": "Ten minutes by scooter. Can you ride one?",
     "uk": "Десять хвилин скутером. Ти вмієш їздити?"
    },
    {
     "id": "t_arrival_7",
     "me": true,
     "en": "Not yet, but I want to learn.",
     "uk": "Ще ні, але хочу навчитися."
    }
   ]
  },
  {
   "id": "t_interview",
   "level": "B2",
   "name": "Співбесіда",
   "ex": [
    {
     "id": "t_interview_0",
     "me": false,
     "en": "Tell me a little about yourself.",
     "uk": "Розкажіть трохи про себе."
    },
    {
     "id": "t_interview_1",
     "me": true,
     "en": "I studied programming, but I've worked in different fields.",
     "uk": "Я вчився на програміста, але працював у різних сферах."
    },
    {
     "id": "t_interview_2",
     "me": false,
     "en": "What are your strengths?",
     "uk": "Які ваші сильні сторони?"
    },
    {
     "id": "t_interview_3",
     "me": true,
     "en": "I stay calm under pressure and learn quickly.",
     "uk": "Я зберігаю спокій під тиском і швидко вчуся."
    },
    {
     "id": "t_interview_4",
     "me": false,
     "en": "Why do you want to work remotely?",
     "uk": "Чому ви хочете працювати віддалено?"
    },
    {
     "id": "t_interview_5",
     "me": true,
     "en": "I'm planning to move, so I need a flexible job.",
     "uk": "Я планую переїзд, тому мені потрібна гнучка робота."
    }
   ]
  },
  {
   "id": "t_deal",
   "level": "B2",
   "name": "Торг про ціну",
   "ex": [
    {
     "id": "t_deal_0",
     "me": false,
     "en": "To be honest, that's more than we expected.",
     "uk": "Якщо чесно, це більше, ніж ми очікували."
    },
    {
     "id": "t_deal_1",
     "me": true,
     "en": "I understand, but the price includes support.",
     "uk": "Розумію, але в ціну входить підтримка."
    },
    {
     "id": "t_deal_2",
     "me": false,
     "en": "Could you do it for less?",
     "uk": "Могли б зробити дешевше?"
    },
    {
     "id": "t_deal_3",
     "me": true,
     "en": "I could, if we removed some of the features.",
     "uk": "Міг би, якби ми прибрали частину функцій."
    },
    {
     "id": "t_deal_4",
     "me": false,
     "en": "What would you suggest removing?",
     "uk": "Що ви пропонуєте прибрати?"
    },
    {
     "id": "t_deal_5",
     "me": true,
     "en": "Let's start with the basics and add the rest later.",
     "uk": "Почнімо з основного, а решту додамо згодом."
    }
   ]
  },
  {
   "id": "t_deep",
   "level": "B2",
   "name": "Розмова з другом про зміни",
   "ex": [
    {
     "id": "t_deep_0",
     "me": false,
     "en": "Do you ever regret leaving your old job?",
     "uk": "Ти колись шкодував, що пішов зі старої роботи?"
    },
    {
     "id": "t_deep_1",
     "me": true,
     "en": "Sometimes, but I would do it again.",
     "uk": "Інколи, але зробив би це знову."
    },
    {
     "id": "t_deep_2",
     "me": false,
     "en": "What was the hardest part?",
     "uk": "Що було найважче?"
    },
    {
     "id": "t_deep_3",
     "me": true,
     "en": "Not knowing whether it would work out.",
     "uk": "Не знати, чи все вийде."
    },
    {
     "id": "t_deep_4",
     "me": false,
     "en": "And how do you deal with bad days?",
     "uk": "А як ти даєш раду поганим дням?"
    },
    {
     "id": "t_deep_5",
     "me": true,
     "en": "I remind myself that one day doesn't decide anything.",
     "uk": "Нагадую собі, що один день нічого не вирішує."
    }
   ]
  },
  {
   "id": "t_invoice",
   "level": "B2",
   "name": "Клієнт тягне з оплатою",
   "ex": [
    {
     "id": "t_invoice_0",
     "me": false,
     "en": "Hi. I'm sorry I haven't replied to your message.",
     "uk": "Вітаю. Вибачте, що не відповів на ваше повідомлення."
    },
    {
     "id": "t_invoice_1",
     "me": true,
     "en": "No problem. I'm writing about the payment, which was due last week.",
     "uk": "Нічого. Я пишу про оплату, яка мала надійти минулого тижня."
    },
    {
     "id": "t_invoice_2",
     "me": false,
     "en": "Yes, our accountant has been on holiday.",
     "uk": "Так, наш бухгалтер був у відпустці."
    },
    {
     "id": "t_invoice_3",
     "me": true,
     "en": "I see. When can I expect the money?",
     "uk": "Розумію. Коли мені чекати на гроші?"
    },
    {
     "id": "t_invoice_4",
     "me": false,
     "en": "By Friday, I hope.",
     "uk": "Сподіваюся, до п'ятниці."
    },
    {
     "id": "t_invoice_5",
     "me": true,
     "en": "I'd rather agree on an exact date.",
     "uk": "Я б краще домовився про точну дату."
    },
    {
     "id": "t_invoice_6",
     "me": false,
     "en": "Fair enough. You'll have it on Thursday.",
     "uk": "Справедливо. Отримаєте в четвер."
    },
    {
     "id": "t_invoice_7",
     "me": true,
     "en": "Thank you. I'll start the next part as soon as it arrives.",
     "uk": "Дякую. Я почну наступну частину, щойно вони надійдуть."
    }
   ]
  },
  {
   "id": "t_scope",
   "level": "B2",
   "name": "«Ще одна маленька правка»",
   "ex": [
    {
     "id": "t_scope_0",
     "me": false,
     "en": "We love it! We'd just like one more small change.",
     "uk": "Нам дуже подобається! Хотіли б лише ще одну маленьку зміну."
    },
    {
     "id": "t_scope_1",
     "me": true,
     "en": "Sure, what would you like to change?",
     "uk": "Звісно, що б ви хотіли змінити?"
    },
    {
     "id": "t_scope_2",
     "me": false,
     "en": "Could you add a second language?",
     "uk": "Чи могли б ви додати другу мову?"
    },
    {
     "id": "t_scope_3",
     "me": true,
     "en": "That's not a small change. It would take about a week.",
     "uk": "Це не маленька зміна. На неї піде приблизно тиждень."
    },
    {
     "id": "t_scope_4",
     "me": false,
     "en": "Really? We thought it was already included.",
     "uk": "Справді? Ми думали, що це вже входить."
    },
    {
     "id": "t_scope_5",
     "me": true,
     "en": "It wasn't in our agreement, but I can do it for an extra fee.",
     "uk": "Цього не було в нашій домовленості, але можу зробити за доплату."
    },
    {
     "id": "t_scope_6",
     "me": false,
     "en": "How much are we talking about?",
     "uk": "Про яку суму мова?"
    },
    {
     "id": "t_scope_7",
     "me": true,
     "en": "Let me count the hours, and I'll get back to you tonight.",
     "uk": "Дайте порахую години, і ввечері я вам відповім."
    }
   ]
  },
  {
   "id": "t_swing",
   "level": "B2",
   "name": "Погана дистанція",
   "ex": [
    {
     "id": "t_swing_0",
     "me": false,
     "en": "You look tired. Did something happen?",
     "uk": "У тебе втомлений вигляд. Щось сталося?"
    },
    {
     "id": "t_swing_1",
     "me": true,
     "en": "I've been losing for three weeks in a row.",
     "uk": "Я програю вже три тижні поспіль."
    },
    {
     "id": "t_swing_2",
     "me": false,
     "en": "Are you playing badly, or are you just unlucky?",
     "uk": "Ти погано граєш чи просто не щастить?"
    },
    {
     "id": "t_swing_3",
     "me": true,
     "en": "Probably both, and that's what bothers me.",
     "uk": "Мабуть, і те, і те, і саме це мене гризе."
    },
    {
     "id": "t_swing_4",
     "me": false,
     "en": "How can you tell the difference?",
     "uk": "А як ти їх розрізняєш?"
    },
    {
     "id": "t_swing_5",
     "me": true,
     "en": "I go through my hands when I'm calm and look for mistakes.",
     "uk": "Я переглядаю свої роздачі, коли спокійний, і шукаю помилки."
    },
    {
     "id": "t_swing_6",
     "me": false,
     "en": "And what if there aren't any?",
     "uk": "А якщо їх немає?"
    },
    {
     "id": "t_swing_7",
     "me": true,
     "en": "Then I have to accept it and keep going.",
     "uk": "Тоді треба це прийняти й грати далі."
    }
   ]
  }
 ],
 "stories": [
  {
   "id": "s_morning",
   "level": "A1",
   "name": "Early morning",
   "text": "Tom gets up at five every day. He drinks coffee and opens the window. The street is quiet, and he likes it. He works at home, so he does not take the bus. At one o'clock he stops working and has lunch with his brother.",
   "qs": [
    {
     "q": "When does Tom get up?",
     "ok": "At five",
     "wrong": [
      "At one",
      "At seven",
      "At nine"
     ]
    },
    {
     "q": "Why doesn't he take the bus?",
     "ok": "He works at home",
     "wrong": [
      "He has a car",
      "It is too expensive",
      "He walks to work"
     ]
    },
    {
     "q": "Who does he have lunch with?",
     "ok": "His brother",
     "wrong": [
      "His friend",
      "His father",
      "Nobody"
     ]
    }
   ]
  },
  {
   "id": "s_cat",
   "level": "A1",
   "name": "The cat",
   "text": "Anna has a grey cat. His name is Boss. Boss sleeps all day and eats at night. Yesterday he jumped on the table and ate Anna's fish. Anna was angry, but Boss was very happy.",
   "qs": [
    {
     "q": "What colour is the cat?",
     "ok": "Grey",
     "wrong": [
      "Black",
      "White",
      "Brown"
     ]
    },
    {
     "q": "What did Boss eat?",
     "ok": "Anna's fish",
     "wrong": [
      "Bread",
      "Chicken",
      "Nothing"
     ]
    },
    {
     "q": "How did Anna feel?",
     "ok": "Angry",
     "wrong": [
      "Happy",
      "Tired",
      "Bored"
     ]
    }
   ]
  },
  {
   "id": "s_house",
   "level": "A1",
   "name": "A small house",
   "text": "Emma and Paul live in a small house near a river. There are two bedrooms and a big kitchen. They don't have a car, but they have two bikes. On Sundays they cook soup and invite their neighbours. The neighbours always bring bread.",
   "qs": [
    {
     "q": "Where is the house?",
     "ok": "Near a river",
     "wrong": [
      "In the city",
      "On a beach",
      "In the mountains"
     ]
    },
    {
     "q": "What do they not have?",
     "ok": "A car",
     "wrong": [
      "Bikes",
      "A kitchen",
      "Neighbours"
     ]
    },
    {
     "q": "What do the neighbours bring?",
     "ok": "Bread",
     "wrong": [
      "Soup",
      "Wine",
      "Flowers"
     ]
    }
   ]
  },
  {
   "id": "s_market",
   "level": "A1",
   "name": "At the market",
   "text": "It is Saturday morning, and the market is full of people. Ben wants to buy apples and fish. The apples are cheap, but the fish is expensive. He has only ten dollars. He buys the apples and some eggs, and goes home happy.",
   "qs": [
    {
     "q": "What day is it?",
     "ok": "Saturday",
     "wrong": [
      "Sunday",
      "Monday",
      "Friday"
     ]
    },
    {
     "q": "Why doesn't he buy fish?",
     "ok": "It is expensive",
     "wrong": [
      "It is old",
      "He doesn't like it",
      "There is no fish"
     ]
    },
    {
     "q": "What does he buy with the apples?",
     "ok": "Eggs",
     "wrong": [
      "Bread",
      "Fish",
      "Milk"
     ]
    }
   ]
  },
  {
   "id": "s_phone",
   "level": "A2",
   "name": "The lost phone",
   "text": "Last Friday Mark lost his phone on a train. He was tired and fell asleep. When he got home, he called his own number from his brother's phone. An old woman answered. She said she had found the phone under a seat. The next day Mark met her and brought her a box of chocolates.",
   "qs": [
    {
     "q": "Where did Mark lose his phone?",
     "ok": "On a train",
     "wrong": [
      "On a bus",
      "At home",
      "In a shop"
     ]
    },
    {
     "q": "Who answered the call?",
     "ok": "An old woman",
     "wrong": [
      "His brother",
      "A policeman",
      "Nobody"
     ]
    },
    {
     "q": "What did Mark give her?",
     "ok": "Chocolates",
     "wrong": [
      "Money",
      "Flowers",
      "A phone"
     ]
    }
   ]
  },
  {
   "id": "s_island",
   "level": "A2",
   "name": "Moving to an island",
   "text": "Two years ago Dan moved to a small island. At first it was difficult: he did not know anyone, and it was very hot. Now he rents a little house near the beach and takes photos for hotels. He earns less than before, but he says he sleeps much better. The only thing he misses is snow.",
   "qs": [
    {
     "q": "Why was it difficult at first?",
     "ok": "He knew nobody there",
     "wrong": [
      "He had no house",
      "He had no job",
      "It was cold"
     ]
    },
    {
     "q": "What is his job now?",
     "ok": "He takes photos",
     "wrong": [
      "He rents houses",
      "He cooks",
      "He teaches"
     ]
    },
    {
     "q": "What does he miss?",
     "ok": "Snow",
     "wrong": [
      "His friends",
      "Money",
      "The city"
     ]
    }
   ]
  },
  {
   "id": "s_rain",
   "level": "A2",
   "name": "The wrong bus",
   "text": "Yesterday Olga took the wrong bus because she was reading a message. When she looked up, she was in a part of the city she didn't know. It was raining, and her phone had no battery. She went into a small café and asked for help. The owner drew her a map and gave her a free tea. Now she goes to that café every week.",
   "qs": [
    {
     "q": "Why did she take the wrong bus?",
     "ok": "She was reading a message",
     "wrong": [
      "It was raining",
      "She was asleep",
      "The driver was wrong"
     ]
    },
    {
     "q": "What did the owner give her?",
     "ok": "A map and tea",
     "wrong": [
      "A phone",
      "Some money",
      "An umbrella"
     ]
    },
    {
     "q": "What does she do now?",
     "ok": "Visits the café every week",
     "wrong": [
      "Drives a car",
      "Works in the café",
      "Never takes a bus"
     ]
    }
   ]
  },
  {
   "id": "s_dog",
   "level": "A2",
   "name": "A job for a dog",
   "text": "Rex was a big dog that nobody wanted, because he was too loud. One day a farmer took him home. At night Rex barked when he heard wolves, and the sheep were safe. The farmer said that Rex was the best worker on the farm. What was a problem in the city became useful in the country.",
   "qs": [
    {
     "q": "Why did nobody want Rex?",
     "ok": "He was too loud",
     "wrong": [
      "He was old",
      "He was small",
      "He was ill"
     ]
    },
    {
     "q": "What did he protect?",
     "ok": "Sheep",
     "wrong": [
      "Children",
      "A shop",
      "Cows"
     ]
    },
    {
     "q": "What is the story about?",
     "ok": "A weakness can become a strength",
     "wrong": [
      "Wolves are bad",
      "Cities are better",
      "Dogs need sleep"
     ]
    }
   ]
  },
  {
   "id": "s_habit",
   "level": "B1",
   "name": "One small habit",
   "text": "Laura had wanted to learn Spanish for years, but she never had enough time. Then a friend gave her some advice: study for only ten minutes, but never skip a day. It sounded too easy, so she tried it. Some days she did more, but she never did less. After a year she could talk to her neighbours from Mexico. She says that starting was harder than learning.",
   "qs": [
    {
     "q": "What was the advice?",
     "ok": "Study a little every day",
     "wrong": [
      "Study for hours at weekends",
      "Move to Mexico",
      "Find a teacher"
     ]
    },
    {
     "q": "What could she do after a year?",
     "ok": "Talk to her neighbours",
     "wrong": [
      "Teach Spanish",
      "Write a book",
      "Move abroad"
     ]
    },
    {
     "q": "What was the hardest part for her?",
     "ok": "Starting",
     "wrong": [
      "Learning words",
      "Finding money",
      "Speaking"
     ]
    }
   ]
  },
  {
   "id": "s_table",
   "level": "B1",
   "name": "The final table",
   "text": "Chris had been playing for eleven hours when he reached the final table. He was exhausted, and his first thought was to play fast and go to bed. Instead, he stood up, washed his face and drank some water. He decided to look at each hand as if it were the first one of the day. He did not win, but he finished second, and he was proud because he had not given up.",
   "qs": [
    {
     "q": "How did Chris feel at the final table?",
     "ok": "Exhausted",
     "wrong": [
      "Bored",
      "Angry",
      "Confident"
     ]
    },
    {
     "q": "What did he do first?",
     "ok": "Took a short break",
     "wrong": [
      "Played fast",
      "Went to bed",
      "Called a friend"
     ]
    },
    {
     "q": "Why was he proud?",
     "ok": "He did not give up",
     "wrong": [
      "He won",
      "He slept well",
      "He was lucky"
     ]
    }
   ]
  },
  {
   "id": "s_remote",
   "level": "B1",
   "name": "Working from anywhere",
   "text": "When Sam started working remotely, he thought he would travel all the time. In the first month he visited four cities and got almost nothing done. He was always looking for a quiet place with good internet. So he made a rule: stay in each place for at least two months. He now rents a room instead of using hotels, which is cheaper, and he has started to make real friends.",
   "qs": [
    {
     "q": "What went wrong in the first month?",
     "ok": "He did very little work",
     "wrong": [
      "He lost his job",
      "He got ill",
      "He ran out of money"
     ]
    },
    {
     "q": "What rule did he make?",
     "ok": "Stay at least two months",
     "wrong": [
      "Work at night",
      "Use only hotels",
      "Visit four cities a month"
     ]
    },
    {
     "q": "What is one advantage of the rule?",
     "ok": "He makes friends",
     "wrong": [
      "He earns more",
      "He travels faster",
      "He works less"
     ]
    }
   ]
  },
  {
   "id": "s_debt",
   "level": "B1",
   "name": "Lending money",
   "text": "Peter lent an old friend three hundred dollars. The friend promised to return it in a month, but a year passed. Peter didn't mention it, though he thought about it every time they met. In the end he stopped answering the phone. Later he said, \"I didn't lose three hundred dollars. I lost a friend because I was too shy to ask a simple question.\"",
   "qs": [
    {
     "q": "How long did Peter wait?",
     "ok": "At least a year",
     "wrong": [
      "A month",
      "A week",
      "Ten years"
     ]
    },
    {
     "q": "What did Peter do in the end?",
     "ok": "He stopped answering calls",
     "wrong": [
      "He asked for the money",
      "He went to court",
      "He forgot about it"
     ]
    },
    {
     "q": "What does he regret?",
     "ok": "Not asking",
     "wrong": [
      "Lending the money",
      "Meeting the friend",
      "Buying a phone"
     ]
    }
   ]
  },
  {
   "id": "s_water",
   "level": "B1",
   "name": "No water",
   "text": "On his third day on the island, Mark woke up and there was no water in the house. He was angry and wrote a long message to the owner. Before he sent it, his neighbour knocked on the door with two full buckets. She explained that it happened every dry season and that everyone kept some water at home. Mark deleted the message and thanked her. The next day he bought three big bottles, and a month later he was the one who knocked on a new neighbour's door.",
   "qs": [
    {
     "q": "Why was Mark angry?",
     "ok": "There was no water",
     "wrong": [
      "His neighbour was loud",
      "The house was dirty",
      "He lost his phone"
     ]
    },
    {
     "q": "What did he do with the message?",
     "ok": "He deleted it",
     "wrong": [
      "He sent it",
      "He showed it to the neighbour",
      "He read it to the owner"
     ]
    },
    {
     "q": "What did Mark do a month later?",
     "ok": "He helped a new neighbour",
     "wrong": [
      "He left the island",
      "He called the owner",
      "He moved to a hotel"
     ]
    }
   ]
  },
  {
   "id": "s_timezone",
   "level": "B1",
   "name": "Seven hours ahead",
   "text": "Lena moved to Asia but kept her clients in Europe. At first it was hard: they were just starting work when she wanted to have dinner. For two months she answered messages at midnight and slept badly. Then she wrote to all her clients and told them exactly when she would be online. She was afraid that some of them would leave. Nobody did. One client even said that it was easier for him now, because he always knew when to expect an answer.",
   "qs": [
    {
     "q": "What was Lena's problem at first?",
     "ok": "She worked late at night",
     "wrong": [
      "She had no clients",
      "She didn't like the food",
      "Her internet was slow"
     ]
    },
    {
     "q": "What was she afraid of?",
     "ok": "Losing clients",
     "wrong": [
      "Flying home",
      "Getting ill",
      "Being late for dinner"
     ]
    },
    {
     "q": "Why was one client happy?",
     "ok": "He knew when she would answer",
     "wrong": [
      "She lowered the price",
      "She worked more hours",
      "She moved closer to him"
     ]
    }
   ]
  },
  {
   "id": "s_notebook",
   "level": "B1",
   "name": "The notebook",
   "text": "Oleh had been playing cards online for a year, but his results were not getting better. A friend asked him a simple question: \"What was your biggest mistake last week?\" Oleh couldn't remember. So he bought a cheap notebook and wrote down one mistake after every session, only one. After two months he read it from the beginning. He was surprised to see that it was almost always the same mistake. He had been looking for a secret, but the answer was in his own handwriting.",
   "qs": [
    {
     "q": "What couldn't Oleh answer?",
     "ok": "What his biggest mistake was",
     "wrong": [
      "How long he had played",
      "Who his friend was",
      "How much the notebook cost"
     ]
    },
    {
     "q": "How many mistakes did he write after each session?",
     "ok": "One",
     "wrong": [
      "Two",
      "As many as he found",
      "None"
     ]
    },
    {
     "q": "What did he find out?",
     "ok": "He kept repeating one mistake",
     "wrong": [
      "His friend was wrong",
      "Cards are only luck",
      "He played too rarely"
     ]
    }
   ]
  },
  {
   "id": "s_offer",
   "level": "B2",
   "name": "The job offer",
   "text": "When Nina was offered a job abroad, everyone expected her to accept it immediately. The salary was twice as high, and the company would have paid for her flat. However, she asked for a week to think. She talked to two people who had left the company, and both told her the same thing: nobody there had a life outside work. She turned the offer down. A few months later she found a remote job that paid slightly less but let her live wherever she wanted.",
   "qs": [
    {
     "q": "What did people expect Nina to do?",
     "ok": "Accept the offer at once",
     "wrong": [
      "Ask for more money",
      "Refuse the offer",
      "Wait a week"
     ]
    },
    {
     "q": "What did the former workers say?",
     "ok": "There was no life outside work",
     "wrong": [
      "The salary was low",
      "The flat was bad",
      "The boss was kind"
     ]
    },
    {
     "q": "What was good about her new job?",
     "ok": "She could live anywhere",
     "wrong": [
      "It paid more",
      "It was abroad",
      "It was easier"
     ]
    }
   ]
  },
  {
   "id": "s_mistake",
   "level": "B2",
   "name": "A useful mistake",
   "text": "A young cook once forgot to take a pan off the heat, and the sauce turned dark brown. He was about to throw it away when the chef stopped him and tasted it. It was slightly bitter but surprisingly rich. Had the cook not been so tired that evening, one of the restaurant's most popular dishes would never have existed. Since then the chef has told every new worker the same thing: taste it before you decide it is ruined.",
   "qs": [
    {
     "q": "What happened to the sauce?",
     "ok": "It was cooked too long",
     "wrong": [
      "It was too salty",
      "It was thrown away",
      "It got cold"
     ]
    },
    {
     "q": "What did the chef do?",
     "ok": "He tasted it",
     "wrong": [
      "He shouted",
      "He threw it away",
      "He fired the cook"
     ]
    },
    {
     "q": "What is the main idea?",
     "ok": "Check before you call it a failure",
     "wrong": [
      "Never cook when tired",
      "Always follow the recipe",
      "Bitter food is bad"
     ]
    }
   ]
  },
  {
   "id": "s_luck",
   "level": "B2",
   "name": "Luck and skill",
   "text": "People often judge a decision by its result. If a risky choice works out, we call it brave; if it doesn't, we call it stupid. Professional players learn to think differently. They ask whether the decision was right given what they knew at the time. A good decision can lose, and a bad one can win, but over thousands of attempts the difference becomes clear. The hard part is staying patient until it does.",
   "qs": [
    {
     "q": "How do people usually judge decisions?",
     "ok": "By the result",
     "wrong": [
      "By the effort",
      "By the cost",
      "By the risk"
     ]
    },
    {
     "q": "What do professionals ask themselves?",
     "ok": "Was it right with the information they had",
     "wrong": [
      "Did they win",
      "Were others happy",
      "Was it fast"
     ]
    },
    {
     "q": "What is said to be hard?",
     "ok": "Being patient",
     "wrong": [
      "Counting",
      "Taking risks",
      "Finding opponents"
     ]
    }
   ]
  },
  {
   "id": "s_silence",
   "level": "B2",
   "name": "The quiet room",
   "text": "A company once built a room so quiet that visitors could hear their own heartbeat. Most people expected to find it relaxing. Instead, many asked to leave within minutes, saying that the silence made them uneasy. One visitor, however, stayed for almost an hour. When he was asked how he had managed it, he said he had simply stopped waiting for something to happen.",
   "qs": [
    {
     "q": "What could visitors hear?",
     "ok": "Their heartbeat",
     "wrong": [
      "Music",
      "Other people",
      "Traffic"
     ]
    },
    {
     "q": "How did most people react?",
     "ok": "They felt uneasy",
     "wrong": [
      "They fell asleep",
      "They relaxed",
      "They got angry"
     ]
    },
    {
     "q": "What helped one man to stay?",
     "ok": "He stopped expecting anything",
     "wrong": [
      "He listened to music",
      "He slept",
      "He was deaf"
     ]
    }
   ]
  },
  {
   "id": "s_sample",
   "level": "B2",
   "name": "Three good weeks",
   "text": "After three winning weeks Artur was sure he had finally understood the game. He moved up to more expensive tournaments, although his coach had advised him to wait. \"You've flipped a coin ten times and got seven heads,\" the coach said. \"That doesn't make you good at flipping coins.\" Two months later Artur was back where he had started. He wasn't playing any worse than before; he had simply never been as good as those three weeks suggested. What changed was that he now counted tournaments in thousands, not in days.",
   "qs": [
    {
     "q": "What did the coach think about the three weeks?",
     "ok": "They proved very little",
     "wrong": [
      "They showed real talent",
      "They were caused by cheating",
      "They were too expensive"
     ]
    },
    {
     "q": "Why did Artur end up where he had started?",
     "ok": "His early results had been partly luck",
     "wrong": [
      "He forgot how to play",
      "His coach left him",
      "He stopped playing"
     ]
    },
    {
     "q": "What did he learn?",
     "ok": "To judge results over a long distance",
     "wrong": [
      "To play only cheap games",
      "To trust his feelings",
      "To flip coins better"
     ]
    }
   ]
  },
  {
   "id": "s_brief",
   "level": "B2",
   "name": "What the client really wanted",
   "text": "A bakery owner asked a developer for an app with forty features. Instead of naming a price, the developer asked to spend a morning in the shop. He noticed that customers kept asking the same thing: whether there was any fresh bread left. He suggested a single page that showed exactly that. The owner was disappointed at first, as it seemed too simple to be worth paying for. Within a month, however, the page was being opened two hundred times a day, and nobody ever mentioned the other thirty-nine features again.",
   "qs": [
    {
     "q": "What did the developer do before naming a price?",
     "ok": "He watched how the shop worked",
     "wrong": [
      "He wrote the whole app",
      "He asked for money",
      "He spoke to other developers"
     ]
    },
    {
     "q": "What did the page show?",
     "ok": "If there was fresh bread",
     "wrong": [
      "The prices of cakes",
      "The way to the shop",
      "Forty different features"
     ]
    },
    {
     "q": "Why was the owner unhappy at first?",
     "ok": "It looked too simple",
     "wrong": [
      "It was too slow",
      "It cost too much",
      "Nobody used it"
     ]
    }
   ]
  },
  {
   "id": "s_suitcase",
   "level": "B2",
   "name": "The second suitcase",
   "text": "When Vera moved abroad, she packed two suitcases: one with clothes and one with things she couldn't imagine living without. The second one was lost on the way. For the first week she called the airline every day. By the end of the month she was calling once a week, and then she stopped. Half a year later the suitcase was found and delivered to her door. She left it in the hall for several days before opening it, because she honestly couldn't remember what was inside.",
   "qs": [
    {
     "q": "What was in the lost suitcase?",
     "ok": "Things she thought she needed",
     "wrong": [
      "Her clothes",
      "Gifts for friends",
      "Documents for work"
     ]
    },
    {
     "q": "How did her behaviour change over time?",
     "ok": "She called less and less",
     "wrong": [
      "She called more often",
      "She wrote angry letters",
      "She went to the airport"
     ]
    },
    {
     "q": "What is the main idea?",
     "ok": "We need less than we think",
     "wrong": [
      "Airlines always lose bags",
      "Moving abroad is dangerous",
      "Clothes are important"
     ]
    }
   ]
  }
 ],
 "free": [
  {
   "id": "f0",
   "level": "A1",
   "en": "Where do you live, and who do you live with?",
   "uk": "Де ти живеш і з ким?",
   "ok": "I live in a small town with my family."
  },
  {
   "id": "f1",
   "level": "A1",
   "en": "What do you usually do in the morning?",
   "uk": "Що ти зазвичай робиш уранці?",
   "ok": "I get up early, drink coffee and start playing."
  },
  {
   "id": "f2",
   "level": "A1",
   "en": "What food do you like?",
   "uk": "Яку їжу ти любиш?",
   "ok": "I like chicken and rice, but I don't like fish."
  },
  {
   "id": "f3",
   "level": "A1",
   "en": "Describe your room.",
   "uk": "Опиши свою кімнату.",
   "ok": "My room is small. There is a table, a bed and a big window."
  },
  {
   "id": "f4",
   "level": "A1",
   "en": "What is your best friend like?",
   "uk": "Який твій найкращий друг?",
   "ok": "My best friend is funny and kind. He always helps me."
  },
  {
   "id": "f5",
   "level": "A1",
   "en": "What do you do on your day off?",
   "uk": "Що ти робиш у вихідний?",
   "ok": "I sleep more, study and play computer games."
  },
  {
   "id": "f6",
   "level": "A2",
   "en": "What did you do yesterday?",
   "uk": "Що ти робив учора?",
   "ok": "Yesterday I played for ten hours, and then I went for a walk."
  },
  {
   "id": "f7",
   "level": "A2",
   "en": "What are you going to do next week?",
   "uk": "Що ти збираєшся робити наступного тижня?",
   "ok": "Next week I'm going to study and see a friend."
  },
  {
   "id": "f8",
   "level": "A2",
   "en": "Tell me about the best trip of your life.",
   "uk": "Розкажи про найкращу подорож у житті.",
   "ok": "I went to the mountains with my friends. It was cold, but we laughed all the time."
  },
  {
   "id": "f9",
   "level": "A2",
   "en": "What was your first job?",
   "uk": "Яка була твоя перша робота?",
   "ok": "I worked in a café. It was hard, but I learned a lot."
  },
  {
   "id": "f10",
   "level": "A2",
   "en": "What do you like more, the sea or the mountains? Why?",
   "uk": "Що ти любиш більше, море чи гори? Чому?",
   "ok": "I like the sea more because it is warmer and calmer there."
  },
  {
   "id": "f11",
   "level": "A2",
   "en": "What do you do when you are tired?",
   "uk": "Що ти робиш, коли втомлений?",
   "ok": "When I'm tired, I turn off my phone and go to bed early."
  },
  {
   "id": "f12",
   "level": "B1",
   "en": "Why did you start playing poker?",
   "uk": "Чому ти почав грати в покер?",
   "ok": "I've always liked games where you have to think, so I decided to try."
  },
  {
   "id": "f13",
   "level": "B1",
   "en": "What have you learned this year?",
   "uk": "Чого ти навчився цього року?",
   "ok": "I've learned to be patient and to accept bad days."
  },
  {
   "id": "f14",
   "level": "B1",
   "en": "Why do you want to live on an island?",
   "uk": "Чому ти хочеш жити на острові?",
   "ok": "I want to live there because I love the sea and need some peace."
  },
  {
   "id": "f15",
   "level": "B1",
   "en": "Tell me about a mistake that taught you something.",
   "uk": "Розкажи про помилку, яка тебе чогось навчила.",
   "ok": "I used to play when I was tired. I lost money, so now I stop earlier."
  },
  {
   "id": "f16",
   "level": "B1",
   "en": "What would make your day perfect?",
   "uk": "Що зробило б твій день ідеальним?",
   "ok": "Good coffee, a long walk and good news would make my day perfect."
  },
  {
   "id": "f17",
   "level": "B1",
   "en": "How do you deal with stress?",
   "uk": "Як ти даєш раду стресу?",
   "ok": "I go for a walk, talk to a friend or play something simple."
  },
  {
   "id": "f18",
   "level": "B1",
   "en": "What advice would you give to a beginner in your field?",
   "uk": "Що б ти порадив новачку у твоїй справі?",
   "ok": "You should study more than you play and never play tired."
  },
  {
   "id": "f19",
   "level": "B2",
   "en": "If you could live anywhere, where would you live and why?",
   "uk": "Якби ти міг жити будь-де, де б ти жив і чому?",
   "ok": "If I could live anywhere, I would choose a small town by the sea, because life there seems calmer."
  },
  {
   "id": "f20",
   "level": "B2",
   "en": "Is success more about luck or effort?",
   "uk": "Успіх — це більше удача чи зусилля?",
   "ok": "I think effort matters more in the long run, although luck decides single days."
  },
  {
   "id": "f21",
   "level": "B2",
   "en": "What would you have done differently five years ago?",
   "uk": "Що б ти зробив інакше п'ять років тому?",
   "ok": "I would have started learning English earlier."
  },
  {
   "id": "f22",
   "level": "B2",
   "en": "Should people work from home? Give both sides.",
   "uk": "Чи варто працювати з дому? Назви обидва боки.",
   "ok": "It saves time, but on the other hand it can be lonely."
  },
  {
   "id": "f23",
   "level": "B2",
   "en": "What is something most people misunderstand about your work?",
   "uk": "Що люди найчастіше неправильно розуміють у твоїй роботі?",
   "ok": "Most people think it's pure luck, whereas in fact it takes a lot of study."
  },
  {
   "id": "f24",
   "level": "B1",
   "en": "What would you pack first if you moved to another country?",
   "uk": "Що б ти спакував насамперед, якби переїжджав до іншої країни?",
   "ok": "I would pack my laptop first, because I need it for work."
  },
  {
   "id": "f25",
   "level": "B1",
   "en": "What do you find most difficult about working from home?",
   "uk": "Що для тебе найважче в роботі з дому?",
   "ok": "The most difficult thing is to stop working in the evening."
  },
  {
   "id": "f26",
   "level": "B1",
   "en": "How do you know that you need a break?",
   "uk": "Як ти розумієш, що тобі потрібна перерва?",
   "ok": "I start making silly mistakes, and small things make me angry."
  },
  {
   "id": "f27",
   "level": "B1",
   "en": "What was the last thing you learned to do by yourself?",
   "uk": "Чого ти останнього разу навчився самостійно?",
   "ok": "I learned to cook a simple soup by watching videos."
  },
  {
   "id": "f28",
   "level": "B1",
   "en": "What would you ask a landlord before renting a house?",
   "uk": "Що б ти запитав у власника, перш ніж винайняти будинок?",
   "ok": "I would ask about the internet, the water and the neighbours."
  },
  {
   "id": "f29",
   "level": "B1",
   "en": "Do you prefer to plan everything or decide on the way? Why?",
   "uk": "Ти любиш усе планувати чи вирішувати на ходу? Чому?",
   "ok": "I prefer to have a simple plan, but I like to change it if I want to."
  },
  {
   "id": "f30",
   "level": "B2",
   "en": "How would you explain to a friend that a good decision can still lose?",
   "uk": "Як би ти пояснив другові, що правильне рішення теж може програти?",
   "ok": "You can do everything right and still be unlucky, so you should judge the decision, not the result."
  },
  {
   "id": "f31",
   "level": "B2",
   "en": "What would you do if a client refused to pay you?",
   "uk": "Що б ти зробив, якби клієнт відмовився тобі платити?",
   "ok": "I would stay polite, remind him of our agreement and stop working until he paid."
  },
  {
   "id": "f32",
   "level": "B2",
   "en": "What are the disadvantages of living on an island that people rarely talk about?",
   "uk": "Які мінуси життя на острові, про які рідко кажуть?",
   "ok": "Everything takes longer, and it can be hard to find a good doctor."
  },
  {
   "id": "f33",
   "level": "B2",
   "en": "How has your attitude to money changed over the years?",
   "uk": "Як із роками змінилося твоє ставлення до грошей?",
   "ok": "I used to think only about how much I earn, whereas now I care more about how long it will last."
  },
  {
   "id": "f34",
   "level": "B2",
   "en": "Would you rather have a stable job or a free schedule? Explain.",
   "uk": "Ти б обрав стабільну роботу чи вільний графік? Поясни.",
   "ok": "I'd rather have a free schedule, even though it means less security."
  },
  {
   "id": "f35",
   "level": "B2",
   "en": "What makes you trust a person you have never met?",
   "uk": "Що змушує тебе довіряти людині, яку ти ніколи не бачив?",
   "ok": "I trust people who keep small promises and admit their mistakes."
  }
 ],
 "test": [
  {
   "kind": "gap",
   "topic": "be",
   "level": "A1",
   "q": "My friends ___ very tired today.",
   "ok": "are",
   "wrong": [
    "is",
    "am",
    "be"
   ],
   "why": "Друзів кілька, а про кількох кажуть are. Is — коли хтось один, am — лише про себе."
  },
  {
   "kind": "gap",
   "topic": "be",
   "level": "A1",
   "q": "___ she at work now?",
   "ok": "Is",
   "wrong": [
    "Does",
    "Are",
    "Do"
   ],
   "why": "«Вона на роботі» англійською — «вона є на роботі»: She is at work. Щоб спитати, це is ставлять на початок."
  },
  {
   "kind": "gap",
   "topic": "present",
   "level": "A1",
   "q": "My father ___ football on Sundays.",
   "ok": "watches",
   "wrong": [
    "watch",
    "watching",
    "is watch"
   ],
   "why": "Тато один, і дивиться він постійно, щонеділі. Коли хтось один робить щось постійно, до дії додають -s або -es."
  },
  {
   "kind": "gap",
   "topic": "present",
   "level": "A1",
   "q": "What time ___ you usually get up?",
   "ok": "do",
   "wrong": [
    "are",
    "does",
    "is"
   ],
   "why": "Питаємо про звичку («о котрій зазвичай встаєш»), тому перед «ти» потрібне слово-помічник do. Does — лише про когось одного."
  },
  {
   "kind": "gap",
   "topic": "articles",
   "level": "A1",
   "q": "I saw ___ interesting film last night.",
   "ok": "an",
   "wrong": [
    "a",
    "any",
    "—"
   ],
   "why": "Про фільм кажемо вперше, це «якийсь фільм», отже a. А перед голосним звуком a стає an, щоб легше вимовити."
  },
  {
   "kind": "gap",
   "topic": "articles",
   "level": "A1",
   "q": "Can you turn off ___ light, please?",
   "ok": "the",
   "wrong": [
    "a",
    "an",
    "—"
   ],
   "why": "Обидва розуміють, яке саме світло: те, що горить у кімнаті. «Те саме» — це the."
  },
  {
   "kind": "gap",
   "topic": "continuous",
   "level": "A2",
   "q": "Be quiet, the baby ___.",
   "ok": "is sleeping",
   "wrong": [
    "sleeps",
    "sleep",
    "sleeping"
   ],
   "why": "Дитина спить просто зараз, тому «тихо». Дія цієї миті — це is і -ing разом: is sleeping."
  },
  {
   "kind": "gap",
   "topic": "continuous",
   "level": "A2",
   "q": "I ___ what you mean.",
   "ok": "understand",
   "wrong": [
    "am understanding",
    "understanding",
    "understands"
   ],
   "why": "Understand — «розуміти». Такі слова, як розуміти, знати, хотіти, кажуть без -ing, навіть якщо це зараз."
  },
  {
   "kind": "gap",
   "topic": "past",
   "level": "A2",
   "q": "We ___ to the sea last summer.",
   "ok": "went",
   "wrong": [
    "go",
    "gone",
    "have gone"
   ],
   "why": "Їздили минулого літа, це вже закінчилось. Минуле від go — went, це слово треба просто запам'ятати."
  },
  {
   "kind": "gap",
   "topic": "past",
   "level": "A2",
   "q": "Why ___ you call me yesterday?",
   "ok": "didn't",
   "wrong": [
    "don't",
    "weren't",
    "haven't"
   ],
   "why": "Ідеться про вчора. У минулому «не» — це didn't, а don't кажуть про зараз або звичку."
  },
  {
   "kind": "gap",
   "topic": "future",
   "level": "A2",
   "q": "Look at those clouds! It ___ rain.",
   "ok": "is going to",
   "wrong": [
    "goes to",
    "will to",
    "is"
   ],
   "why": "Хмари вже видно, тож зараз піде дощ. Коли майбутнє вже «видно», кажуть is going to."
  },
  {
   "kind": "gap",
   "topic": "future",
   "level": "A2",
   "q": "Wait, I ___ you with those bags.",
   "ok": "will help",
   "wrong": [
    "help",
    "helped",
    "am help"
   ],
   "why": "Побачив сумки й вирішив допомогти тут же. Рішення на місці — це will."
  },
  {
   "kind": "gap",
   "topic": "compare",
   "level": "A2",
   "q": "This phone is ___ than my old one.",
   "ok": "better",
   "wrong": [
    "gooder",
    "more good",
    "best"
   ],
   "why": "«Кращий» — better. Це слово-виняток: не «gooder», а good — better — the best."
  },
  {
   "kind": "gap",
   "topic": "compare",
   "level": "A2",
   "q": "It was ___ night of my life.",
   "ok": "the worst",
   "wrong": [
    "the worse",
    "worst",
    "the baddest"
   ],
   "why": "«Найгірша» — the worst. Теж виняток: bad — worse — the worst (погана, гірша, найгірша)."
  },
  {
   "kind": "gap",
   "topic": "prepositions",
   "level": "A2",
   "q": "The meeting is ___ Friday ___ ten.",
   "ok": "on … at",
   "wrong": [
    "in … at",
    "at … on",
    "on … in"
   ],
   "why": "Перед днем тижня — on: on Friday. Перед годиною — at: at ten."
  },
  {
   "kind": "gap",
   "topic": "prepositions",
   "level": "A2",
   "q": "I'm looking ___ my keys. Have you seen them?",
   "ok": "for",
   "wrong": [
    "at",
    "after",
    "on"
   ],
   "why": "Look for — «шукати», це одна фраза. А look at — «дивитися на»."
  },
  {
   "kind": "gap",
   "topic": "perfect",
   "level": "B1",
   "q": "I ___ sushi. I want to try it.",
   "ok": "have never eaten",
   "wrong": [
    "never ate yet",
    "did never eat",
    "am never eating"
   ],
   "why": "«Ніколи в житті не їв»: про досвід за все життя кажуть have і особливу форму дії, тут eaten."
  },
  {
   "kind": "gap",
   "topic": "perfect",
   "level": "B1",
   "q": "She ___ here since March.",
   "ok": "has worked",
   "wrong": [
    "works",
    "is working",
    "worked"
   ],
   "why": "Почала в березні й працює досі. Для «з того часу й дотепер» кажуть has worked. Підказка — слово since, «відтоді»."
  },
  {
   "kind": "gap",
   "topic": "modals",
   "level": "B1",
   "q": "It's Sunday. I ___ go to work today.",
   "ok": "don't have to",
   "wrong": [
    "mustn't",
    "haven't to",
    "shouldn't to"
   ],
   "why": "Don't have to — «не мушу, можна не йти». А mustn't — «не можна, заборонено», це інше."
  },
  {
   "kind": "gap",
   "topic": "modals",
   "level": "B1",
   "q": "You look ill. You ___ see a doctor.",
   "ok": "should",
   "wrong": [
    "should to",
    "ought",
    "would"
   ],
   "why": "Це порада: «тобі варто». Порада — should, і дія після нього йде без to."
  },
  {
   "kind": "gap",
   "topic": "first",
   "level": "B1",
   "q": "If the train ___ late, I'll take a taxi.",
   "ok": "is",
   "wrong": [
    "will be",
    "would be",
    "were"
   ],
   "why": "Після if — «якщо» слово will не ставлять, хоч ідеться про майбутнє. Will стоїть у другій частині: I'll take."
  },
  {
   "kind": "gap",
   "topic": "first",
   "level": "B1",
   "q": "I'll tell you when I ___ something.",
   "ok": "know",
   "wrong": [
    "will know",
    "knew",
    "would know"
   ],
   "why": "Після when — «коли» так само без will: when I know. А will уже є на початку: I'll tell."
  },
  {
   "kind": "gap",
   "topic": "second",
   "level": "B2",
   "q": "If I ___ more free time, I would learn to surf.",
   "ok": "had",
   "wrong": [
    "have",
    "would have",
    "will have"
   ],
   "why": "«Якби я мав більше часу» — але його нема. Для «якби» беруть минулу форму: had."
  },
  {
   "kind": "gap",
   "topic": "second",
   "level": "B2",
   "q": "What would you do if you ___ your passport?",
   "ok": "lost",
   "wrong": [
    "lose",
    "would lose",
    "have lose"
   ],
   "why": "«Що б ти робив, якби загубив паспорт?» Це уява, а після «якби» йде минула форма: lost."
  },
  {
   "kind": "gap",
   "topic": "passive",
   "level": "B2",
   "q": "This bridge ___ in 1902.",
   "ok": "was built",
   "wrong": [
    "built",
    "is built",
    "has built"
   ],
   "why": "Міст не будував сам, його збудували. «Збудували» — was built: «є» в минулому і особлива форма дії."
  },
  {
   "kind": "gap",
   "topic": "passive",
   "level": "B2",
   "q": "Your order ___ tomorrow morning.",
   "ok": "will be delivered",
   "wrong": [
    "will deliver",
    "is deliver",
    "will delivered"
   ],
   "why": "Замовлення не везе себе саме, його привезуть. «Привезуть» — will be delivered."
  },
  {
   "kind": "gap",
   "topic": "gerund",
   "level": "B2",
   "q": "He avoided ___ my question.",
   "ok": "answering",
   "wrong": [
    "to answer",
    "answer",
    "answered"
   ],
   "why": "Після avoid — «уникати» друга дія завжди з -ing: avoided answering. Це треба запам'ятати."
  },
  {
   "kind": "gap",
   "topic": "gerund",
   "level": "B2",
   "q": "I'm really looking forward to ___ you.",
   "ok": "seeing",
   "wrong": [
    "see",
    "saw",
    "be see"
   ],
   "why": "Looking forward to — «дуже чекаю на». Це стала фраза, і дія після неї завжди з -ing: seeing."
  },
  {
   "kind": "hear",
   "level": "A1",
   "ok": "He is thirteen years old.",
   "wrong": [
    "He is thirty years old.",
    "She is thirteen years old.",
    "He was thirteen years old."
   ]
  },
  {
   "kind": "hear",
   "level": "A2",
   "ok": "I didn't want to leave so early.",
   "wrong": [
    "I want to leave so early.",
    "I didn't want to live so early.",
    "I don't want to leave so early."
   ]
  },
  {
   "kind": "hear",
   "level": "B1",
   "ok": "I'd rather stay at home tonight.",
   "wrong": [
    "I'd like to stay at home tonight.",
    "I'd rather stay at home today.",
    "I have to stay at home tonight."
   ]
  },
  {
   "kind": "hear",
   "level": "B2",
   "ok": "He should have told us about it earlier.",
   "wrong": [
    "He should tell us about it earlier.",
    "He shouldn't have told us about it earlier.",
    "He must have told us about it earlier."
   ]
  },
  {
   "kind": "say",
   "level": "A1",
   "ok": "I live in a small town with my family."
  },
  {
   "kind": "say",
   "level": "A2",
   "ok": "Yesterday I woke up early and went for a walk."
  },
  {
   "kind": "say",
   "level": "B1",
   "ok": "I have never been there, but I would like to go."
  },
  {
   "kind": "say",
   "level": "B2",
   "ok": "If I had more time, I would travel around the world."
  }
 ]
};
