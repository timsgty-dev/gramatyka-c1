{
'use strict';
/* ================= основа ================= */
const KEY = 'c1pl.v1';
const EXAM = new Date(2027, 3, 24), EXAM_TXT = '24–25 апреля 2027';
const INT = {1:1, 2:3, 3:7, 4:16, 5:35};
const LETTERS = ['ą','ć','ę','ł','ń','ó','ś','ź','ż'];
const MODS = window.BANK, GRAM = MODS.filter(m => m.n <= 8), LEX = MODS.find(m => m.n === 9);
const ITEMS = {};
MODS.forEach(m => m.items.forEach(it => { ITEMS[it.id] = Object.assign({n: m.n}, it); }));
const CARDS = {};
window.DECKS.forEach(d => d.cards.forEach((c, i) => { CARDS[d.key + i] = {deck: d.key, f: c[0], b: c[1], x: c[2]}; }));
const app = document.getElementById('app');

function blank(){ return {v:2, items:{}, hist:{}, tests:[], days:{}, cards:{}, read:{}, listen:{}, plan:{}, mocks:[], drafts:{}, vdir:'pl', speak:0, rate:1, log:[], notes:{}, lessons:[], rq:{}, blk:{}}; }
function logEv(o){ o.t = Date.now(); S.log.push(o); if (S.log.length > 4000) S.log = S.log.slice(-4000); }
let S = blank();
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(blank(), JSON.parse(raw)); S.v = 2; } catch(e) {}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) {} }
function today(){ const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 60000) / 86400000); }
function bump(){ const t = today(); S.days[t] = (S.days[t] || 0) + 1; }

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s).toLowerCase().replace(/[.,!?;:«»"„”()–—-]/g, ' ').replace(/\s+/g, ' ').trim();
const fold = s => norm(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gapQ = q => esc(q).replace('___', '<span class="gap">&nbsp;?&nbsp;</span>');
const fillQ = (q, a) => esc(q).replace('___', '<span class="gap">' + esc(a) + '</span>');
const modOf = n => MODS.find(m => m.n === n);
const rd = it => (it.o && it.o.find(o => norm(o) === norm(it.a[0]))) || it.a[0];
const pts = n => n === 2 ? 1 : 0.5;
const fmtTime = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const pct = x => Math.round(x * 100) + '%';
const plural = (n, a, b, c) => { const m10 = n % 10, m100 = n % 100; return n + ' ' + (m10 === 1 && m100 !== 11 ? a : m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20) ? b : c); };
const daysLeft = () => Math.max(0, Math.ceil((EXAM - new Date()) / 86400000));
let ticker = null;
function every(fn){ clearInterval(ticker); ticker = setInterval(fn, 1000); fn(); }

/* ================= статистика ================= */
function acc(n){ const h = (S.hist[n] || []).slice(-20); return h.length ? h.reduce((s, x) => s + x, 0) / h.length : null; }
function seen(m){ return m.items.filter(it => S.items[it.id]).length; }
function inBank(id){ const r = S.items[id]; return r && r.b > 0; }
/* Интервалы с учётом экзамена: не дальше, чем за 12 дней до него; за 14 дней — финальный прогон всего банка */
const examDay = () => today() + daysLeft();
const finalRun = () => daysLeft() <= 14 && daysLeft() > 0;
function jit(d){ return Math.max(1, Math.round(d * (0.8 + Math.random() * 0.45))); }
function nextDue(b){ const t = today(), cap = examDay() - 12; return Math.max(t + 1, Math.min(t + jit(INT[b] || 60), cap > t ? cap : t + 1)); }
const reins = (q, i) => Math.random() < .2 ? q.length : Math.min(i + 2 + Math.floor(Math.random() * 5), q.length);
function srsMove(r, ok, force){
  const t = today();
  if (!ok) { r.b = r.b >= 3 ? r.b - 2 : 1; r.d = t + 1; r.cf = 0; return 'back'; }
  if (!(r.b > 0)) return '';
  const ivl = INT[r.b] || 1, since = t - (r.d - ivl);
  if (force || r.d <= t || since * 2 >= ivl) { r.b++; r.cf = 0; if (r.b > 5) { r.b = 0; r.m = 1; delete r.w; return 'done'; } r.d = nextDue(r.b); return 'up'; }
  r.cf = (r.cf || 0) + 1; return 'confirm';
}
function srsNote(r, how){
  if (!r) return '';
  if (how === 'done') return 'Задание выучено: пять шагов пройдено.';
  if (!(r.b > 0)) return '';
  const dd = r.d - today(), when = dd <= 0 ? 'сегодня' : dd === 1 ? 'завтра' : 'через ' + plural(dd, 'день', 'дня', 'дней');
  if (how === 'back') return 'Шаг ' + r.b + ' из 5, вернётся ' + when + '.';
  if (how === 'up') return 'Шаг ' + r.b + ' из 5, следующий повтор ' + when + '.';
  if (how === 'confirm') return 'Засчитано как подтверждение. Шаг ' + r.b + ' из 5 сохранён, повтор ' + when + '.';
  return 'Шаг ' + r.b + ' из 5 · вернётся ' + when;
}
function due(){ const t = today(), fin = finalRun(); return Object.keys(S.items).filter(id => { const r = S.items[id]; return ITEMS[id] && ((r.b > 0 && r.d <= t) || (fin && r.m && !(r.b > 0) && !r.fr)); }); }
function bankCount(n){ return Object.keys(S.items).filter(id => ITEMS[id] && (n == null || ITEMS[id].n === n) && S.items[id].b > 0).length; }
function cardsDue(deck){ const t = today(); return Object.keys(S.cards).filter(id => CARDS[id] && (!deck || CARDS[id].deck === deck) && S.cards[id].b > 0 && S.cards[id].b < 6 && S.cards[id].d <= t); }
function cardsNew(deck){ return Object.keys(CARDS).filter(id => CARDS[id].deck === deck && !S.cards[id]); }
function cardsLearned(deck){ return Object.keys(S.cards).filter(id => CARDS[id] && (!deck || CARDS[id].deck === deck) && S.cards[id].b >= 6).length; }
function gramEstimate(){
  let sum = 0, known = 0;
  GRAM.forEach(m => { const a = acc(m.n); if (a != null && (S.hist[m.n] || []).length >= 5) { sum += a * 5; known++; } });
  return {sum, known};
}
function readEstimate(){
  const ps = Object.values(S.read).map(a => a[0]).filter(Boolean).map(r => r.score / r.max);
  const lx = acc(9); if (lx != null && (S.hist[9] || []).length >= 5) ps.push(lx);
  return ps.length >= 2 ? {v: ps.reduce((s, x) => s + x, 0) / ps.length * 40, n: ps.length} : null;
}
function listenEstimate(){
  const v = Object.values(S.listen).map(a => a[0]);
  return v.length >= 5 ? {v: v.reduce((s, x) => s + x, 0) / v.length * 40, n: v.length} : null;
}
function streak(){ let d = today(), s = 0; if (!S.days[d]) d--; while (S.days[d]) { s++; d--; } return s; }

function record(id, ok, mode, ans){
  const t = today();
  const r = S.items[id] || {b:0, d:0, n:0, c:0};
  r.n++; if (ok) r.c++; r.l = ok ? 1 : 0; r.t = Date.now();
  const n = ITEMS[id].n;
  (S.hist[n] = S.hist[n] || []).push(ok ? 1 : 0);
  if (S.hist[n].length > 60) S.hist[n] = S.hist[n].slice(-60);
  bump();
  let how;
  if (!ok) { how = srsMove(r, false); r.w = String(ans).slice(0, 120); if (r.m) r.fr = 0; }
  else { how = srsMove(r, true, mode === 'review'); if (finalRun() && r.m && !(r.b > 0)) r.fr = 1; }
  S.items[id] = r; record.how = how; logEv({i: id, a: String(ans).slice(0, 120), ok: ok ? 1 : 0, m: mode}); save();
}
function check(it, ans){
  const a = norm(ans);
  if (!a) return {r:'bad'};
  if (it.a.some(x => norm(x) === a)) return {r:'ok'};
  if (it.s) for (const k in it.s) if (norm(k) === a) return {r:'soft', note: it.s[k]};
  if (it.a.some(x => fold(x) === fold(a))) return {r:'diac'};
  return {r:'bad'};
}

/* ================= маршруты ================= */
let sess = null;
const TABS = {home:'home', learn:'learn', review:'review', check:'check', plan:'plan'};
function tabOf(h){
  if (TABS[h]) return h;
  if (/^(m\d|read|listen|vocab|write|speak|gram)/.test(h)) return 'learn';
  if (/^(mocks|progress|report)/.test(h)) return 'check';
  if (/^block-/.test(h)) return 'plan';
  return 'home';
}
function route(){
  clearInterval(ticker); stopSpeech(); stopRec();
  const h = (location.hash || '#home').slice(1);
  const tab = tabOf(h);
  document.querySelectorAll('.tabbar a').forEach(a => a.classList.toggle('on', a.dataset.t === tab));
  updateBadge();
  sess = null;
  const go = {
    home: viewHome, learn: viewLearn, gram: viewGram, review: viewReview, check: viewCheck, plan: viewPlan,
    read: viewRead, listen: viewListen, vocab: viewVocab, write: () => viewWrite('rule'), 'write-tpl': () => viewWrite('tpl'), 'write-pad': () => viewWrite('pad'),
    speak: () => viewSpeak('rule'), 'speak-train': () => viewSpeak('train'), mocks: viewMocks, progress: viewProgress, report: () => viewReport(0)
  };
  let m;
  if (go[h]) go[h]();
  else if ((m = /^m([1-9])(?:-(rule|train))?$/.exec(h))) viewModule(+m[1], m[2] || 'rule');
  else if ((m = /^read-(r\d+)$/.exec(h))) viewText(m[1]);
  else if ((m = /^block-(\d+)$/.exec(h))) viewBlock(+m[1]);
  else if ((m = /^lesson-([1-9])$/.exec(h))) startLesson(+m[1]);
  else if ((m = /^vocab-(\w+)$/.exec(h))) viewDeck(m[1]);
  else viewHome();
  document.getElementById('daysTop').style.visibility = app.querySelector('.hero') ? 'hidden' : '';
  window.scrollTo(0, 0);
}
function updateBadge(){
  const d = due().length + cardsDue().length + rqDue().length, el = document.getElementById('revBadge');
  el.textContent = d ? d : ''; el.hidden = !d;
  document.getElementById('daysTop').textContent = plural(daysLeft(), 'день', 'дня', 'дней') + ' до экзамена';
}
function back(href, label){ return '<p class="crumb"><a href="' + href + '">← ' + esc(label) + '</a></p>'; }
function meterHTML(val, max, thr){
  const cls = val >= thr ? 'pass' : 'fail';
  return '<div class="meter ' + cls + '"><i style="width:' + Math.min(100, val / max * 100) + '%"></i><b style="left:' + (thr / max * 100) + '%"></b></div>';
}

/* ================= план ================= */
const P = s => { const [a, b, c] = s.split('-').map(Number); return new Date(a, b - 1, c); };
const MON = ['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек'];
const fmtD = d => d.getDate() + ' ' + MON[d.getMonth()];
const addD = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
function curWeek(){ const n = new Date(); const t = new Date(n.getFullYear(), n.getMonth(), n.getDate()); let i = 0; window.PLAN.forEach((w, j) => { if (P(w.d) <= t) i = j; }); return i; }
/* Неделя = теория с Claude (1 ч) → блок заданий (2 ч: 1,5 ч тема + 30 мин повтор) → разбор с Claude (30 мин) */
const WEEK = [
  {k:'diag'}, {n:8, f:['d-ksiaze','d-pryj','d-tydz','d-reka','d-oko','d-um','d-loc','d-kon','d-genpl','d-insa']}, {n:8, f:['d-pron','d-vir','d-ktory','d-kolw','d-neg']},
  {n:1, f:['n-gen','n-ins','n-dat','n-loc','n-5plus','n-date','n-ord']}, {n:1, f:['n-col','n-agr234','n-polt','n-mo','n-oba']},
  {n:3}, {k:'mock'}, {n:4}, {n:6, f:['i-acy','i-pass']}, {n:6, f:['i-wszy','i-ac']},
  {n:7, f:['a-perf','a-impf','a-phase']}, {k:'mock'}, {n:7, f:['a-no','a-imper','a-fut','a-zost']}, {n:5},
  {n:2, f:['t-dat','t-gen','t-ins','t-acc','t-loc']}, {n:2, f:['t-ngen','t-gen']}, {k:'weak'}, {k:'weak'}, {k:'mock'}, {k:'final'}
];
const STEPK = ['T', 'B', 'R'];
const STEPN = {T: 'Теория с Claude · 1 час', B: 'Задания · 2 часа', R: 'Разбор с Claude · 30 минут'};
function weekSteps(i){
  const w = window.PLAN[i], W = WEEK[i] || {}, m = W.n ? modOf(W.n) : null;
  const T = W.k === 'mock' ? {t: w.s[0] ? w.s[0][0] : 'Пробный экзамен', o: 'Официальный вариант целиком, по времени. Баллы впиши в «Мои пробные».', href: (w.s[0] && w.s[0][3]) || 'https://certyfikatpolski.pl/'}
    : W.k === 'diag' ? {t: 'Как устроен экзамен C1', o: 'Пять частей, порог 24 из 40 в каждой. Разбери с Claude формат и восемь типов грамматики.', claude: 1}
    : W.k === 'final' || W.k === 'weak' ? {t: 'Слабые места', o: 'С Claude пройдись по трём самым слабым типам: приложение само подставит точность, твои правила и последние ошибки.', claude: 1}
    : {t: m.title, o: 'Разбери с Claude: ' + w.p + '. Затем в приложении: правило, диагностика и закрепление ошибок.', href: '#lesson-' + W.n, claude: 1};
  const B = {t: W.n ? 'Блок заданий: ' + m.title : W.k === 'mock' ? 'Работа над ошибками пробного' : W.k === 'diag' ? 'Диагностика всех частей' : W.k === 'weak' ? 'Прогон по слабым местам' : 'Финальный прогон', o: W.n ? '1,5 часа по теме недели и 30 минут на повтор прошлых тем.' : W.k === 'diag' ? 'Пробный по грамматике, чтение, слушание и экспресс-проверка: стартовая точка.' : W.k === 'mock' ? 'Повтор банка ошибок, баллы пробного и проверка грамматики в приложении.' : 'Банк ошибок, пробный по грамматике и экспресс-проверка.', href: '#block-' + i};
  const Rr = {t: 'Отчёт для Claude', o: 'Скопируй отчёт недели и обсуди с Claude закономерности ошибок. Новые правила впиши в «Мои правила».', href: '#report'};
  return {T, B, R: Rr};
}
function stepDone(i, k){ return !!S.plan[i + '-' + k]; }
function nextSession(){
  const c = curWeek(), W = window.PLAN;
  for (let i = c; i < W.length; i++) for (const k of STEPK) if (!stepDone(i, k)) return [i, k];
  return null;
}
function planDone(){ let n = 0; window.PLAN.forEach((w, i) => STEPK.forEach(k => { if (stepDone(i, k)) n++; })); return [n, window.PLAN.length * 3]; }
function markStep(i, k){ if (i != null && !S.plan[i + '-' + k]) { S.plan[i + '-' + k] = 1; save(); } }
/* ---- запросы для Claude ---- */
const STRICT = 'Проверяй строго, как на экзамене: неверное окончание или пропущенный диакритический знак (ą, ę, ó, ł, ś, ż, ź, ć, ń) считается ошибкой. Но если мой ответ отличается от твоего и тоже правильный, засчитай его.';
const DOUBT = 'Если сомневаешься в форме или норма допускает два варианта, скажи прямо, назови вариант, безопасный для экзамена, и посоветуй проверить его в словаре (sgjp.pl для форм, wsjp.pl для употребления).';
const NOTES_WARN = ' (это мои заметки, в них могут быть ошибки; если правило неверно, скажи)';
const REPORT_TASK = [
  'Найди не больше 3 главных закономерностей в моих ошибках. Закономерность — это минимум 2 похожие ошибки с одной причиной; одиночные ошибки и опечатки просто перечисли одной строкой. Типы ошибок определило приложение, перепроверь их сам. Для каждой закономерности:',
  '1) объясни по-русски, что я делаю не так и почему;',
  '2) дай короткое правило для «Моих правил»: не длиннее 2 строк плюс польский пример. Подпиши, к какой теме его вставить, и не повторяй правила, которые у меня уже есть. Если моё правило неверно, скажи;',
  '3) дай 4 новых задания в формате экзамена на эту ошибку. Ключ сразу не показывай: дождись моих ответов, потом проверь.',
  STRICT,
  DOUBT,
  'Если ошибок мало, скажи, на какую часть экзамена стоит сдвинуть следующую неделю.'
].join('\n');
const promptHead = () => 'Я готовлюсь к государственному экзамену по польскому языку на уровне C1 (' + EXAM_TXT + ', порог 24 из 40 в каждой части).';
/* вторая неделя той же темы: {i, p, past} или null */
function pairWeek(i){
  const n = (WEEK[i] || {}).n; if (!n) return null;
  const j = WEEK.findIndex((x, k) => k !== i && x.n === n);
  return j < 0 ? null : {i: j, p: window.PLAN[j].p, past: j < i};
}
/* три самых слабых типа грамматики: точность по последним 20 ответам, минимум 10 ответов */
function weakTypes(){
  return GRAM.filter(m => (S.hist[m.n] || []).length >= 10).map(m => ({m, a: acc(m.n)})).sort((x, y) => x.a - y.a).slice(0, 3);
}
/* последние неисправленные ошибки по типу */
function openErrors(n, k){
  const last = {}; S.log.forEach(e => { if (e.i && ITEMS[e.i] && ITEMS[e.i].n === n) last[e.i] = e; });
  return Object.values(last).filter(e => !e.ok).sort((x, y) => y.t - x.t).slice(0, k);
}
const itemLine = it => (it.src ? it.src + ' [' + it.w + '] → ' : '') + it.q;
function claudePrompt(i){
  const k = (WEEK[i] || {}).k;
  return k === 'diag' ? introPrompt(i) : WEEK[i] && WEEK[i].n ? topicPrompt(i) : weakPrompt(i);
}
function introPrompt(i){
  return [promptHead() + ' Это неделя ' + (i + 1) + ', начало подготовки.', '',
    'Факты об экзамене (опирайся на них и не добавляй других цифр):',
    '- слушание: 30–40 минут; чтение: 60 минут; грамматика: 60 минут, 8 заданий; письмо: 90 минут; говорение: до 20 минут и около 10 минут подготовки;',
    '- каждая часть даёт 40 баллов, нужно набрать не меньше 24 в каждой. Провал одной части — провал всего экзамена.', '',
    'Восемь типов грамматических заданий:',
    ...GRAM.map(m => m.n + '. ' + m.title + ' (' + m.pl + '): ' + m.fmt), '',
    'Проведи вводное занятие по-русски, примеры на польском:',
    '1. По каждому из 8 типов коротко: что требуется, один пример с решением и главная ловушка для русскоязычных. Не больше 5 строк на тип.',
    '2. Скажи, в каком порядке решать 8 заданий за 60 минут и сколько времени давать каждому.',
    '3. Ответь на мои вопросы.',
    'Правила тем подробно не объясняй: каждая тема будет в свою неделю. Проверочных заданий не давай: диагностику я пройду в приложении.', '',
    DOUBT].join('\n');
}
function topicPrompt(i){
  const w = window.PLAN[i], m = modOf(WEEK[i].n), pr = pairWeek(i), pool = poolOf(i), ex = pool.find(it => WEEK[i].f && it.g === WEEK[i].f[0]) || pool[0], notes = (S.notes[m.n] || '').trim();
  return [promptHead() + ' Сейчас занимаемся только грамматикой, задание ' + m.n + '.', '',
    'Неделя ' + (i + 1) + ': «' + w.t + '».',
    'Тема: ' + m.title + ' (' + m.pl + ').',
    'Разбери на этом занятии все пункты: ' + w.p + '.',
    pr && (pr.past ? 'Уже пройдено на неделе ' + (pr.i + 1) + ', заново не объясняй: ' : 'Пока не разбирай, это будет на неделе ' + (pr.i + 1) + ': ') + pr.p + '.',
    'Формат на экзамене: ' + m.fmt + (m.n === 2 ? '' : ' Чаще всего это связный текст с пропусками.'),
    'Пример, чтобы ты видел тип ответа (само задание не повторяй): ' + itemLine(ex) + ' Ответ: ' + ex.a[0] + '.',
    !!notes && '\nМои правила по этой теме' + NOTES_WARN + ':\n' + notes,
    '', 'Проведи часовое занятие по-русски, примеры на польском:',
    '1. Теория, примерно на 15 минут чтения. По каждому пункту: правило, 1–2 примера, ловушка для русскоязычных. Показывай только те формы, где легко ошибиться, а не полные таблицы. Основы уровня A2–B1 не объясняй.',
    '2. Практика: 10 заданий такого же типа, уровень C1, по одному. Жди моего ответа и не показывай ответ заранее. Задания должны покрыть все пункты' + (pr && pr.past ? ', а последние 2 возьми на повторение уже пройденного' : '') + '.',
    '3. ' + STRICT + ' Ошибку объясни в 1–2 фразах и дай одно новое похожее задание.',
    '4. Итог: какие пункты я усвоил, какие нет. Потом 3–5 правил для заметки «Мои правила»: каждое не длиннее 2 строк плюс польский пример' + (notes ? ', без повтора тех, что уже есть' : '') + '.',
    '', 'Не уходи в другие темы и части экзамена. ' + DOUBT].filter(x => typeof x === 'string').join('\n');
}
function weakPrompt(i){
  const wk = weakTypes(), fin = WEEK[i].k === 'final', L = [];
  L.push(promptHead() + ' Неделя ' + (i + 1) + ': ' + (fin ? 'до экзамена несколько дней, нового не учим, закрепляем слабые места.' : 'запасная, закрепляем слабые места.'), '');
  if (!wk.length) L.push('Данных о слабых типах пока мало. Сначала спроси меня, какие темы грамматики даются хуже всего, и работай с ними.');
  else {
    L.push('Мои самые слабые типы заданий по грамматике (точность по последним ответам в приложении):');
    wk.forEach(({m, a}) => {
      const notes = (S.notes[m.n] || '').trim(), er = openErrors(m.n, 5);
      L.push('', '### ' + m.title + ' (' + m.pl + '): ' + Math.round(a * 100) + '%', 'Формат: ' + m.fmt);
      if (notes) L.push('Мои правила' + NOTES_WARN + ':', notes);
      if (er.length) { L.push('Последние ошибки:'); er.forEach(e => L.push('- ' + itemLine(ITEMS[e.i]) + ' Мой ответ: «' + e.a + '», верно: «' + ITEMS[e.i].a[0] + '».')); }
    });
  }
  L.push('', 'Проведи часовое занятие по-русски:',
    '1. По каждому слабому типу: 3–4 самые важные ловушки, по одной строке. Опирайся на мои правила и ошибки.',
    '2. 15 заданий в формате экзамена только по этим типам, по одному. Жди моего ответа и не показывай ответ заранее.',
    '3. ' + STRICT + ' На каждую ошибку дай одно новое похожее задание.',
    '4. В конце: ' + (fin ? 'шпаргалка на одну страницу для повторения накануне экзамена.' : 'что уже держится, а к чему вернуться на следующей неделе.'),
    '', (fin ? 'Не вводи новые темы. ' : '') + DOUBT);
  return L.join('\n');
}
function essayPrompt(tp, text){
  return [promptHead() + ' Проверь мою письменную работу.',
    'Набор ' + tp.s + ', жанр: ' + tp.g + ', нужный объём: около ' + tp.n + ' слов. Приложение насчитало в моём тексте: ' + words(text) + '. Сам слова не пересчитывай.',
    'Тема: ' + tp.t, '',
    'Оценивай только по этим критериям, всего 40 баллов: выполнение задания 10 (тема, жанр, объём), языковые ресурсы 18 (лексика, разнообразие конструкций), языковая правильность 12 (грамматика, орфография, пунктуация).',
    'По-русски:',
    '1. Балл по каждому критерию с коротким объяснением и сумма. Порог 24.',
    '2. Все ошибки таблицей: фрагмент → исправление → почему. Верные, но непривычные обороты ошибкой не считай.',
    '3. До 5 правил по ошибкам, которые повторяются: каждое не длиннее 2 строк плюс польский пример.',
    '4. 3–5 замен в моём тексте, которые поднимут языковые ресурсы и подходят к этому жанру.',
    'Работу целиком не переписывай. ' + DOUBT, '', 'Мой текст:', text].join('\n');
}
function speakPrompt(k, p){
  return [promptHead() + ' Оцени мой устный ответ по расшифровке.',
    k === 1 ? 'Задание 1, монолог на тему: ' + p : 'Задание 2: пересказать текст своими словами и высказать мнение.\nТекст: ' + p.t + '\nВопрос: ' + p.q, '',
    'Критерии: выполнение задания 10' + (k === 1 ? '' : ' (пересказ 5, мнение 5)') + ', грамматика 8, лексика и стиль 8. Всего 26 баллов. Произношение и беглость по тексту не оценивай.',
    'По-русски:',
    '1. Балл по каждому критерию с коротким объяснением.',
    '2. Ошибки таблицей: фрагмент → исправление → почему. Это устная речь: повторы и незаконченные фразы отметь отдельно, а не как ошибки грамматики.',
    '3. Чего не хватает в структуре: тезис, аргументы с примерами, ' + (k === 1 ? 'другая точка зрения' : 'пересказ своими словами') + ', вывод.',
    '4. 5 готовых фраз, которые улучшили бы именно этот ответ.',
    DOUBT, '', 'Расшифровка (я сверил её с записью):', ''].join('\n');
}

/* ---- блок заданий на 2 часа ---- */
function poolOf(i){
  const W = WEEK[i] || {}, m = modOf(W.n);
  const foc = W.f ? m.items.filter(it => W.f.includes(it.g)) : [];
  return foc.length >= 8 ? foc : m.items;
}
function pickPool(items, k){
  const fresh = shuffle(items.filter(it => !S.items[it.id]).map(it => it.id));
  const w = id => { const r = S.items[id]; return (r.l ? 1 : 3) * (r.b > 0 ? 2 : 1); };
  const rest = items.filter(it => S.items[it.id]).map(it => [it.id, Math.pow(Math.random(), 1 / w(it.id))]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  return shuffle(fresh.slice(0, Math.ceil(k * .6)).concat(rest, fresh.slice(Math.ceil(k * .6))).slice(0, k));
}
function pastMods(i){ const out = []; for (let j = 0; j < i; j++) if (WEEK[j] && WEEK[j].n && !out.includes(WEEK[j].n)) out.push(WEEK[j].n); return out; }
function reviewRound(i, back){
  const d = due();
  if (d.length >= 8) return startReview(d, {back, round: [i, 'rev']});
  const mods = pastMods(i).length ? pastMods(i) : GRAM.map(m => m.n), ids = [];
  for (let k = 0; ids.length < 15 && k < 60; k++) { const m = modOf(mods[k % mods.length]); const c = pickPool(m.items, 3).find(id => !ids.includes(id)); if (c) ids.push(c); }
  startPractice({ids: shuffle(d.concat(ids)).slice(0, 18), title: 'Повтор прошлых тем', back, mode: 'review', round: [i, 'rev']});
}
function blockRounds(i){
  const W = WEEK[i] || {}, back = '#block-' + i;
  if (W.n) {
    const m = modOf(W.n), pool = poolOf(i), two = W.n === 2;
    return [
      {id: 'warm', t: 'Разминка с разбором', sub: (two ? 8 : 12) + ' заданий по теме недели, после каждого объяснение', min: 15, run: () => startPractice({ids: pickPool(pool, two ? 8 : 12), title: 'Разминка: ' + m.title, back, round: [i, 'warm']})},
      {id: 'train', t: 'Тренировка', sub: (two ? 10 : 15) + ' заданий по всей теме', min: 20, run: () => startPractice({ids: pickPool(m.items, two ? 10 : 15), title: 'Тренировка: ' + m.title, back, round: [i, 'train']})},
      {id: 'mini', t: 'Мини-экзамен', sub: 'без подсказок, на время, как на экзамене', min: 15, run: () => startTest({ids: pickPool(m.items, two ? 5 : 10), title: 'Мини-экзамен: ' + m.title, back, n: W.n, limit: 450, round: [i, 'mini']})},
      {id: 'rev', t: 'Повтор прошлых тем', sub: 'банк ошибок и задания из пройденных недель', min: 30, run: () => reviewRound(i, back)},
      {id: 'fix', t: 'Работа над ошибками темы', sub: 'задания, где ты ошибся, и родственные на те же правила', min: 15, run: () => {
        const bad = m.items.filter(it => S.items[it.id] && S.items[it.id].b > 0).map(it => it.id), used = new Set(bad), ids = bad.slice();
        bad.forEach(id => { const sb = sibling(id, used); if (sb) { used.add(sb); ids.push(sb); } });
        startPractice({ids: shuffle(ids.length >= 6 ? ids : ids.concat(pickPool(m.items, 10).filter(id => !used.has(id)))).slice(0, 14), title: 'Работа над ошибками: ' + m.title, back, round: [i, 'fix']});
      }},
      {id: 'final', t: 'Итоговый тест темы', sub: (two ? 8 : 15) + ' заданий без подсказок', min: 20, run: () => startTest({ids: pickPool(m.items, two ? 8 : 15), title: 'Итоговый тест: ' + m.title, back, limit: two ? 900 : 1200, round: [i, 'final']})}
    ];
  }
  const full = r => () => { const ids = []; GRAM.forEach(m => ids.push(...shuffle(m.items.map(x => x.id)).slice(0, m.n === 2 ? 5 : 10))); startTest({ids, title: 'Пробный по грамматике', back, full: true, limit: 3600, round: [i, r]}); };
  const mix = r => () => { const ids = []; GRAM.concat([modOf(9)]).forEach(m => ids.push(...shuffle(m.items.map(x => x.id)).slice(0, 2))); startTest({ids: shuffle(ids), title: 'Экспресс-проверка', back, limit: 900, round: [i, r]}); };
  const link = (id, t, sub, min, href) => ({id, t, sub, min, href});
  if (W.k === 'diag') return [
    {id: 'full', t: 'Пробный по грамматике', sub: 'все 8 типов, 75 заданий, балл из 40', min: 60, run: full('full')},
    link('read', 'Текст на время', 'чтение, 12 минут', 15, '#read'), link('listen', 'Слушание', 'новости и сопоставление', 20, '#listen'),
    {id: 'mix', t: 'Экспресс-проверка', sub: '20 заданий всех типов', min: 15, run: mix('mix')}];
  if (W.k === 'mock') return [
    {id: 'rev', t: 'Повтор банка ошибок', sub: 'всё, что накопилось', min: 30, run: () => reviewRound(i, back)},
    link('score', 'Баллы пробного', 'впиши результаты по 5 частям', 10, '#mocks'),
    {id: 'full', t: 'Пробный по грамматике в приложении', sub: 'сравни с официальным вариантом', min: 60, run: full('full')},
    {id: 'mix', t: 'Экспресс-проверка', sub: '20 заданий всех типов', min: 15, run: mix('mix')}];
  return [
    {id: 'rev', t: 'Банк ошибок', sub: 'всё, что ещё не выучено', min: 30, run: () => reviewRound(i, back)},
    {id: 'full', t: 'Пробный по грамматике', sub: 'все 8 типов, 75 заданий, балл из 40', min: 60, run: full('full')},
    {id: 'mix', t: 'Экспресс-проверка', sub: '20 заданий всех типов', min: 15, run: mix('mix')},
    link('read', 'Текст на время', 'чтение, 12 минут', 15, '#read')];
}
function roundDone(rd){ if (!rd) return; const [i, r] = rd; S.blk[i] = S.blk[i] || {}; S.blk[i][r] = 1; if (blockRounds(i).every(x => S.blk[i][x.id])) S.plan[i + '-B'] = 1; save(); }
function viewBlock(i){
  const w = window.PLAN[i]; if (!w) return viewPlan();
  const R = blockRounds(i), dn = S.blk[i] || {}, left = R.filter(x => !dn[x.id]), tot = R.reduce((a, x) => a + x.min, 0);
  app.innerHTML = back('#plan', 'План') + '<h1>' + esc(weekSteps(i).B.t) + '</h1><p class="sub">Неделя ' + (i + 1) + ' · около ' + (Math.round(tot / 30) / 2).toLocaleString('ru-RU') + ' ч · раундов пройдено ' + (R.length - left.length) + ' из ' + R.length + '. Порядок любой, задания каждый раз новые.</p>' +
    '<div class="progline"><i style="width:' + ((R.length - left.length) / R.length * 100) + '%"></i></div>' +
    '<ol class="rounds">' + R.map((x, k) => '<li class="' + (dn[x.id] ? 'dn' : '') + '">' + (x.href ? '<a class="rnd" data-r="' + x.id + '" href="' + x.href + '">' : '<button class="rnd" data-k="' + k + '">') +
      '<span class="rn">' + (dn[x.id] ? '✓' : k + 1) + '</span><span class="rt"><b>' + esc(x.t) + '</b><span>' + esc(x.sub) + '</span></span><span class="rm">' + x.min + ' мин</span>' + (x.href ? '</a>' : '</button>') + '</li>').join('') + '</ol>' +
    (WEEK[i] && WEEK[i].n ? '<div class="row"><button class="btn ghost wide" id="more">Ещё 10 заданий по теме</button></div>' : '') +
    (left.length ? '' : '<div class="empty"><b>Блок пройден</b>Осталось скопировать отчёт для Claude в конце недели.</div>');
  app.querySelectorAll('button.rnd').forEach(b => b.onclick = () => R[+b.dataset.k].run());
  app.querySelectorAll('a.rnd').forEach(a => a.onclick = () => roundDone([i, a.dataset.r]));
  const mo = document.getElementById('more'); if (mo) mo.onclick = () => startPractice({ids: pickPool(modOf(WEEK[i].n).items, 10), title: 'Ещё 10: ' + modOf(WEEK[i].n).title, back: '#block-' + i});
}

/* ================= Сегодня ================= */
function partRow(name, est, note){
  if (!est) return '<div class="part"><div class="pn">' + name + '</div><div class="pv none">нет данных</div><div class="pnote">' + note + '</div></div>';
  const v = est.v;
  return '<div class="part"><div class="pn">' + name + '</div><div class="pv ' + (v >= 24 ? 'good' : 'bad') + '">' + v.toFixed(0) + '<small>/40</small></div>' + meterHTML(v, 40, 24) + '<div class="pnote">' + note + '</div></div>';
}
const MOTTO = [
 ['Nie od razu Kraków zbudowano.', 'Не сразу Краков строился. Большое делается по шагу в день.'],
 ['Kropla drąży skałę.', 'Капля камень точит. Десять минут каждый день сильнее трёх часов раз в неделю.'],
 ['Cierpliwością i pracą ludzie się bogacą.', 'Терпение и труд всё перетрут.'],
 ['Praktyka czyni mistrza.', 'Практика делает мастера.'],
 ['Kto pyta, nie błądzi.', 'Кто спрашивает, тот не заблудится. Каждая ошибка сегодня — правило завтра.'],
 ['Lepiej późno niż wcale.', 'Лучше поздно, чем никогда. Даже короткая сессия считается.'],
 ['Chcieć to móc.', 'Хотеть — значит мочь.'],
 ['Błąd to też lekcja.', 'Ошибка — это тоже урок. Разбери её и иди дальше.'],
 ['Krok po kroku, dzień po dniu.', 'Шаг за шагом, день за днём.'],
 ['Do odważnych świat należy.', 'Мир принадлежит смелым.'],
 ['Ćwiczenie czyni mistrza, a powtórka utrwala.', 'Упражнение делает мастера, а повторение закрепляет.'],
 ['Gdzie chęć, tam i sposób.', 'Где есть желание, там найдётся и способ.'],
 ['Każdy dzień to nowa szansa.', 'Каждый день — новый шанс.'],
 ['Nic, co cenne, nie przychodzi łatwo.', 'Ничто ценное не даётся легко.']
];
const DOW_RU = ['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'];
const DOW_PL = ['niedziela','poniedziałek','wtorek','środa','czwartek','piątek','sobota'];
const MON_RU = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const ICO = {
  bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', cards:'<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  book:'<path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/>', ear:'<path d="M6 9a6 6 0 1 1 12 0c0 3-3 4-3 7a3 3 0 0 1-6 0"/><path d="M9 9a3 3 0 0 1 6 0"/>',
  pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/>', mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  abc:'<path d="M4 18l4-12 4 12M5.5 14h5M15 6h3a2.5 2.5 0 0 1 0 5h-3zM15 11h3.5a3 3 0 0 1 0 6H15z"/>', flame:'<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-6 2 1 3 3 3 3 1-3 1-5 1-8z"/>',
  check:'<path d="M5 12l5 5 9-10"/>', cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'
};
const ico = (k, c) => '<svg class="ico' + (c ? ' ' + c : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + ICO[k] + '</svg>';
function partTile(name, ic, est, note){
  const v = est ? est.v : null, cls = v == null ? 'none' : v >= 24 ? 'good' : 'bad';
  return '<div class="ptile ' + cls + '"><div class="ph">' + ico(ic) + '<span>' + name + '</span></div>' +
    (v == null ? '<div class="pv none">—</div>' : '<div class="pv">' + v.toFixed(0) + '<small>/40</small></div>') +
    (v == null ? '<div class="pbar"><i style="width:0"></i><b></b></div>' : '<div class="pbar"><i style="width:' + Math.min(100, v / 40 * 100).toFixed(0) + '%"></i><b></b></div>') +
    '<div class="pnote">' + note + '</div></div>';
}
function viewHome(){
  const ns = nextSession(), W = window.PLAN, now = new Date();
  const hr = now.getHours(), hello = hr < 5 ? 'Доброй ночи' : hr < 12 ? 'Доброе утро' : hr < 18 ? 'Добрый день' : 'Добрый вечер';
  const dl = daysLeft(), start = P(W[0].d), total = Math.max(1, Math.ceil((EXAM - start) / 86400000));
  const pct = Math.max(0, Math.min(100, (1 - dl / total) * 100));
  const [pd, pt] = planDone(), st = streak(), ans = S.days[today()] || 0;
  const m = MOTTO[Math.floor(today()) % MOTTO.length];
  const hero = '<section class="hero">' +
    '<div class="hdate">' + ico('cal') + '<span>' + DOW_RU[now.getDay()] + ', ' + now.getDate() + ' ' + MON_RU[now.getMonth()] + '</span><span class="pl">' + DOW_PL[now.getDay()] + '</span></div>' +
    '<h1>' + hello + '!</h1>' +
    '<div class="hcount"><b>' + dl + '</b><span>' + plural(dl, 'день', 'дня', 'дней').replace(/^\d+\s/, '') + '<br>до экзамена C1</span></div>' +
    '<div class="hprog"><i style="width:' + pct.toFixed(1) + '%"></i></div>' +
    '<div class="hchips"><span>' + ico('flame') + (st > 1 ? plural(st, 'день', 'дня', 'дней') + ' подряд' : 'серия начнётся сегодня') + '</span><span>' + ico('check') + (ans ? plural(ans, 'ответ', 'ответа', 'ответов') + ' сегодня' : 'сегодня ещё 0 ответов') + '</span></div>' +
    '</section>';
  const motto = '<section class="motto"><div class="mq">„' + esc(m[0].replace(/\.$/, '')) + '”</div><div class="mt">' + esc(m[1]) + '</div></section>';
  let planCard = '<div class="today"><div class="lab">План выполнен</div><h2>Удачи на экзамене!</h2></div>';
  if (ns) {
    const [i, k] = ns, st = weekSteps(i)[k], ext = st.href && /^http/.test(st.href);
    const bl = k === 'B' ? blockRounds(i) : null, bd = bl ? bl.filter(x => (S.blk[i] || {})[x.id]).length : 0;
    planCard = '<div class="today"><div class="tlab"><span class="tw">Неделя ' + (i + 1) + '</span><span>' + esc(W[i].t) + ' · ' + STEPN[k] + '</span></div>' +
      '<h2>' + esc(st.t) + '</h2><p>' + esc(st.o) + (bl ? ' Пройдено раундов: ' + bd + ' из ' + bl.length + '.' : '') + '</p>' +
      '<div class="steps3">' + STEPK.map(x => '<span class="' + (stepDone(i, x) ? 'dn' : x === k ? 'cur' : '') + '">' + (stepDone(i, x) ? '✓ ' : '') + {T: 'Теория', B: 'Задания', R: 'Разбор'}[x] + '</span>').join('') + '</div>' +
      '<div class="row">' + (st.claude ? '<button class="btn light" id="cp">Запрос для Claude</button>' : '') + (st.href ? '<a class="btn ' + (st.claude ? 'ghostw' : 'light') + '" href="' + st.href + '"' + (ext ? ' target="_blank" rel="noopener">Открыть PDF ↗' : '>' + (k === 'T' ? 'Урок в приложении' : k === 'B' ? (bd ? 'Продолжить' : 'Начать') : 'Открыть отчёт')) + '</a>' : '') + '<button class="btn ghostw" id="mark">Готово</button></div></div>';
  }
  const dg = due().length + rqDue().length, dc = cardsDue().length;
  const g = gramEstimate(), mk = S.mocks[S.mocks.length - 1];
  const gEst = g.known === 8 ? {v: g.sum} : null;
  const sec = (t, sub) => '<div class="shead"><h2>' + t + '</h2>' + (sub ? '<span>' + sub + '</span>' : '') + '</div>';
  app.innerHTML = hero + motto +
    sec('Сегодня по плану') + planCard + ([0, 5, 6].includes(now.getDay()) && S.reportWeek !== weekKey(0) ? reportCard() : '') +
    ((dg || dc) ? '<a class="cta" href="#review"><b>Повторить: ' + (dg ? plural(dg, 'ошибка', 'ошибки', 'ошибок') : '') + (dg && dc ? ' и ' : '') + (dc ? plural(dc, 'слово', 'слова', 'слов') : '') + '</b><span>Интервальное повторение. Займёт ' + Math.max(2, Math.round((dg * 30 + dc * 8) / 60)) + ' мин.</span></a>' : '') +
    sec('Быстрая сессия', '5–15 минут') + '<div class="quick">' +
    '<button class="qbtn q-red" id="q1">' + ico('bolt') + '<b>10 заданий</b><span>грамматика, слабые темы</span></button>' +
    '<a class="qbtn q-blue" href="#vocab">' + ico('cards') + '<b>Слова</b><span>карточки C1</span></a>' +
    '<button class="qbtn q-green" id="q3">' + ico('book') + '<b>Текст на время</b><span>чтение, 12 мин</span></button>' +
    '<a class="qbtn q-amber" href="#listen">' + ico('ear') + '<b>Слушание</b><span>на слух</span></a></div>' +
    sec('Готовность по частям', 'порог 24 · цель 30+') + '<div class="ptiles">' +
    partTile('Слушание', 'ear', listenEstimate(), 'нужно 5+ ответов') +
    partTile('Чтение', 'book', readEstimate(), 'нужно 2+ результата') +
    partTile('Грамматика', 'abc', gEst, gEst ? 'прогноз по 8 типам' : 'проверено ' + g.known + ' из 8 типов') +
    partTile('Письмо', 'pen', mk && mk.w != null ? {v: mk.w} : null, 'из пробного экзамена') +
    partTile('Говорение', 'mic', mk && mk.s != null ? {v: mk.s} : null, 'из пробного экзамена') +
    '<a class="ptile add" href="#mocks"><b>+</b><span>Вписать баллы пробного</span></a>' +
    '</div>';
  const mark = document.getElementById('mark');
  if (mark) mark.onclick = () => { S.plan[ns[0] + '-' + ns[1]] = 1; save(); viewHome(); };
  const cp = document.getElementById('cp'); if (cp) cp.onclick = () => copyTxt(claudePrompt(ns[0]), cp);
  document.getElementById('q1').onclick = () => startPractice(pickWeak());
  document.getElementById('q3').onclick = () => { const t = pickText(); location.hash = '#read-' + t.id; };
}
function pickWeak(){
  const order = GRAM.slice().sort((x, y) => (acc(x.n) ?? -1) - (acc(y.n) ?? -1));
  const ids = [];
  for (let i = 0; ids.length < 10 && i < 60; i++) {
    const cand = pickFrom(order[i % 4], 12).filter(id => !ids.includes(id));
    if (cand.length) ids.push(cand[0]);
  }
  return {ids, title: 'Быстрая тренировка', back: '#home'};
}
function pickText(){
  const T = window.TEXTS;
  const fresh = T.filter(t => !S.read[t.id]);
  if (fresh.length) return fresh[0];
  return T.slice().sort((a, b) => S.read[a.id].slice(-1)[0].at - S.read[b.id].slice(-1)[0].at)[0];
}

/* ================= Учить ================= */
function viewLearn(){
  const decks = window.DECKS.reduce((a, d) => a + d.cards.length, 0), gTot = GRAM.reduce((a, m) => a + m.items.length, 0);
  const lq = window.LISTEN.length + 2;
  const blk = (h, ic, cls, t, sub) => '<a class="lblk ' + cls + (S.lastPart === h ? ' last' : '') + '" href="#' + h + '" data-p="' + h + '">' + ico(ic) + '<b>' + t + '</b><span class="ls">' + sub + '</span>' + (S.lastPart === h ? '<span class="lnow">недавно</span>' : '') + '</a>';
  app.innerHTML = '<h1>Учить</h1><p class="sub">Выбери часть экзамена. Внутри сначала правило, потом задания с разбором.</p><div class="lgrid">' +
    blk('gram', 'abc', 'q-red', 'Грамматика', '8 типов · ' + gTot + ' заданий') +
    blk('read', 'book', 'q-green', 'Чтение', window.TEXTS.length + ' текстов и слово в контексте') +
    blk('listen', 'ear', 'q-amber', 'Слушание', plural(lq, 'запись', 'записи', 'записей') + ': новости, интервью, ответы') +
    blk('write', 'pen', 'q-blue', 'Письмо', 'эссе, короткие тексты, черновик') +
    blk('speak', 'mic', 'q-violet', 'Говорение', 'два монолога с таймером') +
    blk('vocab', 'cards', 'q-teal', 'Слова', plural(decks, 'карточка', 'карточки', 'карточек') + ' C1') +
    '</div>';
  app.querySelectorAll('.lblk').forEach(a => a.addEventListener('click', () => { S.lastPart = a.dataset.p; save(); }));
}
function viewGram(){
  const gm = m => { const a = acc(m.n); return '<a class="mod" href="#m' + m.n + '"><span class="n">' + m.n + '</span><span><span class="t">' + esc(m.title) + '</span><div class="p">' + esc(m.pl) + ' · ' + seen(m) + '/' + m.items.length + '</div><div class="mini"><i style="width:' + (a == null ? 0 : a * 100) + '%"></i><b></b></div></span><span class="pct ' + (a == null ? '' : a >= .6 ? 'good' : 'bad') + '">' + (a == null ? '—' : pct(a)) + '</span></a>'; };
  app.innerHTML = back('#learn', 'Учить') + '<h1>Грамматика</h1><p class="sub">8 типов заданий, как на экзамене. 60 минут, 40 баллов, порог 24.</p><div class="mods">' + GRAM.map(gm).join('') + '</div>' +
    '<div class="row"><a class="btn ghost wide" href="#check">Пробный по всей грамматике</a></div>';
}

/* ================= модуль заданий ================= */
function viewModule(n, tab){
  const m = modOf(n), a = acc(n), isLex = n === 9;
  app.innerHTML = back(isLex ? '#read' : '#gram', isLex ? 'Чтение' : 'Грамматика') +
    '<h1>' + (isLex ? '' : n + '. ') + esc(m.title) + '</h1><p class="sub">' + esc(m.pl) + '</p>' +
    (isLex ? '' : '<button class="lessonbtn" id="lesson"><b>Занятие по теме</b><span>теория → диагностика → разбор → закрепление → тест</span></button>') +
    '<div class="tabs"><button data-t="rule" class="' + (tab === 'rule' ? 'on' : '') + '">Правило</button><button data-t="train" class="' + (tab === 'train' ? 'on' : '') + '">Задания</button></div><div id="tab"></div>';
  app.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { history.replaceState(null, '', '#m' + n + '-' + b.dataset.t); route(); });
  const box = document.getElementById('tab');
  const lb = document.getElementById('lesson'); if (lb) lb.onclick = () => startLesson(n);
  if (tab === 'rule') {
    box.innerHTML = notesHTML(n) + '<div class="fmt"><b>На экзамене:</b> ' + esc(m.fmt + (m.here ? ' ' + m.here : '')) + '</div><div class="rule">' + m.rule + '</div>' + notesEditor(n) + '<div class="row"><button class="btn red wide" id="go">К заданиям</button></div>';
    bindNotes(n);
    document.getElementById('go').onclick = () => { history.replaceState(null, '', '#m' + n + '-train'); route(); };
    return;
  }
  const un = m.items.length - seen(m), bk = bankCount(n), max = n === 2 ? 5 : 10;
  const tests = S.tests.filter(t => t.n === n).slice(-3).reverse();
  box.innerHTML = '<div class="mods">' +
    '<button class="btn wide" id="pr">Тренировка: 10 заданий с разбором</button>' +
    '<button class="btn ghost wide" id="ts">Мини-экзамен: ' + max + ' заданий = 5 баллов, без подсказок</button>' +
    (bk ? '<button class="btn ghost wide" id="bk">Только мои ошибки: ' + bk + '</button>' : '') + '</div>' +
    '<p class="note">Новых заданий: ' + un + ' из ' + m.items.length + '. Сначала новые, потом те, где были ошибки. Ошибки возвращаются через 1, 3, 7, 16 и 35 дней.</p>' +
    (tests.length ? '<h2>Последние мини-экзамены</h2><ul class="res">' + tests.map(t => '<li>' + new Date(t.at).toLocaleDateString('ru-RU') + ': <b class="' + (t.score >= 3 ? 'good' : 'bad') + '">' + t.score + ' / 5</b> за ' + fmtTime(t.sec) + '</li>').join('') + '</ul>' : '');
  const backH = '#m' + n + '-train';
  document.getElementById('pr').onclick = () => startPractice({ids: pickFrom(m, 10), title: m.title, back: backH});
  document.getElementById('ts').onclick = () => startTest({ids: shuffle(m.items.map(it => it.id)).slice(0, max), title: 'Мини-экзамен: ' + m.title, back: backH, n, limit: 450});
  const b = document.getElementById('bk');
  if (b) b.onclick = () => startPractice({ids: m.items.filter(it => inBank(it.id)).map(it => it.id).slice(0, 15), title: 'Ошибки: ' + m.title, back: backH, mode: 'review'});
}
function pickFrom(m, k){
  const fresh = shuffle(m.items.filter(it => !S.items[it.id]).map(it => it.id));
  const w = id => { const r = S.items[id]; return (r.l ? 1 : 3) * (r.b > 0 ? 2 : 1); };
  const rest = m.items.filter(it => S.items[it.id]).map(it => [it.id, Math.pow(Math.random(), 1 / w(it.id))]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  const out = fresh.slice(0, Math.ceil(k * .7)).concat(rest.slice(0, k)); fresh.slice(Math.ceil(k * .7)).forEach(id => out.push(id));
  return shuffle(out.slice(0, k));
}

/* ================= сессия заданий ================= */
function startPractice(o){
  if (!o.ids.length) return;
  sess = {kind:'practice', mode: o.mode || 'practice', title: o.title, back: o.back || '#home', q: o.ids.map(id => ({id, re:false})), i:0, right:0, total:o.ids.length, log:[], lessonN: o.lessonN, round: o.round};
  showItem();
}
function startTest(o){
  sess = {kind:'test', mode:'test', title:o.title, back:o.back, n:o.n, full:o.full, limit:o.limit, lesson:o.lesson, round:o.round, tag:o.tag, q:o.ids.map(id => ({id})), i:0, ans:[], start:Date.now()};
  /* Задание 5, как на экзамене: общий банк выражений, каждое один раз, 2 лишних */
  const c5 = o.ids.filter(id => ITEMS[id].n === 5);
  if (c5.length >= 2) {
    const ans = c5.map(id => rd(ITEMS[id]));
    const extra = shuffle(modOf(5).items.map(rd).filter(x => !ans.includes(x))).slice(0, 2);
    sess.bank5 = ans.concat(extra).sort((a, b) => a.localeCompare(b, 'pl'));
  }
  showItem();
}
function showItem(){
  const s = sess, cur = s.q[s.i], it = ITEMS[cur.id], m = modOf(it.n);
  const pos = s.i + 1, tot = s.q.length;
  let body = (s.lesson ? '<div class="steptag">Шаг 2. Диагностика: без подсказок, как на экзамене</div>' : s.lessonN ? '<div class="steptag">Шаг 4. Закрепление: задания на твои ошибки</div>' : '') + '<div class="tag">' + (it.n === 9 ? 'Чтение 5' : it.n) + '. ' + esc(m.pl) + (cur.re ? ' · ещё раз, чтобы закрепить' : '') + (cur.for ? ' · родственное задание к ошибке' : s.mode === 'review' && S.items[it.id] && S.items[it.id].b > 0 ? ' · шаг ' + S.items[it.id].b + ' из 5' : s.mode === 'review' && S.items[it.id] && S.items[it.id].m ? ' · финальный прогон' : '') + '</div>';
  if (it.src) body += '<div class="src">' + esc(it.src) + '</div><div class="word">' + esc(it.w) + '</div>';
  body += '<div class="q">' + gapQ(it.q) + '</div>';
  if (s.bank5 && it.n === 5) {
    const used = s.q.slice(0, s.i).map((x, k) => ITEMS[x.id].n === 5 ? norm(s.ans[k]) : null).filter(Boolean);
    body += '<p class="note">Банк из ' + s.bank5.length + ' выражений на все пропуски этого типа: каждое используется один раз, 2 лишних. Использованные приглушены.</p><div class="opts bank">' + s.bank5.map(o => '<button class="opt' + (used.includes(norm(o)) ? ' used' : '') + '" data-v="' + esc(o) + '">' + esc(o) + '</button>').join('') + '</div>';
  }
  else if (it.o) body += '<div class="opts">' + shuffle(it.o.map((o, i) => i)).map(i => '<button class="opt" data-i="' + i + '">' + esc(it.o[i]) + '</button>').join('') + '</div>';
  else body += '<input class="ans" id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Ответ">' +
    '<div class="keys">' + LETTERS.map(l => '<button class="key" type="button" tabindex="-1">' + l + '</button>').join('') + '</div>';
  const timer = s.kind === 'test' ? ' · <span id="clock"></span>' : '';
  app.innerHTML = '<div class="bar"><a href="' + s.back + '" aria-label="Выйти" id="quit">✕</a><div class="track"><i style="width:' + ((pos - 1) / tot * 100) + '%"></i></div><span>' + pos + '/' + tot + timer + '</span></div>' +
    '<div class="card">' + body + '<div id="fb"></div><div class="actions" id="act">' + (s.kind === 'test' ? '<button class="btn ghost" id="skip">Пропустить</button>' : '') + '<button class="btn red" id="chk">' + (s.kind === 'test' ? 'Дальше' : 'Проверить') + '</button></div></div>';
  const quit = document.getElementById('quit');
  quit.onclick = e => { if ((s.kind === 'test' && s.i > 0) || (s.kind === 'practice' && s.log.length && s.i < s.q.length - 1)) { if (!quit.dataset.sure) { e.preventDefault(); quit.dataset.sure = 1; quit.textContent = 'Выйти? Ответы теста не сохранятся'; quit.classList.add('sure'); setTimeout(() => { if (quit.isConnected) { delete quit.dataset.sure; quit.textContent = '✕'; quit.classList.remove('sure'); } }, 3500); } } };
  const skip = document.getElementById('skip');
  if (skip) skip.onclick = () => { s.ans.push(''); s.i++; return s.i < s.q.length ? showItem() : finishTest(); };
  const inp = document.getElementById('ans');
  let choice = null;
  if (inp) {
    app.querySelectorAll('.key').forEach(k => {
      k.addEventListener('pointerdown', e => e.preventDefault());
      k.onclick = () => { const st = inp.selectionStart ?? inp.value.length, en = inp.selectionEnd ?? st; inp.value = inp.value.slice(0, st) + k.textContent + inp.value.slice(en); inp.focus(); inp.setSelectionRange(st + 1, st + 1); };
    });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); const c = document.getElementById('chk'); if (c) c.click(); else if (document.getElementById('next')) next(); } });
    setTimeout(() => inp.focus(), 50);
  } else app.querySelectorAll('.opt').forEach(b => b.onclick = () => { app.querySelectorAll('.opt').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); choice = b.dataset.v != null ? b.dataset.v : it.o[+b.dataset.i]; if (s.kind !== 'test') document.getElementById('chk').click(); });
  if (s.kind === 'test') every(() => {
    const el = document.getElementById('clock'); if (!el) return;
    const sec = (Date.now() - s.start) / 1000;
    el.textContent = fmtTime(sec) + ' / ' + fmtTime(s.limit);
    el.className = sec > s.limit ? 'bad' : '';
  });
  document.getElementById('chk').onclick = () => {
    const ans = inp ? inp.value : (choice || '');
    if (!ans.trim()) { (inp || app.querySelector('.opt')).focus(); return; }
    if (s.kind === 'test') { s.ans.push(ans); s.i++; return s.i < s.q.length ? showItem() : finishTest(); }
    answer(it, cur, ans);
  };
}
function answer(it, cur, ans){
  const s = sess, res = check(it, ans), ok = res.r === 'ok' || res.r === 'soft';
  let step = '';
  if (!cur.re) {
    const pb = S.items[it.id] && S.items[it.id].b, snap = x => x ? {b: x.b, d: x.d, cf: x.cf, w: x.w} : null;
    s.snap = {prev: snap(S.items[it.id]), forId: cur.for, prevFor: cur.for ? snap(S.items[cur.for]) : null};
    record(it.id, ok, cur.for ? 'practice' : s.mode, ans); s.log.push({id: it.id, ok, ans}); if (ok) s.right++;
    if (cur.for) {
      const r = S.items[cur.for], how = srsMove(r, ok, true); save();
      step = ok ? 'Родственное задание решено, значит правило понято. Исходная ошибка: ' + srsNote(r, how).toLowerCase() : 'Правило ещё не закрепилось. Исходная ошибка: ' + srsNote(r, how).toLowerCase();
    } else if (pb > 0 || !ok) step = srsNote(S.items[it.id], record.how);
  }
  if (!ok && !cur.re) s.q.splice(reins(s.q, s.i + 1), 0, {id: it.id, re: true});
  lockInputs(it, ans, ok);
  const right = rd(it), fb = document.getElementById('fb');
  let html;
  const stp = step ? '<p class="note">' + esc(step) + '</p>' : '';
  if (res.r === 'ok') html = '<div class="fb ok"><h3>Верно</h3><p>' + esc(it.e) + '</p>' + stp + '</div>';
  else if (res.r === 'soft') html = '<div class="fb warn"><h3>Засчитано с оговоркой</h3><p>' + esc(res.note) + '</p><p>Лучший ответ: <span class="right">' + esc(right) + '</span></p><p>' + esc(it.e) + '</p>' + stp + '</div>';
  else html = '<div class="fb no"><h3>' + (res.r === 'diac' ? 'Ошибка в польских буквах' : 'Неверно') + '</h3>' +
    '<p><span class="yours">' + esc(ans) + '</span></p><p>Правильно: <span class="right">' + esc(right) + '</span></p>' +
    (it.a.length > 1 ? '<p class="note">Тоже верно: ' + it.a.slice(1).map(esc).join('; ') + '</p>' : '') +
    (res.r === 'diac' ? '<p>На экзамене за это снимают балл: ą, ę, ó, ł и др. — часть слова.</p>' : '') +
    '<p>' + esc(it.e) + '</p>' + (S.notes[it.n] ? '<details class="mn2"><summary>Мои правила</summary><p>' + esc(S.notes[it.n]).replace(/\n/g, '<br>') + '</p></details>' : '') + (cur.re ? '' : '<p class="note">В банке ошибок. ' + esc(step) + ' В этой тренировке повторится через пару заданий.</p>') + '</div>';
  fb.innerHTML = html + (it.src ? '' : '<p class="q full">' + fillQ(it.q, right) + '</p>');
  const act = document.getElementById('act');
  act.innerHTML = (!ok && it.n === 2 && !cur.re ? '<button class="btn ghost" id="mine">Мой вариант тоже верен</button>' : '') + '<button class="btn" id="next">Дальше</button>';
  const nx = document.getElementById('next'); nx.onclick = next; nx.focus({preventScroll: true});
  fb.scrollIntoView({behavior: 'smooth', block: 'nearest'});
  const mine = document.getElementById('mine');
  if (mine) mine.onclick = () => { overrule(it.id, s); mine.remove(); fb.insertAdjacentHTML('afterbegin', '<p class="note">Засчитано. Сверь с образцом: смысл и падежи должны совпадать.</p>'); };
}
function overrule(id, s){
  const r = S.items[id], h = S.hist[ITEMS[id].n], sn = s.snap || {};
  h[h.length - 1] = 1; r.c++; r.l = 1;
  const restore = (x, p) => { x.b = p.b; x.d = p.d; x.cf = p.cf; if (p.w == null) delete x.w; else x.w = p.w; };
  if (!sn.prev || !(sn.prev.b > 0)) { if (!r.m || !sn.prev) { r.b = 0; delete r.w; } else restore(r, sn.prev); }
  else { restore(r, sn.prev); srsMove(r, true, s.mode === 'review'); }
  if (sn.forId && sn.prevFor) { const o = S.items[sn.forId]; restore(o, sn.prevFor); srsMove(o, true, true); }
  for (let k = S.log.length - 1; k >= 0; k--) if (S.log[k].i === id) { S.log[k].ok = 1; S.log[k].self = 1; break; }
  save(); s.right++; s.log[s.log.length - 1].ok = true;
  const j = s.q.findIndex((x, k) => k > s.i && x.id === id && x.re); if (j > -1) s.q.splice(j, 1);
}
function lockInputs(it, ans, ok){
  const inp = document.getElementById('ans');
  if (inp) { inp.readOnly = true; inp.style.borderColor = ok ? 'var(--ok)' : 'var(--red)'; app.querySelectorAll('.key').forEach(k => k.disabled = true); }
  app.querySelectorAll('.opt').forEach(b => { b.disabled = true; const v = it.o[+b.dataset.i]; if (norm(v) === norm(it.a[0])) b.classList.add('right'); else if (v === ans) b.classList.add('wrong'); });
}
function next(){ sess.i++; if (sess.i < sess.q.length) return showItem(); finishPractice(); }
document.addEventListener('keydown', e => { if (e.key === 'Enter' && sess && sess.kind !== 'rq' && document.getElementById('next') && document.activeElement?.id !== 'next') { e.preventDefault(); next(); } });
function finishPractice(){
  const s = sess, wrong = s.log.filter(x => !x.ok);
  if (s.lessonN) return lessonDone(s);
  roundDone(s.round);
  app.innerHTML = '<h1>' + s.right + ' из ' + s.total + '</h1><p class="sub">' + esc(s.title) + ' · ' + (s.total ? pct(s.right / s.total) : '0%') + ' с первой попытки</p>' +
    meterHTML(s.right, s.total || 1, (s.total || 1) * 0.6) +
    (wrong.length ? '<h2>Что разобрать</h2><ul class="res">' + wrong.map(x => { const it = ITEMS[x.id]; return '<li><div class="q">' + fillQ(it.q, rd(it)) + '</div><div class="note">Твой ответ: <span class="bad">' + esc(x.ans) + '</span> · ' + esc(it.e) + '</div></li>'; }).join('') + '</ul><p class="note">Эти задания вернутся завтра в «Повторе».</p>' : '<p>Без единой ошибки.</p>') +
    '<div class="row"><a class="btn wide" href="' + s.back + '">Готово</a></div>';
  updateBadge();
}
function finishTest(){
  clearInterval(ticker);
  const s = sess, sec = Math.floor((Date.now() - s.start) / 1000), by = {};
  let score = 0, max = 0;
  const rows = s.q.map((x, k) => {
    const it = ITEMS[x.id], ans = s.ans[k], res = check(it, ans), ok = res.r === 'ok' || res.r === 'soft';
    const p = pts(it.n); max += p; if (ok) score += p;
    by[it.n] = by[it.n] || [0, 0]; by[it.n][1] += p; if (ok) by[it.n][0] += p;
    record(it.id, ok, 'test', ans);
    return '<li data-k="' + k + '"><b class="' + (ok ? 'good' : 'bad') + '">' + (ok ? '✓' : '✗') + '</b> ' + (it.src ? '<span class="note">' + esc(it.src) + ' (' + esc(it.w) + ')</span><br>' : '') +
      '<span class="q">' + fillQ(it.q, rd(it)) + '</span>' + (ok ? '' : '<div class="note">Твой ответ: <span class="bad">' + esc(ans) + '</span>' + (res.r === 'diac' ? ' (польские буквы)' : '') + ' · ' + esc(it.e) + (it.n === 2 && ans ? '<br><button class="link ovr" data-k="' + k + '">Мой вариант тоже верен</button>' : '') + '</div>') + '</li>';
  });
  if (s.lesson) return lessonReview(s);
  roundDone(s.round);
  if (s.n) { S.tests.push({n: s.n, score, sec, at: Date.now()}); if (S.tests.length > 300) S.tests = S.tests.slice(-300); save(); }
  if (s.tag) { S.tests.push({n: s.tag, score, max, sec, at: Date.now()}); save(); }
  if (s.full) { S.tests.push({n: 'full', score, max, sec, at: Date.now(), by}); save(); }
  const scale = s.full ? 40 : 5, sc = s.full ? score : score, thr = scale * 0.6;
  const breakdown = Object.keys(by).length > 1 ? '<div class="scroll"><table class="tbl" style="margin-top:12px"><tr><th>Тип</th><th>Баллы</th></tr>' + Object.keys(by).map(n => '<tr><td>' + (n == 9 ? 'Слово в контексте' : n + '. ' + esc(modOf(+n).title)) + '</td><td class="' + (by[n][0] / by[n][1] >= .6 ? 'good' : 'bad') + '">' + by[n][0] + ' / ' + by[n][1] + '</td></tr>').join('') + '</table></div>' : '';
  app.innerHTML = '<h1>' + sc + ' / ' + (s.full ? 40 : (s.n ? 5 : max)) + ' баллов</h1><p class="sub">' + esc(s.title) + ' · ' + fmtTime(sec) + (s.limit ? ' (лимит ' + fmtTime(s.limit) + ')' : '') + '</p>' +
    meterHTML(sc, s.full ? 40 : (s.n ? 5 : max), (s.full ? 40 : (s.n ? 5 : max)) * 0.6) +
    '<p>' + (sc / (s.full ? 40 : (s.n ? 5 : max)) >= .75 ? 'Уверенно выше порога.' : sc / (s.full ? 40 : (s.n ? 5 : max)) >= .6 ? 'На пороге 60%. Ошибки ушли в банк.' : 'Ниже порога 60%. Разбери ошибки ниже и перечитай правило.') + '</p>' +
    breakdown + '<h2>Ответы</h2><ul class="res">' + rows.join('') + '</ul><div class="row"><a class="btn wide" href="' + s.back + '">Готово</a></div>';
  const entry = (s.n || s.full) ? S.tests[S.tests.length - 1] : null, totalMax = s.full ? 40 : (s.n ? 5 : max);
  app.querySelectorAll('.ovr').forEach(b => b.onclick = () => {
    const id = s.q[+b.dataset.k].id;
    selfAccept(id);
    score += 1; if (by[2]) by[2][0] += 1;
    if (entry) { entry.score = score; if (entry.by) entry.by = by; }
    save();
    app.querySelector('h1').textContent = score + ' / ' + totalMax + ' баллов';
    const li = b.closest('li'); li.querySelector('b').className = 'good'; li.querySelector('b').textContent = '✓';
    b.replaceWith(Object.assign(document.createElement('span'), {className: 'good', textContent: 'Засчитано как верный (+1)'}));
    updateBadge();
  });
  updateBadge();
}
/* Ученик сверил свою трансформацию с образцом и засчитывает её */
function selfAccept(id){
  const r = S.items[id], h = S.hist[ITEMS[id].n] || [];
  const j = h.lastIndexOf(0); if (j > -1) h[j] = 1;
  if (r) { r.c++; r.l = 1; if (r.b === 1 && !r.m) { r.b = 0; delete r.w; } }
  for (let k = S.log.length - 1; k >= 0; k--) if (S.log[k].i === id) { S.log[k].ok = 1; S.log[k].self = 1; break; }
}

