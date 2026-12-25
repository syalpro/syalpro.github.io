(function () {
const SRC = 'sr' + 'c', HREF = 'hr' + 'ef';
const LOGO = 'data:image/png;base64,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';
const logoImg = (n, cls) => `<img class="logo ${cls || ''}" ${SRC}="${LOGO}" width="${n}" height="${n}" alt="سيال برو">`;
/* =========================================================
   سيال برو — واجهة النظام
   ========================================================= */
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} },
};
const S = {
  token: store.get('sp_token'), user: null, d: null, c: null,
  tab: 'home', list: 'Sales', month: '', q: '',
  rp: 'this', rFrom: '', rTo: '',
};

/* ---------- icons ---------- */
const svg = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const IC = {
  home: svg('<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
  list: svg('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),
  chart: svg('<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>'),
  more: svg('<circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/>'),
  invoice: svg('<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>'),
  truck: svg('<path d="M1 4h14v12H1zM15 9h4l3 3v4h-7"/><circle cx="5.5" cy="18" r="2"/><circle cx="18.5" cy="18" r="2"/>'),
  cash: svg('<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>'),
  receipt: svg('<path d="M5 2v20l3-2 3 2 3-2 3 2 2-1.5V2l-2 1.5L14 2l-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'),
  trash: svg('<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>'),
  swap: svg('<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>'),
  refresh: svg('<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>'),
};

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const r2 = n => Math.round((Number(n) || 0) * 100) / 100;
const money = n => Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const M = n => `<span class="num">${money(n)}</span> <span class="small muted">ر.س</span>`;
const N = n => `<span class="num">${Number(n || 0).toLocaleString('en-US')}</span>`;
const pad = (n, l = 2) => String(n).padStart(l, '0');
const toLocal = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
const nowInput = () => toLocal(new Date());
const parseD = s => new Date(String(s).replace(' ', 'T') + (String(s).length <= 10 ? 'T00:00' : ''));
const day = s => String(s || '').slice(0, 10);
const monthKey = s => String(s || '').slice(0, 7);
const safeJSON = s => { try { return JSON.parse(s || '[]'); } catch (e) { return []; } };
const invNo = n => esc('SP-' + pad(n, 6));
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const monthName = k => { const [y, m] = String(k).split('-'); return esc(`${MONTHS[Number(m) - 1] || ''} ${y}`); };
const fmtDate = s => { if (!s) return ''; const [d, t] = String(s).split(' '); const [y, m, dd] = d.split('-'); return `<span class="num">${esc(dd)}/${esc(m)}/${esc(y)}${t && t !== '00:00' ? ' ' + esc(t) : ''}</span>`; };
function qtyText(q) {
  q = Number(q) || 0;
  const c = Math.floor(q / 10), p = q % 10, parts = [];
  if (c) parts.push(`${c} كرتون`);
  if (p || !c) parts.push(`${p} حبة`);
  return parts.join(' و ');
}
function duration(ms) {
  if (ms < 0) ms = 0;
  const mins = Math.floor(ms / 60000), d = Math.floor(mins / 1440), h = Math.floor((mins % 1440) / 60), m = mins % 60;
  if (d) return `${d} يوم ${h} س`;
  if (h) return `${h} س ${m} د`;
  return `${m} د`;
}
const meta = (...parts) => parts.filter(x => x !== '' && x !== null && x !== undefined && x !== false).map(x => `<bdi>${x}</bdi>`).join(' · ');
const safeUrl = u => /^https:\/\//i.test(String(u || ''));
const isDemoId = id => String(id || '').indexOf('DM-') === 0;
const demoCount = () => S.d ? ['Restaurants', 'Farms', 'Shipments', 'Sales', 'Collections', 'Expenses', 'Funding', 'Waste'].reduce((a, t) => a + (S.d[t] || []).filter(r => isDemoId(r.id)).length, 0) : 0;
const can = (...roles) => S.user && roles.includes(S.user.role);
const isAdmin = () => can('admin');

function toast(msg, err) {
  const el = document.createElement('div');
  el.className = 'toast' + (err ? ' err' : '');
  el.textContent = msg;
  $('#toast').appendChild(el);
  setTimeout(() => el.remove(), err ? 5000 : 2600);
}

/* ---------- server ---------- */
function call(action, payload) {
  return new Promise((resolve, reject) => {
    const done = res => {
      if (res && res.ok) return resolve(res.data);
      const msg = (res && res.error) || 'حدث خطأ';
      if (msg.indexOf('AUTH:') === 0) { logoutLocal(); toast(msg.replace('AUTH: ', ''), true); return reject(new Error('auth')); }
      reject(new Error(msg));
    };
    const fail = () => reject(new Error('تعذر الاتصال بالخادم، تأكد من الإنترنت وحاول مرة ثانية'));
    if (window.SP_API_URL) {
      const ctl = typeof AbortController === 'function' ? new AbortController() : null;
      const timer = ctl ? setTimeout(() => ctl.abort(), 60000) : null;
      fetch(window.SP_API_URL, { method: 'POST', body: JSON.stringify({ token: S.token, action: action, payload: payload || {} }), redirect: 'follow', credentials: 'omit', signal: ctl ? ctl.signal : undefined })
        .then(r => r.json()).then(done, e => (e && e.name === 'AbortError') ? reject(new Error('الخادم تأخر في الرد، حاول مرة ثانية')) : fail())
        .finally(() => { if (timer) clearTimeout(timer); });
      return;
    }
    google.script.run.withSuccessHandler(done).withFailureHandler(fail).api(S.token, action, payload || {});
  });
}

async function busy(btn, fn) {
  const old = btn ? btn.innerHTML : '';
  if (btn) { btn.disabled = true; btn.innerHTML = '<span class="spinner"></span>'; }
  try { return await fn(); }
  catch (e) { if (e.message !== 'auth') toast(e.message, true); throw e; }
  finally { if (btn && document.body.contains(btn)) { btn.disabled = false; btn.innerHTML = old; } }
}

function logoutLocal() {
  store.del('sp_token');
  S.token = null; S.user = null; S.d = null;
  closeAllModals();
  render();
}

async function load() {
  const d = await call('bootstrap');
  S.d = d; S.user = d.user;
  compute();
  render();
}

/* ---------- calculations ---------- */
function compute() {
  const d = S.d, c = {};
  const live = t => (d[t] || []).filter(r => !r.void);
  const sum = (arr, f) => arr.reduce((a, x) => a + (Number(f(x)) || 0), 0);
  const byDate = (a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : (a.created_at < b.created_at ? -1 : a.created_at > b.created_at ? 1 : (a.id < b.id ? -1 : 1));
  c.set = d.settings || {};
  c.warnDays = Number(c.set.aging_warn_days || 2);
  c.badDays = Number(c.set.aging_danger_days || 4);
  c.rest = {}; d.Restaurants.forEach(r => c.rest[r.id] = r);
  c.farm = {}; d.Farms.forEach(r => c.farm[r.id] = r);
  d.Sales.forEach(s => { s._lines = Array.isArray(s.lines) ? s.lines : safeJSON(s.lines); });
  c.sizes = d.Sizes.filter(s => s.active).map(s => Number(s.size)).sort((a, b) => a - b);
  c.sizePrice = {}; d.Sizes.forEach(s => c.sizePrice[s.size] = Number(s.default_price) || 0);

  // FIFO — الأقدم يخرج أولاً
  const ships = live('Shipments').slice().sort(byDate);
  const st = {};
  ships.forEach(s => st[s.id] = { remaining: Number(s.qty), firstOut: '', lastOut: '', unitCost: s.qty ? (s.total - s.vat) / s.qty : 0 });
  const outs = [];
  live('Sales').forEach(s => s._lines.forEach(l => outs.push({ k: 'S' + s.id, date: s.date, created_at: s.created_at, id: s.id, size: Number(l.size), qty: Number(l.qty) })));
  live('Waste').forEach(w => outs.push({ k: 'W' + w.id, date: w.date, created_at: w.created_at, id: w.id, size: Number(w.size), qty: Number(w.qty) }));
  outs.sort(byDate);
  const queue = {}; ships.forEach(s => (queue[s.size] = queue[s.size] || []).push(s));
  c.cost = {}; c.short = 0;
  outs.forEach(o => {
    let need = o.qty, cost = 0, unit = 0;
    for (const s of (queue[o.size] || [])) {
      const x = st[s.id];
      if (x.remaining <= 0) continue;
      const take = Math.min(need, x.remaining);
      x.remaining -= take; need -= take; cost += take * x.unitCost; unit = x.unitCost;
      if (!x.firstOut) x.firstOut = o.date;
      if (o.date > x.lastOut) x.lastOut = o.date;
      if (need <= 0) break;
    }
    if (need > 0) { c.short += need; const q = queue[o.size] || []; cost += need * (unit || (q.length ? st[q[q.length - 1].id].unitCost : 0)); }
    c.cost[o.k] = (c.cost[o.k] || 0) + cost;
  });
  c.ship = st;
  c.stock = {}; c.sizes.forEach(z => c.stock[z] = 0);
  ships.forEach(s => { c.stock[s.size] = (c.stock[s.size] || 0) + st[s.id].remaining; });
  c.stockTotal = Object.values(c.stock).reduce((a, b) => a + b, 0);
  c.openShips = ships.filter(s => st[s.id].remaining > 0);

  // الفواتير والديون
  const paid = {};
  live('Sales').forEach(s => paid[s.id] = Number(s.paid_now));
  const pool = {};
  live('Collections').forEach(col => {
    if (col.invoice_id && paid[col.invoice_id] !== undefined) paid[col.invoice_id] += Number(col.amount);
    else pool[col.restaurant_id] = (pool[col.restaurant_id] || 0) + Number(col.amount);
  });
  live('Sales').slice().sort(byDate).forEach(s => {
    const due = s.total - paid[s.id];
    if (due > 0.004 && pool[s.restaurant_id] > 0) { const x = Math.min(due, pool[s.restaurant_id]); paid[s.id] += x; pool[s.restaurant_id] -= x; }
  });
  c.paid = paid;
  c.restBal = {};
  d.Restaurants.forEach(r => {
    const inv = live('Sales').filter(s => s.restaurant_id === r.id);
    c.restBal[r.id] = r2(sum(inv, s => s.total - s.paid_now) - sum(live('Collections').filter(x => x.restaurant_id === r.id), x => x.amount));
  });
  c.receivable = r2(Object.values(c.restBal).reduce((a, b) => a + b, 0));

  // العهدة وحساب الشركة
  const F = t => sum(live('Funding').filter(f => f.type === t), f => f.amount);
  const cashSales = sum(live('Sales').filter(s => s.pay_type === 'نقدي'), s => s.paid_now);
  const trSales = sum(live('Sales').filter(s => s.pay_type === 'تحويل'), s => s.paid_now);
  const cashCol = sum(live('Collections').filter(x => x.method.indexOf('نقدي') === 0), x => x.amount);
  const trCol = sum(live('Collections').filter(x => x.method.indexOf('تحويل') === 0), x => x.amount);
  const shipBy = p => sum(live('Shipments').filter(s => s.paid_by === p), s => s.total);
  const expBy = p => sum(live('Expenses').filter(s => s.paid_by === p), s => s.amount);
  c.custody = r2(F('تحويل لمساعد') - F('توريد من مساعد للشركة') + cashSales + cashCol - shipBy('عهدة مساعد') - expBy('عهدة مساعد'));
  c.company = r2(F('إيداع في حساب الشركة') - F('سحب من حساب الشركة') - F('تحويل لمساعد') + F('توريد من مساعد للشركة') + trSales + trCol - shipBy('حساب الشركة') - expBy('حساب الشركة'));
  S.c = c;
}

function inRange(s, from, to) { const x = day(s); return x >= from && x <= to; }

function profit(from, to) {
  const d = S.d, c = S.c;
  const live = t => d[t].filter(r => !r.void && inRange(r.date, from, to));
  const sales = live('Sales'), waste = live('Waste'), exp = live('Expenses'), ships = live('Shipments');
  const sum = (a, f) => a.reduce((x, r) => x + (Number(f(r)) || 0), 0);
  const p = {};
  p.salesTotal = sum(sales, s => s.total);
  p.revenue = sum(sales, s => s.subtotal);
  p.outVat = sum(sales, s => s.vat);
  p.birds = sum(sales, s => s._lines.reduce((a, l) => a + l.qty, 0));
  p.cogs = sum(sales, s => c.cost['S' + s.id]);
  p.waste = sum(waste, w => c.cost['W' + w.id]);
  p.wasteQty = sum(waste, w => w.qty);
  p.exp = sum(exp, e => e.amount - e.vat);
  p.inVat = sum(exp, e => e.vat) + sum(ships, s => s.vat);
  p.purchases = sum(ships, s => s.total);
  p.purchasedQty = sum(ships, s => s.qty);
  p.gross = p.revenue - p.cogs;
  p.net = p.gross - p.waste - p.exp;
  p.shares = d.Partners.map(x => ({ name: x.name, share: Number(x.share), amount: p.net * Number(x.share) / 100 }));
  p.byRest = {}; sales.forEach(s => p.byRest[s.restaurant_id] = (p.byRest[s.restaurant_id] || 0) + s.total);
  p.byCat = {}; exp.forEach(e => p.byCat[e.category] = (p.byCat[e.category] || 0) + e.amount);
  const closed = d.Shipments.filter(s => !s.void && c.ship[s.id] && c.ship[s.id].remaining === 0 && c.ship[s.id].lastOut && inRange(c.ship[s.id].lastOut, from, to));
  p.avgStay = closed.length ? closed.reduce((a, s) => a + (parseD(c.ship[s.id].lastOut) - parseD(s.date)), 0) / closed.length : null;
  p.closedCount = closed.length;
  return p;
}

/* ---------- aging timer ---------- */
function agingInfo(s) {
  const x = S.c.ship[s.id];
  if (!x) return { cls: 'done', text: '—' };
  if (x.remaining > 0) {
    const ms = Date.now() - parseD(s.date);
    const days = ms / 864e5;
    return { cls: days >= S.c.badDays ? 'bad' : days >= S.c.warnDays ? 'warn' : 'ok', text: duration(ms), live: true };
  }
  return { cls: 'done', text: 'خرجت خلال ' + duration(parseD(x.lastOut) - parseD(s.date)) };
}
function timerHTML(s) {
  const a = agingInfo(s);
  return `<span class="timer ${a.cls}" ${a.live ? `data-ship="${esc(s.id)}"` : ''}>⏱ ${a.text}</span>`;
}
setInterval(() => {
  if (!S.c) return;
  $$('[data-ship]').forEach(el => {
    const s = S.d.Shipments.find(x => x.id === el.dataset.ship);
    if (!s) return;
    const a = agingInfo(s);
    el.className = 'timer ' + a.cls; el.textContent = '⏱ ' + a.text;
  });
}, 30000);

/* ---------- modal ---------- */
const modals = [];
function openModal(title, body, opts = {}) {
  const bg = document.createElement('div');
  bg.className = 'modal-bg';
  bg.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal-h"><h2>${esc(title)}</h2><button class="icon-btn" data-close aria-label="إغلاق">✕</button></div><div class="modal-b">${body}</div></div>`;
  bg._sticky = !!opts.sticky; bg._onClose = opts.onClose;
  $('#modal-root').appendChild(bg);
  modals.push(bg);
  bg.addEventListener('click', e => { if (e.target === bg && !opts.sticky) closeModal(); });
  $('[data-close]', bg).onclick = () => closeModal();
  if (opts.mount) opts.mount($('.modal-b', bg), bg);
  return bg;
}
function closeModal() { const m = modals.pop(); if (m) { m.remove(); if (typeof m._onClose === 'function') m._onClose(); } }
document.addEventListener('keydown', e => { if (e.key === 'Escape' && modals.length && !modals[modals.length - 1]._sticky) closeModal(); });
function closeAllModals() { while (modals.length) closeModal(); }

/* =========================================================
   Screens
   ========================================================= */
function render() {
  const app = $('#app');
  if (!S.token) return renderLogin(app);
  if (!S.user || !S.d) { app.innerHTML = `<div class="splash">${logoImg(72)}<div class="muted">جاري التحميل…</div></div>`; return; }
  if (S.user.must_change) return renderChangePw(app, true);
  const tabs = [['home', 'الرئيسية', IC.home], ['lists', 'السجلات', IC.list], ['reports', 'التقارير', IC.chart], ['more', 'المزيد', IC.more]];
  const titles = { home: S.c.set.company_name || 'سيال برو', lists: 'السجلات', reports: 'التقارير والأرباح', more: 'المزيد' };
  app.innerHTML = `
    <div class="shell">
      <div class="topbar">
        ${logoImg(40)}
        <div class="t"><h1>${esc(titles[S.tab])}</h1><div class="sub">${esc(S.user.name)} · ${esc(S.user.roleName)}</div></div>
        <button class="icon-btn" id="refresh" title="تحديث" aria-label="تحديث">${IC.refresh.replace('<svg', '<svg width="18" height="18"')}</button>
      </div>
      <div id="view"></div>
    </div>
    <nav class="nav"><div class="nav-inner">${tabs.map(t => `<button data-tab="${t[0]}" class="${S.tab === t[0] ? 'on' : ''}">${t[2]}${t[1]}</button>`).join('')}</div></nav>`;
  $$('[data-tab]').forEach(b => b.onclick = () => { S.tab = b.dataset.tab; render(); window.scrollTo(0, 0); });
  $('#refresh').onclick = e => busy(e.currentTarget, load).then(() => toast('تم التحديث'));
  const v = $('#view');
  ({ home: viewHome, lists: viewLists, reports: viewReports, more: viewMore })[S.tab](v);
}

/* ---------- login ---------- */
function renderLogin(app) {
  app.innerHTML = `
    <div class="login">
      <div class="brand">${logoImg(84)}<h1>سيال برو</h1><div class="muted">نظام إدارة التوزيع</div></div>
      <div class="card">
        <label class="f"><span>اسم المستخدم</span><input id="lu" autocomplete="username" autocapitalize="none" dir="ltr"></label>
        <label class="f"><span>كلمة المرور</span><input id="lp" type="password" autocomplete="current-password" dir="ltr"></label>
        <button class="btn" id="lb">دخول</button>
      </div>
    </div>`;
  const go = () => busy($('#lb'), async () => {
    const r = await call('login', { username: $('#lu').value, password: $('#lp').value });
    S.token = r.token; store.set('sp_token', r.token); S.user = r.user;
    if (r.user.must_change) { S.d = {}; return render(); }
    render(); await load();
  }).catch(() => {});
  $('#lb').onclick = go;
  $('#lp').onkeydown = e => { if (e.key === 'Enter') go(); };
}

function renderChangePw(target, forced) {
  const html = `
    ${forced ? '<div class="alert info">أول دخول لك: اختر كلمة مرور جديدة خاصة بك.</div>' : ''}
    <label class="f"><span>كلمة المرور الحالية</span><input id="p0" type="password" dir="ltr"></label>
    <label class="f"><span>كلمة المرور الجديدة (8 أحرف على الأقل)</span><input id="p1" type="password" dir="ltr" autocomplete="new-password"></label>
    <label class="f"><span>تأكيد كلمة المرور الجديدة</span><input id="p2" type="password" dir="ltr" autocomplete="new-password"></label>
    <button class="btn" id="pb">حفظ كلمة المرور</button>
    ${forced ? '<button class="btn sec" id="pl" style="margin-top:8px">تسجيل خروج</button>' : ''}`;
  const wire = root => {
    $('#pb', root).onclick = () => busy($('#pb', root), async () => {
      if ($('#p1', root).value !== $('#p2', root).value) throw new Error('كلمتا المرور غير متطابقتين');
      S.user = await call('changePassword', { oldPassword: $('#p0', root).value, newPassword: $('#p1', root).value });
      toast('تم تغيير كلمة المرور');
      if (forced) { S.d = null; render(); await load(); } else closeModal();
    }).catch(() => {});
    if (forced) $('#pl', root).onclick = () => { call('logout').catch(() => {}); logoutLocal(); };
  };
  if (forced) {
    target.innerHTML = `<div class="login"><div class="brand">${logoImg(72)}<h1>مرحباً ${esc(S.user.name)}</h1></div><div class="card">${html}</div></div>`;
    wire(target);
  } else openModal('تغيير كلمة المرور', html, { mount: wire });
}

/* ---------- home ---------- */
function viewHome(v) {
  const d = S.d, c = S.c, today = day(toLocal(new Date())), month = today.slice(0, 7);
  const live = d.Sales.filter(s => !s.void);
  const tSales = live.filter(s => day(s.date) === today), mSales = live.filter(s => monthKey(s.date) === month);
  const acts = [];
  if (can('admin', 'sales')) {
    acts.push(`<button class="act main" data-new="Sales"><span class="ic">${IC.invoice}</span>فاتورة بيع جديدة</button>`);
    acts.push(`<button class="act" data-new="Shipments"><span class="ic">${IC.truck}</span>استلام شحنة</button>`);
  }
  if (can('admin', 'sales', 'finance')) {
    acts.push(`<button class="act" data-new="Collections"><span class="ic">${IC.cash}</span>تحصيل</button>`);
    acts.push(`<button class="act" data-new="Expenses"><span class="ic">${IC.receipt}</span>مصروف</button>`);
  }
  if (can('admin', 'sales')) acts.push(`<button class="act" data-new="Waste"><span class="ic">${IC.trash}</span>تالف</button>`);
  if (can('admin', 'sales', 'finance')) acts.push(`<button class="act" data-new="Funding"><span class="ic">${IC.swap}</span>${can('sales') ? 'توريد للشركة' : 'تحويل / تمويل'}</button>`);

  const old = c.openShips.filter(s => (Date.now() - parseD(s.date)) / 864e5 >= c.warnDays);
  const sizeRows = c.sizes.map(z => {
    const open = c.openShips.filter(s => Number(s.size) === z);
    return `<tr><td class="bold">${esc(z)} جم</td><td>${qtyText(c.stock[z] || 0)}</td><td><span class="num">${N(c.stock[z] || 0)}</span></td><td>${open.length ? timerHTML(open[0]) : '<span class="muted small">—</span>'}</td></tr>`;
  }).join('');

  v.innerHTML = `
    ${old.length ? `<div class="alert ${old.some(s => (Date.now() - parseD(s.date)) / 864e5 >= c.badDays) ? 'bad' : 'warn'}">تنبيه: ${old.length} شحنة في المستودع من ${c.warnDays} أيام أو أكثر — راجع قائمة الشحنات.</div>` : ''}
    ${demoCount() ? `<div class="alert info">النظام فيه بيانات تجريبية (${demoCount()} سجل). ${isAdmin() ? 'تقدر تحذفها كلها من: المزيد ← البيانات التجريبية.' : 'هذي للتجربة فقط وبتنحذف قبل التشغيل الفعلي.'}</div>` : ''}
    ${c.short ? `<div class="alert bad">يوجد عجز في المخزون بمقدار ${c.short} حبة (مبيعات بدون شحنات مسجلة). راجع الإدخالات.</div>` : ''}
    ${acts.length ? `<div class="actions">${acts.join('')}</div>` : ''}
    <div class="section-title">اليوم والشهر</div>
    <div class="grid2">
      <div class="kpi pri"><div class="l">مبيعات اليوم</div><div class="v">${M(tSales.reduce((a, s) => a + s.total, 0)).replace('muted', '')}</div><div class="h">${tSales.length} فاتورة</div></div>
      <div class="kpi"><div class="l">مبيعات ${MONTHS[Number(month.slice(5)) - 1]}</div><div class="v">${M(mSales.reduce((a, s) => a + s.total, 0))}</div><div class="h">${mSales.length} فاتورة</div></div>
      <div class="kpi"><div class="l">ديون المطاعم</div><div class="v">${M(c.receivable)}</div><div class="h">مستحقات آجلة</div></div>
      <div class="kpi"><div class="l">المخزون الحالي</div><div class="v">${N(c.stockTotal)} <span class="small muted">حبة</span></div><div class="h">${qtyText(c.stockTotal)}</div></div>
      <div class="kpi"><div class="l">عهدة مساعد</div><div class="v">${M(c.custody)}</div><div class="h">نقد لدى المبيعات</div></div>
      <div class="kpi"><div class="l">حساب الشركة</div><div class="v">${M(c.company)}</div><div class="h">ميزانية التشغيل</div></div>
    </div>
    <div class="section-title">المخزون حسب الحجم</div>
    <div class="card"><table class="t"><thead><tr><th>الحجم</th><th>الكمية</th><th>حبة</th><th>أقدم شحنة</th></tr></thead><tbody>${sizeRows}</tbody></table></div>
    <div class="section-title">آخر الفواتير</div>
    <div class="card">${live.slice().sort((a, b) => b.date.localeCompare(a.date) || b.invoice_no - a.invoice_no).slice(0, 5).map(rowSale).join('') || '<div class="empty">لا توجد فواتير بعد</div>'}</div>`;
  $$('[data-new]', v).forEach(b => b.onclick = () => openForm(b.dataset.new));
  wireRows(v);
}

/* ---------- lists ---------- */
const LISTS = [
  ['Sales', 'الفواتير'], ['Shipments', 'الشحنات'], ['Collections', 'التحصيل'], ['Expenses', 'المصروفات'],
  ['Funding', 'التمويل'], ['Waste', 'التالف'], ['Restaurants', 'المطاعم'], ['Farms', 'المزارع'],
];
const statusBadge = s => {
  const p = S.c.paid[s.id] || 0;
  if (s.void) return '<span class="badge">ملغاة</span>';
  if (p >= s.total - 0.005) return '<span class="badge ok">مدفوعة</span>';
  if (p > 0) return '<span class="badge warn">مدفوعة جزئياً</span>';
  return '<span class="badge bad">آجل</span>';
};
function rowSale(s) {
  const r = S.c.rest[s.restaurant_id] || {};
  const q = s._lines.reduce((a, l) => a + l.qty, 0);
  return `<div class="row ${s.void ? 'void' : ''}" data-open="Sales" data-id="${esc(s.id)}"><div class="main"><div class="title">${esc(r.name || '—')}</div><div class="meta">${meta(`<span class="num">${invNo(s.invoice_no)}</span>`, fmtDate(s.date), qtyText(q))}</div></div><div class="end">${M(s.total)}<div>${isDemoId(s.id) ? '<span class="badge pri">تجريبي</span> ' : ''}${statusBadge(s)}</div></div></div>`;
}
const ROWS = {
  Sales: rowSale,
  Shipments: s => `<div class="row ${s.void ? 'void' : ''}" data-open="Shipments" data-id="${esc(s.id)}"><div class="main"><div class="title">${esc((S.c.farm[s.farm_id] || {}).name || '—')} · ${esc(s.size)} جم</div><div class="meta">${meta(fmtDate(s.date), qtyText(s.qty), S.c.ship[s.id] && S.c.ship[s.id].remaining > 0 && S.c.ship[s.id].remaining < s.qty ? `المتبقي ${N(S.c.ship[s.id].remaining)} حبة` : '', `<span class="num">${esc(s.id)}</span>`)}</div></div><div class="end">${s.void ? '<span class="badge">ملغاة</span>' : timerHTML(s)}</div></div>`,
  Collections: x => `<div class="row ${x.void ? 'void' : ''}" data-open="Collections" data-id="${esc(x.id)}"><div class="main"><div class="title">${esc((S.c.rest[x.restaurant_id] || {}).name || '—')}</div><div class="meta">${meta(fmtDate(x.date), esc(x.method), x.invoice_id ? 'فاتورة <span class="num">' + invNo((S.d.Sales.find(s => s.id === x.invoice_id) || {}).invoice_no || 0) + '</span>' : '')}</div></div><div class="end">${M(x.amount)}</div></div>`,
  Expenses: x => `<div class="row ${x.void ? 'void' : ''}" data-open="Expenses" data-id="${esc(x.id)}"><div class="main"><div class="title">${esc(x.category)}</div><div class="meta">${meta(fmtDate(x.date), esc(x.paid_by), esc(x.notes))}</div></div><div class="end">${M(x.amount)}</div></div>`,
  Funding: x => `<div class="row ${x.void ? 'void' : ''}" data-open="Funding" data-id="${esc(x.id)}"><div class="main"><div class="title">${esc(x.type)}</div><div class="meta">${meta(fmtDate(x.date), esc(x.created_by))}</div></div><div class="end">${M(x.amount)}</div></div>`,
  Waste: x => `<div class="row ${x.void ? 'void' : ''}" data-open="Waste" data-id="${esc(x.id)}"><div class="main"><div class="title">${esc(x.reason)} · ${esc(x.size)} جم</div><div class="meta">${meta(fmtDate(x.date), qtyText(x.qty))}</div></div><div class="end">${M(S.c.cost['W' + x.id] || 0)}</div></div>`,
  Restaurants: x => `<div class="row ${x.void ? 'void' : ''}" data-open="Restaurants" data-id="${esc(x.id)}"><div class="main"><div class="title">${esc(x.name)}</div><div class="meta">${meta(`<span class="num">${esc(x.phone || '')}</span>`, x.vat_number ? 'ضريبي <span class="num">' + esc(x.vat_number) + '</span>' : '')}</div></div><div class="end">${S.c.restBal[x.id] > 0.004 ? `<span class="badge bad">مدين</span><div>${M(S.c.restBal[x.id])}</div>` : '<span class="badge ok">لا ديون</span>'}</div></div>`,
  Farms: x => `<div class="row ${x.void ? 'void' : ''}" data-open="Farms" data-id="${esc(x.id)}"><div class="main"><div class="title">${esc(x.name)}</div><div class="meta">${esc(x.phone || '')}</div></div><div class="end">${N(S.d.Shipments.filter(s => !s.void && s.farm_id === x.id).length)} <span class="small muted">شحنة</span></div></div>`,
};
function textOf(t, r) {
  const c = S.c;
  return [r.id, r.notes, r.name, r.phone, r.category, r.type, r.reason, r.method,
    (c.rest[r.restaurant_id] || {}).name, (c.farm[r.farm_id] || {}).name, r.invoice_no ? invNo(r.invoice_no) : '', r.invoice_no].join(' ').toLowerCase();
}
function viewLists(v) {
  const t = S.list;
  const dated = !['Restaurants', 'Farms'].includes(t);
  let rows = S.d[t].slice();
  const months = dated ? Array.from(new Set(rows.map(r => monthKey(r.date)))).sort().reverse() : [];
  if (!S.month) S.month = monthKey(toLocal(new Date()));
  if (dated && S.month !== 'all') rows = rows.filter(r => monthKey(r.date) === S.month);
  if (S.q) rows = rows.filter(r => textOf(t, r).includes(S.q.toLowerCase()));
  if (!isAdmin()) rows = rows.filter(r => !r.void || dated);
  rows.sort((a, b) => dated ? (b.date.localeCompare(a.date) || String(b.id).localeCompare(String(a.id))) : a.name.localeCompare(b.name, 'ar'));
  const curMonth = monthKey(toLocal(new Date()));
  if (dated && !months.includes(curMonth)) months.unshift(curMonth);
  const totalLine = () => {
    const live = rows.filter(r => !r.void);
    if (t === 'Sales') return `${live.length} فاتورة · ${M(live.reduce((a, s) => a + s.total, 0))}`;
    if (t === 'Shipments') return `${live.length} شحنة · ${N(live.reduce((a, s) => a + s.qty, 0))} حبة · ${M(live.reduce((a, s) => a + s.total, 0))}`;
    if (['Collections', 'Expenses', 'Funding'].includes(t)) return `${live.length} عملية · ${M(live.reduce((a, s) => a + s.amount, 0))}`;
    if (t === 'Waste') return `${N(live.reduce((a, s) => a + s.qty, 0))} حبة تالفة`;
    return `${live.length}`;
  };
  const addable = S.d.constants.entities[t].add.includes(S.user.role);
  v.innerHTML = `
    <div class="chips">${LISTS.map(l => `<button class="chip ${l[0] === t ? 'on' : ''}" data-list="${l[0]}">${l[1]}</button>`).join('')}</div>
    <div class="toolbar">
      <input id="q" placeholder="بحث…" value="${esc(S.q)}">
      ${dated ? `<select id="mon"><option value="all" ${S.month === 'all' ? 'selected' : ''}>كل الأشهر</option>${months.map(m => `<option value="${esc(m)}" ${m === S.month ? 'selected' : ''}>${monthName(m)}</option>`).join('')}</select>` : ''}
      ${addable ? `<button class="btn sm" id="addnew">+ جديد</button>` : ''}
    </div>
    <div class="small muted" style="margin:0 2px 8px">${totalLine()}</div>
    <div class="card">${rows.map(ROWS[t]).join('') || '<div class="empty">لا توجد سجلات</div>'}</div>`;
  $$('[data-list]', v).forEach(b => b.onclick = () => { S.list = b.dataset.list; S.q = ''; render(); });
  const q = $('#q', v);
  q.oninput = () => {
    clearTimeout(viewLists._t);
    viewLists._t = setTimeout(() => { S.q = q.value; const pos = q.selectionStart; render(); const nq = $('#q'); if (nq) { nq.focus(); nq.setSelectionRange(pos, pos); } }, 250);
  };
  if ($('#mon', v)) $('#mon', v).onchange = e => { S.month = e.target.value; render(); };
  if ($('#addnew', v)) $('#addnew', v).onclick = () => openForm(t);
  wireRows(v);
}
function wireRows(root) {
  $$('[data-open]', root).forEach(el => el.onclick = () => openDetail(el.dataset.open, el.dataset.id));
}

/* ---------- details ---------- */
const kv = (k, v) => `<div class="kv"><span class="k">${k}</span><span>${v}</span></div>`;
function metaKV(r) {
  return kv('أُدخل بواسطة', esc(r.created_by) + ' · ' + fmtDate(r.created_at)) + (r.updated_at ? kv('آخر تعديل', esc(r.updated_by) + ' · ' + fmtDate(r.updated_at)) : '');
}
function openDetail(t, id) {
  const r = S.d[t].find(x => x.id === id);
  if (!r) return;
  const c = S.c;
  let body = '', title = '';
  if (r.void) body += '<div class="alert bad">هذا السجل ملغي ولا يدخل في الحسابات.</div>';
  if (t === 'Sales') {
    title = 'فاتورة ' + invNo(r.invoice_no);
    const p = c.paid[r.id] || 0;
    body += kv('المطعم', esc((c.rest[r.restaurant_id] || {}).name)) + kv('التاريخ', fmtDate(r.date)) + kv('طريقة الدفع', esc(r.pay_type)) + kv('الحالة', statusBadge(r));
    body += `<table class="t" style="margin:10px 0"><thead><tr><th>الحجم</th><th>الكمية</th><th>سعر الحبة</th><th>الإجمالي</th></tr></thead><tbody>${r._lines.map(l => `<tr><td>${esc(l.size)} جم</td><td>${qtyText(l.qty)}</td><td><span class="num">${money(l.price)}</span></td><td><span class="num">${money(l.total)}</span></td></tr>`).join('')}</tbody></table>`;
    body += kv('قبل الضريبة', M(r.subtotal)) + kv('الضريبة', M(r.vat)) + kv('<b>الإجمالي</b>', '<b>' + M(r.total) + '</b>') + kv('المدفوع', M(p)) + kv('المتبقي', M(Math.max(0, r.total - p)));
    if (isAdmin() && !r.void) body += kv('تكلفة البضاعة (FIFO)', M(c.cost['S' + r.id] || 0)) + kv('ربح الفاتورة قبل المصاريف', M(r.subtotal - (c.cost['S' + r.id] || 0)));
  } else if (t === 'Shipments') {
    const x = c.ship[r.id] || {};
    title = 'شحنة ' + r.id;
    body += `<div style="margin-bottom:8px">${r.void ? '' : timerHTML(r)}</div>`;
    body += kv('المزرعة', esc((c.farm[r.farm_id] || {}).name)) + kv('تاريخ الاستلام', fmtDate(r.date)) + kv('الحجم', esc(r.size) + ' جم') + kv('الكمية', qtyText(r.qty) + ` (${N(r.qty)} حبة)`);
    if (!r.void) body += kv('المتبقي في المستودع', N(x.remaining) + ' حبة') + kv('أول خروج', x.firstOut ? fmtDate(x.firstOut) : '—') + kv('آخر خروج', x.lastOut ? fmtDate(x.lastOut) : '—');
    body += kv('المبلغ المدفوع', M(r.total)) + kv('ضريبة المشتريات', M(r.vat)) + kv('تكلفة الحبة (قبل الضريبة)', M(r.qty ? (r.total - r.vat) / r.qty : 0)) + kv('الدفع من', esc(r.paid_by));
  } else if (t === 'Collections') {
    title = 'تحصيل ' + r.id;
    body += kv('المطعم', esc((c.rest[r.restaurant_id] || {}).name)) + kv('التاريخ', fmtDate(r.date)) + kv('المبلغ', M(r.amount)) + kv('الطريقة', esc(r.method)) + kv('الفاتورة', r.invoice_id ? invNo((S.d.Sales.find(s => s.id === r.invoice_id) || {}).invoice_no || 0) : 'على الحساب');
  } else if (t === 'Expenses') {
    title = 'مصروف ' + r.id;
    body += kv('البند', esc(r.category)) + kv('التاريخ', fmtDate(r.date)) + kv('المبلغ', M(r.amount)) + kv('الضريبة', M(r.vat)) + kv('الدفع من', esc(r.paid_by));
  } else if (t === 'Funding') {
    title = 'عملية ' + r.id;
    body += kv('النوع', esc(r.type)) + kv('التاريخ', fmtDate(r.date)) + kv('المبلغ', M(r.amount));
  } else if (t === 'Waste') {
    title = 'تالف ' + r.id;
    body += kv('السبب', esc(r.reason)) + kv('التاريخ', fmtDate(r.date)) + kv('الحجم', esc(r.size) + ' جم') + kv('الكمية', qtyText(r.qty)) + kv('التكلفة', M(c.cost['W' + r.id] || 0));
  } else if (t === 'Restaurants') {
    title = r.name;
    const inv = S.d.Sales.filter(s => !s.void && s.restaurant_id === r.id).sort((a, b) => b.date.localeCompare(a.date));
    body += kv('الجوال', esc(r.phone || '—')) + kv('الرقم الضريبي', esc(r.vat_number || '—')) + kv('السجل التجاري', esc(r.cr_number || '—')) + kv('العنوان', esc(r.address || '—'));
    body += kv('<b>الرصيد المستحق</b>', '<b>' + M(c.restBal[r.id]) + '</b>') + kv('إجمالي المشتريات', M(inv.reduce((a, s) => a + s.total, 0)));
    body += `<div class="section-title">الفواتير</div><div>${inv.slice(0, 30).map(rowSale).join('') || '<div class="empty">لا توجد فواتير</div>'}</div>`;
  } else if (t === 'Farms') {
    title = r.name;
    const sh = S.d.Shipments.filter(s => !s.void && s.farm_id === r.id);
    body += kv('الجوال', esc(r.phone || '—')) + kv('عدد الشحنات', N(sh.length)) + kv('إجمالي الحبات', N(sh.reduce((a, s) => a + s.qty, 0))) + kv('إجمالي المدفوع', M(sh.reduce((a, s) => a + s.total, 0)));
  }
  if (r.notes) body += kv('ملاحظات', esc(r.notes));
  if (r.created_at) body += metaKV(r);
  const att = String(r.attachments || '').split(',').filter(String);
  if (att.length) body += `<div class="section-title">المرفقات</div><div class="files">${att.map(a => `<img class="thumb" data-att="${esc(a)}" alt="">`).join('')}</div>`;
  const btns = [];
  if (t === 'Sales' && !r.void) {
    btns.push(`<button class="btn" data-act="inv">عرض الفاتورة</button>`);
    if (can('admin', 'sales', 'finance') && (c.paid[r.id] || 0) < r.total - 0.005) btns.push(`<button class="btn sec" data-act="collect">تسجيل تحصيل</button>`);
  }
  if (t === 'Restaurants' && can('admin', 'sales', 'finance') && c.restBal[r.id] > 0.004) btns.push(`<button class="btn sec" data-act="collectR">تسجيل تحصيل</button>`);
  const admin = isAdmin() ? `<div class="btns">${!r.void ? '<button class="btn sec" data-act="edit">تعديل</button><button class="btn danger" data-act="void">إلغاء السجل</button>' : '<button class="btn sec" data-act="restore">استرجاع السجل</button>'}</div>` : '';
  body += `<div style="margin-top:14px">${btns.length ? `<div class="btns">${btns.join('')}</div>` : ''}${admin}</div>`;
  openModal(title, body, {
    mount: root => {
      $$('[data-att]', root).forEach(img => loadAttachment(img));
      wireRows(root);
      const on = (a, f) => { const b = $(`[data-act="${a}"]`, root); if (b) b.onclick = () => f(b); };
      on('inv', () => showInvoice(r));
      on('collect', () => openForm('Collections', null, { restaurant_id: r.restaurant_id, invoice_id: r.id }));
      on('collectR', () => openForm('Collections', null, { restaurant_id: r.id }));
      on('edit', () => { closeModal(); openForm(t, r); });
      on('void', b => { if (confirm('إلغاء هذا السجل؟ سيبقى محفوظاً في السجل ويمكن استرجاعه.')) busy(b, async () => { await call('void', { table: t, id: r.id }); closeModal(); await load(); toast('تم الإلغاء'); }).catch(() => {}); });
      on('restore', b => busy(b, async () => { await call('restore', { table: t, id: r.id }); closeModal(); await load(); toast('تم الاسترجاع'); }).catch(() => {}));
    }
  });
}
const attCache = {};
async function loadAttachment(img) {
  const id = img.dataset.att;
  try {
    const f = attCache[id] || (attCache[id] = await call('file', { id }));
    const mime = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'application/pdf'].includes(f.mime) ? f.mime : 'application/octet-stream';
    const url = `data:${mime};base64,${String(f.data).replace(/[^A-Za-z0-9+/=]/g, '')}`;
    if (mime === 'application/pdf') { img.replaceWith(Object.assign(document.createElement('a'), { className: 'add-photo', textContent: 'PDF', href: url, download: String(id).replace(/[^\w.-]/g, '_') + '.pdf' })); return; }
    if (mime.indexOf('image/') !== 0) { img.alt = '!'; return; }
    img.src = url;
    img.onclick = () => openModal('المرفق', `<img ${SRC}="${url}" style="width:100%;border-radius:12px">`);
  } catch (e) { img.alt = '!'; }
}

/* =========================================================
   Forms
   ========================================================= */
function opt(list, sel, ph) {
  return (ph ? `<option value="">${esc(ph)}</option>` : '') + list.map(o => { const v = typeof o === 'object' ? o.v : o, t = typeof o === 'object' ? o.t : o; return `<option value="${esc(v)}" ${String(v) === String(sel) ? 'selected' : ''}>${esc(t)}</option>`; }).join('');
}
const fld = (label, inner, hint) => `<label class="f"><span>${label}</span>${inner}${hint ? `<div class="hint">${hint}</div>` : ''}</label>`;
const restOpts = () => S.d.Restaurants.filter(r => !r.void).sort((a, b) => a.name.localeCompare(b.name, 'ar')).map(r => ({ v: r.id, t: r.name }));
const farmOpts = () => S.d.Farms.filter(r => !r.void).sort((a, b) => a.name.localeCompare(b.name, 'ar')).map(r => ({ v: r.id, t: r.name }));
const sizeOpts = () => S.c.sizes.map(z => ({ v: z, t: z + ' جم' }));
const qtyInputs = (q, k = 'qty') => {
  q = Number(q) || 0;
  return `<div class="qty" data-qty="${k}"><div class="u"><input type="number" inputmode="numeric" min="0" data-c value="${q ? Math.floor(q / 10) : ''}" placeholder="0"><em>كرتون</em></div><div class="u"><input type="number" inputmode="numeric" min="0" data-p value="${q ? q % 10 : ''}" placeholder="0"><em>حبة</em></div></div><div class="hint" data-qtyhint="${k}"></div>`;
};
function readQty(root, k = 'qty') {
  const el = $(`[data-qty="${k}"]`, root);
  return (parseInt($('[data-c]', el).value, 10) || 0) * 10 + (parseInt($('[data-p]', el).value, 10) || 0);
}
function seg(name, list, sel) {
  return `<div class="seg" data-seg="${name}">${list.map(o => `<button type="button" data-v="${esc(o)}" class="${o === sel ? 'on' : ''}">${esc(o)}</button>`).join('')}</div>`;
}
function wireSeg(root, onChange) {
  $$('[data-seg]', root).forEach(sg => $$('button', sg).forEach(b => b.onclick = () => {
    $$('button', sg).forEach(x => x.classList.remove('on')); b.classList.add('on'); if (onChange) onChange(sg.dataset.seg, b.dataset.v);
  }));
}
const segVal = (root, name) => { const b = $(`[data-seg="${name}"] button.on`, root); return b ? b.dataset.v : ''; };
const filesBlock = existing => `<div class="section-title" style="margin-top:4px">صور الفاتورة / المستند</div><div class="files" id="files">${(existing || []).map(a => `<div style="position:relative"><img class="thumb" data-att="${esc(a)}"><button type="button" class="x" data-rm="${esc(a)}" style="position:absolute;top:-6px;left:-6px;background:#fff;border-radius:50%;width:22px;height:22px;border:1px solid var(--line)">✕</button></div>`).join('')}<label class="add-photo">+<input type="file" accept="image/${'*'},application/pdf" multiple hidden id="fileIn"></label></div><div class="hint">تُضغط الصور تلقائياً قبل الرفع.</div>`;

function compressFile(file) {
  return new Promise((res, rej) => {
    if (file.type === 'application/pdf') {
      if (file.size > 5e6) return rej(new Error('ملف PDF كبير (الحد 5 ميجا)'));
      const fr = new FileReader();
      fr.onload = () => res({ mime: 'application/pdf', data: String(fr.result).split(',')[1], preview: '' });
      fr.onerror = () => rej(new Error('تعذر قراءة الملف'));
      return fr.readAsDataURL(file);
    }
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const k = Math.min(1, 1600 / Math.max(img.width, img.height));
      const cv = document.createElement('canvas');
      cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      const du = cv.toDataURL('image/jpeg', 0.72);
      URL.revokeObjectURL(url);
      res({ mime: 'image/jpeg', data: du.split(',')[1], preview: du });
    };
    img.onerror = () => rej(new Error('تعذر قراءة الصورة'));
    img.src = url;
  });
}
function wireFiles(root, F) {
  const inp = $('#fileIn', root);
  if (!inp) return;
  $$('[data-att]', root).forEach(loadAttachment);
  $$('[data-rm]', root).forEach(b => b.onclick = e => { e.preventDefault(); F.remove.push(b.dataset.rm); b.parentElement.remove(); });
  inp.onchange = async () => {
    for (const f of Array.from(inp.files)) {
      try {
        const x = await compressFile(f);
        F.files.push(x);
        const el = document.createElement('div');
        el.style.position = 'relative';
        el.innerHTML = x.preview ? `<img class="thumb" ${SRC}="${x.preview}">` : '<div class="add-photo">PDF</div>';
        const rm = Object.assign(document.createElement('button'), { type: 'button', className: 'x', textContent: '✕' });
        rm.style.cssText = 'position:absolute;top:-6px;left:-6px;background:#fff;border-radius:50%;width:22px;height:22px;border:1px solid var(--line)';
        rm.onclick = () => { F.files.splice(F.files.indexOf(x), 1); el.remove(); };
        el.appendChild(rm);
        inp.parentElement.before(el);
      } catch (e) { toast(e.message, true); }
    }
    inp.value = '';
  };
}

const TITLES = { Sales: 'فاتورة بيع', Shipments: 'استلام شحنة من مزرعة', Collections: 'تحصيل من مطعم', Expenses: 'مصروف', Funding: 'تحويل / تمويل', Waste: 'تسجيل تالف', Restaurants: 'مطعم', Farms: 'مزرعة' };

function openForm(t, rec, preset, onSaved) {
  const edit = !!rec;
  rec = rec || Object.assign({}, preset || {});
  const F = { files: [], remove: [], lines: [] };
  const date = rec.date ? rec.date.replace(' ', 'T') : nowInput();
  const C = S.d.constants;
  let html = '';
  if (!['Restaurants', 'Farms'].includes(t)) html += fld('التاريخ والوقت', `<input type="datetime-local" name="date" value="${esc(date)}">`);
  if (t === 'Restaurants') {
    html += fld('اسم المطعم', `<input name="name" value="${esc(rec.name)}">`)
      + fld('الجوال', `<input name="phone" inputmode="tel" dir="ltr" value="${esc(rec.phone)}">`)
      + fld('الرقم الضريبي (للفاتورة الضريبية)', `<input name="vat_number" inputmode="numeric" dir="ltr" value="${esc(rec.vat_number)}">`, 'اختياري — 15 رقماً. بدونه تصدر فاتورة ضريبية مبسطة.')
      + fld('السجل التجاري', `<input name="cr_number" inputmode="numeric" dir="ltr" value="${esc(rec.cr_number)}">`)
      + fld('العنوان', `<input name="address" value="${esc(rec.address)}">`)
      + fld('ملاحظات', `<textarea name="notes">${esc(rec.notes)}</textarea>`);
  } else if (t === 'Farms') {
    html += fld('اسم المزرعة', `<input name="name" value="${esc(rec.name)}">`)
      + fld('الجوال', `<input name="phone" inputmode="tel" dir="ltr" value="${esc(rec.phone)}">`)
      + fld('ملاحظات', `<textarea name="notes">${esc(rec.notes)}</textarea>`);
  } else if (t === 'Shipments') {
    html += fld('المزرعة', `<div style="display:flex;gap:8px"><select name="farm_id">${opt(farmOpts(), rec.farm_id, 'اختر المزرعة')}</select><button type="button" class="btn sec sm" data-quick="Farms">+ جديدة</button></div>`)
      + fld('الحجم', seg('size', S.c.sizes.map(String), String(rec.size || S.c.sizes[0])))
      + fld('الكمية المستلمة', qtyInputs(rec.qty))
      + `<div class="grid2">${fld('المبلغ المدفوع (شامل)', `<input name="total" type="number" inputmode="decimal" step="0.01" dir="ltr" value="${esc(rec.total || '')}">`)}${fld('منها ضريبة', `<input name="vat" type="number" inputmode="decimal" step="0.01" dir="ltr" value="${esc(rec.vat || '')}" placeholder="0">`, '<a ' + HREF + '="#" id="calcVat">احسب 15%</a>')}</div>`
      + fld('الدفع من', seg('paid_by', C.paidBy, rec.paid_by || (can('finance') ? 'حساب الشركة' : 'عهدة مساعد')))
      + fld('ملاحظات', `<textarea name="notes">${esc(rec.notes)}</textarea>`);
  } else if (t === 'Sales') {
    F.lines = rec._lines ? rec._lines.map(l => Object.assign({}, l)) : [{ size: S.c.sizes[0], cartons: '', pieces: '', price: '' }];
    html += fld('المطعم', `<div style="display:flex;gap:8px"><select name="restaurant_id">${opt(restOpts(), rec.restaurant_id, 'اختر المطعم')}</select><button type="button" class="btn sec sm" data-quick="Restaurants">+ جديد</button></div>`)
      + fld('طريقة الدفع', seg('pay_type', C.payTypes, rec.pay_type || 'نقدي'))
      + `<div id="lines"></div><button type="button" class="btn sec sm" id="addLine" style="margin-bottom:10px">+ إضافة حجم آخر</button>`
      + `<div class="total-box"><span>الإجمالي شامل الضريبة</span><span id="gt"></span></div>`
      + fld('ملاحظات', `<textarea name="notes">${esc(rec.notes)}</textarea>`);
  } else if (t === 'Collections') {
    html += fld('المطعم', `<select name="restaurant_id">${opt(restOpts(), rec.restaurant_id, 'اختر المطعم')}</select>`)
      + fld('الفاتورة', `<select name="invoice_id"></select>`, 'اختر "على الحساب" لتوزيع المبلغ على أقدم الفواتير.')
      + fld('المبلغ', `<input name="amount" type="number" inputmode="decimal" step="0.01" dir="ltr" value="${esc(rec.amount || '')}">`)
      + fld('طريقة الاستلام', seg('method', C.collectMethods, rec.method || (can('finance') ? C.collectMethods[1] : C.collectMethods[0])))
      + fld('ملاحظات', `<textarea name="notes">${esc(rec.notes)}</textarea>`);
  } else if (t === 'Expenses') {
    const cats = String(S.c.set.expense_categories || '').split(',').map(s => s.trim()).filter(String);
    if (rec.category && !cats.includes(rec.category)) cats.push(rec.category);
    html += fld('البند', `<select name="category">${opt(cats, rec.category, 'اختر البند')}</select>`)
      + `<div class="grid2">${fld('المبلغ (شامل)', `<input name="amount" type="number" inputmode="decimal" step="0.01" dir="ltr" value="${esc(rec.amount || '')}">`)}${fld('منها ضريبة', `<input name="vat" type="number" inputmode="decimal" step="0.01" dir="ltr" value="${esc(rec.vat || '')}" placeholder="0">`, '<a ' + HREF + '="#" id="calcVat">احسب 15%</a>')}</div>`
      + fld('الدفع من', seg('paid_by', C.paidBy, rec.paid_by || (can('sales') ? 'عهدة مساعد' : 'حساب الشركة')))
      + fld('ملاحظات', `<textarea name="notes" placeholder="مثال: بنزين السيارة الأولى">${esc(rec.notes)}</textarea>`);
  } else if (t === 'Funding') {
    const types = Object.keys(C.fundingTypes).filter(k => C.fundingTypes[k].includes(S.user.role) || (edit && k === rec.type));
    html += fld('النوع', `<select name="type">${opt(types, rec.type || types[0])}</select>`, 'تحويل لمساعد: من حساب الشركة إلى عهدة مساعد. توريد: من عهدة مساعد إلى حساب الشركة.')
      + fld('المبلغ', `<input name="amount" type="number" inputmode="decimal" step="0.01" dir="ltr" value="${esc(rec.amount || '')}">`)
      + fld('ملاحظات', `<textarea name="notes">${esc(rec.notes)}</textarea>`);
  } else if (t === 'Waste') {
    html += fld('الحجم', seg('size', S.c.sizes.map(String), String(rec.size || S.c.sizes[0])))
      + fld('الكمية', qtyInputs(rec.qty))
      + fld('السبب', seg('reason', C.wasteReasons, rec.reason || C.wasteReasons[0]))
      + fld('ملاحظات', `<textarea name="notes">${esc(rec.notes)}</textarea>`);
  }
  const hasFiles = !['Restaurants', 'Farms'].includes(t);
  if (hasFiles) html += filesBlock(edit ? String(rec.attachments || '').split(',').filter(String) : []);
  html += `<button class="btn" id="save" style="margin-top:14px">${edit ? 'حفظ التعديل' : 'حفظ'}</button>`;

  openModal((edit ? 'تعديل: ' : '') + TITLES[t], html, {
    sticky: true,
    mount: root => {
      wireSeg(root, (name) => { if (t === 'Shipments' || t === 'Waste') updQtyHint(); });
      wireFiles(root, F);
      const val = n => { const el = $(`[name="${n}"]`, root); return el ? el.value : ''; };
      const updQtyHint = () => {
        const h = $('[data-qtyhint="qty"]', root);
        if (!h) return;
        const q = readQty(root);
        let s = q ? `المجموع: ${q} حبة` : '';
        if (t === 'Waste') { const z = segVal(root, 'size'); s += ` · المتوفر من ${z} جم: ${S.c.stock[z] || 0} حبة`; }
        h.textContent = s;
      };
      $$('[data-qty] input', root).forEach(i => i.oninput = updQtyHint);
      updQtyHint();
      const cv = $('#calcVat', root);
      if (cv) cv.onclick = e => { e.preventDefault(); const tot = Number(val(t === 'Expenses' ? 'amount' : 'total')) || 0; const rate = Number(S.c.set.vat_rate || 15) / 100; $('[name="vat"]', root).value = r2(tot - tot / (1 + rate)); };
      $$('[data-quick]', root).forEach(b => b.onclick = () => quickAdd(b.dataset.quick, root));

      if (t === 'Collections') {
        const fillInv = () => {
          const rid = val('restaurant_id');
          const inv = S.d.Sales.filter(s => !s.void && s.restaurant_id === rid && (S.c.paid[s.id] || 0) < s.total - 0.005);
          if (rec.invoice_id && !inv.find(s => s.id === rec.invoice_id)) { const x = S.d.Sales.find(s => s.id === rec.invoice_id); if (x) inv.push(x); }
          $('[name="invoice_id"]', root).innerHTML = opt([{ v: '', t: 'على الحساب (أقدم الفواتير أولاً)' }].concat(inv.map(s => ({ v: s.id, t: `${invNo(s.invoice_no)} — متبقي ${money(s.total - (S.c.paid[s.id] || 0))}` }))), rec.invoice_id || '');
          const bal = S.c.restBal[rid];
          $('[name="amount"]', root).placeholder = rid ? `المستحق على المطعم: ${money(bal)}` : '';
        };
        $('[name="restaurant_id"]', root).onchange = () => { rec.invoice_id = ''; fillInv(); };
        $('[name="invoice_id"]', root).onchange = () => {
          const s = S.d.Sales.find(x => x.id === val('invoice_id'));
          if (s && !edit) $('[name="amount"]', root).value = r2(s.total - (S.c.paid[s.id] || 0));
        };
        fillInv();
        if (preset && preset.invoice_id) $('[name="invoice_id"]', root).onchange();
      }

      if (t === 'Sales') {
        const lastPrice = (rid, size) => {
          const s = S.d.Sales.filter(x => !x.void && x.restaurant_id === rid && x._lines.some(l => Number(l.size) === Number(size)))
            .sort((a, b) => b.date.localeCompare(a.date))[0];
          if (s) return s._lines.find(l => Number(l.size) === Number(size)).price;
          return S.c.sizePrice[size] || '';
        };
        const lineHint = i => {
          const l = F.lines[i];
          const q = (Number(l.cartons) || 0) * 10 + (Number(l.pieces) || 0);
          const avail = (S.c.stock[l.size] || 0) + (edit ? (rec._lines.filter(x => Number(x.size) === Number(l.size)).reduce((a, x) => a + x.qty, 0)) : 0);
          const used = F.lines.filter(x => Number(x.size) === Number(l.size)).reduce((a, x) => a + (Number(x.cartons) || 0) * 10 + (Number(x.pieces) || 0), 0);
          return `${q} حبة · المتوفر في المخزون: ${avail} حبة ${used > avail ? '<b style="color:var(--bad)">— الكمية أكبر من المتوفر</b>' : ''}`;
        };
        const drawLines = () => {
          $('#lines', root).innerHTML = F.lines.map((l, i) => {
            const q = (Number(l.cartons) || 0) * 10 + (Number(l.pieces) || 0);
            return `<div class="line-card" data-i="${i}">
              <div class="lh"><span>البند ${i + 1}</span>${F.lines.length > 1 ? `<button type="button" class="x" data-del="${i}">حذف</button>` : ''}</div>
              ${seg('size' + i, S.c.sizes.map(String), String(l.size))}
              <div class="qty" style="margin-top:8px"><div class="u"><input type="number" inputmode="numeric" min="0" data-f="cartons" value="${esc(l.cartons)}" placeholder="0"><em>كرتون</em></div><div class="u"><input type="number" inputmode="numeric" min="0" data-f="pieces" value="${esc(l.pieces)}" placeholder="0"><em>حبة</em></div></div>
              <div class="grid2" style="margin-top:8px;align-items:center"><div class="u" style="position:relative"><input type="number" inputmode="decimal" step="0.01" data-f="price" value="${esc(l.price)}" placeholder="سعر الحبة" dir="ltr"></div><div class="small" style="text-align:left"><b data-lt>${money(q * (Number(l.price) || 0))}</b> ر.س</div></div>
              <div class="hint" data-hint>${lineHint(i)}</div>
            </div>`;
          }).join('');
          $$('.line-card', root).forEach(card => {
            const i = Number(card.dataset.i);
            wireSeg(card, (n, v) => { F.lines[i].size = Number(v); F.lines[i].price = lastPrice(val('restaurant_id'), v); drawLines(); });
            $$('[data-f]', card).forEach(inp => inp.oninput = () => { F.lines[i][inp.dataset.f] = inp.value; updTotal(); });
          });
          $$('[data-del]', root).forEach(b => b.onclick = () => { F.lines.splice(Number(b.dataset.del), 1); drawLines(); });
          updTotal();
        };
        const updTotal = () => {
          let tot = 0;
          F.lines.forEach((l, i) => {
            const lt = ((Number(l.cartons) || 0) * 10 + (Number(l.pieces) || 0)) * (Number(l.price) || 0);
            tot += lt;
            const el = $(`.line-card[data-i="${i}"] [data-lt]`, root); if (el) el.textContent = money(lt);
            const h = $(`.line-card[data-i="${i}"] [data-hint]`, root); if (h) h.innerHTML = lineHint(i);
          });
          $('#gt', root).innerHTML = M(tot);
        };
        $('#addLine', root).onclick = () => { const used = F.lines.map(l => Number(l.size)); const z = S.c.sizes.find(s => !used.includes(s)) || S.c.sizes[0]; F.lines.push({ size: z, cartons: '', pieces: '', price: lastPrice(val('restaurant_id'), z) }); drawLines(); };
        $('[name="restaurant_id"]', root).onchange = () => { F.lines.forEach(l => l.price = lastPrice(val('restaurant_id'), l.size)); drawLines(); };
        if (!edit && rec.restaurant_id) F.lines.forEach(l => l.price = lastPrice(rec.restaurant_id, l.size));
        if (!edit && !rec.restaurant_id) F.lines.forEach(l => l.price = S.c.sizePrice[l.size] || '');
        drawLines();
      }

      $('#save', root).onclick = () => busy($('#save', root), async () => {
        const r = {};
        $$('[name]', root).forEach(el => r[el.name] = el.value);
        $$('[data-seg]', root).forEach(sg => { if (!/^size\d/.test(sg.dataset.seg)) r[sg.dataset.seg] = segVal(root, sg.dataset.seg); });
        if ($('[data-qty="qty"]', root)) r.qty = readQty(root);
        if (t === 'Sales') {
          r.lines = F.lines.map(l => ({ size: Number(l.size), cartons: Number(l.cartons) || 0, pieces: Number(l.pieces) || 0, price: Number(l.price) || 0 }))
            .filter(l => l.cartons || l.pieces);
          if (!r.restaurant_id) throw new Error('اختر المطعم');
          if (!r.lines.length) throw new Error('أدخل الكمية');
        }
        if (t === 'Shipments' && !r.farm_id) throw new Error('اختر المزرعة');
        const payload = { table: t, record: r, files: F.files.map(f => ({ mime: f.mime, data: f.data })) };
        let saved;
        if (edit) saved = await call('update', Object.assign(payload, { id: rec.id, removeFiles: F.remove }));
        else saved = await call('add', payload);
        closeModal();
        await load();
        toast('تم الحفظ');
        if (t === 'Sales' && !edit) { const s = S.d.Sales.find(x => x.id === saved.id); if (s) showInvoice(s); }
        if (typeof onSaved === 'function') onSaved(t, saved);
      }).catch(() => {});
    }
  });
}

function quickAdd(t, parentRoot) {
  openForm(t, null, null, (tt, saved) => {
    const sel = $(tt === 'Farms' ? '[name="farm_id"]' : '[name="restaurant_id"]', parentRoot);
    if (!sel) return;
    sel.innerHTML = opt(tt === 'Farms' ? farmOpts() : restOpts(), saved.id, tt === 'Farms' ? 'اختر المزرعة' : 'اختر المطعم');
    sel.dispatchEvent(new Event('change'));
  });
}

/* =========================================================
   Invoice (المرحلة الأولى — فاتورة إلكترونية مع QR)
   ========================================================= */
function tlvBase64(fields) {
  const enc = new TextEncoder(), bytes = [];
  fields.forEach((v, i) => { let str = String(v), b = enc.encode(str); while (b.length > 255) { str = Array.from(str).slice(0, -1).join(''); b = enc.encode(str); } bytes.push(i + 1, b.length, ...b); });
  let bin = ''; bytes.forEach(b => bin += String.fromCharCode(b));
  return btoa(bin);
}
function invoiceHTML(s) {
  const set = S.c.set, r = S.c.rest[s.restaurant_id] || {};
  const dt = new Date(String(s.date).replace(' ', 'T') + ':00+03:00');
  const iso = isNaN(dt) ? '' : dt.toISOString().replace('.000Z', 'Z');
  const qrData = tlvBase64([set.company_name || '', set.vat_number || '', iso, Number(s.total).toFixed(2), Number(s.vat).toFixed(2)]);
  let qr = '';
  try { const q = qrcode(0, 'M'); q.addData(qrData); q.make(); qr = `<img ${SRC}="${q.createDataURL(4, 2)}" alt="QR">`; } catch (e) { qr = '<div class="small muted">QR</div>'; }
  const b2b = !!r.vat_number;
  const p = S.c.paid[s.id] || 0;
  return `<div class="inv">
    <div class="inv-h">
      <div style="display:flex;gap:10px;align-items:flex-start">${logoImg(56)}<div><h2>${esc(set.company_name)}</h2>
        <div>الرقم الضريبي: <span class="num">${esc(set.vat_number || '—')}</span></div>
        ${set.cr_number ? `<div>السجل التجاري: <span class="num">${esc(set.cr_number)}</span></div>` : ''}
        ${set.address ? `<div>${esc(set.address)}</div>` : ''}${set.phone ? `<div>جوال: <span class="num">${esc(set.phone)}</span></div>` : ''}
      </div></div>
      <div style="text-align:left"><div><b>رقم الفاتورة</b></div><div class="num" style="font-size:15px;font-weight:800">${invNo(s.invoice_no)}</div><div>${fmtDate(s.date)}</div></div>
    </div>
    <div class="inv-title">${b2b ? 'فاتورة ضريبية' : 'فاتورة ضريبية مبسطة'}</div>
    <div><b>العميل:</b> ${esc(r.name || '')}${r.vat_number ? ` — الرقم الضريبي: <span class="num">${esc(r.vat_number)}</span>` : ''}${r.address ? ` — ${esc(r.address)}` : ''}</div>
    <table><thead><tr><th>الصنف</th><th>الكمية</th><th>سعر الحبة شامل الضريبة</th><th>الإجمالي</th></tr></thead>
      <tbody>${s._lines.map(l => `<tr><td>دجاج مبرّد ${esc(l.size)} جم</td><td>${qtyText(l.qty)}<div class="small muted">${N(l.qty)} حبة</div></td><td><span class="num">${money(l.price)}</span></td><td><span class="num">${money(l.total)}</span></td></tr>`).join('')}</tbody></table>
    <div class="inv-tot">
      <div class="qr">${qr}</div>
      <div class="sum">
        <div><span>الإجمالي قبل الضريبة</span><span class="num">${money(s.subtotal)}</span></div>
        <div><span>ضريبة القيمة المضافة ${esc(set.vat_rate || 15)}%</span><span class="num">${money(s.vat)}</span></div>
        <div class="g"><span>الإجمالي شامل الضريبة</span><span class="num">${money(s.total)} ر.س</span></div>
        <div><span>طريقة الدفع</span><span>${esc(s.pay_type)}</span></div>
        ${s.pay_type === 'آجل' ? `<div><span>المتبقي</span><span class="num">${money(Math.max(0, s.total - p))}</span></div>` : ''}
      </div>
    </div>
    <div class="inv-foot">${esc(set.invoice_footer || '')}</div>
  </div>`;
}
function showInvoice(s) {
  const html = invoiceHTML(s);
  const r = S.c.rest[s.restaurant_id] || {};
  let phone = String(r.phone || '').replace(/\D/g, '');
  if (/^05\d{8}$/.test(phone)) phone = '966' + phone.slice(1);
  const text = `${S.c.set.company_name}\nفاتورة رقم ${invNo(s.invoice_no)}\nالتاريخ: ${s.date}\nالعميل: ${r.name}\n` +
    s._lines.map(l => `- ${l.size} جم: ${l.qty} حبة × ${money(l.price)}`).join('\n') + `\nالإجمالي شامل الضريبة: ${money(s.total)} ر.س\nطريقة الدفع: ${s.pay_type}`;
  const wa = 'https:' + '/' + '/wa.me/' + phone + '?text=' + encodeURIComponent(text);
  openModal('الفاتورة', `${html}${!S.c.set.vat_number ? '<div class="alert warn" style="margin-top:10px">أضف الرقم الضريبي للشركة من: المزيد ← إعدادات الشركة.</div>' : ''}
    <div class="btns" style="margin-top:12px"><button class="btn" id="pr">طباعة / حفظ PDF</button><a class="btn sec" style="text-align:center;text-decoration:none" target="_blank" rel="noopener noreferrer" ${HREF}="${esc(wa)}">إرسال واتساب</a></div>`, {
    mount: root => {
      $('#pr', root).onclick = () => { $('#print-root').innerHTML = html; setTimeout(() => { window.print(); setTimeout(() => $('#print-root').innerHTML = '', 500); }, 50); };
    }
  });
}

/* =========================================================
   Reports
   ========================================================= */
function periodRange() {
  const n = new Date(), y = n.getFullYear(), m = n.getMonth();
  const f = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  if (S.rp === 'this') return [f(new Date(y, m, 1)), f(new Date(y, m + 1, 0))];
  if (S.rp === 'last') return [f(new Date(y, m - 1, 1)), f(new Date(y, m, 0))];
  if (S.rp === 'year') return [f(new Date(y, 0, 1)), f(new Date(y, 11, 31))];
  if (S.rp === 'all') return ['2000-01-01', '2999-12-31'];
  return [S.rFrom || f(new Date(y, m, 1)), S.rTo || f(n)];
}
function viewReports(v) {
  const [from, to] = periodRange();
  const p = profit(from, to);
  const pr = [['this', 'هذا الشهر'], ['last', 'الشهر الماضي'], ['year', 'هذه السنة'], ['all', 'الكل'], ['custom', 'فترة مخصصة']];
  const line = (k, val, cls) => `<div class="kv"><span class="k">${k}</span><span class="${cls || ''}">${val}</span></div>`;
  const maxR = Math.max(1, ...Object.values(p.byRest));
  const sizeAging = S.c.openShips.map(s => `<div class="row" data-open="Shipments" data-id="${esc(s.id)}"><div class="main"><div class="title">${esc(s.size)} جم · ${esc((S.c.farm[s.farm_id] || {}).name || '')}</div><div class="meta">${meta(`متبقي ${N(S.c.ship[s.id].remaining)} من ${N(s.qty)} حبة`, 'استلام ' + fmtDate(s.date))}</div></div><div class="end">${timerHTML(s)}</div></div>`).join('');
  v.innerHTML = `
    <div class="chips">${pr.map(x => `<button class="chip ${S.rp === x[0] ? 'on' : ''}" data-rp="${x[0]}">${x[1]}</button>`).join('')}</div>
    ${S.rp === 'custom' ? `<div class="grid2" style="margin-bottom:10px"><input type="date" id="rf" value="${from}"><input type="date" id="rt" value="${to}"></div>` : `<div class="small muted" style="margin:0 2px 10px">من ${fmtDate(from)} إلى ${fmtDate(to)}</div>`}
    <div class="grid2">
      <div class="kpi pri"><div class="l">صافي الربح</div><div class="v"><span class="num">${money(p.net)}</span> <span class="small">ر.س</span></div><div class="h">بعد التكلفة والتالف والمصاريف</div></div>
      <div class="kpi"><div class="l">المبيعات شامل الضريبة</div><div class="v">${M(p.salesTotal)}</div><div class="h">${N(p.birds)} حبة مباعة</div></div>
    </div>
    <div class="section-title">قائمة الدخل</div>
    <div class="card">
      ${line('الإيرادات (قبل الضريبة)', M(p.revenue))}
      ${line('تكلفة الدجاج المباع (FIFO)', '− ' + M(p.cogs))}
      ${line('<b>مجمل الربح</b>', '<b>' + M(p.gross) + '</b>')}
      ${line(`التالف (${N(p.wasteQty)} حبة)`, '− ' + M(p.waste))}
      ${line('المصروفات التشغيلية (قبل الضريبة)', '− ' + M(p.exp))}
      ${line('<b>صافي الربح</b>', '<b>' + M(p.net) + '</b>')}
    </div>
    <div class="section-title">توزيع الأرباح على الشركاء</div>
    <div class="card"><table class="t"><thead><tr><th>الشريك</th><th>النسبة</th><th>نصيبه</th></tr></thead><tbody>
      ${p.shares.map(x => `<tr><td class="bold">${esc(x.name)}</td><td><span class="num">${esc(x.share)}%</span></td><td>${M(x.amount)}</td></tr>`).join('')}
    </tbody></table>${p.net < 0 ? '<div class="alert warn" style="margin-top:10px">الفترة خاسرة — الأرقام السالبة تمثل حصة كل شريك من الخسارة.</div>' : ''}</div>
    <div class="section-title">ضريبة القيمة المضافة (للمحاسب)</div>
    <div class="card">
      ${line('ضريبة المبيعات (مخرجات)', M(p.outVat))}
      ${line('ضريبة المشتريات والمصاريف (مدخلات)', M(p.inVat))}
      ${line('<b>الصافي المستحق</b>', '<b>' + M(p.outVat - p.inVat) + '</b>')}
    </div>
    <div class="section-title">المشتريات والمخزون</div>
    <div class="card">
      ${line('المشتريات من المزارع', M(p.purchases))}
      ${line('الحبات المستلمة', N(p.purchasedQty) + ' حبة')}
      ${line('متوسط بقاء الشحنة في المستودع', p.avgStay === null ? '—' : duration(p.avgStay) + ` <span class="small muted">(${p.closedCount} شحنة)</span>`)}
    </div>
    ${S.c.openShips.length ? `<div class="section-title">الشحنات الموجودة الآن في المستودع</div><div class="card">${sizeAging}</div>` : ''}
    <div class="section-title">المبيعات حسب المطعم</div>
    <div class="card">${Object.keys(p.byRest).sort((a, b) => p.byRest[b] - p.byRest[a]).map(id => `<div style="margin-bottom:10px"><div class="kv" style="border:0;padding:2px 0"><span>${esc((S.c.rest[id] || {}).name)}</span><span>${M(p.byRest[id])}</span></div><div class="bar"><i style="width:${(p.byRest[id] / maxR) * 100}%"></i></div></div>`).join('') || '<div class="empty">لا توجد مبيعات</div>'}</div>
    <div class="section-title">المصروفات حسب البند</div>
    <div class="card">${Object.keys(p.byCat).map(k => line(esc(k), M(p.byCat[k]))).join('') || '<div class="empty">لا توجد مصروفات</div>'}</div>
    <div class="section-title">ديون المطاعم الحالية</div>
    <div class="card">${S.d.Restaurants.filter(r => S.c.restBal[r.id] > 0.004).sort((a, b) => S.c.restBal[b.id] - S.c.restBal[a.id]).map(ROWS.Restaurants).join('') || '<div class="empty">لا توجد ديون</div>'}</div>`;
  $$('[data-rp]', v).forEach(b => b.onclick = () => { S.rp = b.dataset.rp; render(); });
  if ($('#rf', v)) { $('#rf', v).onchange = e => { S.rFrom = e.target.value; render(); }; $('#rt', v).onchange = e => { S.rTo = e.target.value; render(); }; }
  wireRows(v);
}

/* =========================================================
   More / Admin
   ========================================================= */
function viewMore(v) {
  const items = [];
  items.push(['pw', 'تغيير كلمة المرور']);
  if (isAdmin()) {
    items.push(['users', 'المستخدمون والصلاحيات'], ['company', 'إعدادات الشركة والفاتورة'], ['partners', 'نسب أرباح الشركاء'], ['sizes', 'الأحجام والأسعار الافتراضية'], ['demo', 'البيانات التجريبية'], ['audit', 'سجل العمليات']);
  }
  v.innerHTML = `
    <div class="card">${items.map(i => `<div class="row" data-m="${i[0]}"><div class="main"><div class="title">${i[1]}</div></div><div class="end muted">‹</div></div>`).join('')}</div>
    ${isAdmin() && S.d.links && safeUrl(S.d.links.sheet) && safeUrl(S.d.links.folder) ? `<div class="card"><div class="small muted" style="margin-bottom:6px">ملفات النظام في Google Drive (لك فقط)</div><div class="btns"><a class="btn sec" style="text-align:center;text-decoration:none" target="_blank" rel="noopener noreferrer" ${HREF}="${esc(S.d.links.sheet)}">قاعدة البيانات</a><a class="btn sec" style="text-align:center;text-decoration:none" target="_blank" rel="noopener noreferrer" ${HREF}="${esc(S.d.links.folder)}">مجلد المرفقات</a></div></div>` : ''}
    <button class="btn danger" id="lo">تسجيل خروج</button>
    <div class="small muted" style="text-align:center;margin-top:16px">سيال برو · نظام إدارة التوزيع</div>`;
  $$('[data-m]', v).forEach(el => el.onclick = () => ({ pw: () => renderChangePw(null, false), users: adminUsers, company: adminCompany, partners: adminPartners, sizes: adminSizes, audit: adminAudit, demo: adminDemo })[el.dataset.m]());
  $('#lo', v).onclick = () => { call('logout').catch(() => {}); logoutLocal(); };
}

function showTempPassword(res) {
  if (res && res.tempPassword) openModal('كلمة المرور المؤقتة', `<div class="alert info">أرسلها للمستخدم، وسيُطلب منه تغييرها عند أول دخول.</div>${kv('اسم المستخدم', `<b class="num">${esc(res.username)}</b>`)}${kv('كلمة المرور', `<b class="num">${esc(res.tempPassword)}</b>`)}`);
}
function adminUsers() {
  const roles = S.d.constants.roles;
  const body = `<div>${S.d.Users.map(u => `<div class="row" data-u="${esc(u.username)}"><div class="main"><div class="title">${esc(u.name)} ${u.active ? '' : '<span class="badge">موقوف</span>'}</div><div class="meta"><span class="num">${esc(u.username)}</span> · ${esc(roles[u.role])}</div></div><div class="end muted">‹</div></div>`).join('')}</div><button class="btn" id="nu" style="margin-top:12px">+ مستخدم جديد</button>
  <div class="hint" style="margin-top:10px">المدير: كل الصلاحيات · المبيعات والمشتريات: إدخال الشحنات والفواتير والتحصيل والمصاريف · المالية: التمويل والمصاريف والتحصيل · اطلاع فقط: مشاهدة كل البيانات بدون إدخال.</div>`;
  const form = u => {
    u = u || { active: true, role: 'viewer' };
    openModal(u.username ? 'تعديل مستخدم' : 'مستخدم جديد', `
      ${fld('الاسم', `<input id="un" value="${esc(u.name)}">`)}
      ${fld('اسم المستخدم (إنجليزي)', `<input id="uu" dir="ltr" autocapitalize="none" value="${esc(u.username)}" ${u.username ? 'disabled' : ''}>`)}
      ${fld('الصلاحية', `<select id="ur">${opt(Object.keys(roles).map(k => ({ v: k, t: roles[k] })), u.role)}</select>`)}
      ${fld('الحالة', `<select id="ua">${opt([{ v: '1', t: 'فعّال' }, { v: '0', t: 'موقوف' }], u.active ? '1' : '0')}</select>`)}
      <button class="btn" id="us">حفظ</button>
      ${u.username ? '<button class="btn sec" id="ur2" style="margin-top:8px">إعادة تعيين كلمة المرور</button>' : ''}`, {
      mount: root => {
        $('#us', root).onclick = () => busy($('#us', root), async () => {
          const res = await call('saveUser', { username: $('#uu', root).value, name: $('#un', root).value, role: $('#ur', root).value, active: $('#ua', root).value === '1' });
          closeModal(); closeModal(); await load(); toast('تم الحفظ'); showTempPassword(res);
        }).catch(() => {});
        if ($('#ur2', root)) $('#ur2', root).onclick = () => { if (confirm('إنشاء كلمة مرور مؤقتة جديدة لهذا المستخدم؟')) busy($('#ur2', root), async () => { const res = await call('resetPassword', { username: u.username }); closeModal(); showTempPassword(res); }).catch(() => {}); };
      }
    });
  };
  openModal('المستخدمون', body, { mount: root => { $('#nu', root).onclick = () => form(); $$('[data-u]', root).forEach(el => el.onclick = () => form(S.d.Users.find(x => x.username === el.dataset.u))); } });
}
function adminCompany() {
  const s = S.c.set;
  const f = (k, l, attrs = '', hint) => fld(l, `<input data-s="${k}" value="${esc(s[k])}" ${attrs}>`, hint);
  openModal('إعدادات الشركة والفاتورة', `
    ${f('company_name', 'اسم الشركة')}
    ${f('vat_number', 'الرقم الضريبي', 'dir="ltr" inputmode="numeric"', '15 رقماً — يظهر في الفاتورة ورمز QR')}
    ${f('cr_number', 'السجل التجاري', 'dir="ltr" inputmode="numeric"')}
    ${f('address', 'العنوان')}
    ${f('phone', 'الجوال', 'dir="ltr" inputmode="tel"')}
    ${f('vat_rate', 'نسبة الضريبة %', 'type="number" dir="ltr"')}
    <div class="grid2">${f('aging_warn_days', 'تنبيه أصفر بعد (أيام)', 'type="number" dir="ltr"')}${f('aging_danger_days', 'تنبيه أحمر بعد (أيام)', 'type="number" dir="ltr"')}</div>
    ${f('expense_categories', 'بنود المصروفات (مفصولة بفاصلة)')}
    ${f('invoice_footer', 'نص أسفل الفاتورة')}
    <button class="btn" id="ss">حفظ</button>`, {
    mount: root => $('#ss', root).onclick = () => busy($('#ss', root), async () => {
      const o = {}; $$('[data-s]', root).forEach(i => o[i.dataset.s] = i.value);
      await call('saveSettings', { settings: o }); closeModal(); await load(); toast('تم الحفظ');
    }).catch(() => {})
  });
}
function adminPartners() {
  const rows = S.d.Partners.map(p => Object.assign({}, p));
  const draw = root => {
    $('#pl', root).innerHTML = rows.map((p, i) => `<div class="grid3" style="grid-template-columns:2fr 1fr auto;margin-bottom:8px"><input data-pn="${i}" value="${esc(p.name)}"><input data-ps="${i}" type="number" step="0.01" dir="ltr" value="${esc(p.share)}"><button class="x" data-pd="${i}">حذف</button></div>`).join('');
    const sum = rows.reduce((a, p) => a + (Number(p.share) || 0), 0);
    $('#psum', root).innerHTML = `المجموع: <b class="num">${r2(sum)}%</b> ${Math.abs(sum - 100) > 0.001 ? '<span style="color:var(--bad)">— يجب أن يساوي 100%</span>' : '✓'}`;
    $$('[data-pn]', root).forEach(i => i.oninput = () => rows[i.dataset.pn].name = i.value);
    $$('[data-ps]', root).forEach(i => i.oninput = () => { rows[i.dataset.ps].share = i.value; const sum2 = rows.reduce((a, p) => a + (Number(p.share) || 0), 0); $('#psum', root).innerHTML = `المجموع: <b class="num">${r2(sum2)}%</b> ${Math.abs(sum2 - 100) > 0.001 ? '<span style="color:var(--bad)">— يجب أن يساوي 100%</span>' : '✓'}`; });
    $$('[data-pd]', root).forEach(b => b.onclick = () => { rows.splice(Number(b.dataset.pd), 1); draw(root); });
  };
  openModal('نسب أرباح الشركاء', `<div id="pl"></div><div id="psum" class="hint" style="margin-bottom:10px"></div><div class="btns"><button class="btn sec" id="pa">+ شريك</button><button class="btn" id="ps">حفظ</button></div>`, {
    mount: root => {
      draw(root);
      $('#pa', root).onclick = () => { rows.push({ name: '', share: 0 }); draw(root); };
      $('#ps', root).onclick = () => busy($('#ps', root), async () => { await call('savePartners', { partners: rows }); closeModal(); await load(); toast('تم الحفظ'); }).catch(() => {});
    }
  });
}
function adminSizes() {
  const rows = S.d.Sizes.map(s => Object.assign({}, s));
  const draw = root => {
    $('#sl', root).innerHTML = `<div class="grid3 small muted" style="grid-template-columns:1fr 1fr 1fr;margin-bottom:4px"><span>الحجم (جم)</span><span>سعر الحبة الافتراضي</span><span>الحالة</span></div>` + rows.map((s, i) => `<div class="grid3" style="grid-template-columns:1fr 1fr 1fr;margin-bottom:8px"><input data-sz="${i}" type="number" dir="ltr" value="${esc(s.size)}"><input data-sp="${i}" type="number" step="0.01" dir="ltr" value="${esc(s.default_price)}"><select data-sa="${i}">${opt([{ v: '1', t: 'فعّال' }, { v: '0', t: 'موقوف' }], s.active ? '1' : '0')}</select></div>`).join('');
    $$('[data-sz]', root).forEach(i => i.oninput = () => rows[i.dataset.sz].size = i.value);
    $$('[data-sp]', root).forEach(i => i.oninput = () => rows[i.dataset.sp].default_price = i.value);
    $$('[data-sa]', root).forEach(i => i.onchange = () => rows[i.dataset.sa].active = i.value === '1');
  };
  openModal('الأحجام والأسعار', `<div id="sl"></div><div class="hint" style="margin-bottom:10px">السعر الافتراضي يُعبّأ تلقائياً في الفاتورة إن لم يسبق للمطعم سعر، ويمكن تعديله وقت البيع.</div><div class="btns"><button class="btn sec" id="sa2">+ حجم</button><button class="btn" id="ss2">حفظ</button></div>`, {
    mount: root => {
      draw(root);
      $('#sa2', root).onclick = () => { rows.push({ size: '', default_price: 0, active: true }); draw(root); };
      $('#ss2', root).onclick = () => busy($('#ss2', root), async () => { await call('saveSizes', { sizes: rows }); closeModal(); await load(); toast('تم الحفظ'); }).catch(() => {});
    }
  });
}
function adminDemo() {
  const n = demoCount();
  const d = new Date(); const pm = new Date(d.getFullYear(), d.getMonth() - 1, 1);
  const month = `${pm.getFullYear()}-${pad(pm.getMonth() + 1)}`;
  openModal('البيانات التجريبية', `
    <div class="alert info">البيانات التجريبية تساعدك تجرّب النظام والتقارير. كل سجلاتها أرقامها تبدأ بـ DM-، وفواتيرها مرقمة من SP-900001، فما تأثر على ترقيم فواتيرك الحقيقية.</div>
    ${kv('الموجود حالياً', n ? `<b>${N(n)}</b> سجل تجريبي` : 'لا يوجد')}
    <div class="btns" style="margin-top:14px">
      ${n ? '<button class="btn danger" id="dmClear">حذف كل البيانات التجريبية</button>' : `<button class="btn" id="dmSeed">تعبئة شهر ${monthName(month)}</button>`}
    </div>
    <div class="hint" style="margin-top:8px">${n ? 'الحذف نهائي للسجلات التجريبية فقط، وبياناتك الحقيقية ما تتأثر.' : 'التعبئة تأخذ أقل من دقيقة: مزارع ومطاعم وشحنات يومية وفواتير وتحصيل ومصاريف وتمويل وتالف.'}</div>`, {
    mount: root => {
      const sb = $('#dmSeed', root), cb = $('#dmClear', root);
      if (sb) sb.onclick = () => busy(sb, async () => {
        const r = await call('seedDemo', { month });
        closeModal(); await load();
        toast(`تمت التعبئة: ${r.sales} فاتورة و${r.shipments} شحنة`);
      }).catch(() => {});
      if (cb) cb.onclick = () => { if (confirm('حذف كل البيانات التجريبية نهائياً؟ بياناتك الحقيقية ما تتأثر.')) busy(cb, async () => {
        await call('clearDemo'); closeModal(); await load(); toast('تم حذف البيانات التجريبية');
      }).catch(() => {}); };
    }
  });
}
function adminAudit() {
  openModal('سجل العمليات (آخر 300)', (S.d.Audit || []).map(a => `<div class="row" style="cursor:default"><div class="main"><div class="title">${esc(a.action)} · ${esc(a.table)} <span class="num small muted">${esc(a.record_id)}</span></div><div class="meta">${esc(a.user)} · ${fmtDate(a.ts)}</div></div></div>`).join('') || '<div class="empty">لا يوجد</div>');
}

/* ---------- start ---------- */
(async function start() {
  render();
  if (!S.token) return;
  try {
    const me = await call('me');
    S.user = me;
    if (me.must_change) { S.d = {}; return render(); }
    await load();
  } catch (e) { if (e.message !== 'auth') toast(e.message, true); }
})();
})();
