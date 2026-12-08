{
'use strict';
const KEY = 'c1pl.v1';
const EXAM = new Date(2027, 3, 10);            // 10 kwietnia 2027
const INT = {1:1, 2:3, 3:7, 4:16, 5:35};       // дни до повтора для каждой «коробки»
const LETTERS = ['ą','ć','ę','ł','ń','ó','ś','ź','ż'];
const MODS = window.BANK;
const ITEMS = {};
MODS.forEach(m => m.items.forEach(it => { ITEMS[it.id] = Object.assign({n: m.n}, it); }));
const app = document.getElementById('app');

/* ---------- хранение ---------- */
function blank(){ return {v:1, items:{}, hist:{}, tests:[], days:{}}; }
let S = blank();
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(blank(), JSON.parse(raw)); } catch(e) {}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) {} }
function today(){ const d = new Date(); return Math.floor((d - d.getTimezoneOffset()*60000) / 86400000); }

/* ---------- утилиты ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s).toLowerCase().replace(/[.,!?;:«»"„”()–—-]/g, ' ').replace(/\s+/g, ' ').trim();
const fold = s => norm(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gapQ = q => esc(q).replace('___', '<span class="gap">&nbsp;?&nbsp;</span>');
const fillQ = (q, a) => esc(q).replace('___', '<span class="gap">' + esc(a) + '</span>');
const modOf = n => MODS.find(m => m.n === n);
const pts = n => n === 2 ? 1 : 0.5;

function check(it, ans){
  const a = norm(ans);
  if (!a) return {r:'bad'};
  if (it.a.some(x => norm(x) === a)) return {r:'ok'};
  if (it.s) for (const k in it.s) if (norm(k) === a) return {r:'soft', note: it.s[k]};
  if (it.a.some(x => fold(x) === fold(a))) return {r:'diac'};
  return {r:'bad'};
}

/* ---------- статистика ---------- */
function acc(n){
  const h = S.hist[n] || [];
  const last = h.slice(-20);
  return last.length ? last.reduce((s, x) => s + x, 0) / last.length : null;
}
function seen(m){ return m.items.filter(it => S.items[it.id]).length; }
function inBank(id){ const r = S.items[id]; return r && r.b > 0; }
function due(){ const t = today(); return Object.keys(S.items).filter(id => ITEMS[id] && S.items[id].b > 0 && S.items[id].d <= t); }
function bankCount(n){ return Object.keys(S.items).filter(id => ITEMS[id] && (n == null || ITEMS[id].n === n) && S.items[id].b > 0).length; }
function estimate(){
  let sum = 0, known = 0;
  MODS.forEach(m => { const a = acc(m.n); if (a != null && (S.hist[m.n] || []).length >= 5) { sum += a * 5; known++; } });
  return {sum, known};
}
function streak(){
  let d = today(), s = 0;
  if (!S.days[d]) d--;
  while (S.days[d]) { s++; d--; }
  return s;
}

/* Записать ответ. mode: practice | review | test */
function record(id, ok, mode, ans){
  const t = today();
  const r = S.items[id] || {b:0, d:0, n:0, c:0};
  r.n++; if (ok) r.c++; r.l = ok ? 1 : 0; r.t = Date.now();
  const n = ITEMS[id].n;
  (S.hist[n] = S.hist[n] || []).push(ok ? 1 : 0);
  if (S.hist[n].length > 60) S.hist[n] = S.hist[n].slice(-60);
  S.days[t] = (S.days[t] || 0) + 1;
  if (!ok) { r.b = 1; r.d = t + INT[1]; r.w = String(ans).slice(0, 120); }
  else if (r.b > 0 && (mode === 'review' || r.d <= t)) {
    r.b++;
    if (r.b > 5) { r.b = 0; r.m = 1; delete r.w; }
    else r.d = t + INT[r.b];
  }
  S.items[id] = r;
  save();
}