/* ================= чтение ================= */
function viewRead(){
  const T = window.TEXTS, RT = window.READ_TYPES;
  app.innerHTML = back('#learn', 'Учить') + '<h1>Чтение</h1><p class="sub">60 минут на 5 заданий: около 12 минут на каждое. Таймер меряет и скорость чтения в словах в минуту.</p>' +
    '<div class="mods">' + T.map(t => {
      const last = (S.read[t.id] || []).slice(-1)[0];
      return '<a class="mod" href="#read-' + t.id + '"><span><span class="t">' + esc(t.title) + '</span><div class="p">' + esc(RT[t.type].name) + ' · ' + esc(t.topic) + '</div></span><span class="pct ' + (last ? (last.score / last.max >= .6 ? 'good' : 'bad') : '') + '">' + (last ? last.score + '/' + last.max : '›') + '</span></a>';
    }).join('') +
    '<h2>Слово в контексте</h2><a class="mod" href="#m9"><span><span class="t">Слово в контексте</span><div class="p">чтение, задание 5 · коллокации · ' + LEX.items.length + ' заданий</div></span><span class="arrow">›</span></a></div>' +
    '<h2>Как решать каждый тип</h2>' + Object.values(RT).filter(r => r.name !== 'Слово в контексте').map(r => '<details class="det"><summary>' + esc(r.name) + '</summary><p>' + r.tip + '</p></details>').join('');
}
const words = s => s.trim().split(/\s+/).length;
function textHTML(t){
  if (t.parts) return t.parts.map(p => '<div class="para"><b>' + p.k + '. ' + esc(p.who) + '</b><p>' + esc(p.t) + '</p></div>').join('');
  return t.text.split(/\n\s*\n/).map(p => '<p>' + esc(p).replace(/\[(\d)\]/g, '<span class="gap">$1</span>') + '</p>').join('');
}
function viewText(id){
  const t = window.TEXTS.find(x => x.id === id); if (!t) return viewRead();
  const RT = window.READ_TYPES[t.type], wc = t.parts ? t.parts.reduce((s, p) => s + words(p.t), 0) : words(t.text);
  const hist = S.read[id] || [];
  app.innerHTML = back('#read', 'Чтение') + '<h1>' + esc(t.title) + '</h1><p class="sub">' + esc(RT.name) + ' · ' + wc + ' слов · ' + t.qs.length + ' вопросов</p>' +
    '<details class="det"><summary>Как решать</summary><p>' + RT.tip + '</p></details>' +
    (hist.length ? '<p class="note">Прошлые попытки: ' + hist.slice(-3).map(h => h.score + '/' + h.max + (h.wpm ? ', ' + h.wpm + ' сл/мин' : '')).join(' · ') + '</p>' : '') +
    '<div class="row"><button class="btn red wide" id="start">Начать: таймер 12 минут</button></div><p class="note">Сначала читаешь текст (засекается скорость), потом отвечаешь. Текст можно открыть в любой момент.</p>';
  document.getElementById('start').onclick = () => readPhase(t, wc);
}
function readPhase(t, wc){
  const st = Date.now();
  app.innerHTML = '<div class="bar"><a href="#read-' + t.id + '">✕</a><span class="grow">Чтение</span><span id="clock"></span></div><article class="text">' + textHTML(t) + '</article>' +
    '<div class="sticky"><button class="btn red wide" id="done">Прочитал, к заданиям</button></div>';
  every(() => { const el = document.getElementById('clock'); if (el) el.textContent = fmtTime((Date.now() - st) / 1000) + ' / 12:00'; });
  document.getElementById('done').onclick = () => {
    const rs = (Date.now() - st) / 1000;
    taskPhase(t, st, rs < 20 ? null : Math.round(wc / (rs / 60)));
  };
}
function taskPhase(t, st, wpm){
  const ans = {};
  const letters = 'ABCDEFG';
  let qs = '';
  if (t.type === 'gap') {
    qs = '<article class="text inline">' + textHTML(t) + '</article><div class="frags">' + t.frags.map((f, i) => '<p><b>' + letters[i] + '.</b> ' + esc(f) + '</p>').join('') + '</div>' +
      t.qs.map((q, i) => '<div class="rq" data-i="' + i + '"><div class="rqq">Пропуск ' + (i + 1) + '</div><div class="seg">' + t.frags.map((f, j) => '<button data-v="' + j + '">' + letters[j] + '</button>').join('') + '</div><div class="rfb"></div></div>').join('');
  } else {
    qs = t.qs.map((q, i) => {
      const opts = t.type === 'tnb' ? ['TAK','NIE','BI'] : t.type === 'match' ? t.parts.map(p => p.k) : q.o;
      const seg = t.type === 'mc' ? '<div class="opts">' + opts.map((o, j) => '<button class="opt" data-v="' + j + '">' + 'abc'[j] + ') ' + esc(o) + '</button>').join('') + '</div>'
        : '<div class="seg">' + opts.map(o => '<button data-v="' + o + '">' + o + '</button>').join('') + '</div>';
      return '<div class="rq" data-i="' + i + '"><div class="rqq">' + (i + 1) + '. ' + esc(q.q) + '</div>' + seg + '<div class="rfb"></div></div>';
    }).join('');
  }
  app.innerHTML = '<div class="bar"><a href="#read-' + t.id + '">✕</a><span class="grow">' + esc(window.READ_TYPES[t.type].name) + '</span><span id="clock"></span></div>' +
    (wpm ? '<p class="note">Скорость чтения: <b>' + wpm + ' слов в минуту</b>. ' + (wpm >= 150 ? 'Хороший темп для C1.' : wpm >= 110 ? 'Нормально, но можно быстрее: цель 150.' : 'Медленно для экзамена: цель 150 слов в минуту.') + '</p>' : '<p class="note">Скорость не засчитана: текст пролистан слишком быстро.</p>') +
    '<button class="btn ghost wide" id="show">Открыть текст</button><div id="qs">' + qs + '</div>' +
    '<div class="sticky"><button class="btn red wide" id="chk">Проверить</button></div>' +
    '<div class="sheet" id="sheet" hidden><div class="sheetbar"><b>' + esc(t.title) + '</b><button class="btn ghost" id="close">Закрыть</button></div><article class="text">' + textHTML(t) + '</article></div>';
  every(() => { const el = document.getElementById('clock'); if (el) { const s = (Date.now() - st) / 1000; el.textContent = fmtTime(s) + ' / 12:00'; el.className = s > 720 ? 'bad' : ''; } });
  const sheet = document.getElementById('sheet');
  document.getElementById('show').onclick = () => { sheet.hidden = false; document.body.style.overflow = 'hidden'; };
  document.getElementById('close').onclick = () => { sheet.hidden = true; document.body.style.overflow = ''; };
  app.querySelectorAll('.rq').forEach(r => r.querySelectorAll('button').forEach(b => b.onclick = () => {
    if (r.dataset.done) return;
    r.querySelectorAll('button').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); ans[r.dataset.i] = b.dataset.v;
  }));
  document.getElementById('chk').onclick = e => {
    if (Object.keys(ans).length < t.qs.length && !e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = 'Не на все ответил. Проверить всё равно?'; return; }
    clearInterval(ticker);
    let score = 0;
    app.querySelectorAll('.rq').forEach(r => {
      const i = +r.dataset.i, q = t.qs[i], right = String(q.a), mine = ans[i];
      const ok = mine === right; if (ok) score++;
      if (!ok || (S.rq[t.id + '.' + i] && S.rq[t.id + '.' + i].b > 0)) rqRecord(t.id + '.' + i, ok, mine);
      r.dataset.done = 1;
      r.querySelectorAll('button').forEach(b => { b.disabled = true; if (b.dataset.v === right) b.classList.add('right'); else if (b.dataset.v === mine) b.classList.add('wrong'); });
      r.querySelector('.rfb').innerHTML = '<p class="' + (ok ? 'good' : 'bad') + '"><b>' + (ok ? 'Верно' : 'Неверно') + '.</b> <span class="note">' + esc(q.e) + '</span></p>';
    });
    const sec = Math.round((Date.now() - st) / 1000);
    (S.read[t.id] = S.read[t.id] || []).push({score, max: t.qs.length, wpm, sec, at: Date.now()});
    bump(); save();
    const sb = app.querySelector('.sticky');
    sb.innerHTML = '<div class="scorebar"><b class="' + (score / t.qs.length >= .6 ? 'good' : 'bad') + '">' + score + ' / ' + t.qs.length + '</b><span>' + fmtTime(sec) + (wpm ? ' · ' + wpm + ' сл/мин' : '') + '</span><a class="btn" href="#read">Готово</a></div>';
    window.scrollTo({top: 0, behavior: 'smooth'});
  };
}

