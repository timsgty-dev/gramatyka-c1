{
'use strict';
/* ================= основа ================= */
const KEY = 'c1pl.v1';
const EXAM = new Date(2027, 3, 10);
const INT = {1:1, 2:3, 3:7, 4:16, 5:35};
const LETTERS = ['ą','ć','ę','ł','ń','ó','ś','ź','ż'];
const MODS = window.BANK, GRAM = MODS.filter(m => m.n <= 8), LEX = MODS.find(m => m.n === 9);
const ITEMS = {};
MODS.forEach(m => m.items.forEach(it => { ITEMS[it.id] = Object.assign({n: m.n}, it); }));
const CARDS = {};
window.DECKS.forEach(d => d.cards.forEach((c, i) => { CARDS[d.key + i] = {deck: d.key, f: c[0], b: c[1], x: c[2]}; }));
const app = document.getElementById('app');

function blank(){ return {v:2, items:{}, hist:{}, tests:[], days:{}, cards:{}, read:{}, listen:{}, plan:{}, mocks:[], drafts:{}, vdir:'pl', speak:0, rate:1, log:[], notes:{}, lessons:[]}; }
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
function due(){ const t = today(); return Object.keys(S.items).filter(id => ITEMS[id] && S.items[id].b > 0 && S.items[id].d <= t); }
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
  if (!ok) { r.b = 1; r.d = t + INT[1]; r.w = String(ans).slice(0, 120); }
  else if (r.b > 0 && (mode === 'review' || r.d <= t)) {
    r.b++;
    if (r.b > 5) { r.b = 0; r.m = 1; delete r.w; } else r.d = t + INT[r.b];
  }
  S.items[id] = r; logEv({i: id, a: String(ans).slice(0, 120), ok: ok ? 1 : 0, m: mode}); save();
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
  if (/^(m\d|read|listen|vocab|write|speak)/.test(h)) return 'learn';
  if (/^(mocks|progress|report)/.test(h)) return 'check';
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
    home: viewHome, learn: viewLearn, review: viewReview, check: viewCheck, plan: viewPlan,
    read: viewRead, listen: viewListen, vocab: viewVocab, write: () => viewWrite('rule'), 'write-tpl': () => viewWrite('tpl'), 'write-pad': () => viewWrite('pad'),
    speak: () => viewSpeak('rule'), 'speak-train': () => viewSpeak('train'), mocks: viewMocks, progress: viewProgress, report: () => viewReport(0)
  };
  let m;
  if (go[h]) go[h]();
  else if ((m = /^m([1-9])(?:-(rule|train))?$/.exec(h))) viewModule(+m[1], m[2] || 'rule');
  else if ((m = /^read-(r\d+)$/.exec(h))) viewText(m[1]);
  else if ((m = /^vocab-(\w+)$/.exec(h))) viewDeck(m[1]);
  else viewHome();
  window.scrollTo(0, 0);
}
function updateBadge(){
  const d = due().length + cardsDue().length, el = document.getElementById('revBadge');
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
const KINDS = ['Грамматика', 'Чтение', 'Письмо, слушание, говорение'];
function curWeek(){ const n = new Date(); const t = new Date(n.getFullYear(), n.getMonth(), n.getDate()); let i = 0; window.PLAN.forEach((w, j) => { if (P(w.d) <= t) i = j; }); return i; }
function nextSession(){
  const W = window.PLAN, c = curWeek();
  for (let i = c; i < W.length; i++) for (let k = 0; k < 3; k++) if (W[i].s[k] && !S.plan[i + '-' + k]) return [i, k];
  return null;
}
function planDone(){ let n = 0, t = 0; window.PLAN.forEach((w, i) => w.s.forEach((s, k) => { if (s) { t++; if (S.plan[i + '-' + k]) n++; } })); return [n, t]; }

/* ================= Сегодня ================= */
function partRow(name, est, note){
  if (!est) return '<div class="part"><div class="pn">' + name + '</div><div class="pv none">нет данных</div><div class="pnote">' + note + '</div></div>';
  const v = est.v;
  return '<div class="part"><div class="pn">' + name + '</div><div class="pv ' + (v >= 24 ? 'good' : 'bad') + '">' + v.toFixed(0) + '<small>/40</small></div>' + meterHTML(v, 40, 24) + '<div class="pnote">' + note + '</div></div>';
}
function viewHome(){
  const ns = nextSession(), W = window.PLAN;
  let planCard = '<div class="today"><div class="lab">План выполнен</div><h2>Удачи на экзамене!</h2></div>';
  if (ns) {
    const [i, k] = ns, s = W[i].s[k];
    planCard = '<div class="today"><div class="lab">' + (i === curWeek() ? 'Сегодня по плану' : 'Следующее по плану') + ' · неделя ' + (i + 1) + ' · ' + KINDS[k] + '</div>' +
      '<h2>' + esc(s[0]) + '</h2><p>' + esc(s[1]) + '</p>' +
      '<div class="row">' + (s[3] ? '<a class="btn light" href="' + s[3] + '"' + (/^http/.test(s[3]) ? ' target="_blank" rel="noopener">Варианты ↗' : '>Открыть') + '</a>' : '') + '<button class="btn ghostw" id="mark">Готово</button><a class="btn ghostw" href="#plan">Весь план</a></div></div>';
  }
  const dg = due().length, dc = cardsDue().length;
  const g = gramEstimate(), mk = S.mocks[S.mocks.length - 1];
  const gEst = g.known === 8 ? {v: g.sum} : null;
  app.innerHTML =
    '<h1>Привет! До экзамена ' + plural(daysLeft(), 'день', 'дня', 'дней') + '</h1>' +
    '<p class="sub">' + (S.days[today()] ? 'Сегодня уже ' + plural(S.days[today()], 'ответ', 'ответа', 'ответов') + '. ' : '') + (streak() > 1 ? 'Серия: ' + plural(streak(), 'день', 'дня', 'дней') + ' подряд.' : 'Даже 10 минут в день дают результат.') + '</p>' +
    planCard + ([0, 5, 6].includes(new Date().getDay()) && S.reportWeek !== weekKey(0) ? reportCard() : '') +
    ((dg || dc) ? '<a class="cta" href="#review"><b>Повторить: ' + (dg ? plural(dg, 'ошибка', 'ошибки', 'ошибок') : '') + (dg && dc ? ' и ' : '') + (dc ? plural(dc, 'слово', 'слова', 'слов') : '') + '</b><span>Интервальное повторение. Займёт ' + Math.max(2, Math.round((dg * 30 + dc * 8) / 60)) + ' мин.</span></a>' : '') +
    '<h2>Быстрая сессия</h2><div class="quick">' +
    '<button class="qbtn" id="q1"><b>10 заданий</b><span>грамматика, слабые темы</span></button>' +
    '<a class="qbtn" href="#vocab"><b>Слова</b><span>карточки C1</span></a>' +
    '<button class="qbtn" id="q3"><b>Текст на время</b><span>чтение, 12 мин</span></button>' +
    '<a class="qbtn" href="#listen"><b>Слушание</b><span>новости на слух</span></a></div>' +
    '<h2>Готовность по частям</h2><p class="sub">Порог 24 из 40 в каждой части. Цель с запасом: 30+.</p><div class="parts">' +
    partRow('Слушание', listenEstimate(), 'по заданиям «Слушания», нужно 5+ ответов') +
    partRow('Чтение', readEstimate(), 'по текстам и «Слову в контексте», нужно 2+ результата') +
    partRow('Грамматика', gEst, gEst ? 'прогноз по 8 типам' : 'проверено типов: ' + g.known + ' из 8') +
    partRow('Письмо', mk && mk.w != null ? {v: mk.w} : null, 'из последнего пробного') +
    partRow('Говорение', mk && mk.s != null ? {v: mk.s} : null, 'из последнего пробного') +
    '</div><p class="note"><a href="#mocks">Вписать баллы пробного экзамена</a> · <a href="#progress">Подробный прогресс</a></p>';
  const mark = document.getElementById('mark');
  if (mark) mark.onclick = () => { S.plan[ns[0] + '-' + ns[1]] = 1; save(); viewHome(); };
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
  const sec = (href, title, sub, extra) => '<a class="mod" href="' + href + '"><span><span class="t">' + title + '</span><div class="p">' + sub + '</div>' + (extra || '') + '</span><span class="arrow">›</span></a>';
  const gm = m => { const a = acc(m.n); return '<a class="mod" href="#m' + m.n + '"><span class="n">' + m.n + '</span><span><span class="t">' + esc(m.title) + '</span><div class="p">' + esc(m.pl) + ' · ' + seen(m) + '/' + m.items.length + '</div><div class="mini"><i style="width:' + (a == null ? 0 : a * 100) + '%"></i><b></b></div></span><span class="pct ' + (a == null ? '' : a >= .6 ? 'good' : 'bad') + '">' + (a == null ? '—' : pct(a)) + '</span></a>'; };
  const decks = window.DECKS.reduce((s, d) => s + d.cards.length, 0);
  app.innerHTML =
    '<h1>Учить</h1><p class="sub">Все части экзамена. В каждой теме сначала правило, потом задания с разбором.</p>' +
    '<h2>Грамматика · 8 типов заданий</h2><div class="mods">' + GRAM.map(gm).join('') + '</div>' +
    '<h2>Чтение</h2><div class="mods">' +
    sec('#read', 'Тексты в формате экзамена', window.TEXTS.length + ' текстов · TAK/NIE/BI, выбор, вставка, сопоставление · скорость чтения') +
    gm(LEX).replace('<span class="n">9</span>', '<span class="n">5</span>') + '</div>' +
    '<h2>Слова</h2><div class="mods">' + sec('#vocab', 'Карточки C1', decks + ' карточек: управление, коллокации, связки, ложные друзья', '<div class="p">выучено ' + cardsLearned() + '</div>') + '</div>' +
    '<h2>Слушание, письмо, говорение</h2><div class="mods">' +
    sec('#listen', 'Слушание', 'новости и репортажи, озвучивает телефон') +
    sec('#write', 'Письмо', 'критерии, структура эссе, шаблоны, черновик с таймером') +
    sec('#speak', 'Говорение', 'формат, фразы, тренировка с таймером и записью') + '</div>';
}

/* ================= модуль заданий ================= */
function viewModule(n, tab){
  const m = modOf(n), a = acc(n), isLex = n === 9;
  app.innerHTML = back(isLex ? '#read' : '#learn', isLex ? 'Чтение' : 'Учить') +
    '<h1>' + (isLex ? '' : n + '. ') + esc(m.title) + '</h1><p class="sub">' + esc(m.pl) + (a != null ? ' · точность ' + pct(a) : '') + '</p>' +
    (isLex ? '' : '<button class="lessonbtn" id="lesson"><b>Занятие по теме</b><span>теория → диагностика → разбор → закрепление → тест</span></button>') +
    '<div class="tabs"><button data-t="rule" class="' + (tab === 'rule' ? 'on' : '') + '">Правило</button><button data-t="train" class="' + (tab === 'train' ? 'on' : '') + '">Задания</button></div><div id="tab"></div>';
  app.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { history.replaceState(null, '', '#m' + n + '-' + b.dataset.t); route(); });
  const box = document.getElementById('tab');
  const lb = document.getElementById('lesson'); if (lb) lb.onclick = () => startLesson(n);
  if (tab === 'rule') {
    box.innerHTML = notesHTML(n) + '<div class="fmt"><b>На экзамене:</b> ' + esc(m.fmt) + '</div><div class="rule">' + m.rule + '</div>' + notesEditor(n) + '<div class="row"><button class="btn red wide" id="go">К заданиям</button></div>';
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
  const rest = m.items.filter(it => S.items[it.id]).map(it => it.id).sort((x, y) => (S.items[x].l - S.items[y].l) || (S.items[x].t - S.items[y].t));
  return fresh.concat(rest).slice(0, k);
}

/* ================= сессия заданий ================= */
function startPractice(o){
  if (!o.ids.length) return;
  sess = {kind:'practice', mode: o.mode || 'practice', title: o.title, back: o.back || '#home', q: o.ids.map(id => ({id, re:false})), i:0, right:0, total:o.ids.length, log:[], lessonN: o.lessonN};
  showItem();
}
function startTest(o){
  sess = {kind:'test', mode:'test', title:o.title, back:o.back, n:o.n, full:o.full, limit:o.limit, lesson:o.lesson, q:o.ids.map(id => ({id})), i:0, ans:[], start:Date.now()};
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
  let body = (s.lesson ? '<div class="steptag">Шаг 2. Диагностика: без подсказок, как на экзамене</div>' : s.lessonN ? '<div class="steptag">Шаг 4. Закрепление: задания на твои ошибки</div>' : '') + '<div class="tag">' + (it.n === 9 ? 'Чтение 5' : it.n) + '. ' + esc(m.pl) + (cur.re ? ' · ещё раз, чтобы закрепить' : '') + (s.mode === 'review' ? ' · повтор' : '') + '</div>';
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
  if (!cur.re) { record(it.id, ok, s.mode, ans); s.log.push({id: it.id, ok, ans}); if (ok) s.right++; }
  if (!ok && !cur.re) s.q.splice(Math.min(s.i + 3, s.q.length), 0, {id: it.id, re: true});
  lockInputs(it, ans, ok);
  const right = rd(it), fb = document.getElementById('fb');
  let html;
  if (res.r === 'ok') html = '<div class="fb ok"><h3>Верно</h3><p>' + esc(it.e) + '</p></div>';
  else if (res.r === 'soft') html = '<div class="fb warn"><h3>Засчитано с оговоркой</h3><p>' + esc(res.note) + '</p><p>Лучший ответ: <span class="right">' + esc(right) + '</span></p><p>' + esc(it.e) + '</p></div>';
  else html = '<div class="fb no"><h3>' + (res.r === 'diac' ? 'Ошибка в польских буквах' : 'Неверно') + '</h3>' +
    '<p><span class="yours">' + esc(ans) + '</span></p><p>Правильно: <span class="right">' + esc(right) + '</span></p>' +
    (it.a.length > 1 ? '<p class="note">Тоже верно: ' + it.a.slice(1).map(esc).join('; ') + '</p>' : '') +
    (res.r === 'diac' ? '<p>На экзамене за это снимают балл: ą, ę, ó, ł и др. — часть слова.</p>' : '') +
    '<p>' + esc(it.e) + '</p>' + (S.notes[it.n] ? '<details class="mn2"><summary>Мои правила</summary><p>' + esc(S.notes[it.n]).replace(/\n/g, '<br>') + '</p></details>' : '') + (cur.re ? '' : '<p class="note">Добавлено в банк ошибок, вернётся завтра. В этой тренировке повторится через пару заданий.</p>') + '</div>';
  fb.innerHTML = html + (it.src ? '' : '<p class="q full">' + fillQ(it.q, right) + '</p>');
  const act = document.getElementById('act');
  act.innerHTML = (!ok && it.n === 2 && !cur.re ? '<button class="btn ghost" id="mine">Мой вариант тоже верен</button>' : '') + '<button class="btn" id="next">Дальше</button>';
  const nx = document.getElementById('next'); nx.onclick = next; nx.focus({preventScroll: true});
  fb.scrollIntoView({behavior: 'smooth', block: 'nearest'});
  const mine = document.getElementById('mine');
  if (mine) mine.onclick = () => { overrule(it.id, s); mine.remove(); fb.insertAdjacentHTML('afterbegin', '<p class="note">Засчитано. Сверь с образцом: смысл и падежи должны совпадать.</p>'); };
}
function overrule(id, s){
  const r = S.items[id], h = S.hist[ITEMS[id].n];
  h[h.length - 1] = 1; r.c++; r.l = 1;
  if (r.b === 1 && !r.m) { r.b = 0; delete r.w; }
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
document.addEventListener('keydown', e => { if (e.key === 'Enter' && sess && document.getElementById('next') && document.activeElement?.id !== 'next') { e.preventDefault(); next(); } });
function finishPractice(){
  const s = sess, wrong = s.log.filter(x => !x.ok);
  if (s.lessonN) return lessonDone(s);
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
  if (s.n) { S.tests.push({n: s.n, score, sec, at: Date.now()}); if (S.tests.length > 300) S.tests = S.tests.slice(-300); save(); }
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
    '<a class="mod" href="#m9"><span><span class="t">Слово в контексте</span><div class="p">задание 5 · коллокации · ' + LEX.items.length + ' заданий</div></span><span class="arrow">›</span></a></div>' +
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
    const key = qi != null ? id + '.' + qi : id;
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
    const key = M.id + '.' + k; (S.listen[key] = S.listen[key] || []).push(ok ? 1 : 0); logEv({l: key, ok: ok ? 1 : 0}); bump(); save();
  }));
  app.querySelectorAll('.ls').forEach(r => {
    const inp = r.querySelector('input'), btn = r.querySelector('button');
    const go = () => {
      if (r.dataset.done || !inp.value.trim()) return;
      const q = X.qs[+r.dataset.i], a = norm(inp.value);
      const ok = q.a.some(x => norm(x) === a), diac = !ok && q.a.some(x => fold(x) === fold(a));
      r.dataset.done = 1; inp.readOnly = true; btn.disabled = true; inp.style.borderColor = ok ? 'var(--ok)' : 'var(--red)';
      r.querySelector('.rfb').innerHTML = '<p class="' + (ok ? 'good' : 'bad') + '"><b>' + (ok ? 'Верно' : diac ? 'Польские буквы' : 'Неверно') + '.</b> ' + (ok ? '' : 'Ожидалось: <b>' + esc(q.a[0]) + '</b>. ') + '<span class="note">' + esc(q.e) + '</span></p>';
      const key = X.id + '.' + r.dataset.i; (S.listen[key] = S.listen[key] || []).push(ok ? 1 : 0); logEv({l: key, ok: ok ? 1 : 0}); bump(); save();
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
    '<h2>Сторона карточки</h2><div class="seg wide" id="dir"><button data-v="pl" class="' + (S.vdir !== 'ru' ? 'sel' : '') + '">Польский → русский</button><button data-v="ru" class="' + (S.vdir === 'ru' ? 'sel' : '') + '">Русский → польский</button></div>' +
    '<p class="note">Русский → польский труднее, но именно так слова нужны в письме и говорении.</p>';
  app.querySelectorAll('#dir button').forEach(b => b.onclick = () => { S.vdir = b.dataset.v; save(); viewVocab(); });
}
function viewDeck(key){
  const d = window.DECKS.find(x => x.key === key); if (!d) return viewVocab();
  const ids = shuffle(cardsDue(key)).concat(shuffle(cardsNew(key)).slice(0, 10));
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
  const s = sess, x = s.q[s.i], c = CARDS[x.id], ru = S.vdir === 'ru';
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
    if (!ok) { r.b = 1; r.d = t + 1; }
    else { r.b = Math.max(1, r.b) + 1; r.d = t + (INT[r.b] || 60); }
    S.cards[x.id] = r; logEv({c: x.id, ok: ok ? 1 : 0}); bump(); save(); if (ok) s.right++;
  }
  if (!ok && !x.re) s.q.splice(Math.min(s.i + 4, s.q.length), 0, {id: x.id, re: true});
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
    '<div class="row"><button class="btn wide" id="cp">Скопировать текст</button></div><p class="note" id="msg">Скопируй текст и пришли мне в чат проекта: проверю по критериям 10/18/12 и разберу ошибки.</p>';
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
    const txt = 'Pisanie, zestaw ' + tp.s + ' (' + tp.g + ', ok. ' + tp.n + ' słów). Temat: ' + tp.t + '\n\n' + pad.value + '\n\nПроверь по критериям 10/18/12, перечисли ошибки с исправлениями и объясни их по-русски.';
    try { await navigator.clipboard.writeText(txt); document.getElementById('msg').textContent = 'Скопировано. Вставь в чат проекта.'; }
    catch(e) { pad.select(); document.getElementById('msg').textContent = 'Текст выделен: скопируй его вручную.'; }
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
  let html;
  if (k === 1) { const p = Sp.task1[Math.floor(Math.random() * Sp.task1.length)]; html = '<div class="card"><div class="tag">Wypowiedź na temat</div><p class="q">' + esc(p) + '</p></div>'; }
  else { const p = Sp.task2[Math.floor(Math.random() * Sp.task2.length)]; html = '<div class="card"><div class="tag">Przeczytaj, streść i wyraź opinię</div><p class="q small">' + esc(p.t) + '</p><p><b>' + esc(p.q) + '</b></p></div>'; }
  box.innerHTML = html +
    '<div class="row"><button class="btn ghost" id="other">Другая тема</button></div>' +
    '<div class="timers"><button class="btn" id="prep">Подготовка 5:00</button><button class="btn red" id="talk">Говорю 4:00</button></div><div class="clockbig" id="clock"></div>' +
    '<div class="row"><button class="btn ghost" id="rec">● Записать себя</button></div><div id="player"></div>' +
    '<h2>Оцени себя после ответа</h2><div class="checks">' +
    ['Был тезис и вывод', 'Два аргумента с примерами', (k === 1 ? 'Рассмотрел другую точку зрения' : 'Пересказал своими словами, не читая'), 'Не было долгих пауз', 'Использовал 3+ фразы из списка', 'Проверил окончания в сложных местах'].map(c => '<label><input type="checkbox"> ' + esc(c) + '</label>').join('') + '</div>';
  document.getElementById('other').onclick = () => speakTask(k);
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
function viewReview(){
  const d = due(), cd = cardsDue(), t = today();
  const all = Object.keys(S.items).filter(id => ITEMS[id] && S.items[id].b > 0);
  const learned = Object.keys(S.items).filter(id => S.items[id].m && !(S.items[id].b > 0)).length;
  const soon = all.filter(id => S.items[id].d > t).sort((x, y) => S.items[x].d - S.items[y].d);
  const byMod = MODS.map(m => [m, all.filter(id => ITEMS[id].n === m.n).length]).filter(x => x[1]);
  app.innerHTML = '<h1>Повтор</h1><p class="sub">Только то, что ты ещё не знаешь. Пять верных ответов подряд в разные дни, и задание выучено.</p>' +
    (d.length ? '<a class="cta" href="#" id="gr"><b>Ошибки в заданиях: ' + d.length + '</b><span>грамматика и слово в контексте</span></a>' : '') +
    (cd.length ? '<a class="cta" href="#" id="vc"><b>Слова: ' + cd.length + '</b><span>карточки на сегодня</span></a>' : '') +
    (!d.length && !cd.length ? '<div class="empty"><b>На сегодня всё повторено</b>' + (soon.length ? 'Следующие задания вернутся ' + (S.items[soon[0]].d - t === 1 ? 'завтра' : 'через ' + plural(S.items[soon[0]].d - t, 'день', 'дня', 'дней')) + '.' : 'Ошибки появятся после первых тренировок.') + '</div>' : '') +
    '<div class="stat"><div><b>' + all.length + '</b><span>ошибок в банке</span></div><div><b>' + learned + '</b><span>исправлено навсегда</span></div><div><b>' + cardsLearned() + '</b><span>слов выучено</span></div></div>' +
    (byMod.length ? '<h2>Где ошибки</h2><ul class="res">' + byMod.map(([m, c]) => '<li><a href="#m' + m.n + '-train">' + (m.n === 9 ? '' : m.n + '. ') + esc(m.title) + '</a>: ' + c + '</li>').join('') + '</ul>' : '');
  const g = document.getElementById('gr'); if (g) g.onclick = e => { e.preventDefault(); startPractice({ids: shuffle(d).slice(0, 30), title: 'Повтор ошибок', back: '#review', mode: 'review'}); };
  const v = document.getElementById('vc'); if (v) v.onclick = e => { e.preventDefault(); startCards(shuffle(cd).slice(0, 40), 'Повтор слов', '#review'); };
}

/* ================= Проверка ================= */
function viewCheck(){
  const fulls = S.tests.filter(t => t.n === 'full').slice(-3).reverse();
  app.innerHTML = '<h1>Проверка</h1><p class="sub">Без подсказок, с таймером, как на экзамене. Ошибки всё равно уходят в банк.</p>' + reportCard() + '<div class="mods">' +
    '<button class="mod btnmod" id="full"><span><span class="t">Пробный по грамматике</span><div class="p">все 8 типов · 75 заданий · 60 минут · балл из 40</div></span><span class="arrow">›</span></button>' +
    '<button class="mod btnmod" id="mix"><span><span class="t">Экспресс-проверка всех тем</span><div class="p">20 заданий: по 2 из каждого типа + слово в контексте · 15 минут</div></span><span class="arrow">›</span></button>' +
    '<button class="mod btnmod" id="rd"><span><span class="t">Текст на время</span><div class="p">чтение, 12 минут, следующий непрочитанный текст</div></span><span class="arrow">›</span></button>' +
    '<a class="mod" href="#listen"><span><span class="t">Слушание</span><div class="p">новости на одно прослушивание</div></span><span class="arrow">›</span></a>' +
    '<a class="mod" href="#mocks"><span><span class="t">Мои пробные экзамены</span><div class="p">баллы по 5 частям из официальных вариантов</div></span><span class="arrow">›</span></a>' +
    '<a class="mod" href="#progress"><span><span class="t">Прогресс и перенос</span><div class="p">статистика, перенос на другое устройство</div></span><span class="arrow">›</span></a></div>' +
    '<h2>Мини-экзамен по одному типу</h2><div class="chips">' + GRAM.map(m => '<a class="chip" href="#m' + m.n + '-train">' + m.n + '. ' + esc(m.title) + '</a>').join('') + '</div>' +
    (fulls.length ? '<h2>Пробные по грамматике</h2><ul class="res">' + fulls.map(t => '<li>' + new Date(t.at).toLocaleDateString('ru-RU') + ': <b class="' + (t.score >= 24 ? 'good' : 'bad') + '">' + t.score + ' / 40</b> за ' + fmtTime(t.sec) + '</li>').join('') + '</ul>' : '');
  document.getElementById('full').onclick = () => {
    const ids = []; GRAM.forEach(m => ids.push(...shuffle(m.items.map(i => i.id)).slice(0, m.n === 2 ? 5 : 10)));
    startTest({ids, title: 'Пробный по грамматике', back: '#check', full: true, limit: 3600});
  };
  document.getElementById('mix').onclick = () => {
    const ids = []; GRAM.forEach(m => ids.push(...shuffle(m.items.map(i => i.id)).slice(0, 2))); ids.push(...shuffle(LEX.items.map(i => i.id)).slice(0, 4));
    startTest({ids: shuffle(ids), title: 'Экспресс-проверка', back: '#check', limit: 900});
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
  app.innerHTML = back('#check', 'Проверка') + '<h1>Прогресс</h1>' +
    '<div class="stat"><div><b>' + seenAll + '/' + total + '</b><span>заданий грамматики</span></div><div><b>' + ans + '</b><span>ответов всего</span></div><div><b>' + streak() + '</b><span>дней подряд</span></div></div>' +
    '<h2>Задания</h2><div class="scroll"><table class="tbl"><tr><th>Тип</th><th>Точность</th><th>Ответов</th><th>Мини</th></tr>' + rows + '</table></div>' +
    '<h2>Чтение</h2><div class="scroll"><table class="tbl"><tr><th>Текст</th><th>Баллы</th><th>Сл/мин</th></tr>' + reads + '</table></div>' +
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
    notesHTML(n) + '<div class="fmt"><b>На экзамене:</b> ' + esc(m.fmt) + '</div><div class="rule">' + m.rule + '</div>' +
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
  mods.forEach(n => { const x = w.byMod[n], m = modOf(+n); L.push('- ' + (n == 9 ? 'Чтение 5, ' : n + '. ') + m.title + ' (' + m.pl + '): ' + (x.n ? pc(x.ok, x.n) + ' из ' + x.n : 'не решал') + ' → прошлая: ' + (x.pn ? pc(x.pok, x.pn) + ' из ' + x.pn : '—')); });
  if (w.lessons.length) L.push('Занятий по шагам: ' + w.lessons.length + ' (' + w.lessons.map(l => modOf(l.n).title + ', диагностика ' + l.diag + '/' + l.of).join('; ') + ').');
  const tl = Object.entries(w.types).sort((a, b) => b[1] - a[1]);
  if (tl.length) { L.push(''); L.push('## Типы ошибок (автоматически)'); tl.forEach(([t, c]) => L.push('- ' + t + ': ' + c)); }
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
  L.push('');
  L.push('## Что сделать');
  L.push('Найди закономерности в моих ошибках (не разбирай каждую отдельно, если причина одна). Для каждой закономерности: 1) объясни по-русски, что я делаю не так и почему, 2) дай короткое правило, которое я вставлю в приложение в раздел «Мои правила», 3) дай 3–5 новых заданий в формате экзамена именно на эту ошибку, с ключом в конце. Если ошибок мало, скажи, на какую часть экзамена стоит сдвинуть следующую неделю.');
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
    try { await navigator.clipboard.writeText(txt); btn.classList.add('copied'); btn.lastChild.textContent = 'Скопировано'; msg.textContent = 'Теперь вставь отчёт в чат проекта.'; S.reportWeek = weekKey(off); save(); }
    catch(err) { const pre = app.querySelector('pre.rep'); pre.closest('details').open = true; const r = document.createRange(); r.selectNodeContents(pre); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); msg.textContent = 'Текст выделен ниже: скопируй его вручную.'; }
  };
}

/* ================= План ================= */
function viewPlan(){
  const W = window.PLAN, c = curWeek(), [dn, tot] = planDone();
  app.innerHTML = '<h1>Путь к C1</h1><p class="sub">18 недель до экзамена 10–11 апреля. Сделано занятий: ' + dn + ' из ' + tot + '. Нажми на неделю, чтобы открыть занятия.</p>' +
    '<div class="progline"><i style="width:' + (dn / tot * 100) + '%"></i></div>' +
    '<ol class="route">' + W.map((w, i) => {
      const d = P(w.d), done = w.s.filter((s, k) => s && S.plan[i + '-' + k]).length, all = w.s.filter(Boolean).length;
      const cls = ['st', i < c ? 'past' : '', i === c ? 'now' : '', w.mock ? 'mock' : '', done === all ? 'full' : ''].join(' ');
      return '<li class="' + cls + '"><details' + (i === c ? ' open' : '') + '><summary><span class="dot"></span><span class="wk">' + (i + 1) + '</span><span class="wt"><b>' + esc(w.t) + '</b>' + (w.mock ? '<span class="badge2">пробный</span>' : '') + (i === c ? '<span class="here">ты здесь</span>' : '') + '<span class="wd">' + fmtD(d) + ' – ' + fmtD(addD(d, 6)) + ' · ' + done + '/' + all + '</span></span></summary>' +
        '<p class="wg">' + esc(w.g) + '</p>' + w.s.map((s, k) => s ? '<div class="sess' + (S.plan[i + '-' + k] ? ' dn' : '') + '"><input type="checkbox" class="chk" data-k="' + i + '-' + k + '"' + (S.plan[i + '-' + k] ? ' checked' : '') + ' aria-label="Сделано"><div><div class="k">' + KINDS[k] + '</div><div class="t">' + esc(s[0]) + '</div><div class="o">' + esc(s[1]) + '</div><div class="o"><b>Результат:</b> ' + esc(s[2]) + '</div>' + (s[3] ? (/^http/.test(s[3]) ? '<a class="go" href="' + s[3] + '" target="_blank" rel="noopener">Официальные варианты на certyfikatpolski.pl ↗</a>' : '<a class="go" href="' + s[3] + '">Открыть в приложении ›</a>') : '') + '</div></div>' : '<div class="sess free"><span></span><div><div class="k">' + KINDS[k] + '</div><div class="o">Свободно: праздничная неделя</div></div></div>').join('') + '</details></li>';
    }).join('') + '<li class="st exam"><div class="summ"><span class="dot"></span><span class="wk">!</span><span class="wt"><b>Экзамен C1</b><span class="wd">10–11 апреля 2027</span></span></div></li></ol>' +
    '<p class="note">Официальные варианты для пробных: certyfikatpolski.pl. Каждое занятие по грамматике начинай с 5 минут «Повтора».</p>';
  app.querySelectorAll('.chk').forEach(ch => ch.onchange = () => { if (ch.checked) S.plan[ch.dataset.k] = 1; else delete S.plan[ch.dataset.k]; save(); ch.closest('.sess').classList.toggle('dn', ch.checked); });
  const now = app.querySelector('.st.now'); if (now) setTimeout(() => now.scrollIntoView({block: 'center'}), 50);
}

window.addEventListener('hashchange', route);
route();
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude|anthropic/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
}