/* ---------- маршруты ---------- */
let sess = null;           // текущая сессия упражнений
function route(){
  const h = (location.hash || '#home').slice(1);
  document.querySelectorAll('.top nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + h));
  updateBadge();
  sess = null;
  if (h === 'review') return viewReview();
  if (h === 'progress') return viewProgress();
  const m = /^m([1-8])(?:-(rule|train))?$/.exec(h);
  if (m) return viewModule(+m[1], m[2] || 'rule');
  viewHome();
  window.scrollTo(0, 0);
}
function updateBadge(){
  const d = due().length, el = document.getElementById('navReview');
  el.innerHTML = 'Ошибки' + (d ? '<span class="badge">' + d + '</span>' : '');
}

/* ---------- главная ---------- */
function meterHTML(val, max, thr){
  const cls = val >= thr ? 'pass' : 'fail';
  return '<div class="meter ' + cls + '"><i style="width:' + Math.min(100, val / max * 100) + '%"></i><b style="left:' + (thr / max * 100) + '%"></b></div>';
}
function modRow(m){
  const a = acc(m.n), cnt = (S.hist[m.n] || []).length;
  const pct = a == null ? '—' : Math.round(a * 100) + '%';
  const cls = a == null ? '' : (a >= 0.6 ? 'good' : 'bad');
  const bk = bankCount(m.n);
  return '<a class="mod" href="#m' + m.n + '"><span class="n">' + m.n + '</span><span><span class="t">' + esc(m.title) + '</span>' +
    '<span class="p"> · ' + esc(m.pl) + '</span><div class="p">пройдено ' + seen(m) + ' из ' + m.items.length + (bk ? ' · в банке ошибок ' + bk : '') + '</div>' +
    '<div class="mini"><i style="width:' + (a == null ? 0 : a * 100) + '%"></i><b></b></div></span>' +
    '<span class="pct ' + cls + '">' + pct + '</span></a>';
}
function viewHome(){
  const days = Math.max(0, Math.ceil((EXAM - new Date()) / 86400000));
  const est = estimate();
  const d = due().length;
  const td = S.days[today()] || 0;
  const scoreBlock = est.known < 8
    ? '<div class="big">' + est.known + '<small> / 8 типов проверено</small></div>' +
      '<p class="note" style="margin:8px 0 0">Прогноз балла появится, когда в каждом из 8 типов будет хотя бы 5 ответов. Начни с любого задания ниже.</p>' +
      (est.known ? meterHTML(est.sum, est.known * 5, est.known * 3) + '<div class="legend"><span>сейчас ' + est.sum.toFixed(1) + ' из ' + est.known * 5 + ' по проверенным</span><span>порог 60%</span></div>' : '')
    : '<div class="big">' + est.sum.toFixed(1) + '<small> / 40</small></div>' + meterHTML(est.sum, 40, 24) +
      '<div class="legend"><span>прогноз по последним 20 ответам в каждом типе</span><span>порог 24</span></div>';
  app.innerHTML =
    '<h1>Грамматика C1</h1><p class="sub">До экзамена ' + days + ' дн. · 10 апреля 2027</p>' +
    '<section class="score">' + scoreBlock +
    '<div class="stat"><div><b>' + td + '</b><span>ответов сегодня</span></div><div><b>' + streak() + '</b><span>дней подряд</span></div><div><b>' + bankCount() + '</b><span>в банке ошибок</span></div></div>' +
    '<div class="row">' + (d ? '<a class="btn red wide" href="#review">Повторить ошибки: ' + d + '</a>' : '<button class="btn wide" id="quick">Быстрая тренировка: 10 заданий</button>') + '</div></section>' +
    '<h2>8 типов заданий</h2><p class="sub">На экзамене каждый тип даёт 5 баллов. Линия на полоске это 60%.</p>' +
    '<div class="mods">' + MODS.map(modRow).join('') + '</div>';
  const q = document.getElementById('quick');
  if (q) q.onclick = () => startPractice(pickWeak());
}
/* Быстрая тренировка: по 1–2 задания из самых слабых типов */
function pickWeak(){
  const order = MODS.slice().sort((x, y) => (acc(x.n) ?? -1) - (acc(y.n) ?? -1));
  const ids = [];
  for (let i = 0; ids.length < 10; i++) {
    const m = order[i % 4];
    const cand = pickFrom(m, 12).filter(id => !ids.includes(id));
    if (cand.length) ids.push(cand[0]);
    if (i > 40) break;
  }
  return {ids, title: 'Быстрая тренировка'};
}

/* ---------- модуль ---------- */
function viewModule(n, tab){
  const m = modOf(n);
  const a = acc(n);
  app.innerHTML =
    '<p class="sub" style="margin:0"><a href="#home">← Все задания</a></p>' +
    '<h1>' + n + '. ' + esc(m.title) + '</h1><p class="sub">' + esc(m.pl) + (a != null ? ' · точность ' + Math.round(a * 100) + '%' : '') + '</p>' +
    '<div class="tabs" role="tablist"><button data-t="rule" class="' + (tab === 'rule' ? 'on' : '') + '">Правило</button><button data-t="train" class="' + (tab === 'train' ? 'on' : '') + '">Тренировка</button></div>' +
    '<div id="tab"></div>';
  app.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { history.replaceState(null, '', '#m' + n + '-' + b.dataset.t); route(); });
  const box = document.getElementById('tab');
  if (tab === 'rule') {
    box.innerHTML = '<div class="fmt"><b>На экзамене:</b> ' + esc(m.fmt) + '</div><div class="rule">' + m.rule + '</div>' +
      '<div class="row"><button class="btn red wide" id="go">Перейти к заданиям</button></div>';
    document.getElementById('go').onclick = () => { history.replaceState(null, '', '#m' + n + '-train'); route(); };
  } else {
    const un = m.items.length - seen(m), bk = bankCount(n);
    const tests = S.tests.filter(t => t.n === n).slice(-3).reverse();
    const max = n === 2 ? 5 : 10;
    box.innerHTML =
      '<div class="mods">' +
      '<button class="btn wide" id="pr">Тренировка: 10 заданий с разбором</button>' +
      '<button class="btn ghost wide" id="ts">Мини-экзамен: ' + max + ' заданий = 5 баллов, без подсказок</button>' +
      (bk ? '<button class="btn ghost wide" id="bk">Только мои ошибки в этом типе: ' + bk + '</button>' : '') +
      '</div>' +
      '<p class="note">Новых заданий: ' + un + ' из ' + m.items.length + '. Сначала даются новые, потом те, где ты ошибался. Ошибки уходят в банк и возвращаются через 1, 3, 7, 16 и 35 дней.</p>' +
      (tests.length ? '<h2>Последние мини-экзамены</h2><ul class="res">' + tests.map(t => '<li>' + new Date(t.at).toLocaleDateString('ru-RU') + ': <b class="' + (t.score >= 3 ? 'good' : 'bad') + '">' + t.score + ' / 5</b> за ' + fmtTime(t.sec) + '</li>').join('') + '</ul>' : '');
    document.getElementById('pr').onclick = () => startPractice({ids: pickFrom(m, 10), title: m.title, back: '#m' + n + '-train'});
    document.getElementById('ts').onclick = () => startTest(m);
    const b = document.getElementById('bk');
    if (b) b.onclick = () => startPractice({ids: m.items.filter(it => inBank(it.id)).map(it => it.id).slice(0, 15), title: 'Ошибки: ' + m.title, back: '#m' + n + '-train', mode: 'review'});
  }
  window.scrollTo(0, 0);
}
/* Порядок: новые → ошибки → давно не встречались */
function pickFrom(m, k){
  const fresh = shuffle(m.items.filter(it => !S.items[it.id]).map(it => it.id));
  const rest = m.items.filter(it => S.items[it.id]).map(it => it.id)
    .sort((x, y) => (S.items[x].l - S.items[y].l) || (S.items[x].t - S.items[y].t));
  return fresh.concat(rest).slice(0, k);
}
const fmtTime = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