/* ================= слушание ================= */
let plVoice = null;
function findVoice(){ try { plVoice = speechSynthesis.getVoices().find(v => /^pl/i.test(v.lang)) || null; } catch(e) { plVoice = null; } return plVoice; }
if ('speechSynthesis' in window) { findVoice(); speechSynthesis.onvoiceschanged = findVoice; }
function stopSpeech(){ try { speechSynthesis.cancel(); } catch(e) {} }
function speak(text, onend){
  stopSpeech();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'pl-PL'; if (plVoice) u.voice = plVoice; u.rate = S.rate || 1;
  u.onend = onend || null;
  speechSynthesis.speak(u);
}
function viewListen(){
  const L = window.LISTEN, news = L.filter(x => !x.long), long = L.filter(x => x.long);
  const tts = 'speechSynthesis' in window;
  const sc = id => { const a = S.listen[id]; return a ? (a[a.length - 1] ? 'good' : 'bad') : ''; };
  app.innerHTML = back('#learn', 'Учить') + '<h1>Слушание</h1><p class="sub">Текст читает голос телефона. На экзамене короткие новости звучат один раз, поэтому в режиме экзамена повтор отключён.</p>' +
    (!tts ? '<div class="trap">Этот браузер не умеет озвучивать текст. Открой приложение в Safari или Chrome.</div>' : '') +
    '<div class="trap" id="novoice" hidden>На телефоне не найден польский голос. iPhone: Настройки → Универсальный доступ → Устный контент → Голоса → Польский. Android: Настройки → Синтез речи → Язык → Польский. Пока можно прочитать текст.</div>' +
    '<div class="row"><label class="sw"><input type="checkbox" id="exam" checked> Режим экзамена</label><label class="sw"><input type="checkbox" id="slow"' + (S.rate < 1 ? ' checked' : '') + '> Медленнее</label></div>' +
    '<h2>Новости: короткие сообщения</h2><div id="news">' + news.map((x, i) => listenCard(x, i + 1, sc(x.id))).join('') + '</div>' +
    '<h2>Репортаж и интервью: TAK / NIE</h2>' + long.map(x => listenLong(x)).join('') +
    '<h2>Сопоставление: кто что сказал</h2>' + listenMatch(window.LISTEN_MATCH) +
    '<h2>Краткие ответы</h2>' + listenShort(window.LISTEN_SHORT) +
    '<details class="det"><summary>Как решать слушание</summary><p>Прочитай вопросы до прослушивания: так ты знаешь, что ловить. Варианты ответа почти всегда звучат в записи все, но правильный совпадает по смыслу, а не по словам. В задании с краткими ответами ответ должен грамматически подходить к вопросу: <i>Dokąd? — Do Krakowa</i>.</p></details>';
  bindListenExtra();
  setTimeout(() => { const nv = document.getElementById('novoice'); if (nv && tts && !findVoice()) nv.hidden = false; }, 800);
  document.getElementById('slow').onchange = e => { S.rate = e.target.checked ? 0.85 : 1; save(); };
  const plays = {};
  app.querySelectorAll('[data-play]').forEach(b => b.onclick = () => {
    const id = b.dataset.play, exam = document.getElementById('exam').checked;
    const x = L.find(y => y.id === id) || (window.LISTEN_SHORT.id === id ? Object.assign({long: true}, window.LISTEN_SHORT) : null) || Object.assign({long: true}, window.LISTEN_MATCH.speakers.find(sp => window.LISTEN_MATCH.id + sp.k === id));
    plays[id] = (plays[id] || 0) + 1;
    const limit = x.long ? 2 : 1;
    b.textContent = '▶ Звучит…';
    speak(x.text, () => { b.textContent = exam && plays[id] >= limit ? 'Прослушано' : '▶ Ещё раз'; b.disabled = exam && plays[id] >= limit; });
    if (exam && plays[id] >= limit) b.disabled = true;
  });
  app.querySelectorAll('[data-txt]').forEach(b => b.onclick = () => { const p = document.getElementById('tx-' + b.dataset.txt); p.hidden = !p.hidden; });
  app.querySelectorAll('.lq').forEach(r => r.querySelectorAll('button[data-v]').forEach(b => b.onclick = () => {
    if (r.dataset.done) return;
    const id = r.dataset.id, x = L.find(y => y.id === id), qi = r.dataset.q;
    const q = qi != null ? x.tf[+qi] : x, right = String(q.a), ok = b.dataset.v === right;
    r.dataset.done = 1;
    r.querySelectorAll('button[data-v]').forEach(y => { y.disabled = true; if (y.dataset.v === right) y.classList.add('right'); else if (y === b) y.classList.add('wrong'); });
    r.querySelector('.rfb').innerHTML = '<p class="' + (ok ? 'good' : 'bad') + '"><b>' + (ok ? 'Верно' : 'Неверно') + '.</b> <span class="note">' + esc(q.e) + '</span></p>';
    const key = qi != null ? id + '.' + qi : id; rqRecord(key, ok, b.dataset.v);
    (S.listen[key] = S.listen[key] || []).push(ok ? 1 : 0); logEv({l: key, ok: ok ? 1 : 0}); bump(); save();
  }));
}
function listenMatch(M){
  return '<div class="lcard"><div class="lhead"><b>' + esc(M.title) + '</b></div><p class="note">Четыре человека отвечают на вопрос. К каждому подбери утверждение: два лишних.</p>' +
    '<ol class="mopts">' + M.opts.map(o => '<li>' + esc(o) + '</li>').join('') + '</ol>' +
    M.speakers.map(sp => '<div class="lq lm" data-k="' + sp.k + '"><div class="lhead"><b>Osoba ' + sp.k + '</b><button class="btn small" data-play="' + M.id + sp.k + '">▶ Слушать</button></div><div class="seg">' + M.opts.map((o, j) => '<button data-m="' + j + '">' + (j + 1) + '</button>').join('') + '</div><div class="rfb"></div><button class="link" data-txt="' + M.id + sp.k + '">Показать текст</button><p class="ltext" id="tx-' + M.id + sp.k + '" hidden>' + esc(sp.text) + '</p></div>').join('') + '</div>';
}
function listenShort(X){
  return '<div class="lcard"><div class="lhead"><b>' + esc(X.title) + '</b><button class="btn small" data-play="' + X.id + '">▶ Слушать</button></div><p class="note">Ответь коротко (1–3 слова). Ответ должен грамматически подходить к вопросу: «Czemu?» → Dat, «Gdzie?» → Loc.</p>' +
    X.qs.map((q, i) => '<div class="lq ls" data-i="' + i + '"><div class="rqq">' + (i + 1) + '. ' + esc(q.q) + '</div><div class="srow"><input class="ans sm" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn small">OK</button></div><div class="rfb"></div></div>').join('') +
    '<button class="link" data-txt="' + X.id + '">Показать текст</button><p class="ltext" id="tx-' + X.id + '" hidden>' + esc(X.text) + '</p></div>';
}
function bindListenExtra(){
  const M = window.LISTEN_MATCH, X = window.LISTEN_SHORT;
  app.querySelectorAll('.lm').forEach(r => r.querySelectorAll('button[data-m]').forEach(b => b.onclick = () => {
    if (r.dataset.done) return;
    const k = r.dataset.k, right = M.key[k], ok = +b.dataset.m === right;
    r.dataset.done = 1;
    r.querySelectorAll('button[data-m]').forEach(y => { y.disabled = true; if (+y.dataset.m === right) y.classList.add('right'); else if (y === b) y.classList.add('wrong'); });
    r.querySelector('.rfb').innerHTML = '<p class="' + (ok ? 'good' : 'bad') + '"><b>' + (ok ? 'Верно' : 'Неверно: ' + (right + 1)) + '.</b> <span class="note">' + esc(M.e[k]) + '</span></p>';
    const key = M.id + '.' + k; rqRecord(key, ok, b.dataset.m); (S.listen[key] = S.listen[key] || []).push(ok ? 1 : 0); logEv({l: key, ok: ok ? 1 : 0}); bump(); save();
  }));
  app.querySelectorAll('.ls').forEach(r => {
    const inp = r.querySelector('input'), btn = r.querySelector('button');
    const go = () => {
      if (r.dataset.done || !inp.value.trim()) return;
      const q = X.qs[+r.dataset.i], a = norm(inp.value);
      const ok = q.a.some(x => norm(x) === a), diac = !ok && q.a.some(x => fold(x) === fold(a));
      r.dataset.done = 1; inp.readOnly = true; btn.disabled = true; inp.style.borderColor = ok ? 'var(--ok)' : 'var(--red)';
      r.querySelector('.rfb').innerHTML = '<p class="' + (ok ? 'good' : 'bad') + '"><b>' + (ok ? 'Верно' : diac ? 'Польские буквы' : 'Неверно') + '.</b> ' + (ok ? '' : 'Ожидалось: <b>' + esc(q.a[0]) + '</b>. ') + '<span class="note">' + esc(q.e) + '</span></p>';
      const key = X.id + '.' + r.dataset.i; rqRecord(key, ok, inp.value); (S.listen[key] = S.listen[key] || []).push(ok ? 1 : 0); logEv({l: key, ok: ok ? 1 : 0}); bump(); save();
    };
    btn.onclick = go; inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go(); } });
  });
}
function listenCard(x, n, cls){
  return '<div class="lcard"><div class="lhead"><b class="' + cls + '">Сообщение ' + n + '</b><button class="btn small" data-play="' + x.id + '">▶ Слушать</button></div>' +
    '<div class="lq" data-id="' + x.id + '"><div class="rqq">' + esc(x.q) + '</div><div class="opts">' + x.o.map((o, j) => '<button class="opt" data-v="' + j + '">' + 'abc'[j] + ') ' + esc(o) + '</button>').join('') + '</div><div class="rfb"></div></div>' +
    '<button class="link" data-txt="' + x.id + '">Показать текст</button><p class="ltext" id="tx-' + x.id + '" hidden>' + esc(x.text) + '</p></div>';
}
function listenLong(x){
  return '<div class="lcard"><div class="lhead"><b>' + esc(x.title) + '</b><button class="btn small" data-play="' + x.id + '">▶ Слушать</button></div><p class="note">Звучит два раза. Сначала прочитай утверждения.</p>' +
    x.tf.map((q, i) => '<div class="lq" data-id="' + x.id + '" data-q="' + i + '"><div class="rqq">' + (i + 1) + '. ' + esc(q.q) + '</div><div class="seg"><button data-v="TAK">TAK</button><button data-v="NIE">NIE</button></div><div class="rfb"></div></div>').join('') +
    '<button class="link" data-txt="' + x.id + '">Показать текст</button><p class="ltext" id="tx-' + x.id + '" hidden>' + esc(x.text) + '</p></div>';
}

