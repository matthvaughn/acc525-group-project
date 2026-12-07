// --------------------------------------------------
// Kept: the app's screens
// --------------------------------------------------
// Every number comes from the server, which calls the team's functions in "Group Project.ipynb".
// This file only draws the screens. The "How it works" button shows which function powers each card.

'use strict';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = (n, cents = true) => (n < 0 ? '-' : '') + '$' + Math.abs(Number(n) || 0).toLocaleString('en-US', { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });
const shortDate = (iso) => new Date(String(iso).slice(0, 10) + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const longDate = (iso) => new Date(String(iso).slice(0, 10) + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const monthName = (iso) => new Date(String(iso).slice(0, 7) + '-15T12:00:00').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const fixMinus = (text) => String(text ?? '').replace('$-', '-$');   // weekly_targets writes "$-126.14"

const CATEGORY_COLORS = {
  Groceries: '#22C55E', School: '#6366F1', Dining: '#F97316', Gas: '#EAB308', Shopping: '#EC4899',
  Bills: '#0EA5E9', Entertainment: '#A855F7', Health: '#14B8A6', Other: '#94A3B8',
};
const PALETTE = ['#10B981', '#0EA5E9', '#8B5CF6', '#F97316', '#EC4899', '#EAB308', '#14B8A6', '#6366F1', '#EF4444', '#84CC16'];
const colorFor = (name) => CATEGORY_COLORS[name] || PALETTE[[...String(name)].reduce((a, c) => a + c.charCodeAt(0), 0) % PALETTE.length];
const prettyPlaid = (c) => String(c || '').toLowerCase().split('_').map((w) => (w === 'and' ? '&' : w[0].toUpperCase() + w.slice(1))).join(' ');

const svg = (path, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${path}</svg>`;
const ICON = {
  home: svg('<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/>'),
  scan: svg('<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>'),
  bank: svg('<path d="M3 21h18M4 10h16M6 10v8M10 10v8M14 10v8M18 10v8M12 3l9 5H3z"/>'),
  receipt: svg('<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>'),
  chart: svg('<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-7"/>'),
  piggy: svg('<path d="M19 9a7 7 0 0 0-7-4H9a7 7 0 0 0-6 7c0 2.4 1.2 4.4 3 5.6V21h3v-2h4v2h3v-3.2A7 7 0 0 0 19 15h2v-4h-2z"/><circle cx="15" cy="11" r=".8" fill="currentColor"/>'),
  sparkle: svg('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z"/>'),
  gear: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  check: svg('<path d="M20 6 9 17l-5-5"/>', 'stroke-width="3"'),
  alert: svg('<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>'),
  mail: svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
  upload: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/>'),
  refresh: svg('<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>'),
  search: svg('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'),
  trend: svg('<path d="M23 6l-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/>'),
  wallet: svg('<path d="M20 12V8H6a2 2 0 0 1 0-4h12v4"/><path d="M4 6v12a2 2 0 0 0 2 2h14v-4"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>'),
  folder: svg('<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>'),
  x: svg('<path d="M18 6 6 18M6 6l12 12"/>'),
};

const PAGES = {
  home:         { title: 'Home',         icon: ICON.home,    range: true,  render: renderHome },
  scan:         { title: 'Scan',         icon: ICON.scan,    range: false, render: renderScan,         sub: 'Drop a receipt and Kept reads every line for you.' },
  transactions: { title: 'Transactions', icon: ICON.bank,    range: true,  render: renderTransactions, sub: 'Your bank history from Plaid, checked against your receipts.' },
  receipts:     { title: 'Receipts',     icon: ICON.receipt, range: true,  render: renderReceipts,     sub: 'Every receipt, with every line item.' },
  insights:     { title: 'Insights',     icon: ICON.chart,   range: true,  render: renderInsights,     sub: 'Where your money goes, month by month.' },
  savings:      { title: 'Savings',      icon: ICON.piggy,   range: false, render: renderSavings,      sub: 'Your goal, your pace, and this week’s target.' },
  wrapped:      { title: 'Wrapped',      icon: ICON.sparkle, range: false, render: renderWrapped,      sub: 'Your year in spending, Spotify style.' },
  settings:     { title: 'Settings',     icon: ICON.gear,    range: false, render: renderSettings,     sub: 'Your profile, goals, bank and data.' },
};

const S = {
  state: null,
  page: 'home',
  range: { preset: 'year', start: '', end: '' },
  flagCount: 0,
  scan: null,
};


// --------------------------------------------------
// Talking to the server
// --------------------------------------------------

async function api(path, body) {
  const options = body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {};
  const response = await fetch(path, options);
  const data = await response.json();
  (data.messages || []).forEach((m) => toast(m.title, m.message));
  if (data.error) throw new Error(data.error);
  return data;
}

// Run a button's action: disable it while it works, show any error, then turn it back on
async function busy(button, work, label = '') {
  const old = button.innerHTML;
  button.disabled = true;
  if (label) button.innerHTML = `<div class="spinner dark"></div> ${label}`;
  try {
    await work();
  } catch (error) {
    toast('Something went wrong', error.message, 'error');
  } finally {
    if (button.isConnected) { button.disabled = false; button.innerHTML = old; }
  }
}

function fn(name, owner) {
  return `<span class="fn">${esc(name)}() <em>· ${esc(owner)}</em></span>`;
}

function toast(title, message = '', kind = 'info') {
  const el = document.createElement('div');
  el.className = 'toast' + (kind === 'error' ? ' error' : '');
  el.innerHTML = `<div class="ico">${kind === 'error' ? ICON.alert : ICON.check}</div><div><b>${esc(title)}</b><span>${esc(message)}</span></div>`;
  $('#toasts').appendChild(el);
  setTimeout(() => { el.style.transition = 'all .3s ease'; el.style.opacity = '0'; el.style.transform = 'translateY(10px)'; }, 4800);
  setTimeout(() => el.remove(), 5200);
}

function errorCard(error) {
  return `<div class="card empty"><div class="big-icon">${ICON.alert}</div><h3>Something went wrong</h3><p>${esc(error.message || error)}</p></div>`;
}


// --------------------------------------------------
// Date range (top right)
// --------------------------------------------------

function setPreset(preset) {
  const today = new Date(S.state.today + 'T12:00:00');
  let start = new Date(today);
  if (preset === 'week') start.setDate(today.getDate() - today.getDay());
  if (preset === 'month') start = new Date(today.getFullYear(), today.getMonth(), 1);
  if (preset === 'year') start = new Date(today.getFullYear(), 0, 1);
  if (preset === 'all') start = new Date(2000, 0, 1);
  if (preset !== 'custom') { S.range.start = iso(start); S.range.end = iso(today); }
  S.range.preset = preset;
}

const rangeQS = () => `start=${S.range.start}&end=${S.range.end}`;
const rangeLabel = () => ({
  week: 'This week', month: 'This month', year: `${S.range.start.slice(0, 4)} so far`, all: 'All time',
  custom: `${shortDate(S.range.start)} – ${shortDate(S.range.end)}`,
}[S.range.preset]);

function renderRange() {
  const area = $('#range-area');
  $('.topbar').classList.toggle('has-custom', !!PAGES[S.page].range && S.range.preset === 'custom');
  if (!PAGES[S.page].range) { area.innerHTML = ''; return; }
  const presets = [['week', 'Week'], ['month', 'Month'], ['year', 'Year'], ['all', 'All'], ['custom', 'Custom']];
  area.innerHTML = `
    <div style="display:flex; gap:10px; align-items:center">
      ${S.range.preset === 'custom' ? `<div class="custom-range">
        <input type="date" class="input" id="range-start" value="${S.range.start}">
        <span class="muted">to</span>
        <input type="date" class="input" id="range-end" value="${S.range.end}"></div>` : ''}
      <div class="segmented">${presets.map(([key, label]) => `<button data-preset="${key}" class="${S.range.preset === key ? 'on' : ''}">${label}</button>`).join('')}</div>
    </div>`;
  $$('[data-preset]', area).forEach((b) => b.onclick = () => { setPreset(b.dataset.preset); renderRange(); show(S.page); });
  $$('#range-start, #range-end', area).forEach((input) => input.onchange = () => {
    S.range.start = $('#range-start').value; S.range.end = $('#range-end').value; show(S.page);
  });
}


// --------------------------------------------------
// Frame: sidebar, routing
// --------------------------------------------------

function renderNav() {
  const groups = [['Overview', ['home', 'scan', 'transactions', 'receipts']], ['Plan', ['insights', 'savings', 'wrapped']], ['', ['settings']]];
  $('#nav').innerHTML = groups.map(([label, pages]) => `
    ${label ? `<div class="nav-label">${label}</div>` : '<div style="height:10px"></div>'}
    ${pages.map((p) => `<button class="nav-item ${S.page === p ? 'active' : ''}" data-page="${p}">${PAGES[p].icon}<span>${PAGES[p].title}</span>
      ${p === 'transactions' && S.flagCount ? `<span class="count">${S.flagCount}</span>` : ''}</button>`).join('')}`).join('');
  $$('.nav-item').forEach((b) => b.onclick = () => go(b.dataset.page));

  const bank = S.state.bank;
  $('#bank-pill').className = 'bank-pill' + (bank.synced ? '' : ' off');
  $('#bank-pill').innerHTML = `<div class="dot"></div><div><b>${bank.synced ? 'Bank connected' : 'Bank not connected'}</b>
    <span>${bank.synced ? `${bank.count} transactions · ${esc(bank.last_sync)}` : 'Connect in Settings'}</span></div>`;

  const name = S.state.settings.name || 'You';
  $('#user').innerHTML = `<div class="avatar">${esc(name[0].toUpperCase())}</div><div class="who"><b>${esc(name)}</b><span>${esc(S.state.settings.email || '')}</span></div>`;
}

function go(page) { location.hash = '#/' + page; }

async function show(page, extra) {
  if (!PAGES[page]) page = 'home';
  S.page = page;
  if (page !== 'wrapped') wrappedMusic.stop();   // music only plays on the Wrapped page
  renderNav();
  renderRange();
  $('#page-title').textContent = PAGES[page].title;
  $('#page-sub').textContent = PAGES[page].sub || (PAGES[page].range ? rangeLabel() : '');
  const content = $('#content');
  content.scrollTop = 0;
  const holder = document.createElement('div');
  holder.className = 'page';
  content.replaceChildren(holder);
  try {
    await PAGES[page].render(holder, extra);
  } catch (error) {
    holder.innerHTML = errorCard(error);
  }
}

window.addEventListener('hashchange', () => {
  const [page, query] = location.hash.replace('#/', '').split('?');
  show(page, new URLSearchParams(query || ''));
});

async function refreshState() {
  S.state = await api('/api/state');
  renderNav();
}

function skeleton(heights = [260, 160, 300]) {
  return heights.map((h) => `<div class="skeleton" style="height:${h}px; margin-bottom:18px"></div>`).join('');
}

function countUp(el, to, format = (n) => money(n)) {
  const start = performance.now();
  const duration = 1100;
  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 4);
    el.innerHTML = format(to * eased);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}


// --------------------------------------------------
// Little charts (SVG)
// --------------------------------------------------

function weekly(points) {
  // Long ranges look spiky day by day, so add them up by week (Sunday start)
  const weeks = {};
  points.forEach((p) => {
    const d = new Date(String(p.date).slice(0, 10) + 'T12:00:00');
    d.setDate(d.getDate() - d.getDay());
    weeks[iso(d)] = (weeks[iso(d)] || 0) + p.amount;
  });
  return Object.keys(weeks).sort().map((date) => ({ date, amount: weeks[date] }));
}

function sparkline(points, width = 800, height = 120) {
  if (points.length > 60) points = weekly(points);
  if (!points.length) return '';
  const values = points.map((p) => p.amount);
  const max = Math.max(...values, 1);
  const stepX = points.length > 1 ? width / (points.length - 1) : width;
  const xy = values.map((v, i) => [i * stepX, height - 10 - (v / max) * (height - 26)]);
  if (xy.length === 1) xy.push([width, xy[0][1]]);
  let d = `M ${xy[0][0]} ${xy[0][1]}`;
  for (let i = 1; i < xy.length; i++) {
    const [x0, y0] = xy[i - 1]; const [x1, y1] = xy[i]; const mx = (x0 + x1) / 2;
    d += ` C ${mx} ${y0}, ${mx} ${y1}, ${x1} ${y1}`;
  }
  return `<svg class="spark" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
    <defs><linearGradient id="sparkfill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#34D399" stop-opacity=".55"/><stop offset="1" stop-color="#34D399" stop-opacity="0"/></linearGradient></defs>
    <path d="${d} L ${width} ${height} L 0 ${height} Z" fill="url(#sparkfill)"/>
    <path d="${d}" fill="none" stroke="#A7F3D0" stroke-width="2.5"/>
  </svg>`;
}

function arcPath(cx, cy, r, start, end) {
  const a0 = (start - 90) * Math.PI / 180; const a1 = (end - 90) * Math.PI / 180;
  const large = end - start > 180 ? 1 : 0;
  return `M ${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A ${r} ${r} 0 ${large} 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)}`;
}

function donut(rows, labelKey) {
  const total = rows.reduce((a, r) => a + Math.max(0, r.amount), 0) || 1;
  let angle = 0;
  const arcs = rows.filter((r) => r.amount > 0).map((r) => {
    const sweep = Math.max(0.5, (r.amount / total) * 360 - 1.6);
    const path = `<path d="${arcPath(95, 95, 72, angle, angle + sweep)}" stroke="${colorFor(r[labelKey])}" stroke-width="26" fill="none" stroke-linecap="butt"><title>${esc(r[labelKey])}: ${money(r.amount)}</title></path>`;
    angle += (r.amount / total) * 360;
    return path;
  }).join('');
  return `<svg viewBox="0 0 190 190" width="190" height="190">${arcs}
    <text x="95" y="90" text-anchor="middle" font-size="12" fill="var(--muted)" font-weight="600">Total</text>
    <text x="95" y="113" text-anchor="middle" font-size="20" fill="var(--ink)" font-weight="800">${money(total, false)}</text></svg>`;
}

function scoreRing(score) {
  const colors = ['#EF4444', '#F97316', '#EAB308', '#22C55E', '#10B981'];
  let out = '';
  for (let i = 0; i < 5; i++) {
    const start = i * 72 + 3; const end = start + 66;
    const on = i < score;
    out += `<path d="${arcPath(85, 85, 70, start, end)}" stroke="${on ? colors[score - 1] : 'var(--line-2)'}" stroke-width="16" fill="none" stroke-linecap="round" style="opacity:0; animation: fade .4s ${i * 0.12}s forwards"/>`;
  }
  return `<svg viewBox="0 0 170 170" width="170" height="170">${out}</svg>`;
}

function progressRing(fraction, size = 190) {
  const r = size / 2 - 14; const c = 2 * Math.PI * r; const f = Math.max(0, Math.min(1, fraction));
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" style="transform:rotate(-90deg)">
    <defs><linearGradient id="pr" x1="0" x2="1"><stop offset="0" stop-color="#10B981"/><stop offset="1" stop-color="#0EA5E9"/></linearGradient></defs>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="var(--line-2)" stroke-width="16" fill="none"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="url(#pr)" stroke-width="16" fill="none" stroke-linecap="round"
      stroke-dasharray="${c}" stroke-dashoffset="${c}" style="transition: stroke-dashoffset 1.4s cubic-bezier(.2,.8,.2,1)" data-offset="${c * (1 - f)}"/></svg>`;
}

function barList(rows, labelKey, colorize = colorFor) {
  const max = Math.max(...rows.map((r) => r.amount), 1);
  return `<div class="bars">${rows.map((r) => `
    <div class="bar-row"><div class="label">${esc(r[labelKey])}</div>
      <div class="bar-track"><div class="bar-fill" style="background:${colorize(r[labelKey])}" data-w="${(r.amount / max) * 100}"></div></div>
      <div class="val">${money(r.amount, false)}</div></div>`).join('')}</div>`;
}

function animateBars(root) {
  requestAnimationFrame(() => setTimeout(() => {
    $$('[data-w]', root).forEach((el) => el.style.width = el.dataset.w + '%');
    $$('[data-offset]', root).forEach((el) => el.style.strokeDashoffset = el.dataset.offset);
    $$('.progress > div[data-p]', root).forEach((el) => el.style.width = el.dataset.p + '%');
  }, 60));
}

function merchantBadge(name) {
  return `<div class="merchant" style="background:${colorFor(name)}">${esc(String(name).replace(/[^A-Za-z0-9]/g, '')[0] || '?')}</div>`;
}


// --------------------------------------------------
// Home
// --------------------------------------------------

function banners() {
  return (S.state.banners || []).map((b) => `
    <div class="banner ${b.kind}">
      <div class="ico">${b.kind === 'wrapped' ? ICON.sparkle : ICON.mail}</div>
      <div><b>${esc(b.text)}</b><span>${b.kind === 'wrapped' ? 'From is_wrapped_day() and wrapped_text()' : 'From is_saturday_morning(). It uses send_weekly_email() with your score and chart.'}</span></div>
      <div class="spacer"></div>
      <button class="btn small" data-banner="${b.kind}">${b.kind === 'wrapped' ? 'Open Wrapped' : 'Send it now'}</button>
    </div>`).join('');
}

async function sendWeekly(endDate, button) {
  const old = button ? button.innerHTML : '';
  if (button) { button.disabled = true; button.innerHTML = '<div class="spinner dark"></div> Sending…'; }
  try {
    const r = await api('/api/weekly-email', { end_date: endDate });
    toast('Weekly summary sent', `Check ${r.sent_to}`);
    return r;
  } catch (error) {
    toast('The email didn’t send', error.message, 'error');
  } finally {
    if (button) { button.disabled = false; button.innerHTML = old; }
  }
}

async function renderHome(el) {
  el.innerHTML = skeleton();
  const d = await api(`/api/dashboard?${rangeQS()}`);
  if (!el.isConnected) return;   // The user already went to another page
  S.flagCount = d.flagged.length;
  renderNav();
  const name = S.state.settings.name;
  const hour = new Date().getHours();
  const hello = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  $('#page-sub').textContent = `${hello}${name ? ', ' + name : ''}. Here’s ${rangeLabel().replace(/^(This|All)/, (word) => word.toLowerCase())}.`;

  const sv = d.savings;
  const scoreText = !sv ? '' : sv.score >= 4 ? ['ok', 'On track'] : sv.score === 3 ? ['warn', 'Close to pace'] : ['bad', 'Behind pace'];
  const week = sv && sv.this_week;

  el.innerHTML = `
    ${banners()}
    <div class="grid g-hero">
      <div class="card hero">
        ${fn('load_expenses + expense_history', 'David')}
        <div class="kicker">Spent · ${esc(rangeLabel())}</div>
        <div class="amount" id="hero-amount">$0</div>
        <div class="meta">
          <span class="chip">${ICON.receipt.replace('<svg', '<svg width="14" height="14"')} ${d.receipts} receipts</span>
          <span class="chip">${d.items} line items</span>
          ${d.forecast ? `<span class="chip">${ICON.trend.replace('<svg', '<svg width="14" height="14"')} ${money(d.forecast.average_daily_spending)}/day lately</span>` : ''}
        </div>
        ${sparkline(d.daily)}
      </div>
      <div class="card score-card">
        ${fn('predict_savings + savings_score', 'David')}
        <div class="kicker">Savings score</div>
        ${sv ? `
          <div class="ring-wrap">${scoreRing(sv.score)}<div class="center"><b>${sv.score}</b><span>out of 5</span></div></div>
          <span class="status-pill ${scoreText[0]}">${scoreText[1]}</span>
          <p class="muted" style="margin:12px 0 0; font-size:13px">${money(sv.estimated_savings, false)} saved so far · goal ${money(sv.savings_goal, false)}</p>`
        : `<div class="empty" style="padding:30px 0"><p>Add your income and savings goal to get your score.</p><button class="btn small" data-go="settings">Set my goal</button></div>`}
      </div>
    </div>

    <div class="grid g-3 mt">
      <div class="card ${d.flagged.length ? 'alert-card' : 'alert-card clear'}">
        ${fn('flag_unmatched', 'Matt')}
        <div class="card-head"><div class="icon-badge" style="background:${d.flagged.length ? 'rgba(239,68,68,.12); color:#EF4444' : 'rgba(16,185,129,.12); color:#10B981'}">${d.flagged.length ? ICON.alert : ICON.check}</div>
          <div><h3>${d.flagged.length ? `${d.flagged.length} charge${d.flagged.length > 1 ? 's' : ''} need a receipt` : 'Every charge has a receipt'}</h3>
          <div class="muted" style="font-size:12.5px">Bank charges with no matching receipt</div></div></div>
        <div class="list">${d.flagged.slice(0, 3).map((f) => `
          <div class="row">${merchantBadge(f.vendor)}<div class="grow"><div class="title">${esc(f.vendor)}</div><div class="sub">${longDate(f.date)}</div></div><div class="amt">${money(f.amount)}</div></div>`).join('')
          || '<p class="muted" style="margin:0">Nice. Nothing looks out of place.</p>'}</div>
        ${d.flagged.length ? `<div style="display:flex; gap:8px; margin-top:12px"><button class="btn small" data-go="transactions?filter=flagged">Review</button><button class="btn small primary" data-go="scan">Scan a receipt</button></div>` : ''}
      </div>

      <div class="card stat">
        ${fn('predict_savings', 'David')}
        <div class="icon-badge" style="background:rgba(16,185,129,.12); color:#10B981">${ICON.wallet}</div>
        <div class="kicker">Daily budget</div>
        ${sv ? `<div class="big-number" id="daily-limit">$0</div>
          <div class="foot">to stay on track for your goal by ${longDate(S.state.settings.savings_deadline)}. You’ve averaged ${money(sv.average_daily_spending)}/day.</div>`
        : '<div class="foot">Set a goal to get a daily budget.</div>'}
      </div>

      <div class="card stat">
        ${fn('expected_spending_next_month', 'David')}
        <div class="icon-badge" style="background:rgba(139,92,246,.12); color:#8B5CF6">${ICON.trend}</div>
        <div class="kicker">Forecast · ${d.forecast ? esc(d.forecast.month) : 'next month'}</div>
        ${d.forecast ? `<div class="big-number" id="forecast">$0</div>
          <div class="foot">Based on your last ${d.forecast.observed_days} days of spending.</div>` : '<div class="foot">Not enough data yet.</div>'}
      </div>
    </div>

    <div class="grid g-3 mt">
      <div class="card">
        ${fn('plot_spending_by_category', 'David')}
        <div class="card-head"><h3>Spending by category</h3></div>
        ${d.categories.length ? `<div class="donut-wrap">${donut(d.categories, 'category')}
          <div class="legend">${d.categories.slice(0, 7).map((c) => `<div class="item"><div class="sw" style="background:${colorFor(c.category)}"></div><div>${esc(c.category)}</div><div class="pct">${Math.round(c.amount / d.total * 100)}%</div></div>`).join('')}</div></div>`
          : '<p class="muted">No spending in this range yet.</p>'}
      </div>
      <div class="card">
        ${fn('plot_spending_by_vendor', 'David')}
        <div class="card-head"><h3>Top merchants</h3></div>
        ${d.vendors.length ? barList(d.vendors.slice(0, 6), 'vendor') : '<p class="muted">No spending in this range yet.</p>'}
      </div>
      <div class="card">
        ${fn('expense_history', 'David')}
        <div class="card-head"><h3>Recent receipts</h3><div class="spacer"></div><button class="link" data-go="receipts">See all</button></div>
        <div class="list">${d.recent.map((r) => `
          <div class="row">${merchantBadge(r.vendor)}<div class="grow"><div class="title">${esc(r.vendor)}</div><div class="sub">${longDate(r.date)}</div></div><div class="amt">${money(r.amount)}</div></div>`).join('') || '<p class="muted">No receipts yet. Scan one!</p>'}</div>
      </div>
    </div>

    ${week ? `<div class="grid g-2 mt">
      <div class="card">
        ${fn('weekly_targets', 'David')}
        <div class="card-head"><h3>This week’s target</h3><div class="spacer"></div><span class="status-pill ${week.Status === 'On track' ? 'ok' : 'bad'}">${esc(week.Status)}</span></div>
        <div class="quote">“${esc(week.Motivation)}”</div>
        <p class="muted" style="margin:6px 0 14px">Week ${week.Week} · ${shortDate(week.Start)} – ${shortDate(week.End)} · save ${esc(week['Savings target'])} this week</p>
        <div class="progress"><div data-p="${Math.min(100, parseFloat(week.Progress) || 0)}"></div></div>
        <div style="display:flex; justify-content:space-between; margin-top:8px; font-size:12.5px" class="muted"><span>${esc(fixMinus(week['Estimated savings']))} saved</span><span>${esc(week.Progress)} of target</span></div>
      </div>
      <div class="card">
        ${fn('send_weekly_email', 'Matt')}
        <div class="card-head"><div class="icon-badge" style="background:rgba(14,165,233,.12); color:#0EA5E9">${ICON.mail}</div><div><h3>Weekly summary email</h3>
          <div class="muted" style="font-size:12.5px">Spending, savings score, missing receipts and a chart, every Saturday.</div></div></div>
        <div style="display:flex; gap:10px; align-items:end">
          <label class="field" style="flex:1">Week ending<input class="input" type="date" id="weekly-end" value="${S.state.today}"></label>
          <button class="btn dark" id="weekly-send">${ICON.mail} Send to me</button>
        </div>
        <p class="muted" style="font-size:12.5px; margin:10px 0 0">Goes to ${esc(S.state.settings.email)}</p>
      </div>
    </div>` : ''}`;

  countUp($('#hero-amount', el), d.total, (n) => { const [whole, cents] = money(n).split('.'); return `${whole}<span class="cents">.${cents}</span>`; });
  if (sv) countUp($('#daily-limit', el), sv.daily_spending_limit);
  if (d.forecast) countUp($('#forecast', el), d.forecast.expected_spending, (n) => money(n, false));
  animateBars(el);
  wireCommon(el);
  const send = $('#weekly-send', el);
  if (send) send.onclick = () => sendWeekly($('#weekly-end', el).value, send);
}

function wireCommon(el) {
  $$('[data-go]', el).forEach((b) => b.onclick = () => go(b.dataset.go));
  $$('[data-banner]', el).forEach((b) => b.onclick = () => (b.dataset.banner === 'wrapped' ? go('wrapped') : sendWeekly(S.state.today, b)));
}


// --------------------------------------------------
// Scan
// --------------------------------------------------

const RECEIPT_STEPS = [
  ['load_receipt', 'Copy to your receipts folder', 'Your original file is never changed'],
  ['extract_text', 'Read it with Claude', 'Date, store and every line item'],
  ['categorize_items', 'Sort into categories', 'You can fix any category before saving'],
];

function renderScan(el) {
  S.scan = null;
  const demos = S.state.demo_receipts;
  el.innerHTML = `
    <div class="scan-layout">
      <div>
        <div class="dropzone" id="drop">
          ${fn('select_receipt → load_receipt', 'Brennan')}
          <div class="big-icon">${ICON.upload}</div>
          <h2>Drop your receipt here</h2>
          <p class="muted" style="margin:0 0 18px">JPEG, PNG or PDF. A photo from your phone works great.</p>
          <button class="btn dark big">${ICON.folder} Choose a file</button>
          <input type="file" id="file" accept=".jpg,.jpeg,.png,.pdf" class="hidden">
        </div>
        ${demos.length ? `<div class="card mt">
          <div class="card-head"><h3>Try a demo receipt</h3><div class="spacer"></div><span class="muted" style="font-size:12.5px">From the demo_receipts folder</span></div>
          <div class="demo-chips">${demos.map((name) => {
            const [label, day] = name.replace(/\.(pdf|jpe?g|png)$/i, '').split(/ (?=\d{4}-)/);
            return `<button class="demo-chip" data-demo="${esc(name)}"><div class="doc">${name.split('.').pop().toUpperCase()}</div><div>${esc(label)}<small>${day ? longDate(day) : ''}</small></div></button>`;
          }).join('')}</div></div>` : ''}
      </div>
      <div class="card" id="scan-side">
        <div class="card-head"><h3>How scanning works</h3></div>
        <div class="steps">${RECEIPT_STEPS.map(([code, title, sub], i) => `
          <div class="step on"><div class="bullet">${i + 1}</div><div><b>${title}</b><span class="muted">${sub}</span><br><code>${code}()</code></div></div>`).join('')}
          <div class="step on"><div class="bullet">4</div><div><b>Save and check the bank</b><span class="muted">Renamed “date – store – amount”, then matched to your bank charges</span><br><code>save_receipt()</code> <code>flag_unmatched()</code></div></div>
        </div>
      </div>
    </div>`;

  const drop = $('#drop', el);
  const input = $('#file', el);
  drop.onclick = () => input.click();
  input.onchange = () => input.files[0] && startScan(el, { file: input.files[0] });
  ['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.remove('over'); }));
  drop.addEventListener('drop', (e) => e.dataTransfer.files[0] && startScan(el, { file: e.dataTransfer.files[0] }));
  $$('[data-demo]', el).forEach((b) => b.onclick = () => startScan(el, { demo: b.dataset.demo }));
}

function previewHTML(url, isPdf) {
  return isPdf ? `<iframe src="${url}#toolbar=0&navpanes=0&view=FitH"></iframe>` : `<img src="${url}" alt="Receipt">`;
}

async function startScan(el, source) {
  const name = source.file ? source.file.name : source.demo;
  const isPdf = /\.pdf$/i.test(name);
  const localUrl = source.file ? URL.createObjectURL(source.file) : `/api/file?path=${encodeURIComponent(S.state.demo_dir + '/' + source.demo)}`;
  el.innerHTML = `
    <div class="scan-layout">
      <div class="preview" id="preview">${previewHTML(localUrl, isPdf)}<div class="scanline"></div></div>
      <div class="card" id="scan-side">
        <div class="card-head"><div class="spinner dark"></div><h3>Reading ${esc(name)}</h3></div>
        <div class="steps">${RECEIPT_STEPS.map(([code, title, sub], i) => `
          <div class="step" data-step="${i}"><div class="bullet">${i + 1}</div><div><b>${title}</b><span class="muted">${sub}</span><br><code>${code}()</code></div></div>`).join('')}</div>
      </div>
    </div>`;
  const mark = (i, state) => { const s = $(`[data-step="${i}"]`, el); s.className = 'step ' + state; if (state === 'done') $('.bullet', s).innerHTML = ICON.check; };
  mark(0, 'on');

  try {
    const body = source.demo ? { demo: source.demo } : { filename: name, data: await fileToBase64(source.file) };
    const stepTimer = setTimeout(() => { mark(0, 'done'); mark(1, 'on'); }, 700);
    const result = await api('/api/scan', body).finally(() => clearTimeout(stepTimer));
    mark(0, 'done'); mark(1, 'done'); mark(2, 'on');
    await sleep(450);
    mark(2, 'done');
    await sleep(300);
    S.scan = { ...result, isPdf, name };
    renderReview(el);
  } catch (error) {
    toast('Couldn’t read that receipt', error.message, 'error');
    renderScan(el);
  }
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function renderReview(el) {
  const scan = S.scan;
  const first = scan.items[0] || {};
  const options = (selected) => S.state.categories.map((c) => `<option ${c === selected ? 'selected' : ''}>${esc(c)}</option>`).join('');
  el.innerHTML = `
    <div class="scan-layout">
      <div class="preview">${previewHTML('/api/file?path=' + encodeURIComponent(scan.preview), scan.isPdf)}</div>
      <div class="card">
        ${fn('confirm_categories (in the app)', 'Brennan')}
        <div class="card-head"><div class="icon-badge" style="background:rgba(16,185,129,.12); color:#10B981; margin:0">${ICON.check}</div>
          <div><h3>Check your receipt</h3><div class="muted" style="font-size:12.5px">Claude read ${scan.items.length} lines. Fix anything that looks off, then save.</div></div></div>
        <div class="form-grid" style="margin-bottom:16px">
          <label class="field">Store<input class="input" id="r-vendor" value="${esc(first.vendor)}"></label>
          <label class="field">Date<input class="input" type="date" id="r-date" value="${esc(String(first.date).slice(0, 10))}"></label>
        </div>
        <table class="items-table">
          <thead><tr><th>Item</th><th style="width:160px">Category</th><th style="width:110px; text-align:right">Amount</th><th style="width:34px"></th></tr></thead>
          <tbody id="r-items">${scan.items.map((it) => itemRow(it, options)).join('')}</tbody>
        </table>
        <button class="btn small ghost" id="r-add" style="margin-top:6px">+ Add a line</button>
        <div class="total-row"><span class="muted">Total</span><b id="r-total">$0.00</b></div>
        <div style="display:flex; gap:10px; margin-top:16px">
          <button class="btn ghost" id="r-cancel">Discard</button><div style="flex:1"></div>
          <button class="btn primary big" id="r-save">${ICON.check} Save receipt</button>
        </div>
      </div>
    </div>`;

  const total = () => {
    const sum = $$('#r-items input[data-k="amount"]', el).reduce((a, i) => a + (parseFloat(i.value) || 0), 0);
    $('#r-total', el).textContent = money(sum);
  };
  const wireRows = () => {
    $$('#r-items input', el).forEach((i) => i.oninput = total);
    $$('#r-items select', el).forEach((s) => s.onchange = () => { s.previousElementSibling.style.background = colorFor(s.value); });
    $$('[data-del]', el).forEach((b) => b.onclick = () => { b.closest('tr').remove(); total(); });
  };
  wireRows(); total();
  $('#r-add', el).onclick = () => { $('#r-items', el).insertAdjacentHTML('beforeend', itemRow({ item: '', category: 'Other', amount: 0 }, options)); wireRows(); };
  $('#r-cancel', el).onclick = async () => { await api('/api/scan/cancel', { receipt_path: scan.receipt_path }); renderScan(el); };
  $('#r-save', el).onclick = async () => {
    const button = $('#r-save', el);
    const vendor = $('#r-vendor', el).value.trim();
    const day = $('#r-date', el).value;
    const items = $$('#r-items tr', el).map((tr) => ({
      date: day, vendor, item: $('[data-k="item"]', tr).value.trim(), category: $('select', tr).value, amount: parseFloat($('[data-k="amount"]', tr).value) || 0,
    })).filter((it) => it.item);
    if (!vendor || !day || !items.length) { toast('Almost there', 'Add the store, date and at least one item.', 'error'); return; }
    button.disabled = true; button.innerHTML = '<div class="spinner"></div> Saving…';
    try {
      const r = await api('/api/scan/save', { receipt_path: scan.receipt_path, items });
      renderSaved(el, r, vendor);
      refreshState();
    } catch (error) {
      toast('Couldn’t save', error.message, 'error');
      button.disabled = false; button.innerHTML = `${ICON.check} Save receipt`;
    }
  };
}

function itemRow(it, options) {
  return `<tr>
    <td><input class="input" data-k="item" value="${esc(it.item)}"></td>
    <td><div style="display:flex; align-items:center; gap:8px"><span style="width:10px; height:10px; border-radius:3px; flex:none; background:${colorFor(it.category)}"></span><select class="select">${options(it.category)}</select></div></td>
    <td class="amount"><input class="input" data-k="amount" type="number" step="0.01" value="${Number(it.amount).toFixed(2)}"></td>
    <td><button class="btn small ghost" data-del title="Remove line" style="padding:6px">${ICON.x.replace('<svg', '<svg width="14" height="14"')}</button></td></tr>`;
}

function renderSaved(el, r, vendor) {
  el.innerHTML = `
    <div class="card success" style="max-width:640px; margin:30px auto">
      <div class="checkmark">${ICON.check}</div>
      <h2 style="font-family:var(--display); letter-spacing:-.02em; margin:0 0 6px">Saved ${esc(vendor)} · ${money(r.total)}</h2>
      <p class="muted" style="margin:0">Added to your expenses and filed in your receipts folder.</p>
      ${r.cleared.length ? r.cleared.map((c) => `
        <div class="match-callout"><div class="icon-badge" style="background:#10B981; color:white; margin:0">${ICON.bank}</div>
        <div><b>This receipt matched a flagged bank charge</b><div class="muted" style="font-size:13px">${esc(c.vendor)} · ${money(c.amount)} on ${longDate(c.date)} is no longer flagged.</div></div></div>`).join('') : ''}
      <div style="display:flex; gap:10px; justify-content:center; margin-top:24px">
        <button class="btn" data-again>Scan another</button>
        <button class="btn primary" data-go="receipts">See my receipts</button>
      </div>
    </div>`;
  $('[data-again]', el).onclick = () => renderScan(el);
  wireCommon(el);
}


// --------------------------------------------------
// Transactions
// --------------------------------------------------

async function renderTransactions(el, params) {
  el.innerHTML = skeleton([60, 500]);
  const data = await api(`/api/transactions?${rangeQS()}`);
  if (!el.isConnected) return;   // The user already went to another page
  if (!data.connected) {
    el.innerHTML = `<div class="card empty"><div class="big-icon">${ICON.bank}</div><h3>Connect your bank</h3>
      <p>Kept uses Plaid to read your transactions, then checks each one against your receipts.</p>
      <button class="btn primary" id="connect">${ICON.bank} Connect with Plaid</button></div>`;
    $('#connect', el).onclick = (e) => busy(e.currentTarget, async () => {
      const r = await api('/api/connect-bank', {}); toast('Bank connected', r.result); await refreshState();
      if (S.page === 'transactions') show('transactions');
    }, 'Connecting…');
    return;
  }
  const all = data.transactions;
  const counts = { all: all.length };
  ['matched', 'flagged', 'none', 'in'].forEach((k) => counts[k] = all.filter((t) => t.status === k).length);
  let filter = (params && params.get('filter')) || 'all';
  let query = '';
  const labels = { matched: 'Has receipt', flagged: 'Needs receipt', none: 'No receipt needed', in: 'Money in' };

  el.innerHTML = `
    <div class="toolbar">
      <div class="search"><span>${ICON.search}</span><input class="input" id="q" placeholder="Search merchants"></div>
      <div class="tabs">${[['all', 'All'], ['flagged', 'Needs receipt'], ['matched', 'Has receipt'], ['none', 'No receipt needed'], ['in', 'Money in']]
        .map(([k, l]) => `<button class="tab ${filter === k ? 'on' : ''}" data-f="${k}">${l}<span class="n">${counts[k]}</span></button>`).join('')}</div>
      <div style="flex:1"></div>
      <span class="muted" style="font-size:12.5px">Synced ${esc(S.state.bank.last_sync)}</span>
      <button class="btn" id="sync">${ICON.refresh} Sync bank</button>
    </div>
    <div class="card table-card" style="position:relative">${fn('get_saved_transactions + flag_unmatched', 'Matt')}<div id="txns"></div></div>`;

  const draw = () => {
    const rows = all.filter((t) => (filter === 'all' || t.status === filter) && t.vendor.toLowerCase().includes(query));
    const byMonth = {};
    rows.forEach((t) => (byMonth[t.date.slice(0, 7)] = byMonth[t.date.slice(0, 7)] || []).push(t));
    $('#txns', el).innerHTML = Object.entries(byMonth).map(([month, list]) => `
      <div class="month-head"><span>${monthName(month)}</span><span>${money(list.filter((t) => t.amount > 0).reduce((a, t) => a + t.amount, 0))} out</span></div>
      ${list.map((t) => `<div class="txn">${merchantBadge(t.vendor)}
        <div><div class="title" style="font-weight:650">${esc(t.vendor)}</div><div class="muted" style="font-size:12.5px">${longDate(t.date)}</div></div>
        <div><span class="pill" style="background:var(--line-2); color:var(--ink-2)">${esc(prettyPlaid(t.category))}</span></div>
        <div><span class="badge ${t.status}">${labels[t.status]}</span></div>
        <div class="amt ${t.amount < 0 ? 'in' : ''}">${t.amount < 0 ? '+' + money(-t.amount) : money(t.amount)}</div></div>`).join('')}`).join('')
      || '<div class="empty"><h3>No transactions here</h3><p>Try another filter or date range.</p></div>';
  };
  draw();
  $$('[data-f]', el).forEach((b) => b.onclick = () => { filter = b.dataset.f; $$('[data-f]', el).forEach((x) => x.classList.toggle('on', x === b)); draw(); });
  $('#q', el).oninput = (e) => { query = e.target.value.toLowerCase(); draw(); };
  $('#sync', el).onclick = (e) => busy(e.currentTarget, async () => {
    const r = await api('/api/sync', {}); toast('Bank synced', r.result); await refreshState();
    if (S.page === 'transactions') show('transactions');
  }, 'Syncing…');
}


// --------------------------------------------------
// Receipts
// --------------------------------------------------

async function renderReceipts(el) {
  el.innerHTML = skeleton([200, 200]);
  const { receipts } = await api(`/api/receipts?${rangeQS()}`);
  if (!el.isConnected) return;   // The user already went to another page
  if (!receipts.length) {
    el.innerHTML = `<div class="card empty"><div class="big-icon">${ICON.receipt}</div><h3>No receipts in this range</h3><p>Scan one, or pick a wider date range.</p><button class="btn primary" data-go="scan">Scan a receipt</button></div>`;
    wireCommon(el); return;
  }
  const total = receipts.reduce((a, r) => a + r.amount, 0);
  el.innerHTML = `
    <div class="toolbar"><div class="search"><span>${ICON.search}</span><input class="input" id="q" placeholder="Search stores or items"></div>
      <div style="flex:1"></div><span class="muted">${receipts.length} receipts · ${money(total)}</span></div>
    <div class="receipt-grid" id="grid" style="position:relative"></div>`;
  const draw = (q = '') => {
    $('#grid', el).innerHTML = receipts.filter((r) => (r.vendor + ' ' + r.items.map((i) => i.item).join(' ')).toLowerCase().includes(q)).map((r, i) => `
      <div class="card receipt-card" data-i="${receipts.indexOf(r)}">
        ${i === 0 ? fn('expense_history', 'David') : ''}
        <div style="display:flex; align-items:center; gap:10px">${merchantBadge(r.vendor)}<div style="min-width:0"><div class="title" style="font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis">${esc(r.vendor)}</div><div class="muted" style="font-size:12.5px">${longDate(r.date)}</div></div></div>
        <div class="total">${money(r.amount)}</div>
        <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap">
          <span class="pill" style="background:${colorFor(r.category)}22; color:${colorFor(r.category)}">${esc(r.category)}</span>
          <span class="tag ${r.source}">${r.source}</span><span class="muted" style="font-size:12px; margin-left:auto">${r.items.length} item${r.items.length > 1 ? 's' : ''}</span>
        </div>
      </div>`).join('');
    $$('[data-i]', el).forEach((c) => c.onclick = () => openReceipt(receipts[c.dataset.i]));
  };
  draw();
  $('#q', el).oninput = (e) => draw(e.target.value.toLowerCase());
}

function openReceipt(r) {
  const isPdf = /\.pdf$/i.test(r.file);
  $('#overlay').innerHTML = `
    <div class="drawer-bg" id="dbg"></div>
    <div class="drawer">
      <div style="display:flex; align-items:center; gap:12px">${merchantBadge(r.vendor)}<div><h2 style="margin:0; font-family:var(--display); letter-spacing:-.02em">${esc(r.vendor)}</h2><div class="muted">${longDate(r.date)} · ${esc(r.receiptid)}</div></div>
        <div style="flex:1"></div><button class="btn small ghost" id="dclose">${ICON.x}</button></div>
      <div class="big-number" style="margin:18px 0 8px">${money(r.amount)}</div>
      <div class="list">${r.items.map((it) => `<div class="row"><span style="width:10px; height:10px; border-radius:3px; background:${colorFor(it.category)}"></span><div class="grow"><div class="title">${esc(it.item)}</div><div class="sub">${esc(it.category)}</div></div><div class="amt">${money(it.amount)}</div></div>`).join('')}</div>
      ${r.file ? `<div class="preview" style="margin-top:18px; min-height:420px">${previewHTML('/api/file?path=' + encodeURIComponent(r.file), isPdf)}</div>`
        : `<p class="muted" style="margin-top:18px; font-size:13px">${r.source === 'demo' ? 'Demo receipt built from your Plaid bank history (make_demo_expenses).' : 'The receipt file isn’t in your receipts folder.'}</p>`}
    </div>`;
  const close = () => $('#overlay').innerHTML = '';
  $('#dbg').onclick = close; $('#dclose').onclick = close;
}


// --------------------------------------------------
// Insights
// --------------------------------------------------

async function renderInsights(el) {
  el.innerHTML = skeleton([360, 220, 400]);
  const year = S.range.end.slice(0, 4);
  const d = await api(`/api/insights?${rangeQS()}&year=${year}`);
  if (!el.isConnected) return;   // The user already went to another page
  const months = d.monthly;
  const cats = months.length ? Object.keys(months[0]).filter((k) => k !== 'month') : [];
  const totals = months.map((m) => cats.reduce((a, c) => a + (m[c] || 0), 0));
  const max = Math.max(...totals, 1);
  const W = 900, H = 280, pad = 34, bw = (W - pad * 2) / 12;
  const stack = months.map((m, i) => {
    let y = H - 24;
    const rects = cats.map((c) => {
      const h = ((m[c] || 0) / max) * (H - 60);
      y -= h;
      return h > 0 ? `<rect x="${pad + i * bw + bw * 0.18}" y="${y}" width="${bw * 0.64}" height="${h}" fill="${colorFor(c)}" rx="3"/>` : '';
    }).join('');
    return `<g class="bar-col" data-m="${i}">${rects}<rect x="${pad + i * bw}" y="0" width="${bw}" height="${H}" fill="transparent"/>
      <text x="${pad + i * bw + bw / 2}" y="${H - 4}" text-anchor="middle" font-size="12" fill="var(--muted)" font-weight="600">${esc(m.month)}</text></g>`;
  }).join('');
  const best = totals.indexOf(Math.max(...totals));

  el.innerHTML = `
    <div class="card stack-chart">
      ${fn('plot_categories_by_month', 'David')}
      <div class="card-head"><h3>Monthly spending by category · ${year}</h3><div class="spacer"></div>
        ${totals.some((t) => t > 0) ? `<span class="muted" style="font-size:13px">Biggest month: <b style="color:var(--ink)">${esc(months[best].month)}</b> · ${money(totals[best], false)}</span>` : ''}</div>
      ${totals.some((t) => t > 0) ? `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block">${stack}</svg>
        <div class="legend" style="flex-direction:row; flex-wrap:wrap; gap:16px; margin-top:12px">${cats.map((c) => `<div class="item" style="grid-template-columns:12px auto"><div class="sw" style="background:${colorFor(c)}"></div><div>${esc(c)}</div></div>`).join('')}</div>`
        : '<p class="muted">No spending yet this year.</p>'}
    </div>

    <div class="grid g-2 mt">
      <div class="card stat">
        ${fn('expected_spending_next_month', 'David')}
        <div class="icon-badge" style="background:rgba(139,92,246,.12); color:#8B5CF6">${ICON.trend}</div>
        <div class="kicker">Next month · ${d.forecast ? esc(d.forecast.month) : ''}</div>
        <div class="big-number">${d.forecast ? money(d.forecast.expected_spending, false) : '—'}</div>
        <div class="foot">${d.forecast ? `Expected from ${money(d.forecast.average_daily_spending)} a day over your last ${d.forecast.observed_days} days.` : 'Not enough data yet.'}</div>
      </div>
      <div class="card stat">
        ${fn('plot_expected_vs_actual', 'David')}
        <div class="icon-badge" style="background:rgba(16,185,129,.12); color:#10B981">${ICON.wallet}</div>
        <div class="kicker">Planned vs. actual · ${esc(rangeLabel())}</div>
        ${d.expected ? `<div class="big-number">${money(d.expected.actual_spending, false)} <span class="muted" style="font-size:16px; font-weight:600">of ${money(d.expected.expected_spending, false)} planned</span></div>
          <div class="progress" style="margin-top:10px"><div data-p="${Math.min(100, d.expected.actual_spending / Math.max(1, d.expected.expected_spending) * 100)}"></div></div>
          <div class="foot" style="margin-top:8px">${d.expected.actual_spending <= d.expected.expected_spending ? `You’re ${money(d.expected.expected_spending - d.expected.actual_spending, false)} under plan.` : `You’re ${money(d.expected.actual_spending - d.expected.expected_spending, false)} over plan.`}</div>`
          : '<div class="foot">Set your income and goal in Settings to compare.</div>'}
      </div>
    </div>

    <div class="card-head mt" style="margin-top:28px"><h3 style="font-size:17px">Charts from the analysis</h3><div class="spacer"></div><span class="muted" style="font-size:12.5px">Made by David’s matplotlib functions · click to enlarge</span></div>
    <div class="chart-gallery">${d.charts.map((c) => `<div class="card" style="padding:12px">${fn(chartFunction(c.title), 'David')}<img src="data:image/png;base64,${c.png}" alt="${esc(c.title)}"></div>`).join('')}</div>`;

  animateBars(el);
  $$('.chart-gallery img', el).forEach((img) => img.onclick = () => {
    $('#overlay').innerHTML = `<div class="lightbox"><img src="${img.src}"></div>`;
    $('.lightbox').onclick = () => $('#overlay').innerHTML = '';
  });
  const tip = document.createElement('div');
  tip.className = 'tooltip hidden';
  el.appendChild(tip);
  $$('.bar-col', el).forEach((g) => {
    g.onmousemove = (e) => {
      const m = months[g.dataset.m];
      const rows = cats.filter((c) => m[c] > 0).sort((a, b) => m[b] - m[a]);
      tip.innerHTML = `<div class="t">${esc(m.month)} · ${money(totals[g.dataset.m], false)}</div>${rows.map((c) => `<div class="l"><span><span style="color:${colorFor(c)}">●</span> ${esc(c)}</span><span>${money(m[c], false)}</span></div>`).join('') || 'No spending'}`;
      tip.classList.remove('hidden');
      tip.style.left = Math.min(e.clientX + 16, window.innerWidth - 220) + 'px';
      tip.style.top = (e.clientY + 12) + 'px';
    };
    g.onmouseleave = () => tip.classList.add('hidden');
  });
}

function chartFunction(title) {
  if (/Category from/i.test(title)) return 'plot_spending_by_category';
  if (/Vendor/i.test(title)) return 'plot_spending_by_vendor';
  if (/Monthly/i.test(title)) return 'plot_categories_by_month';
  if (/Expected vs/i.test(title)) return 'plot_expected_vs_actual';
  if (/Expected Spending/i.test(title)) return 'expected_spending_next_month';
  return 'David’s chart';
}


// --------------------------------------------------
// Savings
// --------------------------------------------------

async function renderSavings(el) {
  el.innerHTML = skeleton([280, 400]);
  const d = await api('/api/savings');
  if (!el.isConnected) return;   // The user already went to another page
  if (!d.ready) {
    el.innerHTML = `<div class="card empty"><div class="big-icon">${ICON.piggy}</div><h3>Set your savings goal</h3><p>${esc(d.error || 'Add your monthly income, goal and deadline to start tracking.')}</p><button class="btn primary" data-go="settings">Set my goal</button></div>`;
    wireCommon(el); return;
  }
  const p = d.prediction;
  const fraction = p.estimated_savings / Math.max(1, p.savings_goal);
  const onTrack = p.predicted_savings_by_deadline >= p.savings_goal;
  const currentWeek = d.targets.filter((t) => t.Status !== 'Upcoming').length - 1;

  el.innerHTML = `
    <div class="grid g-hero">
      <div class="card" style="display:grid; grid-template-columns: 210px 1fr; gap:26px; align-items:center">
        ${fn('predict_savings', 'David')}
        <div class="ring-wrap" style="width:190px; height:190px">${progressRing(fraction)}<div class="center"><b style="font-size:36px">${Math.round(fraction * 100)}%</b><span>of your goal</span></div></div>
        <div>
          <div class="kicker">Saved so far</div>
          <div class="big-number" style="font-size:44px">${money(p.estimated_savings, false)}</div>
          <p class="muted" style="margin:4px 0 16px">Goal ${money(p.savings_goal, false)} by ${longDate(d.settings.savings_deadline)} · ${money(d.settings.monthly_income, false)}/month income</p>
          <span class="status-pill ${onTrack ? 'ok' : 'bad'}">${onTrack ? 'On track to hit your goal' : 'At this pace you’ll fall short'}</span>
          <p style="margin:14px 0 0; font-size:14px">At your current pace you’ll have <b>${money(p.predicted_savings_by_deadline, false)}</b> by the deadline.</p>
        </div>
      </div>
      <div class="card score-card">
        ${fn('savings_score', 'David')}
        <div class="kicker">Savings score</div>
        <div class="ring-wrap">${scoreRing(p.score)}<div class="center"><b>${p.score}</b><span>out of 5</span></div></div>
        <p class="muted" style="margin:0; font-size:13px">Needed by now: ${money(p.needed_savings_by_now, false)}</p>
      </div>
    </div>

    <div class="grid g-3 mt">
      <div class="card stat">${fn('spending_per_day', 'David')}<div class="kicker">Daily spending limit</div><div class="big-number">${money(d.daily_limit)}</div><div class="foot">From today until your deadline</div></div>
      <div class="card stat"><div class="kicker">Average per day</div><div class="big-number">${money(p.average_daily_spending)}</div><div class="foot">${p.average_daily_spending <= d.daily_limit ? 'Under your limit. Nice.' : 'Above your limit. Time to trim.'}</div></div>
      <div class="card stat"><div class="kicker">Weeks to go</div><div class="big-number">${d.targets.filter((t) => t.Status === 'Upcoming').length}</div><div class="foot">${d.targets.length} weekly targets in your plan</div></div>
    </div>

    <div class="card mt">
      ${fn('weekly_targets', 'David')}
      <div class="card-head"><h3>Weekly targets</h3><div class="spacer"></div>
        <span class="muted" style="font-size:12.5px"><span style="color:#10B981">■</span> On track &nbsp; <span style="color:#EF4444">■</span> Behind &nbsp; <span style="color:var(--line)">■</span> Upcoming</span></div>
      <div class="week-strip">${d.targets.map((t, i) => `<div class="week-dot ${t.Status === 'On track' ? 'on' : t.Status === 'Behind' ? 'behind' : ''} ${i === currentWeek ? 'now' : ''}" title="Week ${t.Week}: ${esc(t.Status)}"></div>`).join('')}</div>
      <div id="targets-scroll" style="max-height:420px; overflow:auto; margin-top:8px">
        <table class="targets-table"><thead><tr><th>Week</th><th>Dates</th><th>Save this week</th><th>Target so far</th><th>Saved</th><th>Progress</th><th>Status</th><th>Motivation</th></tr></thead>
        <tbody>${d.targets.map((t, i) => `<tr class="${i === currentWeek ? 'now' : ''}" ${i === currentWeek ? 'id="now-row"' : ''}><td>${t.Week}</td><td>${shortDate(t.Start)} – ${shortDate(t.End)}</td><td>${esc(t['Savings target'])}</td><td>${esc(t['Cumulative target'])}</td><td>${esc(fixMinus(t['Estimated savings'])) || '—'}</td>
          <td>${t.Progress ? `<div class="progress" style="height:8px; width:90px"><div data-p="${Math.min(100, parseFloat(t.Progress))}"></div></div>` : '—'}</td>
          <td>${t.Status === 'Upcoming' ? '<span class="muted">Upcoming</span>' : `<span class="status-pill ${t.Status === 'On track' ? 'ok' : 'bad'}" style="padding:3px 9px">${esc(t.Status)}</span>`}</td><td class="muted">${esc(t.Motivation)}</td></tr>`).join('')}</tbody></table>
      </div>
    </div>`;
  animateBars(el);
  const row = $('#now-row', el);
  const box = $('#targets-scroll', el);
  if (row) setTimeout(() => box.scrollTo({ top: row.offsetTop - box.clientHeight / 2, behavior: 'smooth' }), 400);
}


// --------------------------------------------------
// Wrapped music
// --------------------------------------------------

// Soft background music for the Wrapped story, made right here with the Web Audio API (no sound files).
// A slow, quiet chord loop plays only while the Wrapped page is open and the app is in front,
// and each new card gets a gentle chime. The speaker button on the story mutes it (Kept remembers).

const SOUND_ON = svg('<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>');
const SOUND_OFF = svg('<path d="M11 5 6 9H2v6h4l5 4z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/>');

const wrappedMusic = (() => {
  // Four chords (Cmaj9, Am9, Fmaj9, G6), as note frequencies in Hz, lowest first
  const CHORDS = [
    [130.81, 196.00, 246.94, 293.66, 329.63],
    [110.00, 164.81, 196.00, 246.94, 261.63],
    [87.31, 174.61, 220.00, 261.63, 329.63],
    [98.00, 146.83, 196.00, 246.94, 329.63],
  ];
  const BAR = 5;          // seconds per chord
  const VOLUME = 1.6;     // overall loudness (still soft, under the presenter's voice)
  let ctx = null, out = null, bus = null, timer = null, nextTime = 0, step = 0, playing = false;

  const muted = () => localStorage.getItem('kept-wrapped-muted') === '1';

  const setup = () => {
    if (ctx) return true;
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return false;
    ctx = new Context();
    // Soft tone (low-pass filter) plus a light echo for a little space
    out = ctx.createBiquadFilter(); out.type = 'lowpass'; out.frequency.value = 2200;
    const echo = ctx.createDelay(); echo.delayTime.value = 0.42;
    const feedback = ctx.createGain(); feedback.gain.value = 0.25;
    const wet = ctx.createGain(); wet.gain.value = 0.2;
    out.connect(ctx.destination);
    out.connect(echo); echo.connect(feedback); feedback.connect(echo); echo.connect(wet); wet.connect(ctx.destination);
    return true;
  };

  // A held chord that swells in and fades out
  const pad = (notes, t) => {
    notes.forEach((freq, i) => {
      [-5, 5].forEach((detune) => {   // two slightly detuned voices per note sound warmer
        const osc = ctx.createOscillator(), gain = ctx.createGain();
        osc.type = i === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq; osc.detune.value = detune;
        const peak = i === 0 ? 0.045 : 0.016;
        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(peak, t + 1.8);
        gain.gain.setValueAtTime(peak, t + BAR - 0.4);
        gain.gain.linearRampToValueAtTime(0, t + BAR + 1.4);
        osc.connect(gain); gain.connect(bus);
        osc.start(t); osc.stop(t + BAR + 1.5);
      });
    });
  };

  // A soft bell note
  const bell = (freq, t, volume, length) => {
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = 'sine'; osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(volume, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    osc.connect(gain); gain.connect(bus);
    osc.start(t); osc.stop(t + length + 0.05);
  };

  // Plan the next few seconds of music (runs twice a second while playing)
  const plan = () => {
    while (nextTime < ctx.currentTime + 1.5) {
      const notes = CHORDS[step % CHORDS.length];
      pad(notes, nextTime);
      bell(notes[4] * 2, nextTime + 0.7, 0.016, 2.6);    // a quiet two-note melody on top
      bell(notes[3] * 2, nextTime + 2.8, 0.012, 2.6);
      nextTime += BAR; step++;
    }
  };

  return {
    playing: () => playing,
    start() {
      if (playing || muted() || document.hidden || S.page !== 'wrapped' || !setup()) return;
      ctx.resume();
      if (ctx.state !== 'running') {   // The Mac only allows sound after a click or key press
        ctx.onstatechange = () => { if (ctx.state === 'running' && !playing) wrappedMusic.start(); };
        return;
      }
      playing = true;
      bus = ctx.createGain(); bus.connect(out);   // a fresh bus each time, so stopped notes never come back
      bus.gain.setValueAtTime(0, ctx.currentTime);
      bus.gain.linearRampToValueAtTime(VOLUME, ctx.currentTime + 3);   // fade in
      nextTime = ctx.currentTime + 0.1; step = 0;
      plan(); timer = setInterval(plan, 500);
    },
    stop() {
      if (!playing) return;
      playing = false;
      clearInterval(timer);
      const old = bus, now = ctx.currentTime;
      old.gain.cancelScheduledValues(now);
      old.gain.setValueAtTime(old.gain.value, now);
      old.gain.linearRampToValueAtTime(0, now + 0.8);   // fade out
      setTimeout(() => { old.disconnect(); if (!playing) ctx.suspend(); }, 1000);
    },
    // A gentle chime when the story moves to a new card (a short rising run for the finale)
    chime(finale) {
      if (!playing) return;
      const t = ctx.currentTime + 0.02;
      if (finale) [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => bell(f, t + i * 0.13, 0.035, 2.2));
      else { bell(1318.5, t, 0.03, 1.4); bell(1975.5, t + 0.07, 0.015, 1.2); }
    },
    toggle() {
      localStorage.setItem('kept-wrapped-muted', muted() ? '' : '1');
      if (muted()) this.stop(); else this.start();
      return !muted();
    },
    muted,
  };
})();

// Music only plays on the Wrapped page, and only while the app is in front
document.addEventListener('visibilitychange', () => (document.hidden ? wrappedMusic.stop() : wrappedMusic.start()));
// The first click or key press on the Wrapped page is what lets the Mac play sound
['pointerdown', 'keydown'].forEach((type) => document.addEventListener(type, () => wrappedMusic.start()));


// --------------------------------------------------
// Wrapped
// --------------------------------------------------

const STORY_THEMES = [
  ['#1DB954', '#0EA5E9', '#052E2B'], ['#EC4899', '#8B5CF6', '#2E0B2B'], ['#F97316', '#EAB308', '#2B1206'],
  ['#6366F1', '#22D3EE', '#0B1035'], ['#EF4444', '#F472B6', '#2A0A12'], ['#14B8A6', '#A3E635', '#06231F'],
  ['#A855F7', '#F43F5E', '#1E0B2E'], ['#0EA5E9', '#10B981', '#061A2B'], ['#FACC15', '#FB7185', '#2A1A05'],
];

let wrappedKeys = null;

async function renderWrapped(el, params) {
  const today = new Date(S.state.today + 'T12:00:00');
  const year = Number((params && params.get('year')) || today.getFullYear());
  const month = (params && params.get('month')) || '';
  el.innerHTML = skeleton([520]);
  const d = await api(`/api/wrapped?year=${year}${month ? '&month=' + month : ''}`);
  if (!el.isConnected) return;   // The user already went to another page
  const monthOptions = ['', ...Array.from({ length: 12 }, (_, i) => String(i + 1))];
  const controls = `
    <div class="toolbar">
      <select class="select" id="w-year" style="width:120px">${[today.getFullYear(), today.getFullYear() - 1].map((y) => `<option ${y === year ? 'selected' : ''}>${y}</option>`).join('')}</select>
      <select class="select" id="w-month" style="width:170px">${monthOptions.map((m) => `<option value="${m}" ${m === month ? 'selected' : ''}>${m ? new Date(2000, m - 1, 1).toLocaleDateString('en-US', { month: 'long' }) : 'Whole year'}</option>`).join('')}</select>
      <span class="muted" style="font-size:12.5px">Tap the story or use ← → to move through it</span>
    </div>`;
  const wireControls = () => {
    const change = () => go(`wrapped?year=${$('#w-year').value}&month=${$('#w-month').value}`);
    $('#w-year').onchange = change; $('#w-month').onchange = change;
  };
  if (!d.stats) {
    el.innerHTML = controls + `<div class="card empty"><div class="big-icon">${ICON.sparkle}</div><h3>No Wrapped yet</h3><p>There’s no spending for that time. Try another year or month.</p></div>`;
    wireControls(); return;
  }

  const period = d.stats.period;
  const cards = [{ intro: true }, ...d.cards.filter((c) => !/finale/i.test(c.heading)), { finale: true }];
  let index = 0;
  let timer = null;
  let insights = null;

  el.innerHTML = controls + `
    <div class="wrapped-stage">
      <div class="story" id="story" style="position:relative">${fn('wrapped_text + spending_identity', 'Brennan')}</div>
      <div>
        <div class="card">
          ${fn('get_ai_insights', 'Matt')}
          <div class="card-head"><div class="icon-badge" style="background:linear-gradient(135deg,#8B5CF6,#EC4899); color:white; margin:0">${ICON.sparkle}</div>
            <div><h3>3 tips from Claude</h3><div class="muted" style="font-size:12.5px">Personal advice based on your ${esc(period)} numbers</div></div>
            <div class="spacer"></div><button class="btn small dark" id="get-tips">Get my tips</button></div>
          <div class="tips" id="tips"><p class="muted" style="margin:0">Claude looks at your top store, categories and biggest month, then suggests three changes.</p></div>
        </div>
        <div class="card mt">
          ${fn('send_wrapped_email', 'Matt')}
          <div class="card-head"><div class="icon-badge" style="background:rgba(14,165,233,.12); color:#0EA5E9; margin:0">${ICON.mail}</div>
            <div><h3>Email my Wrapped</h3><div class="muted" style="font-size:12.5px">A colorful email with every card and your tips, to ${esc(S.state.settings.email)}</div></div>
            <div class="spacer"></div><button class="btn small primary" id="send-wrapped">Send it</button></div>
        </div>
        <div class="card-head mt" style="margin-top:22px"><h3>Every card</h3></div>
        <div class="wrapped-cards">${d.cards.map((c, i) => { const t = STORY_THEMES[(i + 1) % STORY_THEMES.length];
          return `<div class="mini-card" data-jump="${Math.min(i + 1, cards.length - 1)}" style="background:linear-gradient(135deg, ${t[0]}, ${t[1]})"><b>${esc(c.heading)}</b><span>${esc(c.text)}</span></div>`; }).join('')}</div>
      </div>
    </div>`;
  wireControls();

  // Color the dollar amounts and percents (split first, then escape each piece)
  const highlight = (text) => String(text).split(/(\$[\d,]+(?:\.\d+)?|\d+(?:\.\d+)?%)/)
    .map((part, i) => (i % 2 ? `<span class="hl">${esc(part)}</span>` : esc(part))).join('');
  const story = $('#story', el);

  const draw = () => {
    clearTimeout(timer);
    if (!el.isConnected) return;   // Stop the story's timer after leaving the page
    const card = cards[index];
    const theme = STORY_THEMES[index % STORY_THEMES.length];
    const duration = card.finale ? 0 : card.intro ? 4 : 6.5;
    let body = '';
    if (card.intro) {
      body = `<div class="heading">${esc(S.state.settings.name || 'Your')}${S.state.settings.name ? '’s' : ''} Spending Wrapped</div>
        <div class="count">${esc(period)}</div>
        <div class="text">Let’s look back at where your money went. <span class="hl">Tap to start.</span></div>`;
    } else if (card.finale) {
      body = `<div class="heading">Your finale</div>
        <div class="text" style="margin-bottom:0">You are<br><span class="hl" style="font-size:38px">${esc(d.identity)}</span></div>
        <div class="final-actions"><button class="btn big" data-act="tips">${ICON.sparkle} Get my 3 tips</button><button class="btn big alt" data-act="email">${ICON.mail} Email me my Wrapped</button></div>`;
    } else {
      const big = /year in spending|month in spending/i.test(card.heading) ? `<div class="count">${money(d.stats.total, false)}</div>` : '';
      body = `<div class="heading">${esc(card.heading)}</div>${big}<div class="text">${highlight(card.text)}</div>`;
    }
    story.innerHTML = `
      ${fn('wrapped_text + spending_identity', 'Brennan')}
      <div class="bg" style="background: radial-gradient(circle at 20% 15%, ${theme[0]} 0%, transparent 45%), radial-gradient(circle at 85% 85%, ${theme[1]} 0%, transparent 50%), ${theme[2]}"></div>
      <div class="blob" style="width:220px; height:220px; background:${theme[1]}; top:30%; left:-60px"></div>
      <div class="bars">${cards.map((_, i) => `<div class="${i < index ? 'done' : i === index ? 'now' : ''}" style="--dur:${duration}s"><i></i></div>`).join('')}</div>
      <div class="inner"><div class="brand"><img src="icon.png" alt="">KEPT WRAPPED</div>${body}</div>
      ${card.finale ? '' : '<div class="tap left" data-tap="-1"></div><div class="tap right" data-tap="1"></div>'}
      <button class="sound" id="sound" title="${wrappedMusic.muted() ? 'Play music' : 'Mute music'}" aria-label="${wrappedMusic.muted() ? 'Play music' : 'Mute music'}">${wrappedMusic.muted() ? SOUND_OFF : SOUND_ON}</button>`;
    $('#sound', story).onclick = (e) => {
      e.stopPropagation();
      const button = e.currentTarget, on = wrappedMusic.toggle();
      button.innerHTML = on ? SOUND_ON : SOUND_OFF;
      button.title = on ? 'Mute music' : 'Play music';
      button.setAttribute('aria-label', button.title);
    };
    $$('[data-tap]', story).forEach((t) => t.onclick = () => move(Number(t.dataset.tap)));
    $$('[data-act]', story).forEach((b) => b.onclick = () => (b.dataset.act === 'tips' ? getTips() : sendWrapped(b)));
    if (duration) timer = setTimeout(() => move(1), duration * 1000);
  };
  const move = (step) => {
    const next = Math.max(0, Math.min(cards.length - 1, index + step));
    if (next !== index) wrappedMusic.chime(cards[next].finale);
    index = next; draw();
  };

  let askingClaude = false;
  const getTips = async () => {
    if (askingClaude) return;   // Already asking Claude (each ask is a paid API call)
    askingClaude = true;
    const box = $('#tips', el);
    box.innerHTML = '<div class="shimmer"></div><div class="shimmer"></div><div class="shimmer"></div>';
    try {
      const r = await api('/api/wrapped/insights', { year, month });
      insights = r.insights;
      box.innerHTML = insights.map((t, i) => `<div class="tip" style="animation-delay:${i * 0.12}s"><div class="n">${i + 1}</div><div>${esc(t)}</div></div>`).join('') || '<p class="muted">Claude didn’t send tips this time. Try again.</p>';
    } catch (error) {
      box.innerHTML = `<p class="bad">${esc(error.message)}</p>`;
    } finally {
      askingClaude = false;
    }
  };
  const sendWrapped = async (button) => {
    const old = button.innerHTML;
    button.disabled = true; button.innerHTML = '<div class="spinner dark"></div> Sending…';
    try {
      const r = await api('/api/wrapped/email', { year, month, insights });
      toast('Your Wrapped is on its way', `Sent to ${r.sent_to}`);
    } catch (error) {
      toast('The email didn’t send', error.message, 'error');
    } finally {
      button.disabled = false; button.innerHTML = old;
    }
  };

  $('#get-tips', el).onclick = getTips;
  $('#send-wrapped', el).onclick = (e) => sendWrapped(e.currentTarget);
  $$('[data-jump]', el).forEach((c) => c.onclick = () => { index = Number(c.dataset.jump); wrappedMusic.chime(cards[index].finale); draw(); });
  // Arrow keys move the story. Only the newest Wrapped page listens (the old listener is taken off first).
  document.removeEventListener('keydown', wrappedKeys);
  wrappedKeys = (e) => { if (!el.isConnected) return; if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); };
  document.addEventListener('keydown', wrappedKeys);
  draw();
  wrappedMusic.start();
}


// --------------------------------------------------
// Settings
// --------------------------------------------------

function renderSettings(el) {
  const s = S.state.settings;
  const bank = S.state.bank;
  const dark = document.body.classList.contains('dark');
  el.innerHTML = `
    <div class="settings">
      <div class="card">
        <h3>Profile</h3><p class="lead">Who the app is for, and where your emails go.</p>
        <div class="form-grid">
          <label class="field">Your name<input class="input" data-s="name" value="${esc(s.name)}"></label>
          <label class="field">Email<input class="input" data-s="email" value="${esc(s.email)}"></label>
        </div>
      </div>

      <div class="card">
        ${fn('spending_per_day · predict_savings · weekly_targets', 'David')}
        <h3>Budget and savings goal</h3><p class="lead">These drive your savings score, daily budget and weekly targets.</p>
        <div class="form-grid">
          <label class="field">Monthly income ($)<input class="input" type="number" data-s="monthly_income" value="${esc(s.monthly_income)}"></label>
          <label class="field">Savings goal ($)<input class="input" type="number" data-s="savings_goal" value="${esc(s.savings_goal)}"></label>
          <label class="field">Goal deadline<input class="input" type="date" data-s="savings_deadline" value="${esc(s.savings_deadline)}"></label>
        </div>
      </div>

      <div class="card">
        ${fn('load_receipt · save_receipt', 'Brennan')}
        <h3>Receipts folder</h3><p class="lead">Every receipt you scan is copied here and renamed “date – store – amount”.</p>
        <div style="display:flex; gap:10px"><input class="input" data-s="receipt_folder" value="${esc(s.receipt_folder)}"><button class="btn" id="choose">${ICON.folder} Choose…</button></div>
      </div>

      <div style="display:flex; justify-content:flex-end"><button class="btn primary big" id="save">${ICON.check} Save changes</button></div>

      <div class="card">
        ${fn('connect_bank · sync_bank_transactions', 'Matt')}
        <h3>Bank</h3><p class="lead">Plaid Sandbox (a practice bank with two years of transactions).</p>
        <div class="setting-row"><div class="grow"><b>${bank.synced ? 'Connected' : 'Not connected'}</b><span>${bank.synced ? `${bank.count} transactions saved · last synced ${esc(bank.last_sync)}` : 'Connect once, then sync any time'}</span></div>
          ${bank.connected ? `<button class="btn" id="sync">${ICON.refresh} Sync now</button>` : `<button class="btn primary" id="connect">${ICON.bank} Connect</button>`}</div>
      </div>

      <div class="card">
        ${fn('make_demo_expenses', 'Matt')}
        <h3>Demo data</h3><p class="lead">Receipts built from your Plaid history, so every screen has a full year to show.</p>
        <div class="setting-row"><div class="grow"><b>Include demo receipts</b><span>Mixed in with the receipts you scan. Turn off to see only your own.</span></div>
          <label class="switch"><input type="checkbox" id="demo" ${s.use_demo_data === 'yes' ? 'checked' : ''}><span></span></label></div>
        <div class="setting-row"><div class="grow"><b>Rebuild demo receipts</b><span>Run after you sync, so the demo matches your bank history</span></div><button class="btn" id="rebuild">${ICON.refresh} Rebuild</button></div>
      </div>

      <div class="card">
        ${fn('send_weekly_email', 'Matt')}
        <h3>Weekly summary</h3><p class="lead">Sent on Saturday mornings by the notebook’s Run the App cell. Send one any time.</p>
        <div style="display:flex; gap:10px; align-items:end">
          <label class="field" style="flex:1">Week ending<input class="input" type="date" id="weekly-end" value="${S.state.today}"></label>
          <button class="btn dark" id="weekly-send">${ICON.mail} Send now</button>
        </div>
        <pre class="email-preview hidden" id="weekly-preview"></pre>
      </div>

      <div class="card">
        <h3>Appearance</h3>
        <div class="setting-row"><div class="grow"><b>Dark mode</b><span>Easy on the eyes at night</span></div><label class="switch"><input type="checkbox" id="dark" ${dark ? 'checked' : ''}><span></span></label></div>
        <div class="setting-row"><div class="grow"><b>Show how it works</b><span>Label each card with the team function behind it</span></div><label class="switch"><input type="checkbox" id="fns" ${document.body.classList.contains('show-fns') ? 'checked' : ''}><span></span></label></div>
      </div>

      <div class="card">
        <h3>Under the hood</h3>
        <p class="lead" style="margin-bottom:8px">Kept loads every function straight from <b>Group Project.ipynb</b> each time it opens, so the app always runs the team’s latest code.</p>
        ${S.state.warnings.length ? S.state.warnings.map((w) => `<p class="bad" style="margin:4px 0">${esc(w)}</p>`).join('') : '<p class="good" style="margin:0">All notebook cells loaded with no errors.</p>'}
      </div>
    </div>`;

  $('#save', el).onclick = (e) => busy(e.currentTarget, async () => {
    const values = {};
    $$('[data-s]', el).forEach((i) => values[i.dataset.s] = i.value.trim());
    await api('/api/settings', values);
    await refreshState();
    toast('Settings saved', 'Your goals and profile are updated.');
  });
  $('#choose', el).onclick = async () => { const r = await api('/api/choose-folder', {}); if (r.folder) $('[data-s="receipt_folder"]', el).value = r.folder; };
  $('#demo', el).onchange = async (e) => { await api('/api/settings', { use_demo_data: e.target.checked ? 'yes' : 'no' }); await refreshState(); toast(e.target.checked ? 'Demo receipts on' : 'Demo receipts off'); };
  $('#rebuild', el).onclick = (e) => busy(e.currentTarget, async () => { const r = await api('/api/demo/rebuild', {}); toast('Demo receipts rebuilt', r.result.split('\n')[0]); }, 'Rebuilding…');
  const sync = $('#sync', el);
  if (sync) sync.onclick = () => busy(sync, async () => { const r = await api('/api/sync', {}); toast('Bank synced', r.result); await refreshState(); if (el.isConnected) renderSettings(el); }, 'Syncing…');
  const connect = $('#connect', el);
  if (connect) connect.onclick = () => busy(connect, async () => { const r = await api('/api/connect-bank', {}); toast('Bank connected', r.result); await refreshState(); if (el.isConnected) renderSettings(el); }, 'Connecting…');
  $('#weekly-send', el).onclick = async (e) => {
    const r = await sendWeekly($('#weekly-end', el).value, e.currentTarget);
    if (r) { const pre = $('#weekly-preview', el); pre.textContent = r.preview; pre.classList.remove('hidden'); }
  };
  $('#dark', el).onchange = (e) => { document.body.classList.toggle('dark', e.target.checked); localStorage.setItem('kept-dark', e.target.checked ? '1' : ''); };
  $('#fns', el).onchange = (e) => setShowFns(e.target.checked);
}


// --------------------------------------------------
// First-time setup
// --------------------------------------------------

function onboarding() {
  const s = S.state.settings;
  let step = 0;
  const values = { name: s.name, email: s.email, monthly_income: s.monthly_income, savings_goal: s.savings_goal, savings_deadline: s.savings_deadline };
  const steps = [
    () => `<img src="icon.png" style="width:64px; height:64px; border-radius:18px; box-shadow:0 12px 30px rgba(16,185,129,.35)">
      <h2>Welcome to Kept</h2><p class="muted" style="margin:0 0 20px">Snap your receipts, connect your bank, and Kept tracks every dollar, checks every charge and builds your Spending Wrapped.</p>
      <label class="field">What should we call you?<input class="input" data-v="name" value="${esc(values.name)}" placeholder="Your first name"></label>`,
    () => `<div class="icon-badge" style="background:rgba(16,185,129,.12); color:#10B981; width:56px; height:56px">${ICON.piggy}</div>
      <h2>Set a savings goal</h2><p class="muted" style="margin:0 0 20px">Kept turns it into a daily budget, a weekly target and a savings score.</p>
      <div class="form-grid"><label class="field">Monthly income ($)<input class="input" type="number" data-v="monthly_income" value="${esc(values.monthly_income)}"></label>
      <label class="field">Savings goal ($)<input class="input" type="number" data-v="savings_goal" value="${esc(values.savings_goal)}"></label>
      <label class="field">By<input class="input" type="date" data-v="savings_deadline" value="${esc(values.savings_deadline)}"></label></div>`,
    () => `<div class="icon-badge" style="background:rgba(14,165,233,.12); color:#0EA5E9; width:56px; height:56px">${ICON.mail}</div>
      <h2>Where should we send your summaries?</h2><p class="muted" style="margin:0 0 20px">A weekly summary every Saturday, and your Wrapped at the end of the year.</p>
      <label class="field">Email<input class="input" data-v="email" value="${esc(values.email)}"></label>`,
  ];
  const draw = () => {
    $('#overlay').innerHTML = `<div class="modal-bg"><div class="modal">
      <div class="dots">${steps.map((_, i) => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div>
      <div style="margin-top:18px">${steps[step]()}</div>
      <div style="display:flex; gap:10px; margin-top:26px">${step ? '<button class="btn ghost" id="back">Back</button>' : ''}<div style="flex:1"></div>
        <button class="btn primary big" id="next">${step === steps.length - 1 ? 'Start using Kept' : 'Continue'}</button></div></div></div>`;
    const keep = () => $$('[data-v]').forEach((i) => values[i.dataset.v] = i.value.trim());
    const back = $('#back'); if (back) back.onclick = () => { keep(); step--; draw(); };
    $('#next').onclick = async () => {
      keep();
      if (step < steps.length - 1) { step++; draw(); return; }
      $('#next').disabled = true;
      try {
        await api('/api/settings', { ...values, setup_done: 'yes' });
      } catch (error) {
        $('#next').disabled = false;
        return toast('Couldn’t save your settings', error.message, 'error');
      }
      $('#overlay').innerHTML = '';
      await refreshState();
      show(S.page);
      toast(`You’re all set${values.name ? ', ' + values.name : ''}!`, 'Your dashboard is ready.');
    };
    const first = $('[data-v]'); if (first) first.focus();
  };
  draw();
}


// --------------------------------------------------
// Start
// --------------------------------------------------

function setShowFns(on) {
  document.body.classList.toggle('show-fns', on);
  localStorage.setItem('kept-fns', on ? '1' : '');
  $('#how-btn').classList.toggle('dark', on);
}

async function start() {
  if (localStorage.getItem('kept-dark')) document.body.classList.add('dark');
  try {
    S.state = await api('/api/state');
  } catch (error) {
    $('#content').innerHTML = errorCard(error);
    return;
  }
  setPreset('year');
  setShowFns(!!localStorage.getItem('kept-fns'));
  $('#how-btn').onclick = () => setShowFns(!document.body.classList.contains('show-fns'));
  $('#scan-btn').onclick = () => go('scan');
  const [page, query] = location.hash.replace('#/', '').split('?');
  await show(page || 'home', new URLSearchParams(query || ''));
  if (S.state.settings.setup_done !== 'yes') onboarding();
}

start();