/* ---------- сессия упражнений ---------- */
function startPractice(o){
  if (!o.ids.length) return;
  sess = {kind: 'practice', mode: o.mode || 'practice', title: o.title, back: o.back || '#home',
    q: o.ids.map(id => ({id, re: false})), i: 0, right: 0, total: o.ids.length, log: []};
  showItem();
}
function startTest(m){
  const k = m.n === 2 ? 5 : 10;
  const ids = shuffle(m.items.map(it => it.id)).slice(0, k);
  sess = {kind: 'test', mode: 'test', title: 'Мини-экзамен: ' + m.title, n: m.n, back: '#m' + m.n + '-train',
    q: ids.map(id => ({id})), i: 0, ans: [], start: Date.now()};
  showItem();
}
function showItem(){
  const s = sess, cur = s.q[s.i], it = ITEMS[cur.id], m = modOf(it.n);
  const pos = s.i + 1, tot = s.q.length;
  let body = '<div class="tag">' + it.n + '. ' + esc(m.pl) + (cur.re ? ' · ещё раз, чтобы закрепить' : '') + (s.mode === 'review' ? ' · повтор' : '') + '</div>';
  if (it.src) body += '<div class="src">' + esc(it.src) + '</div><div class="word">' + esc(it.w) + '</div>';
  body += '<div class="q">' + gapQ(it.q) + '</div>';
  if (it.o) {
    body += '<div class="opts">' + shuffle(it.o.map((o, i) => i)).map(i => '<button class="opt" data-i="' + i + '">' + esc(it.o[i]) + '</button>').join('') + '</div>';
  } else {
    body += '<input class="ans" id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Ответ">' +
      '<div class="keys">' + LETTERS.map(l => '<button class="key" type="button" tabindex="-1">' + l + '</button>').join('') + '</div>';
  }
  const timer = s.kind === 'test' ? ' · <span id="clock">0:00</span> / ' + (it.n === 2 ? '7:30' : '7:30') : '';
  app.innerHTML =
    '<div class="bar"><a href="' + s.back + '">✕</a><div class="track"><i style="width:' + ((pos - 1) / tot * 100) + '%"></i></div><span>' + pos + ' / ' + tot + timer + '</span></div>' +
    '<div class="card">' + body + '<div id="fb"></div><div class="actions" id="act"><button class="btn red" id="chk">' + (s.kind === 'test' ? 'Дальше' : 'Проверить') + '</button></div></div>';
  const inp = document.getElementById('ans');
  let choice = null;
  if (inp) {
    app.querySelectorAll('.key').forEach(k => {
      k.addEventListener('pointerdown', e => e.preventDefault());
      k.onclick = () => {
        const st = inp.selectionStart ?? inp.value.length, en = inp.selectionEnd ?? st;
        inp.value = inp.value.slice(0, st) + k.textContent + inp.value.slice(en);
        inp.focus(); inp.setSelectionRange(st + 1, st + 1);
      };
    });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); document.getElementById('chk').click(); } });
    setTimeout(() => inp.focus(), 50);
  } else {
    app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      app.querySelectorAll('.opt').forEach(x => x.classList.remove('sel'));
      b.classList.add('sel'); choice = it.o[+b.dataset.i];
    });
  }
  if (s.kind === 'test') tick();
  document.getElementById('chk').onclick = () => {
    const ans = inp ? inp.value : (choice || '');
    if (!ans.trim()) { (inp || app.querySelector('.opt')).focus(); return; }
    if (s.kind === 'test') { s.ans.push(ans); s.i++; return s.i < s.q.length ? showItem() : finishTest(); }
    answer(it, cur, ans);
  };
}
function tick(){
  const el = document.getElementById('clock');
  if (!el || !sess || sess.kind !== 'test') return;
  el.textContent = fmtTime(Math.floor((Date.now() - sess.start) / 1000));
  setTimeout(tick, 1000);
}
function answer(it, cur, ans){
  const s = sess, res = check(it, ans);
  const ok = res.r === 'ok' || res.r === 'soft';
  if (!cur.re) { record(it.id, ok, s.mode, ans); s.log.push({id: it.id, ok, ans}); if (ok) s.right++; }
  if (!ok && !cur.re) s.q.splice(Math.min(s.i + 3, s.q.length), 0, {id: it.id, re: true});
  lockInputs(it, ans, ok);
  const fb = document.getElementById('fb');
  const right = it.a[0];
  let html;
  if (res.r === 'ok') html = '<div class="fb ok"><h3>Верно</h3><p>' + esc(it.e) + '</p></div>';
  else if (res.r === 'soft') html = '<div class="fb warn"><h3>Засчитано, но с оговоркой</h3><p>' + esc(res.note) + '</p><p>Лучший ответ: <span class="right">' + esc(right) + '</span></p><p>' + esc(it.e) + '</p></div>';
  else html = '<div class="fb no"><h3>' + (res.r === 'diac' ? 'Ошибка в польских буквах' : 'Неверно') + '</h3>' +
    '<p><span class="yours">' + esc(ans) + '</span></p><p>Правильно: <span class="right">' + esc(right) + '</span></p>' +
    (it.a.length > 1 ? '<p class="note">Тоже верно: ' + it.a.slice(1).map(esc).join('; ') + '</p>' : '') +
    (res.r === 'diac' ? '<p>На экзамене за это снимают балл: ą, ę, ó, ł и др. считаются частью слова.</p>' : '') +
    '<p>' + esc(it.e) + '</p>' + (cur.re ? '' : '<p class="note">Задание добавлено в банк ошибок и вернётся завтра. В этой тренировке оно повторится через пару заданий.</p>') + '</div>';
  fb.innerHTML = html;
  const fullQ = it.src ? '' : '<p class="q" style="margin-top:10px">' + fillQ(it.q, right) + '</p>';
  fb.insertAdjacentHTML('beforeend', fullQ);
  const act = document.getElementById('act');
  act.innerHTML = (!ok && it.n === 2 && !cur.re ? '<button class="btn ghost" id="mine">Мой вариант тоже верен</button>' : '') + '<button class="btn" id="next">Дальше</button>';
  const nx = document.getElementById('next');
  nx.onclick = next; nx.focus();
  const mine = document.getElementById('mine');
  if (mine) mine.onclick = () => { overrule(it.id, s); mine.remove(); fb.insertAdjacentHTML('afterbegin', '<p class="note">Засчитано как верный. Сравни с образцом: смысл и падежи должны совпасть.</p>'); };
}
/* Для трансформаций: ученик сверил свой вариант с образцом и засчитывает его */
function overrule(id, s){
  const r = S.items[id], n = ITEMS[id].n, h = S.hist[n];
  h[h.length - 1] = 1; r.c++; r.l = 1;
  if (r.b === 1 && !r.m) { r.b = 0; delete r.w; }
  save(); s.right++;
  s.log[s.log.length - 1].ok = true;
  const j = s.q.findIndex((x, k) => k > s.i && x.id === id && x.re);
  if (j > -1) s.q.splice(j, 1);
}
function lockInputs(it, ans, ok){
  const inp = document.getElementById('ans');
  if (inp) { inp.readOnly = true; inp.style.borderColor = ok ? 'var(--ok)' : 'var(--red)'; app.querySelectorAll('.key').forEach(k => k.disabled = true); }
  app.querySelectorAll('.opt').forEach(b => {
    b.disabled = true;
    const v = it.o[+b.dataset.i];
    if (norm(v) === norm(it.a[0])) b.classList.add('right');
    else if (v === ans) b.classList.add('wrong');
  });
}
function next(){
  sess.i++;
  if (sess.i < sess.q.length) return showItem();
  finishPractice();
}
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && document.getElementById('next') && document.activeElement?.id !== 'next') { e.preventDefault(); next(); }
});
function finishPractice(){
  const s = sess, pct = s.total ? Math.round(s.right / s.total * 100) : 0;
  const wrong = s.log.filter(x => !x.ok);
  app.innerHTML =
    '<h1>' + s.right + ' из ' + s.total + '</h1><p class="sub">' + esc(s.title) + ' · ' + pct + '% с первой попытки</p>' +
    meterHTML(s.right, s.total || 1, (s.total || 1) * 0.6) +
    (wrong.length ? '<h2>Что разобрать</h2><ul class="res">' + wrong.map(x => {
      const it = ITEMS[x.id];
      return '<li><div class="q">' + (it.src ? esc(it.q).replace('___', '<span class="gap">' + esc(it.a[0]) + '</span>') : fillQ(it.q, it.a[0])) + '</div>' +
        '<div class="note">Твой ответ: <span class="yours" style="color:var(--red)">' + esc(x.ans) + '</span> · ' + esc(it.e) + '</div></li>';
    }).join('') + '</ul><p class="note">Эти задания вернутся завтра в разделе «Ошибки».</p>' : '<p>Без единой ошибки. Отлично.</p>') +
    '<div class="row"><a class="btn wide" href="' + s.back + '">Готово</a></div>';
  updateBadge();
  window.scrollTo(0, 0);
}
function finishTest(){
  const s = sess, sec = Math.floor((Date.now() - s.start) / 1000);
  let score = 0;
  const rows = s.q.map((x, k) => {
    const it = ITEMS[x.id], ans = s.ans[k], res = check(it, ans);
    const ok = res.r === 'ok' || res.r === 'soft';
    if (ok) score += pts(it.n);
    record(it.id, ok, 'test', ans);
    return '<li><b class="' + (ok ? 'good' : 'bad') + '">' + (ok ? '✓' : '✗') + '</b> ' +
      (it.src ? '<span class="note">' + esc(it.src) + ' (' + esc(it.w) + ')</span><br>' : '') +
      '<span class="q">' + (it.src ? esc(it.q).replace('___', '<span class="gap">' + esc(it.a[0]) + '</span>') : fillQ(it.q, it.a[0])) + '</span>' +
      (ok ? '' : '<div class="note">Твой ответ: <span style="color:var(--red)">' + esc(ans) + '</span>' + (res.r === 'diac' ? ' (ошибка в польских буквах)' : '') + ' · ' + esc(it.e) + '</div>') + '</li>';
  });
  S.tests.push({n: s.n, score, sec, at: Date.now()});
  if (S.tests.length > 200) S.tests = S.tests.slice(-200);
  save();
  app.innerHTML =
    '<h1>' + score + ' / 5 баллов</h1><p class="sub">' + esc(s.title) + ' · ' + fmtTime(sec) + ' (на экзамене около 7:30 на один тип)</p>' +
    meterHTML(score, 5, 3) +
    '<p>' + (score >= 4 ? 'Уверенно выше порога.' : score >= 3 ? 'На пороге 60%. Ошибки ниже ушли в банк.' : 'Ниже порога 60%. Перечитай правило и разбери ошибки ниже.') + '</p>' +
    '<ul class="res">' + rows.join('') + '</ul>' +
    '<div class="row"><a class="btn wide" href="' + s.back + '">Готово</a></div>';
  updateBadge();
  window.scrollTo(0, 0);
}