/* ================= слова ================= */
function viewVocab(){
  app.innerHTML = back('#learn', 'Учить') + '<h1>Слова</h1><p class="sub">Карточки с интервальным повторением. Новые слова: до 10 за раз. Повтор через 1, 3, 7, 16 и 35 дней.</p>' +
    '<div class="mods">' + window.DECKS.map(d => {
      const n = cardsNew(d.key).length, du = cardsDue(d.key).length, l = cardsLearned(d.key);
      return '<a class="mod" href="#vocab-' + d.key + '"><span><span class="t">' + esc(d.name) + '</span><div class="p">' + esc(d.note) + '</div><div class="p">' + d.cards.length + ' карточек · новых ' + n + ' · выучено ' + l + '</div></span><span class="pct ' + (du ? 'bad' : '') + '">' + (du ? du : '›') + '</span></a>';
    }).join('') + '</div>' +
    '<h2>Сторона карточки</h2><div class="seg wide" id="dir"><button data-v="pl" class="' + (S.vdir === 'pl' || !S.vdir ? 'sel' : '') + '">Польский → русский</button><button data-v="ru" class="' + (S.vdir === 'ru' ? 'sel' : '') + '">Русский → польский</button><button data-v="mix" class="' + (S.vdir === 'mix' ? 'sel' : '') + '">Вперемешку</button></div>' +
    '<p class="note">Русский → польский труднее, но именно так слова нужны в письме и говорении.</p>';
  app.querySelectorAll('#dir button').forEach(b => b.onclick = () => { S.vdir = b.dataset.v; save(); viewVocab(); });
}
function viewDeck(key){
  const d = window.DECKS.find(x => x.key === key); if (!d) return viewVocab();
  const ids = shuffle(cardsDue(key).concat(shuffle(cardsNew(key)).slice(0, 10)));
  if (!ids.length) {
    app.innerHTML = back('#vocab', 'Слова') + '<h1>' + esc(d.name) + '</h1><div class="empty"><b>На сегодня всё</b>Новые карточки закончились, а повтор ещё не наступил.</div>' +
      '<h2>Все карточки</h2><ul class="res">' + d.cards.map(c => '<li><b>' + esc(c[0]) + '</b> — ' + esc(c[1]) + '<div class="note">' + esc(c[2]) + '</div></li>').join('') + '</ul>';
    return;
  }
  startCards(ids, d.name, '#vocab');
}
function startCards(ids, title, backH){
  sess = {kind:'cards', q: ids.map(id => ({id})), i:0, right:0, title, back: backH, total: ids.length};
  showCard();
}
function showCard(){
  const s = sess, x = s.q[s.i], c = CARDS[x.id];
  if (S.vdir === 'mix' && x.dir == null) x.dir = Math.random() < .5;
  const ru = S.vdir === 'mix' ? x.dir : S.vdir === 'ru';
  const front = ru ? c.b : c.f, backTxt = ru ? c.f : c.b;
  app.innerHTML = '<div class="bar"><a href="' + s.back + '">✕</a><div class="track"><i style="width:' + (s.i / s.q.length * 100) + '%"></i></div><span>' + (s.i + 1) + '/' + s.q.length + '</span></div>' +
    '<div class="flash" id="fl"><div class="tag">' + esc(window.DECKS.find(d => d.key === c.deck).name) + (S.cards[x.id] ? '' : ' · новая') + '</div><div class="ff">' + esc(front) + '</div><div class="fb2" hidden><div class="fbk">' + esc(backTxt) + '</div><div class="fx">' + esc(c.x) + '</div></div></div>' +
    '<div class="actions" id="act"><button class="btn red wide" id="flip">Показать ответ</button></div>';
  document.getElementById('flip').onclick = () => {
    app.querySelector('.fb2').hidden = false;
    document.getElementById('act').innerHTML = '<button class="btn ghost" id="no">Не знал</button><button class="btn" id="yes">Знал</button>';
    document.getElementById('no').onclick = () => rateCard(x, false);
    document.getElementById('yes').onclick = () => rateCard(x, true);
  };
}
function rateCard(x, ok){
  const s = sess, t = today(), r = S.cards[x.id] || {b:0, d:0, n:0, c:0};
  if (!x.re) {
    r.n++; if (ok) r.c++; r.t = Date.now();
    if (!ok) { r.b = r.b >= 3 && r.b < 6 ? r.b - 2 : 1; r.d = t + 1; }
    else { r.b = Math.max(1, r.b) + 1; r.d = nextDue(Math.min(r.b, 6)); }
    S.cards[x.id] = r; logEv({c: x.id, ok: ok ? 1 : 0}); bump(); save(); if (ok) s.right++;
  }
  if (!ok && !x.re) s.q.splice(reins(s.q, s.i + 1), 0, {id: x.id, re: true, dir: x.dir});
  s.i++;
  if (s.i < s.q.length) return showCard();
  app.innerHTML = '<h1>' + s.right + ' из ' + s.total + '</h1><p class="sub">' + esc(s.title) + '</p>' + meterHTML(s.right, s.total, s.total * .6) +
    '<p class="note">Невыученные карточки вернутся завтра.</p><div class="row"><a class="btn wide" href="' + s.back + '">Готово</a></div>';
  updateBadge();
}

/* ================= письмо ================= */
const CHECKLIST = ['Тезис есть во вступлении и повторён в выводе','В каждом абзаце одна мысль и пример','Есть контраргумент','В каждом абзаце хотя бы одна связка','2–3 причастия или деепричастия','Окончания после числительных и предлогов проверены','Запятые перед że, który, ponieważ, aby, gdy','Объём в пределах ±10% от нужного'];
const wTopics = () => window.WRITING.topics.map(t => ({s:'III', g:'Rozprawka / esej', n:400, t})).concat(window.WRITING.short);
function viewWrite(tab){
  const Wr = window.WRITING;
  app.innerHTML = back('#learn', 'Учить') + '<h1>Письмо</h1><p class="sub">90 минут. Рекомендуемый набор III: одна работа на 400 слов.</p>' +
    '<div class="tabs"><button data-h="#write" class="' + (tab === 'rule' ? 'on' : '') + '">Как писать</button><button data-h="#write-tpl" class="' + (tab === 'tpl' ? 'on' : '') + '">Шаблоны</button><button data-h="#write-pad" class="' + (tab === 'pad' ? 'on' : '') + '">Черновик</button></div><div id="tab"></div>';
  app.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { history.replaceState(null, '', b.dataset.h); route(); });
  const box = document.getElementById('tab');
  if (tab === 'rule') { box.innerHTML = '<div class="rule">' + Wr.rule + '</div><div class="row"><a class="btn ghost wide" href="#vocab-lac">Учить связки для эссе</a></div>'; return; }
  if (tab === 'tpl') { box.innerHTML = Wr.templates.map(t => '<details class="det"><summary>' + esc(t.name) + '</summary><div class="rule">' + t.body + '</div></details>').join(''); return; }
  const ti = S.drafts.cur ?? 0;
  const dr = (S.drafts[ti] || {});
  const TP = wTopics(), tp = TP[ti] || TP[0];
  const grp = sset => TP.map((t, i) => [t, i]).filter(([t]) => t.s === sset).map(([t, i]) => '<option value="' + i + '"' + (i == ti ? ' selected' : '') + '>' + esc(t.g + ': ' + t.t) + '</option>').join('');
  box.innerHTML = '<label class="lbl" for="topic">Тема</label><select id="topic" class="sel"><optgroup label="Набор III: эссе 400 слов">' + grp('III') + '</optgroup><optgroup label="Набор I: короткий текст + аргументация">' + grp('I') + '</optgroup><optgroup label="Набор II: два жанровых текста">' + grp('II') + '</optgroup></select>' +
    '<p class="q small" id="tq"><span class="tag">Набор ' + tp.s + ' · ' + esc(tp.g) + ' · около ' + tp.n + ' слов</span><br>' + esc(tp.t) + '</p>' +
    (tp.s !== 'III' ? '<p class="note">В наборах I и II пишешь два текста за 90 минут. Точный объём каждого указан в задании твоего варианта: ориентируйся на него.</p>' : '') +
    '<div class="row"><button class="btn ghost" id="tm">Таймер 90 минут</button><span id="clock" class="clockbig"></span></div>' +
    '<textarea id="pad" class="pad" spellcheck="false" lang="pl" placeholder="Pisz tutaj…">' + esc(dr.text || '') + '</textarea>' +
    '<div class="wc"><span id="wc"></span><span class="note">Сохраняется автоматически</span></div>' +
    '<h2>Самопроверка</h2><div class="checks">' + CHECKLIST.map((c, i) => '<label><input type="checkbox" data-i="' + i + '"' + ((dr.chk || [])[i] ? ' checked' : '') + '> ' + esc(c) + '</label>').join('') + '</div>' +
    '<div class="row"><button class="btn wide" id="cp">Скопировать запрос для Claude</button></div><p class="note" id="msg">В запросе уже есть тема, критерии 10/18/12 и твой текст. Вставь его в чат с Claude.</p>';
  const pad = document.getElementById('pad'), wc = document.getElementById('wc');
  const upd = () => { const n = pad.value.trim() ? words(pad.value) : 0; wc.innerHTML = '<b class="' + (n >= tp.n * 0.9 && n <= tp.n * 1.1 ? 'good' : '') + '">' + n + '</b> / ' + tp.n + ' слов'; };
  upd();
  let tmo;
  pad.oninput = () => { upd(); clearTimeout(tmo); tmo = setTimeout(() => { (S.drafts[ti] = S.drafts[ti] || {}).text = pad.value; S.drafts[ti].at = Date.now(); save(); }, 600); };
  document.getElementById('topic').onchange = e => { S.drafts.cur = +e.target.value; save(); viewWrite('pad'); };
  app.querySelectorAll('.checks input').forEach(c => c.onchange = () => { const d = S.drafts[ti] = S.drafts[ti] || {}; d.chk = d.chk || []; d.chk[+c.dataset.i] = c.checked; save(); });
  document.getElementById('tm').onclick = () => {
    const end = Date.now() + 90 * 60000;
    every(() => { const el = document.getElementById('clock'); if (!el) return; const r = (end - Date.now()) / 1000; el.textContent = r > 0 ? fmtTime(r) : 'Время вышло'; el.className = 'clockbig' + (r < 600 ? ' bad' : ''); });
  };
  document.getElementById('cp').onclick = async () => {
    if (!pad.value.trim()) { document.getElementById('msg').textContent = 'Сначала напиши текст: без него проверять нечего.'; return; }
    const txt = essayPrompt(tp, pad.value.trim());
    try { await navigator.clipboard.writeText(txt); document.getElementById('msg').textContent = 'Скопировано. Вставь в чат с Claude.'; }
    catch(e) { prompt('Скопируй текст:', txt); }
  };
}