/* ---------- банк ошибок ---------- */
function viewReview(){
  const d = due(), all = Object.keys(S.items).filter(id => ITEMS[id] && S.items[id].b > 0);
  const learned = Object.keys(S.items).filter(id => S.items[id].m && !(S.items[id].b > 0)).length;
  const t = today();
  const soon = all.filter(id => S.items[id].d > t).sort((x, y) => S.items[x].d - S.items[y].d);
  const byMod = MODS.map(m => [m, all.filter(id => ITEMS[id].n === m.n).length]).filter(x => x[1]);
  app.innerHTML =
    '<h1>Банк ошибок</h1><p class="sub">Каждая ошибка возвращается через 1, 3, 7, 16 и 35 дней. Пять верных ответов подряд, и она считается выученной.</p>' +
    (d.length
      ? '<section class="score"><div class="big">' + d.length + '<small> на сегодня</small></div><div class="row"><button class="btn red wide" id="go">Начать повтор</button></div></section>'
      : '<div class="empty"><b>На сегодня всё повторено</b>' + (soon.length ? 'Следующие ' + countOn(soon, S.items[soon[0]].d) + ' заданий вернутся ' + whenTxt(S.items[soon[0]].d - t) + '.' : 'Ошибок пока нет. Они появятся после первых тренировок.') + '</div>') +
    '<div class="stat"><div><b>' + all.length + '</b><span>в банке</span></div><div><b>' + learned + '</b><span>выучено</span></div><div><b>' + soon.length + '</b><span>ждут своего дня</span></div></div>' +
    (byMod.length ? '<h2>По типам заданий</h2><ul class="res">' + byMod.map(([m, c]) => '<li><a href="#m' + m.n + '-train">' + m.n + '. ' + esc(m.title) + '</a>: ' + c + '</li>').join('') + '</ul>' : '');
  const g = document.getElementById('go');
  if (g) g.onclick = () => startPractice({ids: shuffle(d).slice(0, 30), title: 'Повтор ошибок', back: '#review', mode: 'review'});
}
const countOn = (ids, day) => ids.filter(id => S.items[id].d === day).length;
const whenTxt = k => k === 1 ? 'завтра' : 'через ' + k + ' дн.';