/* ================= говорение ================= */
let rec = null, recChunks = [];
function stopRec(){ try { if (rec && rec.state !== 'inactive') rec.stop(); } catch(e) {} }
function viewSpeak(tab){
  const Sp = window.SPEAKING;
  app.innerHTML = back('#learn', 'Учить') + '<h1>Говорение</h1><p class="sub">Два монолога. Говорить медленно и структурно выгоднее, чем быстро.</p>' +
    '<div class="tabs"><button data-h="#speak" class="' + (tab === 'rule' ? 'on' : '') + '">Формат и фразы</button><button data-h="#speak-train" class="' + (tab === 'train' ? 'on' : '') + '">Тренировка</button></div><div id="tab"></div>';
  app.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { history.replaceState(null, '', b.dataset.h); route(); });
  const box = document.getElementById('tab');
  if (tab === 'rule') {
    box.innerHTML = '<div class="rule">' + Sp.rule + '<h4>Фразы, которые выручают</h4><ul>' + Sp.phrases.map(p => '<li><i>' + esc(p) + '</i></li>').join('') + '</ul></div><div class="row"><a class="btn red wide" href="#speak-train">К тренировке</a></div>';
    return;
  }
  box.innerHTML = '<div class="seg wide"><button id="t1">Задание 1: монолог</button><button id="t2">Задание 2: текст</button></div><div id="task"></div>';
  document.getElementById('t1').onclick = () => speakTask(1);
  document.getElementById('t2').onclick = () => speakTask(2);
  speakTask(1);
}
function speakTask(k){
  const Sp = window.SPEAKING;
  document.querySelectorAll('.seg.wide button').forEach((b, i) => b.classList.toggle('sel', i === k - 1));
  const box = document.getElementById('task');
  let html, topic;
  if (k === 1) { const p = topic = Sp.task1[Math.floor(Math.random() * Sp.task1.length)]; html = '<div class="card"><div class="tag">Wypowiedź na temat</div><p class="q">' + esc(p) + '</p></div>'; }
  else { const p = topic = Sp.task2[Math.floor(Math.random() * Sp.task2.length)]; html = '<div class="card"><div class="tag">Przeczytaj, streść i wyraź opinię</div><p class="q small">' + esc(p.t) + '</p><p><b>' + esc(p.q) + '</b></p></div>'; }
  box.innerHTML = html +
    '<div class="row"><button class="btn ghost" id="other">Другая тема</button></div>' +
    '<div class="timers"><button class="btn" id="prep">Подготовка 5:00</button><button class="btn red" id="talk">Говорю 4:00</button></div><div class="clockbig" id="clock"></div>' +
    '<div class="row"><button class="btn ghost" id="rec">● Записать себя</button></div><div id="player"></div>' +
    '<div class="row"><button class="btn ghost wide" id="cpsp">Скопировать запрос для Claude</button></div><p class="note">Вставь запрос в чат с Claude и допиши в конец расшифровку ответа. Сначала сверь её с записью: автоматическая расшифровка может исправить твои ошибки.</p>' +
    '<h2>Оцени себя после ответа</h2><div class="checks">' +
    ['Был тезис и вывод', 'Два аргумента с примерами', (k === 1 ? 'Рассмотрел другую точку зрения' : 'Пересказал своими словами, не читая'), 'Не было долгих пауз', 'Использовал 3+ фразы из списка', 'Проверил окончания в сложных местах'].map(c => '<label><input type="checkbox"> ' + esc(c) + '</label>').join('') + '</div>';
  document.getElementById('other').onclick = () => speakTask(k);
  document.getElementById('cpsp').onclick = e => copyTxt(speakPrompt(k, topic), e.currentTarget);
  const run = (sec, label) => { const end = Date.now() + sec * 1000; every(() => { const el = document.getElementById('clock'); if (!el) return; const r = (end - Date.now()) / 1000; el.textContent = r > 0 ? label + ': ' + fmtTime(r) : label + ': время вышло'; }); };
  document.getElementById('prep').onclick = () => run(300, 'Подготовка');
  document.getElementById('talk').onclick = () => { run(240, 'Монолог'); S.speak = (S.speak || 0) + 1; bump(); save(); };
  document.getElementById('rec').onclick = async e => {
    const b = e.target;
    if (rec && rec.state === 'recording') { rec.stop(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({audio: true});
      recChunks = []; rec = new MediaRecorder(stream);
      rec.ondataavailable = ev => recChunks.push(ev.data);
      rec.onstop = () => { stream.getTracks().forEach(t => t.stop()); const url = URL.createObjectURL(new Blob(recChunks, {type: rec.mimeType})); const pl = document.getElementById('player'); if (pl) pl.innerHTML = '<audio controls src="' + url + '"></audio><p class="note">Послушай себя: где паузы, где ошибки в окончаниях. Запись не сохраняется.</p>'; b.textContent = '● Записать заново'; };
      rec.start(); b.textContent = '■ Остановить запись';
    } catch(err) { document.getElementById('player').innerHTML = '<p class="note">Микрофон недоступен здесь. Запиши ответ диктофоном телефона.</p>'; }
  };
}

/* ================= Повтор ================= */
/* ---- ошибки чтения и слушания в повторе ---- */
function rqRecord(key, ok, ans){
  const r = S.rq[key] || {b:0, d:0, n:0, c:0};
  r.n++; if (ok) r.c++;
  if (!ok) { srsMove(r, false); r.w = String(ans || '').slice(0, 80); }
  else if (r.b > 0) srsMove(r, true, true);
  S.rq[key] = r; return r;
}
function rqDue(){ const t = today(); return Object.keys(S.rq).filter(k => S.rq[k].b > 0 && S.rq[k].d <= t && rqData(k)); }
function rqData(key){
  const [id, qi] = key.split('.'), T = window.TEXTS.find(t => t.id === id);
  if (T) {
    const q = T.qs[+qi]; if (!q) return null;
    const L = 'ABCDEFG';
    let opts;
    if (T.type === 'mc') opts = q.o.map((o, j) => ({v: String(j), l: 'abc'[j] + ') ' + o}));
    else if (T.type === 'tnb') opts = [['TAK','TAK'],['NIE','NIE'],['BI','Brak informacji']].map(x => ({v: x[0], l: x[1]}));
    else if (T.type === 'match') opts = T.parts.map(p => ({v: p.k, l: p.k + '. ' + p.who}));
    else opts = T.frags.map((f, j) => ({v: String(j), l: L[j] + '. ' + f}));
    return {src: 'Чтение · ' + T.title, q: T.type === 'gap' ? 'Какой фрагмент подходит в пропуск ' + (+qi + 1) + '?' : q.q, opts, right: String(q.a), e: q.e, ctx: textHTML(T)};
  }
  const M = window.LISTEN_MATCH, X = window.LISTEN_SHORT;
  if (id === M.id) { const sp = M.speakers.find(p => p.k === qi); return sp && {src: 'Слушание · ' + M.title, q: 'Что подходит к словам: Osoba ' + qi + '?', opts: M.opts.map((o, j) => ({v: String(j), l: (j + 1) + '. ' + o})), right: String(M.key[qi]), e: M.e[qi], play: sp.text}; }
  if (id === X.id) { const q = X.qs[+qi]; return q && {src: 'Слушание · ' + X.title, q: q.q, typed: q.a, right: q.a[0], e: q.e, play: X.text}; }
  const x = window.LISTEN.find(y => y.id === id); if (!x) return null;
  if (qi != null) { const q = x.tf[+qi]; return q && {src: 'Слушание · ' + x.title, q: q.q, opts: [{v:'TAK', l:'TAK'}, {v:'NIE', l:'NIE'}], right: q.a, e: q.e, play: x.text}; }
  return {src: 'Слушание · новости', q: x.q, opts: x.o.map((o, j) => ({v: String(j), l: 'abc'[j] + ') ' + o})), right: String(x.a), e: x.e, play: x.text};
}
function startRQ(keys){ sess = {kind:'rq', q: shuffle(keys).slice(0, 20), i:0, right:0}; showRQ(); }
function showRQ(){
  const s = sess, key = s.q[s.i], D = rqData(key), r = S.rq[key];
  app.innerHTML = '<div class="bar"><a href="#review">✕</a><div class="track"><i style="width:' + (s.i / s.q.length * 100) + '%"></i></div><span>' + (s.i + 1) + '/' + s.q.length + '</span></div>' +
    '<div class="card"><div class="tag">' + esc(D.src) + ' · шаг ' + r.b + ' из 5</div>' +
    (D.play ? '<div class="row"><button class="btn small" id="pl">▶ Слушать</button><button class="link" id="tx">Показать текст</button></div><p class="ltext" id="ltx" hidden>' + esc(D.play) + '</p>' : '<details class="rqtext"><summary>Текст</summary><article class="text">' + D.ctx + '</article></details>') +
    '<p class="q">' + esc(D.q) + '</p>' +
    (D.typed ? '<input class="ans" id="ti" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="actions"><button class="btn red wide" id="ok">Проверить</button></div>'
      : '<div class="opts">' + D.opts.map(o => '<button class="opt" data-v="' + esc(o.v) + '">' + esc(o.l) + '</button>').join('') + '</div>') +
    '<div id="fb"></div></div><div class="actions" id="act"></div>';
  const pl = document.getElementById('pl'); if (pl) pl.onclick = () => speak(D.play, () => {});
  const tx = document.getElementById('tx'); if (tx) tx.onclick = () => { const p = document.getElementById('ltx'); p.hidden = !p.hidden; };
  const done = (ok, ans) => {
    const how = r.b; const rr = rqRecord(key, ok, ans); if (ok) s.right++;
    logEv({l: key, ok: ok ? 1 : 0, m: 'review'}); bump(); save();
    const how2 = !ok ? 'back' : rr.b > 0 ? 'up' : 'done';
    document.getElementById('fb').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'no') + '"><h3>' + (ok ? 'Верно' : 'Неверно') + '</h3>' + (ok ? '' : '<p>Правильно: <span class="right">' + esc(D.typed ? D.right : D.opts.find(o => o.v === D.right).l) + '</span></p>') + '<p>' + esc(D.e) + '</p><p class="note">' + esc(srsNote(rr, how2)) + '</p></div>';
    document.getElementById('act').innerHTML = '<button class="btn" id="next">Дальше</button>';
    const nb = document.getElementById('next'); nb.focus({preventScroll: true}); nb.onclick = () => { s.i++; if (s.i < s.q.length) showRQ(); else { app.innerHTML = '<h1>' + s.right + ' из ' + s.q.length + '</h1><p class="sub">Повтор: чтение и слушание</p>' + meterHTML(s.right, s.q.length, s.q.length * .6) + '<div class="row"><a class="btn wide" href="#review">Готово</a></div>'; } };
  };
  app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (b.disabled) return; const ok = b.dataset.v === D.right;
    app.querySelectorAll('.opt').forEach(y => { y.disabled = true; if (y.dataset.v === D.right) y.classList.add('right'); else if (y === b) y.classList.add('wrong'); });
    done(ok, b.textContent);
  });
  const ti = document.getElementById('ti');
  if (ti) { const go = () => { if (!ti.value.trim() || ti.readOnly) return; ti.readOnly = true; document.getElementById('ok').disabled = true; const a = norm(ti.value); done(D.typed.some(x => norm(x) === a), ti.value); };
    document.getElementById('ok').onclick = go; ti.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go(); } }); ti.focus(); }
}
function sibling(id, used){
  const it = ITEMS[id]; if (!it.g) return null;
  const pool = modOf(it.n).items.filter(x => x.g === it.g && x.id !== id && !used.has(x.id) && !(S.items[x.id] && S.items[x.id].b > 0));
  return pool.length ? pool[Math.floor(Math.random() * pool.length)].id : null;
}
function reviewOrder(d){
  const t = today(), score = id => { const r = S.items[id]; return (t - (r.d || t)) + 2 * Math.max(0, (r.n || 0) - (r.c || 0)) + (r.b > 0 ? 0 : -5); };
  const sorted = d.slice().sort((a, b) => score(b) - score(a)), out = [], mods = new Set();
  sorted.forEach(id => { const n = ITEMS[id].n; if (!mods.has(n)) { mods.add(n); out.push(id); } });
  sorted.forEach(id => { if (out.length < 30 && !out.includes(id)) out.push(id); });
  return out.slice(0, 30);
}
function startReview(d, o){ o = o || {};
  const ids = shuffle(reviewOrder(d)), used = new Set(ids), q = [];
  ids.forEach(id => {
    const r = S.items[id];
    const sib = r.b >= 2 && Math.random() < .5 ? sibling(id, used) : null;
    if (sib) { used.add(sib); q.push({id: sib, re: false, for: id}); } else q.push({id, re: false});
  });
  const fresh = shuffle(GRAM.concat(MODS.filter(m => m.n === 9)).flatMap(m => m.items.filter(it => !S.items[it.id] && !used.has(it.id)).map(it => it.id))).slice(0, Math.max(2, Math.round(q.length / 5)));
  fresh.forEach(id => q.splice(Math.floor(Math.random() * (q.length + 1)), 0, {id, re: false}));
  sess = {kind:'practice', mode:'review', title:'Повтор ошибок', back: o.back || '#review', q, i:0, right:0, total:q.length, log:[], round: o.round};
  showItem();
}
const PARTCLS = n => n === 9 ? 'q-green' : 'q-red';
const DOW_IN = ['в воскресенье','в понедельник','во вторник','в среду','в четверг','в пятницу','в субботу'];
function whenTxt(d){ const t = today(), k = d - t; if (k <= 0) return 'сегодня'; if (k === 1) return 'завтра'; if (k < 7) { const x = new Date(); x.setDate(x.getDate() + k); return DOW_IN[x.getDay()]; } return 'через ' + plural(k, 'день', 'дня', 'дней'); }
function viewReview(){
  const d = due(), cd = cardsDue(), t = today(), rqd = rqDue();
  const all = Object.keys(S.items).filter(id => ITEMS[id] && S.items[id].b > 0), rqAll = Object.keys(S.rq).filter(k => S.rq[k].b > 0 && rqData(k));
  const learned = Object.keys(S.items).filter(id => S.items[id].m && !(S.items[id].b > 0)).length + Object.keys(S.rq).filter(k => S.rq[k].c && !(S.rq[k].b > 0) && S.rq[k].n > 1).length;
  const errN = d.length + rqd.length, min = Math.max(2, Math.round((d.length * 30 + rqd.length * 40 + cd.length * 8) / 60));
  const next = all.map(id => S.items[id].d).concat(rqAll.map(k => S.rq[k].d)).filter(x => x > t).sort((a, b) => a - b)[0];
  const steps = [1, 2, 3, 4, 5].map(b => all.filter(id => S.items[id].b === b).length + rqAll.filter(k => S.rq[k].b === b).length), mx = Math.max(1, ...steps, learned);
  const byMod = MODS.map(m => [m, all.filter(id => ITEMS[id].n === m.n).length]).filter(x => x[1]);
  const hero = (errN || cd.length)
    ? '<section class="rvhero"><div class="rvl">На сегодня</div><div class="rvn">' + [errN ? plural(errN, 'ошибка', 'ошибки', 'ошибок') : '', cd.length ? plural(cd.length, 'слово', 'слова', 'слов') : ''].filter(Boolean).join(' и ') + '</div><div class="rvm">около ' + min + ' мин</div>' +
      '<button class="btn light wide" id="go">Начать</button>' +
      '<div class="rvsub">' + (d.length ? '<button class="rvchip" id="gr">' + ico('abc') + 'Задания · ' + d.length + '</button>' : '') + (rqd.length ? '<button class="rvchip" id="rqb">' + ico('book') + 'Чтение и слушание · ' + rqd.length + '</button>' : '') + (cd.length ? '<button class="rvchip" id="vc">' + ico('cards') + 'Слова · ' + cd.length + '</button>' : '') + '</div></section>'
    : '<section class="rvhero calm"><div class="rvl">На сегодня</div><div class="rvn">Всё повторено</div><div class="rvm">' + (next ? 'Следующие ошибки вернутся ' + whenTxt(next) + '.' : 'Ошибки появятся здесь после первых заданий.') + '</div><button class="btn light wide" id="new">Потренировать новое</button></section>';
  app.innerHTML = '<h1>Повтор</h1><p class="sub">Здесь возвращаются твои ошибки и слова, пока ты их не запомнишь.</p>' +
    (finalRun() ? '<div class="finalrun"><b>Финальный прогон.</b> До экзамена меньше двух недель: выученные задания вернутся по одному разу.</div>' : '') + hero +
    '<div class="shead"><h2>Лесенка</h2><span>' + plural(all.length + rqAll.length, 'ошибка', 'ошибки', 'ошибок') + ' в работе</span></div>' +
    '<div class="ladder">' + steps.map((c, k) => '<div class="lstep"><div class="lcol">' + (c ? '<i style="height:' + Math.round(c / mx * 100) + '%"></i>' : '') + '</div><b>' + c + '</b><span>шаг ' + (k + 1) + '</span></div>').join('') +
      '<div class="lstep done"><div class="lcol">' + (learned ? '<i style="height:' + Math.round(learned / mx * 100) + '%"></i>' : '') + '</div><b>' + learned + '</b><span>выучено</span></div></div>' +
    (byMod.length ? '<div class="shead"><h2>Где ошибки</h2><span>нажми, чтобы прорешать</span></div><div class="echips">' + byMod.map(([m, c]) => '<button class="echip ' + PARTCLS(m.n) + '" data-n="' + m.n + '"><b>' + c + '</b>' + (m.n === 9 ? 'Слово в контексте' : esc(m.title)) + '</button>').join('') + '</div>' : '') +
    '<details class="howto"><summary>Как это работает</summary><ul>' +
      '<li>' + ico('check') + '<span><b>Пять шагов.</b> Задание возвращается через 1, 3, 7, 16 и 35 дней. Пять верных ответов, и оно выучено.</span></li>' +
      '<li>' + ico('bolt') + '<span><b>Ошибка откатывает</b> на шаг-два назад и вернётся завтра.</span></li>' +
      '<li>' + ico('abc') + '<span><b>Родственные задания.</b> Иногда вместо старого придёт новое на то же правило, чтобы ты не запоминал ответ наизусть.</span></li></ul></details>';
  const first = () => d.length ? startReview(d) : rqd.length ? startRQ(rqd) : startCards(shuffle(cd).slice(0, 40), 'Повтор слов', '#review');
  const on = (id, f) => { const el = document.getElementById(id); if (el) el.onclick = e => { e.preventDefault(); f(); }; };
  on('go', first); on('gr', () => startReview(d)); on('rqb', () => startRQ(rqd)); on('vc', () => startCards(shuffle(cd).slice(0, 40), 'Повтор слов', '#review'));
  on('new', () => startPractice(pickWeak()));
  app.querySelectorAll('.echip').forEach(b => b.onclick = () => { const n = +b.dataset.n; startPractice({ids: shuffle(all.filter(id => ITEMS[id].n === n)).slice(0, 20), title: 'Мои ошибки: ' + modOf(n).title, back: '#review'}); });
}

/* ================= Проверка ================= */
function chartMocks(){
  const P = [['l','Слушание','#c98a00'],['r','Чтение','#18804a'],['g','Грамматика','#d4213d'],['w','Письмо','#2559c9'],['s','Говорение','#6d3fd0']];
  const M = S.mocks.slice(-6);
  if (!M.length) return '<div class="empty small"><b>Пока нет пробных</b>После официального варианта впиши баллы, и здесь появится график.</div>';
  const W = 320, H = 170, L = 26, Rr = 56, T = 10, B = 26, x = i => M.length === 1 ? (L + W - Rr) / 2 : L + i * (W - L - Rr) / (M.length - 1), y = v => T + (40 - v) / 40 * (H - T - B);
  let g = '<svg class="mchart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Баллы пробных экзаменов">';
  [0, 10, 20, 30, 40].forEach(v => { g += '<line x1="' + L + '" x2="' + (W - Rr) + '" y1="' + y(v) + '" y2="' + y(v) + '" class="gl"/><text x="' + (L - 6) + '" y="' + (y(v) + 4) + '" class="ax" text-anchor="end">' + v + '</text>'; });
  g += '<line x1="' + L + '" x2="' + (W - Rr) + '" y1="' + y(24) + '" y2="' + y(24) + '" class="thr"/><text x="' + (W - Rr + 6) + '" y="' + (y(24) + 4) + '" class="ax thrt">порог 24</text>';
  P.forEach(([k, , c]) => { const pts = M.map((m, i) => m[k] == null ? null : [x(i), y(m[k])]).filter(Boolean); if (pts.length > 1) g += '<polyline points="' + pts.map(p => p.join(',')).join(' ') + '" fill="none" stroke="' + c + '" stroke-width="2.5" stroke-linejoin="round"/>'; pts.forEach(p => { g += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="' + c + '"/>'; }); });
  M.forEach((m, i) => { g += '<text x="' + x(i) + '" y="' + (H - 8) + '" class="ax" text-anchor="' + (M.length > 1 && i === 0 ? 'start' : M.length > 1 && i === M.length - 1 ? 'end' : 'middle') + '">' + fmtDate(m.at) + '</text>'; });
  g += '</svg>';
  const lastK = k => S.mocks.filter(m => m[k] != null).slice(-1)[0];
  return g + '<div class="mleg">' + P.map(([k, n, c]) => { const m = lastK(k); return '<span><i style="background:' + c + '"></i>' + n + ' <b class="' + (!m ? '' : m[k] >= 24 ? 'good' : 'bad') + '">' + (m ? m[k] : '—') + '</b>' + (m && m !== S.mocks[S.mocks.length - 1] ? ' <small>' + fmtDate(m.at) + '</small>' : '') + '</span>'; }).join('') + '</div>';
}
function viewCheck(){
  const lastOf = n => S.tests.filter(t => t.n === n).slice(-1)[0];
  const lr = Object.values(S.read).flat().sort((a, b) => b.at - a.at)[0];
  const mix = lastOf('mix'), full = lastOf('full');
  const badge = (v, mx, at, thr) => v == null ? '<span class="tbadge none">ещё не было</span>' : '<span class="tbadge ' + (v / mx >= (thr || .6) ? 'good' : 'bad') + '">' + v + '/' + mx + ' · ' + fmtDate(at) + '</span>';
  const card = (id, ic, cls, t, dur, when, b) => '<button class="tcard ' + cls + '" id="' + id + '">' + ico(ic) + '<span class="tt"><b>' + t + '</b><span class="tw">' + when + '</span><span class="tm"><span class="tdur">' + dur + '</span>' + b + '</span></span><span class="arrow">›</span></button>';
  app.innerHTML = '<h1>Проверка</h1><p class="sub">Здесь ты проверяешь уровень как на экзамене: без подсказок и с таймером.</p>' +
    '<div class="shead"><h2>Проверить себя</h2></div><div class="tcards">' +
    card('mix', 'bolt', 'q-amber', 'Экспресс-проверка', '15 мин', 'раз в неделю · 20 заданий всех типов', mix ? badge(mix.score, mix.max, mix.at) : badge()) +
    card('full', 'abc', 'q-red', 'Пробный по грамматике', '60 мин', 'раз в 3–4 недели · 75 заданий, балл из 40', full ? badge(full.score, 40, full.at) : badge()) +
    card('rd', 'book', 'q-green', 'Текст на время', '12 мин', 'когда есть 15 минут · следующий непрочитанный текст', lr ? badge(lr.score, lr.max, lr.at) : badge()) +
    '</div>' +
    '<div class="shead"><h2>Мои результаты</h2><span>официальные варианты</span></div><div class="mbox">' + chartMocks() + '<a class="btn ghost wide" href="#mocks">Вписать баллы официального варианта</a></div>' +
    '<div class="shead"><h2>Разбор недели</h2></div>' + reportCard() +
    '<p class="note center"><a href="#progress">Перенос прогресса на другое устройство</a></p>';
  document.getElementById('full').onclick = () => {
    const ids = []; GRAM.forEach(m => ids.push(...shuffle(m.items.map(i => i.id)).slice(0, m.n === 2 ? 5 : 10)));
    startTest({ids, title: 'Пробный по грамматике', back: '#check', full: true, limit: 3600});
  };
  document.getElementById('mix').onclick = () => {
    const ids = []; GRAM.forEach(m => ids.push(...shuffle(m.items.map(i => i.id)).slice(0, 2))); ids.push(...shuffle(LEX.items.map(i => i.id)).slice(0, 4));
    startTest({ids: shuffle(ids), title: 'Экспресс-проверка', back: '#check', limit: 900, tag: 'mix'});
  };
  document.getElementById('rd').onclick = () => { location.hash = '#read-' + pickText().id; };
}
function viewMocks(){
  const parts = [['l','Слушание'],['r','Чтение'],['g','Грамматика'],['w','Письмо'],['s','Говорение']];
  app.innerHTML = back('#check', 'Проверка') + '<h1>Мои пробные экзамены</h1><p class="sub">Впиши баллы после диагностики и каждого пробного экзамена из официальных вариантов. Порог 24 в каждой части.</p>' +
    (S.mocks.length ? '<div class="scroll"><table class="tbl mock"><tr><th>Вариант</th>' + parts.map(p => '<th>' + p[1].slice(0, 4) + '.</th>').join('') + '<th></th></tr>' +
      S.mocks.map((m, i) => '<tr><td>' + esc(m.name) + '<div class="note">' + new Date(m.at).toLocaleDateString('ru-RU') + '</div></td>' + parts.map(p => '<td class="' + (m[p[0]] == null ? '' : m[p[0]] >= 24 ? 'good' : 'bad') + '">' + (m[p[0]] ?? '—') + '</td>').join('') + '<td><button class="link" data-del="' + i + '">✕</button></td></tr>').join('') + '</table></div>' : '<div class="empty"><b>Пока нет записей</b>Первая запись: диагностика по образцу 2017.</div>') +
    '<h2>Добавить</h2><form id="mf" class="mform"><label class="lbl">Вариант<select name="name" class="sel"><option>Диагностика (образец 2017)</option><option>Пробный 1 (ноябрь 2022)</option><option>Пробный 2 (апрель 2023)</option><option>Пробный 3 (апрель 2024)</option><option>Другой вариант</option></select></label>' +
    '<div class="grid5">' + parts.map(p => '<label class="lbl">' + p[1] + '<input name="' + p[0] + '" type="number" inputmode="decimal" min="0" max="40" step="0.5" class="num" placeholder="—"></label>').join('') + '</div>' +
    '<button class="btn red wide" type="submit">Сохранить</button></form>';
  document.getElementById('mf').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target), m = {name: f.get('name'), at: Date.now()};
    parts.forEach(p => { const v = f.get(p[0]); if (v !== '' && v != null) m[p[0]] = Math.min(40, Math.max(0, +v)); });
    S.mocks.push(m); save(); viewMocks();
  };
  app.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { if (b.dataset.sure) { S.mocks.splice(+b.dataset.del, 1); save(); viewMocks(); } else { b.dataset.sure = 1; b.textContent = 'Удалить?'; } });
}
function viewProgress(){
  const total = GRAM.reduce((s, m) => s + m.items.length, 0), seenAll = GRAM.reduce((s, m) => s + seen(m), 0);
  const ans = Object.values(S.days).reduce((s, x) => s + x, 0);
  const rows = MODS.map(m => { const a = acc(m.n), h = S.hist[m.n] || [], lt = S.tests.filter(t => t.n === m.n).slice(-1)[0];
    return '<tr><td><a href="#m' + m.n + '">' + (m.n === 9 ? 'Чт.5' : m.n) + '. ' + esc(m.title) + '</a></td><td class="' + (a == null ? '' : a >= .6 ? 'good' : 'bad') + '">' + (a == null ? '—' : pct(a)) + '</td><td>' + h.length + '</td><td>' + (lt ? lt.score + '/5' : '—') + '</td></tr>'; }).join('');
  const reads = window.TEXTS.map(t => { const h = S.read[t.id] || [], l = h[h.length - 1]; return '<tr><td>' + esc(t.title) + '</td><td>' + (l ? l.score + '/' + l.max : '—') + '</td><td>' + (l && l.wpm ? l.wpm : '—') + '</td></tr>'; }).join('');
  app.innerHTML = back('#check', 'Проверка') + '<h1>Перенос и сброс</h1>' +
    '<h2>Перенос на другое устройство</h2><p class="note">Прогресс хранится в этом браузере. Скопируй код и вставь его на другом устройстве: данные объединятся.</p>' +
    '<div class="row"><button class="btn ghost" id="cp">Скопировать код прогресса</button></div><textarea class="io" id="io" placeholder="Сюда вставь код с другого устройства"></textarea>' +
    '<div class="row"><button class="btn ghost" id="im">Загрузить из кода</button><button class="btn ghost" id="rs">Сбросить всё</button></div><p class="note" id="msg"></p>';
  const msg = document.getElementById('msg'), io = document.getElementById('io');
  document.getElementById('cp').onclick = async () => { const code = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); io.value = code; io.select(); try { await navigator.clipboard.writeText(code); msg.textContent = 'Код скопирован.'; } catch(e) { msg.textContent = 'Выдели код в поле и скопируй вручную.'; } };
  document.getElementById('im').onclick = () => { try { const o = JSON.parse(decodeURIComponent(escape(atob(io.value.trim())))); if (!o || !o.v || typeof o.items !== 'object') throw 0; merge(o); save(); msg.textContent = 'Прогресс объединён.'; setTimeout(route, 800); } catch(e) { msg.textContent = 'Код не распознан. Скопируй его заново целиком.'; } };
  let armed = false;
  document.getElementById('rs').onclick = e => { if (!armed) { armed = true; e.target.textContent = 'Точно сбросить? Нажми ещё раз'; return; } S = blank(); save(); route(); };
}
function merge(o){
  const newer = (a, b) => !a || (b.t || b.at || 0) > (a.t || a.at || 0);
  for (const id in o.items || {}) if (newer(S.items[id], o.items[id])) S.items[id] = o.items[id];
  for (const id in o.cards || {}) if (newer(S.cards[id], o.cards[id])) S.cards[id] = o.cards[id];
  for (const n in o.hist || {}) if ((o.hist[n] || []).length > (S.hist[n] || []).length) S.hist[n] = o.hist[n];
  for (const d in o.days || {}) S.days[d] = Math.max(S.days[d] || 0, o.days[d]);
  for (const k in o.plan || {}) S.plan[k] = 1;
  for (const k in o.read || {}) if ((o.read[k] || []).length > (S.read[k] || []).length) S.read[k] = o.read[k];
  for (const k in o.rq || {}) if (!S.rq[k] || (o.rq[k].n || 0) > (S.rq[k].n || 0)) S.rq[k] = o.rq[k];
  for (const k in o.listen || {}) if ((o.listen[k] || []).length > (S.listen[k] || []).length) S.listen[k] = o.listen[k];
  for (const k in o.drafts || {}) if (k !== 'cur' && newer(S.drafts[k], o.drafts[k])) S.drafts[k] = o.drafts[k];
  const seenL = new Set(S.log.map(e => e.t + '|' + (e.i || e.l || e.c))); (o.log || []).forEach(e => { if (!seenL.has(e.t + '|' + (e.i || e.l || e.c))) S.log.push(e); }); S.log.sort((x, y) => x.t - y.t);
  for (const n in o.notes || {}) if (!S.notes[n] || ((o.notesAt || {})[n] || 0) > ((S.notesAt || {})[n] || 0)) { S.notes[n] = o.notes[n]; S.notesAt = S.notesAt || {}; S.notesAt[n] = (o.notesAt || {})[n] || 0; }
  const seenS = new Set(S.lessons.map(t => t.at)); (o.lessons || []).forEach(t => { if (!seenS.has(t.at)) S.lessons.push(t); });
  const seenT = new Set(S.tests.map(t => t.at)); (o.tests || []).forEach(t => { if (!seenT.has(t.at)) S.tests.push(t); }); S.tests.sort((x, y) => x.at - y.at);
  const seenM = new Set(S.mocks.map(t => t.at)); (o.mocks || []).forEach(t => { if (!seenM.has(t.at)) S.mocks.push(t); }); S.mocks.sort((x, y) => x.at - y.at);
}

/* ================= мои правила ================= */
function notesHTML(n){
  const t = (S.notes[n] || '').trim();
  return t ? '<div class="mynotes"><div class="mnh">Твои правила от Claude</div><div class="mnt">' + esc(t).replace(/\n/g, '<br>') + '</div></div>' : '';
}
function notesEditor(n){
  return '<details class="det"' + (S.notes[n] ? '' : '') + '><summary>' + (S.notes[n] ? 'Изменить мои правила' : 'Добавить мои правила') + '</summary>' +
    '<p class="note">Вставь сюда объяснение, которое я пришлю после отчёта. Оно будет показываться наверху правила и на разборе ошибок.</p>' +
    '<textarea class="io notes" id="notes" placeholder="Например: после «z» в значении «с кем» — Instr; dwiema для женского рода…">' + esc(S.notes[n] || '') + '</textarea>' +
    '<div class="row"><button class="btn ghost" id="saveNotes">Сохранить</button><span class="note" id="nmsg"></span></div></details>';
}
function bindNotes(n){
  const b = document.getElementById('saveNotes'); if (!b) return;
  b.onclick = () => { S.notes[n] = document.getElementById('notes').value.trim(); S.notesAt = S.notesAt || {}; S.notesAt[n] = Date.now(); save(); route(); };
}

/* ================= занятие по теме ================= */
function startLesson(n){
  const m = modOf(n);
  app.innerHTML = '<div class="bar"><a href="#m' + n + '" aria-label="Выйти">✕</a><span class="grow">Занятие: ' + esc(m.title) + '</span></div>' + stepper(1) +
    '<h1>Шаг 1. Теория</h1><p class="sub">Даже если кажется знакомым: правило подкрепляет то, что ты чувствуешь на слух. Прочитай внимательно, особенно ловушки.</p>' +
    notesHTML(n) + '<div class="fmt"><b>На экзамене:</b> ' + esc(m.fmt + (m.here ? ' ' + m.here : '')) + '</div><div class="rule">' + m.rule + '</div>' +
    '<div class="sticky"><button class="btn red wide" id="go">Правило повторил, к диагностике</button></div>';
  document.getElementById('go').onclick = () => {
    const ids = pickDiag(m, n === 2 ? 4 : 8);
    startTest({ids, title: 'Диагностика: ' + m.title, back: '#m' + n, lesson: n, limit: n === 2 ? 360 : 360});
  };
}
function stepper(k){
  const names = ['Теория', 'Диагностика', 'Разбор', 'Закрепление', 'Тест'];
  return '<ol class="stepper">' + names.map((x, i) => '<li class="' + (i + 1 < k ? 'done' : i + 1 === k ? 'on' : '') + '"><span>' + (i + 1) + '</span>' + x + '</li>').join('') + '</ol>';
}
/* Диагностика: сначала задания, где ты ошибался, потом новые */
function pickDiag(m, k){
  const wrong = shuffle(m.items.filter(it => S.items[it.id] && S.items[it.id].l === 0).map(it => it.id)).slice(0, Math.floor(k / 3));
  const fresh = shuffle(m.items.filter(it => !S.items[it.id] && !wrong.includes(it.id)).map(it => it.id));
  const rest = shuffle(m.items.filter(it => !wrong.includes(it.id) && !fresh.includes(it.id)).map(it => it.id));
  return wrong.concat(fresh, rest).slice(0, k);
}
const toks = s => new Set(String(s).toLowerCase().match(/[a-ząćęłńóśźż\-]{3,}|[a-zа-яё.\-]{3,}/gi) || []);
/* Закрепление: похожие задания того же типа (по словам в объяснении) + сами ошибки в конце */
function reinforce(n, wrongIds, used){
  const m = modOf(n), pool = m.items.filter(it => !used.includes(it.id));
  const picks = [];
  wrongIds.forEach(w => {
    const tw = toks(ITEMS[w].e + ' ' + ITEMS[w].q);
    const scored = pool.filter(it => !picks.includes(it.id)).map(it => { const t = toks(it.e + ' ' + it.q); let sc = 0; tw.forEach(x => { if (t.has(x)) sc++; }); return [it.id, sc + Math.random() * 0.5]; }).sort((a, b) => b[1] - a[1]);
    scored.slice(0, 2).forEach(x => picks.push(x[0]));
  });
  const fill = shuffle(pool.map(it => it.id).filter(id => !picks.includes(id)));
  const out = picks.slice(0, 5);
  while (out.length < 3 && fill.length) out.push(fill.shift());
  return out.concat(wrongIds.slice(0, 3));
}
function errType(it, ans){
  const r = check(it, ans).r;
  if (r === 'diac') return 'польские буквы';
  if (it.o) return 'выбор слова';
  if (it.n === 2) return 'конструкция / управление';
  const aw = fold(ans).split(' '), bw = fold(it.a[0]).split(' ');
  if (aw.length !== bw.length) return 'не та конструкция';
  const pre = (x, y) => { let p = 0; while (p < x.length && p < y.length && x[p] === y[p]) p++; return p; };
  const diff = aw.map((w, i) => [w, bw[i]]).filter(([x, y]) => x !== y);
  return diff.every(([x, y]) => pre(x, y) >= Math.min(3, y.length - 1)) ? 'окончание / форма' : 'не то слово / образование';
}
function lessonReview(s){
  const n = s.lesson, m = modOf(n);
  const res = s.q.map((x, k) => ({id: x.id, ans: s.ans[k], ok: ['ok', 'soft'].includes(check(ITEMS[x.id], s.ans[k]).r)}));
  const wrong = res.filter(r => !r.ok), right = res.length - wrong.length;
  S.lessons.push({n, at: Date.now(), diag: right, of: res.length}); save();
  const rf = reinforce(n, wrong.map(w => w.id), res.map(r => r.id));
  app.innerHTML = '<div class="bar"><a href="#m' + n + '">✕</a><span class="grow">Занятие: ' + esc(m.title) + '</span></div>' + stepper(3) +
    '<h1>Шаг 3. Разбор: ' + right + ' из ' + res.length + '</h1>' +
    (wrong.length ? '<p class="sub">Вот где слух подвёл. Прочитай объяснение к каждой ошибке и найди это место в правиле.</p>' : '<p class="sub">Диагностика без ошибок. Закрепим на новых заданиях и перейдём к тесту.</p>') +
    notesHTML(n) +
    wrong.map(w => { const it = ITEMS[w.id]; return '<div class="errcard"><div class="tag">' + esc(errType(it, w.ans)) + '</div>' + (it.src ? '<div class="note">' + esc(it.src) + ' (' + esc(it.w) + ')</div>' : '') + '<div class="q">' + fillQ(it.q, rd(it)) + '</div><p>Твой ответ: <span class="yours">' + esc(w.ans) + '</span></p><p>' + esc(it.e) + '</p></div>'; }).join('') +
    (wrong.length ? '<details class="det"><summary>Открыть правило ещё раз</summary><div class="rule">' + m.rule + '</div></details>' : '') +
    '<div class="sticky"><button class="btn red wide" id="go">Шаг 4. Закрепить: ' + plural(rf.length, 'задание', 'задания', 'заданий') + '</button></div>';
  document.getElementById('go').onclick = () => startPractice({ids: rf, title: 'Закрепление: ' + m.title, back: '#m' + n, lessonN: n});
  updateBadge();
}
function lessonDone(s){
  { const c = curWeek(); for (let j = c; j >= Math.max(0, c - 1); j--) if (WEEK[j] && WEEK[j].n === s.lessonN) { markStep(j, 'T'); break; } }
  const n = s.lessonN, m = modOf(n), wrong = s.log.filter(x => !x.ok);
  app.innerHTML = '<div class="bar"><a href="#m' + n + '">✕</a><span class="grow">Занятие: ' + esc(m.title) + '</span></div>' + stepper(5) +
    '<h1>Закрепление: ' + s.right + ' из ' + s.total + '</h1>' +
    (wrong.length ? '<ul class="res">' + wrong.map(x => { const it = ITEMS[x.id]; return '<li><div class="q">' + fillQ(it.q, rd(it)) + '</div><div class="note">Твой ответ: <span class="bad">' + esc(x.ans) + '</span> · ' + esc(it.e) + '</div></li>'; }).join('') + '</ul>' : '<p>Всё верно, правило работает.</p>') +
    '<h2>Шаг 5. Тест</h2><p class="sub">Теперь без подсказок. Всё, что пройдено сегодня, проверяется как на экзамене. Ошибки попадут в отчёт недели.</p>' +
    '<div class="mods"><button class="btn red wide" id="t1">Мини-экзамен: 5 баллов</button><button class="btn ghost wide" id="t2">Ещё 10 заданий с разбором</button><a class="btn ghost wide" href="#check">Пробный по всей грамматике</a></div>';
  const max = n === 2 ? 5 : 10;
  document.getElementById('t1').onclick = () => startTest({ids: shuffle(m.items.map(it => it.id)).slice(0, max), title: 'Мини-экзамен: ' + m.title, back: '#m' + n + '-train', n, limit: 450});
  document.getElementById('t2').onclick = () => startPractice({ids: pickFrom(m, 10), title: m.title, back: '#m' + n + '-train'});
  updateBadge();
}