/* ---------- прогресс ---------- */
function viewProgress(){
  const total = MODS.reduce((s, m) => s + m.items.length, 0);
  const seenAll = MODS.reduce((s, m) => s + seen(m), 0);
  const ans = Object.values(S.days).reduce((s, x) => s + x, 0);
  const rows = MODS.map(m => {
    const a = acc(m.n), h = S.hist[m.n] || [];
    const lt = S.tests.filter(t => t.n === m.n).slice(-1)[0];
    return '<tr><td><a href="#m' + m.n + '">' + m.n + '. ' + esc(m.title) + '</a></td><td class="' + (a == null ? '' : a >= .6 ? 'good' : 'bad') + '">' + (a == null ? '—' : Math.round(a * 100) + '%') + '</td><td>' + h.length + '</td><td>' + (lt ? lt.score + '/5' : '—') + '</td></tr>';
  }).join('');
  app.innerHTML =
    '<h1>Прогресс</h1><p class="sub">Точность считается по последним 20 ответам в каждом типе. Цель: 60% и выше везде, лучше 75%.</p>' +
    '<div class="stat"><div><b>' + seenAll + '/' + total + '</b><span>заданий пройдено</span></div><div><b>' + ans + '</b><span>ответов всего</span></div><div><b>' + streak() + '</b><span>дней подряд</span></div></div>' +
    '<div class="scroll"><table class="tbl" style="margin-top:16px"><tr><th>Тип</th><th>Точность</th><th>Ответов</th><th>Мини-экзамен</th></tr>' + rows + '</table></div>' +
    '<h2>Перенос прогресса</h2><p class="note">Прогресс хранится в этом браузере. Чтобы перенести его на другое устройство, скопируй код и вставь его там.</p>' +
    '<div class="row"><button class="btn ghost" id="cp">Скопировать код прогресса</button></div>' +
    '<textarea class="io" id="io" placeholder="Сюда вставь код с другого устройства"></textarea>' +
    '<div class="row"><button class="btn ghost" id="im">Загрузить из кода</button><button class="btn ghost" id="rs">Сбросить всё</button></div><p class="note" id="msg"></p>';
  const msg = document.getElementById('msg'), io = document.getElementById('io');
  document.getElementById('cp').onclick = async () => {
    const code = btoa(unescape(encodeURIComponent(JSON.stringify(S))));
    io.value = code; io.select();
    try { await navigator.clipboard.writeText(code); msg.textContent = 'Код скопирован. Вставь его в это же поле на другом устройстве.'; }
    catch(e) { msg.textContent = 'Выдели код в поле и скопируй вручную.'; }
  };
  document.getElementById('im').onclick = () => {
    try {
      const o = JSON.parse(decodeURIComponent(escape(atob(io.value.trim()))));
      if (!o || o.v !== 1 || typeof o.items !== 'object') throw 0;
      merge(o); save(); msg.textContent = 'Прогресс объединён с этим устройством.'; setTimeout(route, 800);
    } catch(e) { msg.textContent = 'Код не распознан. Скопируй его заново целиком.'; }
  };
  let armed = false;
  document.getElementById('rs').onclick = e => {
    if (!armed) { armed = true; e.target.textContent = 'Точно сбросить? Нажми ещё раз'; return; }
    S = blank(); save(); route();
  };
}
/* Объединение: по каждому заданию берём более свежую запись */
function merge(o){
  for (const id in o.items) { const a = S.items[id], b = o.items[id]; if (!a || (b.t || 0) > (a.t || 0)) S.items[id] = b; }
  for (const n in o.hist) if ((o.hist[n] || []).length > (S.hist[n] || []).length) S.hist[n] = o.hist[n];
  for (const d in o.days) S.days[d] = Math.max(S.days[d] || 0, o.days[d]);
  const seenT = new Set(S.tests.map(t => t.at));
  (o.tests || []).forEach(t => { if (!seenT.has(t.at)) S.tests.push(t); });
  S.tests.sort((x, y) => x.at - y.at);
}

window.addEventListener('hashchange', route);
route();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