/* ================= отчёт недели ================= */
function weekStart(off){ const d = new Date(); const day = (d.getDay() + 6) % 7; return new Date(d.getFullYear(), d.getMonth(), d.getDate() - day - 7 * off); }
function weekKey(off){ const w = weekStart(off); return w.getFullYear() + '-' + (w.getMonth() + 1) + '-' + w.getDate(); }
function weekData(off){
  const a = weekStart(off).getTime(), b = a + 7 * 86400000, pa = a - 7 * 86400000;
  const inW = t => t >= a && t < b, inP = t => t >= pa && t < a;
  const L = S.log.filter(e => inW(e.t)), PL = S.log.filter(e => inP(e.t));
  const it = L.filter(e => e.i && ITEMS[e.i]), pit = PL.filter(e => e.i && ITEMS[e.i]);
  const days = new Set(L.map(e => new Date(e.t).toDateString())).size;
  const byMod = {};
  MODS.forEach(m => {
    const w = it.filter(e => ITEMS[e.i].n === m.n), p = pit.filter(e => ITEMS[e.i].n === m.n);
    if (!w.length && !p.length) return;
    byMod[m.n] = {n: w.length, ok: w.filter(e => e.ok).length, pn: p.length, pok: p.filter(e => e.ok).length};
  });
  /* ошибки: по заданию, с последним ответом и числом промахов */
  const errs = {};
  it.filter(e => !e.ok).forEach(e => { const x = errs[e.i] = errs[e.i] || {id: e.i, cnt: 0}; x.cnt++; x.ans = e.a; });
  /* исправлено: ошибка была раньше, а на этой неделе последний ответ верный */
  const fixed = [];
  const lastW = {}; it.forEach(e => { lastW[e.i] = e; });
  Object.values(lastW).forEach(e => { if (e.ok && S.log.some(x => x.i === e.i && !x.ok && x.t < e.t)) fixed.push(e.i); });
  Object.keys(errs).forEach(id => { if (lastW[id] && lastW[id].ok) errs[id].fixedNow = 1; });
  const types = {};
  Object.values(errs).forEach(x => { const t = errType(ITEMS[x.id], x.ans); types[t] = (types[t] || 0) + x.cnt; });
  const reads = []; Object.keys(S.read).forEach(k => S.read[k].forEach(r => { if (inW(r.at)) reads.push(Object.assign({id: k}, r)); }));
  const lis = L.filter(e => e.l), cards = L.filter(e => e.c);
  const tests = S.tests.filter(t => inW(t.at)), mocks = S.mocks.filter(t => inW(t.at)), lessons = S.lessons.filter(t => inW(t.at));
  return {a, b, days, total: it.length, ok: it.filter(e => e.ok).length, byMod, errs: Object.values(errs), fixed, types, reads, lis, cards, tests, mocks, lessons};
}
function reportCard(){
  const w = weekData(0), ne = w.errs.length;
  return '<a class="report" href="#report"><div><div class="rl">Отчёт недели</div><b>Скопировать для Claude</b><span>' + (w.total ? plural(w.total, 'ответ', 'ответа', 'ответов') + ' · ' + plural(ne, 'ошибка', 'ошибки', 'ошибок') + ' · ' + plural(w.days, 'день', 'дня', 'дней') : 'на этой неделе пока нет ответов') + '</span></div><svg viewBox="0 0 24 24"><path d="M8 4h9a2 2 0 012 2v11M5 8h9a2 2 0 012 2v10H7a2 2 0 01-2-2z"/></svg></a>';
}
const fmtDate = t => { const d = new Date(t); return d.getDate() + ' ' + MON[d.getMonth()]; };
function buildReport(w){
  const L = [];
  const pc = (a, b) => b ? Math.round(a / b * 100) + '%' : '—';
  L.push('# Отчёт Polski C1 · неделя ' + fmtDate(w.a) + ' – ' + fmtDate(w.b - 86400000));
  L.push('До экзамена ' + plural(daysLeft(), 'день', 'дня', 'дней') + '. Занимался ' + plural(w.days, 'день', 'дня', 'дней') + ' из 7, ответов в заданиях: ' + w.total + ', точность ' + pc(w.ok, w.total) + '.');
  const ns = nextSession(); if (ns) L.push('Сейчас по плану: неделя ' + (ns[0] + 1) + ', «' + window.PLAN[ns[0]].t + '». Сделано занятий плана: ' + planDone().join(' из ') + '.');
  L.push('');
  L.push('## Точность по типам заданий (эта неделя → прошлая)');
  const mods = Object.keys(w.byMod);
  if (!mods.length) L.push('Заданий не было.');
  mods.forEach(n => { const x = w.byMod[n], m = modOf(+n); L.push('- ' + (n == 9 ? m.title + ' (чтение, задание 5)' : n + '. ' + m.title + ' (' + m.pl + ')') + ': ' + (x.n ? pc(x.ok, x.n) + ' из ' + x.n : 'не решал') + ' → прошлая: ' + (x.pn ? pc(x.pok, x.pn) + ' из ' + x.pn : '—')); });
  if (w.lessons.length) L.push('Занятий по шагам: ' + w.lessons.length + ' (' + w.lessons.map(l => modOf(l.n).title + ', диагностика ' + l.diag + '/' + l.of).join('; ') + ').');
  const tl = Object.entries(w.types).sort((a, b) => b[1] - a[1]);
  if (tl.length) { L.push(''); L.push('## Типы ошибок (автоматическая догадка приложения, может быть неверной)'); tl.forEach(([t, c]) => L.push('- ' + t + ': ' + c)); }
  L.push('');
  L.push('## Ошибки недели');
  if (!w.errs.length) L.push('Ошибок нет.');
  const grp = {}; w.errs.forEach(x => { const n = ITEMS[x.id].n; (grp[n] = grp[n] || []).push(x); });
  Object.keys(grp).sort((a, b) => a - b).forEach(n => {
    const m = modOf(+n); L.push('### ' + (n == 9 ? 'Слово в контексте' : n + '. ' + m.title) + ' — ' + grp[n].length);
    grp[n].forEach(x => {
      const it = ITEMS[x.id];
      L.push('- ' + (it.src ? it.src + ' [' + it.w + '] → ' : '') + it.q.replace('___', '___') + (it.o ? ' (варианты: ' + it.o.join(' / ') + ')' : ''));
      L.push('  мой ответ: «' + x.ans + '» · верно: «' + it.a[0] + '» · тип: ' + errType(it, x.ans) + (x.cnt > 1 ? ' · ошибся ' + x.cnt + ' раза' : '') + (x.fixedNow ? ' · потом ответил верно' : ''));
    });
  });
  if (w.fixed.length) { L.push(''); L.push('## Исправлено (раньше ошибался, теперь верно): ' + w.fixed.length); w.fixed.slice(0, 15).forEach(id => L.push('- ' + ITEMS[id].q.replace('___', '«' + ITEMS[id].a[0] + '»'))); }
  L.push('');
  L.push('## Чтение');
  if (!w.reads.length) L.push('Тексты не решал.');
  w.reads.forEach(r => { const t = window.TEXTS.find(x => x.id === r.id); L.push('- «' + t.title + '» (' + window.READ_TYPES[t.type].name + '): ' + r.score + '/' + r.max + ', время ' + fmtTime(r.sec) + (r.wpm ? ', скорость ' + r.wpm + ' слов/мин' : '')); });
  L.push('');
  L.push('## Слушание и слова');
  L.push('- Слушание: ' + (w.lis.length ? w.lis.filter(e => e.ok).length + ' из ' + w.lis.length + ' верно' : 'не занимался'));
  const wl = w.lis.filter(e => !e.ok).map(e => { const [id, qi] = e.l.split('.');
    if (id === window.LISTEN_MATCH.id) return 'Сопоставление: Osoba ' + qi;
    if (id === window.LISTEN_SHORT.id) return 'Краткий ответ: ' + window.LISTEN_SHORT.qs[+qi].q;
    const x = window.LISTEN.find(y => y.id === id); return !x ? id : qi != null ? x.tf[+qi].q : x.q; });
  if (wl.length) L.push('  ошибки: ' + wl.join(' | '));
  const cw = w.cards.filter(e => !e.ok).map(e => CARDS[e.c].f);
  L.push('- Карточки: повторено ' + w.cards.length + ', не вспомнил ' + cw.length + (cw.length ? ' (' + [...new Set(cw)].slice(0, 20).join(', ') + ')' : '') + ', выучено всего ' + cardsLearned());
  if (w.tests.length || w.mocks.length) {
    L.push(''); L.push('## Проверки');
    w.tests.forEach(t => L.push('- ' + (t.n === 'full' ? 'Пробный по грамматике: ' + t.score + '/40' : 'Мини-экзамен «' + modOf(t.n).title + '»: ' + t.score + '/5') + ', ' + fmtTime(t.sec)));
    w.mocks.forEach(m => L.push('- ' + m.name + ': слушание ' + (m.l ?? '—') + ', чтение ' + (m.r ?? '—') + ', грамматика ' + (m.g ?? '—') + ', письмо ' + (m.w ?? '—') + ', говорение ' + (m.s ?? '—')));
  }
  const nts = Object.keys(grp).filter(n => (S.notes[n] || '').trim());
  if (nts.length) { L.push(''); L.push('## Мои правила по темам с ошибками'); nts.forEach(n => L.push('### ' + modOf(+n).title + '\n' + S.notes[n].trim())); }
  L.push('');
  L.push('## Что сделать');
  L.push(REPORT_TASK);
  return L.join('\n');
}
function viewReport(off){
  const w = weekData(off), txt = buildReport(w);
  const tl = Object.entries(w.types).sort((a, b) => b[1] - a[1]);
  app.innerHTML = back('#check', 'Проверка') +
    '<div class="seg wide"><button data-o="0" class="' + (off === 0 ? 'sel' : '') + '">Эта неделя</button><button data-o="1" class="' + (off === 1 ? 'sel' : '') + '">Прошлая</button></div>' +
    '<section class="rephero"><div class="rl">Отчёт · ' + fmtDate(w.a) + ' – ' + fmtDate(w.b - 86400000) + '</div>' +
    '<div class="repnums"><div><b>' + w.days + '<small>/7</small></b><span>дней</span></div><div><b>' + w.total + '</b><span>ответов</span></div><div><b>' + (w.total ? Math.round(w.ok / w.total * 100) : 0) + '<small>%</small></b><span>точность</span></div><div><b>' + w.errs.length + '</b><span>ошибок</span></div></div>' +
    '<button class="btn light wide" id="copy"><svg viewBox="0 0 24 24" class="ic"><path d="M8 4h9a2 2 0 012 2v11M5 8h9a2 2 0 012 2v10H7a2 2 0 01-2-2z"/></svg>Скопировать для Claude</button>' +
    '<p class="rmsg" id="msg">Скопируй и вставь в чат проекта. Я найду закономерности и пришлю правила и задания на твои ошибки.</p></section>' +
    (tl.length ? '<h2>Где ошибаешься</h2><div class="types">' + tl.map(([t, c]) => '<div class="trow"><span>' + esc(t) + '</span><div class="tb"><i style="width:' + (c / tl[0][1] * 100) + '%"></i></div><b>' + c + '</b></div>').join('') + '</div>' : '') +
    (Object.keys(w.byMod).length ? '<h2>По типам заданий</h2><div class="scroll"><table class="tbl"><tr><th>Тип</th><th>Неделя</th><th>Прошлая</th></tr>' + Object.keys(w.byMod).map(n => { const x = w.byMod[n]; return '<tr><td>' + (n == 9 ? 'Слово в контексте' : n + '. ' + esc(modOf(+n).title)) + '</td><td class="' + (x.n ? (x.ok / x.n >= .6 ? 'good' : 'bad') : '') + '">' + (x.n ? pct(x.ok / x.n) : '—') + '</td><td>' + (x.pn ? pct(x.pok / x.pn) : '—') + '</td></tr>'; }).join('') + '</table></div>' : '') +
    '<details class="det"><summary>Посмотреть текст отчёта</summary><pre class="rep">' + esc(txt) + '</pre></details>' +
    '<p class="note">После моего ответа вставь правило в «Мои правила» нужной темы: оно будет показываться наверху правила и на разборе ошибок.</p>';
  app.querySelectorAll('.seg button').forEach(b => b.onclick = () => viewReport(+b.dataset.o));
  document.getElementById('copy').onclick = async e => {
    const btn = e.currentTarget, msg = document.getElementById('msg');
    try { await navigator.clipboard.writeText(txt); btn.classList.add('copied'); btn.lastChild.textContent = 'Скопировано'; msg.textContent = 'Теперь вставь отчёт в чат проекта.'; S.reportWeek = weekKey(off); { const c = curWeek() - off; if (c >= 0) markStep(c, 'R'); } save(); }
    catch(err) { const pre = app.querySelector('pre.rep'); pre.closest('details').open = true; const r = document.createRange(); r.selectNodeContents(pre); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); msg.textContent = 'Текст выделен ниже: скопируй его вручную.'; }
  };
}

/* ================= План ================= */
function copyTxt(t, btn){
  const ok = () => { const o = btn.textContent; btn.textContent = 'Скопировано'; btn.classList.add('copied'); setTimeout(() => { btn.textContent = o; btn.classList.remove('copied'); }, 2500); };
  if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, () => { prompt('Скопируй текст:', t); }); else prompt('Скопируй текст:', t);
}
const MONTHS = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
function weekTag(i){ const W = WEEK[i] || {}; return W.n ? ['q-red', 'Грамматика'] : W.k === 'mock' ? ['q-amber', 'Пробный'] : W.k === 'diag' ? ['q-blue', 'Все части'] : W.k === 'weak' ? ['q-blue', 'Запас'] : ['q-violet', 'Финиш']; }
function ring(v, tot){ const r = 30, c = 2 * Math.PI * r, f = tot ? v / tot : 0; return '<svg class="ring" viewBox="0 0 72 72"><circle cx="36" cy="36" r="' + r + '" class="rbg"/><circle cx="36" cy="36" r="' + r + '" class="rfg" stroke-dasharray="' + (c * f).toFixed(1) + ' ' + c.toFixed(1) + '"/><text x="36" y="34" text-anchor="middle" class="rv">' + v + '</text><text x="36" y="48" text-anchor="middle" class="rt">из ' + tot + '</text></svg>'; }
function viewPlan(){
  const W = window.PLAN, c = curWeek(), [dn, tot] = planDone(), ns = nextSession(), cw = W[c], st = weekSteps(c);
  const ICK = {T: 'book', B: 'bolt', R: 'check'}, SN = {T: ['Теория', '1 ч'], B: ['Задания', '2 ч'], R: ['Разбор', '30 мин']};
  const bl = blockRounds(c), bd = bl.filter(x => (S.blk[c] || {})[x.id]).length;
  const tile = k => { const x = st[k], done = stepDone(c, k), ext = x.href && /^http/.test(x.href);
    return '<div class="ptile2' + (done ? ' dn' : '') + (ns && ns[0] === c && ns[1] === k ? ' cur' : '') + '"><button class="pchk" data-k="' + c + '-' + k + '" aria-label="Отметить">' + (done ? '✓' : '') + '</button>' + ico(ICK[k]) +
      '<b>' + SN[k][0] + '</b><span class="pdur">' + SN[k][1] + '</span><span class="pd">' + esc(k === 'B' ? 'Раунды: ' + bd + ' из ' + bl.length : x.t) + '</span>' +
      (x.href ? '<a class="pgo" href="' + x.href + '"' + (ext ? ' target="_blank" rel="noopener">PDF ↗' : '>' + (k === 'T' ? 'Урок' : k === 'B' ? 'Открыть' : 'Отчёт') + ' ›') + '</a>' : '') + '</div>'; };
  const extra = (w, i) => { const x = w.s.map((s2, k) => s2 ? [s2, k] : null).filter(Boolean).filter(([s2, k]) => !(WEEK[i] && (WEEK[i].k === 'mock' || WEEK[i].n) && k === 0));
    return x.length ? '<details class="extra"><summary>Если есть свободное время · ' + x.length + '</summary>' + x.map(([s2]) => { const ext = /^http/.test(s2[3] || ''), body = '<b>' + esc(s2[0]) + (ext ? ' <em class="pdf">PDF ↗</em>' : s2[3] ? ' ›' : '') + '</b><span>' + esc(s2[1]) + '</span>'; return s2[3] ? '<a class="xs" href="' + s2[3] + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + body + '</a>' : '<div class="xs">' + body + '</div>'; }).join('') + '</details>' : ''; };
  let html = '<h1>Путь к C1</h1>' +
    '<section class="phero"><div><div class="rvl">Неделя ' + (c + 1) + ' из ' + W.length + '</div><div class="phw">' + esc(cw.t) + '</div><div class="rvm">' + plural(daysLeft(), 'день', 'дня', 'дней') + ' до экзамена</div>' +
      (ns ? '<button class="btn light" id="nx">Дальше: ' + SN[ns[1]][0].toLowerCase() + '</button>' : '') + '</div>' + ring(dn, tot) + '</section>' +
    '<div class="shead"><h2>Эта неделя</h2></div><p class="sub tight">' + esc(cw.g) + '</p>' +
    '<div class="ptiles2">' + STEPK.map(tile).join('') + '</div>' +
    (st.T.claude ? '<button class="btn ghost wide" data-cp="' + c + '">Скопировать запрос для Claude на теорию</button>' : '') + extra(cw, c) +
    '<div class="shead"><h2>Все недели</h2><span>' + dn + ' из ' + tot + ' шагов</span></div><div class="weeks">';
  let mon = -1;
  W.forEach((w, i) => {
    const d = P(w.d), done = STEPK.filter(k => stepDone(i, k)).length, [tc, tl] = weekTag(i), m = WEEK[i] && WEEK[i].k === 'mock';
    if (d.getMonth() !== mon) { mon = d.getMonth(); html += '<div class="mon">' + MONTHS[mon] + '</div>'; }
    const stc = done === 3 ? 'ok' : i < c ? 'miss' : i === c ? 'now' : '';
    html += '<details class="wk2' + (m ? ' mile' : '') + (i === c ? ' cur' : '') + '"><summary><span class="wn ' + stc + '">' + (done === 3 ? '✓' : m ? '⚑' : i + 1) + '</span><span class="wtt"><b>' + esc(w.t) + '</b><span>' + fmtD(d) + ' – ' + fmtD(addD(d, 6)) + (i < c && done < 3 ? ' · пропущено ' + (3 - done) : done ? ' · ' + done + '/3' : '') + '</span></span>' + (WEEK[i] && WEEK[i].n ? '<span class="wdots">' + STEPK.map(k => '<i class="' + (stepDone(i, k) ? 'on' : '') + '"></i>').join('') + '</span>' : '<span class="wtag ' + tc + '">' + esc(tl) + '</span>') + '</summary>' +
      '<p class="wg">' + esc(w.g) + '</p><div class="wsteps">' + STEPK.map(k => '<label class="wst"><input type="checkbox" class="chk" data-k="' + i + '-' + k + '"' + (stepDone(i, k) ? ' checked' : '') + '><span><b>' + SN[k][0] + ' · ' + SN[k][1] + '</b> ' + esc(weekSteps(i)[k].t) + '</span></label>').join('') + '</div>' +
      '<div class="sbtn">' + (weekSteps(i).T.claude ? '<button class="btn small" data-cp="' + i + '">Запрос для Claude</button>' : '') + '<a class="btn small ghost" href="#block-' + i + '">Блок заданий</a>' + (m && weekSteps(i).T.href ? '<a class="btn small ghost" href="' + weekSteps(i).T.href + '" target="_blank" rel="noopener">Вариант, PDF ↗</a>' : '') + '</div>' + (i !== c ? extra(w, i) : '') + '</details>';
  });
  html += (mon === 3 ? '' : '<div class="mon">Апрель</div>') + '<div class="wk2 mile exam"><div class="sumx"><span class="wn ok">!</span><span class="wtt"><b>Экзамен C1</b><span>' + EXAM_TXT + '</span></span></div></div></div>';
  app.innerHTML = html;
  const nx = document.getElementById('nx'); if (nx) nx.onclick = () => { const x = weekSteps(ns[0])[ns[1]]; if (x.href && /^http/.test(x.href)) window.open(x.href, '_blank', 'noopener'); else if (x.href) location.hash = x.href; else copyTxt(claudePrompt(ns[0]), nx); };
  app.querySelectorAll('.pchk').forEach(b => b.onclick = () => { const k = b.dataset.k; if (S.plan[k]) delete S.plan[k]; else S.plan[k] = 1; save(); viewPlan(); });
  app.querySelectorAll('.chk').forEach(ch => ch.onchange = () => { if (ch.checked) S.plan[ch.dataset.k] = 1; else delete S.plan[ch.dataset.k]; save(); });
  app.querySelectorAll('[data-cp]').forEach(b => b.onclick = () => copyTxt(claudePrompt(+b.dataset.cp), b));
}

window.addEventListener('hashchange', route);
/* Ссылка на тот же адрес (например «Выйти» из теста, начатого на «Проверке») не меняет hash, поэтому перерисовываем сами */
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[href^="#"]');
  if (!a || e.defaultPrevented || a.target) return;
  if (a.getAttribute('href') === (location.hash || '#home')) { e.preventDefault(); route(); }
});
route();
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude|anthropic/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
}
