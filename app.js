'use strict';

/* ---------- Icons (inline SVG, no internet needed) ---------- */
const ICONS = {
  chart: '<path d="M4 20V11M10 20V5M16 20v-7M3 20h18"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  chevL: '<path d="M15 5l-7 7 7 7"/>',
  chevR: '<path d="M9 5l7 7-7 7"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  cartPlus: '<circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M3 4h2l2.4 11h11l2-8H6.4M13 7.5v5M10.5 10h5"/>',
  apple: '<path d="M12 7.5c-2.2-1.8-7-1.2-7 4 0 4.8 3.3 8.5 5 8.5.9 0 1.3-.5 2-.5s1.1.5 2 .5c1.7 0 5-3.7 5-8.5 0-5.2-4.8-5.8-7-4zM12 7.5c0-2 1-3.8 3-4.3"/>',
  fish: '<path d="M3 12c3.2-5 10-6 15 0-5 6-11.8 5-15 0zM18 12l3-3v6z"/><circle cx="7.5" cy="11" r=".6" fill="currentColor"/>',
  egg: '<path d="M12 3C8 3 5 10 5 14a7 7 0 0014 0c0-4-3-11-7-11z"/>',
  bread: '<path d="M5.5 11A3.8 3.8 0 014 4C6.5 2.5 17.5 2.5 20 4a3.8 3.8 0 01-1.5 7V20h-13z"/>',
  box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/>',
  snow: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/>',
  cup: '<path d="M5 8h11v6a5 5 0 01-5 5h-1a5 5 0 01-5-5zM16 10h1.5a2 2 0 010 4H16M8.5 3v2.5M12.5 3v2.5"/>',
  cookie: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="9" r=".9" fill="currentColor"/><circle cx="14.5" cy="10" r=".9" fill="currentColor"/><circle cx="10" cy="14.5" r=".9" fill="currentColor"/><circle cx="15" cy="15" r=".9" fill="currentColor"/>',
  spray: '<path d="M8 10h6v11H8zM9 10V7h4v3M13 6h3M17.5 4l2-1M17.5 6h2.5M17.5 8l2 1"/>',
  care: '<path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10zM12 10v5M9.5 12.5h5"/>',
  bowl: '<path d="M3 11h18a9 9 0 01-18 0zM8 7.5c0-1 1-1 1-2.5M12 7.5c0-1 1-1 1-2.5M16 7.5c0-1 1-1 1-2.5"/>',
  basket: '<path d="M3 10h18l-2 10H5zM7.5 10l4-6M16.5 10l-4-6"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.3"/>',
  dots: '<circle cx="6" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="18" cy="12" r="1.4" fill="currentColor"/>',
  receipt: '<path d="M6 3h12v18l-2-1.5L14 21l-2-1.5L10 21l-2-1.5L6 21z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
  pencil: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  trend: '<path d="M3 17l5-5 4 3 7-8"/><path d="M15 7h4v4"/>',
  cartCheck: '<circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M3 4h2l2.4 11h11l2-8H6.4M10.5 10l2 2 3.5-3.5"/>',
};
function icon(name) {
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
}
function fillIcons(root) {
  root.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
}

/* ---------- Store logos (real logo files from Wikimedia Commons, in icons/stores) ---------- */
// Stores in more than one country get a small flag to tell them apart.
// Flags are drawn on a 4 × 3 grid: three stripes, or a cross for Finland and Switzerland.
const stripes = (vertical, cols) => cols.map((c, i) => vertical
  ? '<rect x="' + (i * 4 / 3) + '" y="0" width="' + (4 / 3 + 0.01) + '" height="3" fill="' + c + '"/>'
  : '<rect x="0" y="' + i + '" width="4" height="1.01" fill="' + c + '"/>').join('');
const FLAG_ART = {
  nl: stripes(false, ['#AE1C28', '#fff', '#21468B']),
  de: stripes(false, ['#000', '#DD0000', '#FFCE00']),
  be: stripes(true, ['#000', '#FDDA24', '#EF3340']),
  at: stripes(false, ['#C8102E', '#fff', '#C8102E']),
  ch: '<rect width="4" height="3" fill="#DA291C"/><rect x="1.7" y="0.5" width="0.6" height="2" fill="#fff"/><rect x="1" y="1.2" width="2" height="0.6" fill="#fff"/>',
  lu: stripes(false, ['#EF3340', '#fff', '#00A3E0']),
  it: stripes(true, ['#009246', '#fff', '#CE2B37']),
  fi: '<rect width="4" height="3" fill="#fff"/><rect x="1.1" y="0" width="0.7" height="3" fill="#002F6C"/><rect x="0" y="1.15" width="4" height="0.7" fill="#002F6C"/>',
  fr: stripes(true, ['#0055A4', '#fff', '#EF4135']),
};
// The countries you can give your own stores, in the order they're offered.
const COUNTRIES = [
  ['nl', 'Netherlands'], ['de', 'Germany'], ['be', 'Belgium'], ['fr', 'France'], ['lu', 'Luxembourg'],
  ['at', 'Austria'], ['ch', 'Switzerland'], ['it', 'Italy'], ['fi', 'Finland'],
];
const flag = code => FLAG_ART[code] ? '<span class="flag"><svg viewBox="0 0 4 3" preserveAspectRatio="none">' + FLAG_ART[code] + '</svg></span>' : '';

// Your own stores (added in Choose store) live in your saved data, not in data.js, so only you see them.
// They come after the built-in stores and before "Other".
function allStores() {
  const builtIn = STORES.filter(s => s.id !== 'other');
  return builtIn.concat(state.stores || [], STORES.filter(s => s.id === 'other'));
}
const findStore = id => allStores().find(s => s.id === id);
// Dark text on light colours, white text on dark ones.
function textOn(hex) {
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) > 170 ? '#1d1d1b' : '#fff';
}
function logo(storeId, small) {
  const s = findStore(storeId);
  const cls = 'logo' + (small ? ' sm' : '');
  if (s && s.color) {
    const letter = Array.from(s.name.trim())[0] || '?';
    return '<span class="' + cls + ' letter" style="background:' + s.color + ';color:' + textOn(s.color) + '">' + esc(letter.toUpperCase()) + flag(s.country) + '</span>';
  }
  if (!s || !s.logo) {
    return '<span class="' + cls + ' other">' + icon('dots') + (small ? '' : '<span class="other-t">Other</span>') + '</span>';
  }
  return '<span class="' + cls + ' img"><img src="icons/stores/' + s.logo + '.svg" alt="" draggable="false">' + flag(s.flag) + '</span>';
}
const storeName = id => {
  const s = findStore(id);
  if (!s) return 'Other store';
  const c = s.country && COUNTRIES.find(x => x[0] === s.country);
  return c ? s.name + ' (' + c[1] + ')' : s.name;
};

/* ---------- Helpers ---------- */
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmtNum = v => String(Math.round(v * 1000) / 1000);
const eur = v => '€' + v.toFixed(2).replace('.', ',');
const eur0 = v => '€' + Math.round(v);
const parseNum = t => { const v = parseFloat(String(t).trim().replace(',', '.')); return isFinite(v) ? v : NaN; };
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Sentence case: only the first letter capital. Short words typed in capitals (D, AH, XL) stay.
function tidy(s) {
  s = String(s || '').trim().replace(/\s+/g, ' ');
  if (!s) return '';
  const allCaps = s === s.toUpperCase() && /[A-Z]/.test(s);
  return s.split(' ').map((w, i) => {
    const keep = !allCaps && w.length <= 3 && /[A-Z]/.test(w) && w === w.toUpperCase();
    let x = keep ? w : w.toLowerCase();
    if (i === 0) x = x.charAt(0).toUpperCase() + x.slice(1);
    return x;
  }).join(' ');
}
function amountLabel(c, s, u) {
  const size = s ? fmtNum(s) + ' ' + u : '';
  if (!size) return '×' + c;
  return c === 1 ? size : c + ' × ' + size;
}
function todayISO() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

/* ---------- Prices ---------- */
// The price typed at Got it is the price of ONE counted item (one bottle, one pack, one bag).
// A purchase stores the total (price × count) and that price of one.
const unitPriceOf = r => (r.unitPrice != null ? r.unitPrice : r.price / r.count);
// A purchase saved without a price has price null: it counts as €0 in totals and is left out of price comparisons.
const paidOf = r => r.price || 0;
const priceText = r => (r.price == null ? 'no price' : eur(r.price));
const unitKind = u => (!u || u === 'pcs' ? 'pc' : u);
// Price per 1 kg, 1 L or 1 piece. Without a size, one counted item is one piece.
function perUnit(unitPrice, size, unit) {
  if (size && unit) return { v: unitPrice / size, kind: unitKind(unit) };
  return { v: unitPrice, kind: 'pc' };
}
function perUnitText(p) {
  if (p.kind === 'pc') {
    if (p.v < 0.01) return eur(p.v * 100) + '/100 pcs';
    if (p.v < 0.1) return eur(p.v * 10) + '/10 pcs';
    return eur(p.v) + '/pc';
  }
  return eur(p.v) + '/' + p.kind;
}
const shortDate = d => { const p = d.split('-'); return parseInt(p[2], 10) + ' ' + MONTHS[parseInt(p[1], 10) - 1]; };
// Newest purchase first, only those with a price (they feed last price, cheapest store and trends).
function purchasesOf(itemId) {
  return state.log.filter(r => r.itemId === itemId && r.price != null).sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id));
}
// Estimate from the last price paid, at any store.
function estimate(itemId, c, s, u) {
  const last = purchasesOf(itemId)[0];
  if (!last) return null;
  const one = unitPriceOf(last);
  if (s && u && last.size && last.unit === u) return one / last.size * s * c;
  return one * c;
}
// Cheapest store among each store's latest price in the last 6 months (older prices are skewed by inflation).
function cheapestText(itemId) {
  const d = new Date(); d.setMonth(d.getMonth() - 6);
  const cutoff = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const recent = purchasesOf(itemId).filter(r => r.date >= cutoff);
  if (!recent.length) return '';
  const kind = perUnit(unitPriceOf(recent[0]), recent[0].size, recent[0].unit).kind;
  const byStore = new Map();
  recent.forEach(r => {
    const p = perUnit(unitPriceOf(r), r.size, r.unit);
    if (p.kind === kind && !byStore.has(r.store)) byStore.set(r.store, p);
  });
  if (byStore.size < 2) return '';
  const list = [...byStore.entries()].sort((a, b) => a[1].v - b[1].v);
  const [best, ...rest] = list;
  return 'Cheapest (6 months): <b>' + esc(storeName(best[0])) + ' ' + perUnitText(best[1]) + '</b> (' +
    rest.slice(0, 2).map(([st, p]) => esc(storeName(st)) + ' ' + perUnitText(p)).join(', ') + ')';
}

/* ---------- State (saved on the phone) ---------- */
const KEY = 'shopping-list-v1';
let state;

// A fresh install starts with the categories only. Products come from your Google Sheet (or you add them).
function emptyState() {
  return { version: 1, cats: CATEGORIES.map(c => ({ ...c })), items: [], stores: [], store: 'lidl-nl', log: [], nextId: 1, updatedAt: 0 };
}
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { state = normalize(JSON.parse(raw)); return; }
  } catch (e) { /* fall through */ }
  state = emptyState();
  writeLocal();
}
function writeLocal() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage full or blocked */ }
}
function save() {
  state.updatedAt = Date.now();
  writeLocal();
  schedulePush();
}

// Makes data coming back from the sheet (or an older version) safe to use.
function normalize(s) {
  const num = (v, d) => { const n = parseFloat(v); return isFinite(n) ? n : d; };
  const bool = v => v === true || v === 'TRUE' || v === 'true' || v === 1;
  const out = emptyState();
  if (Array.isArray(s.cats) && s.cats.length) {
    out.cats = s.cats.filter(c => c && c.id).map(c => ({ id: String(c.id), name: String(c.name || c.id), icon: String(c.icon || 'tag'), col: String(c.col || 's0') }));
    if (!out.cats.some(c => c.id === 'other')) out.cats.push({ id: 'other', name: 'Other', icon: 'basket', col: 's0' });
  }
  out.items = (s.items || []).filter(i => i && i.name).map(i => ({
    id: num(i.id, 0), name: String(i.name), cat: String(i.cat || 'other'), k: num(i.k, 0), listed: bool(i.listed),
    c: Math.max(1, Math.round(num(i.c, 1))), s: (i.s === '' || i.s == null) ? null : num(i.s, null), u: i.s === '' || i.s == null ? '' : String(i.u || ''),
  }));
  out.log = (s.log || []).filter(r => r && r.date).map(r => ({
    id: num(r.id, 0), date: String(r.date).slice(0, 10), store: String(r.store || 'other'), itemId: num(r.itemId, 0),
    name: String(r.name || ''), cat: String(r.cat || 'other'), count: Math.max(1, Math.round(num(r.count, 1))),
    size: (r.size === '' || r.size == null) ? null : num(r.size, null), unit: String(r.unit || ''), price: (r.price === '' || r.price == null) ? null : num(r.price, 0),
    unitPrice: (r.unitPrice === '' || r.unitPrice == null) ? null : num(r.unitPrice, null),
  }));
  const colorOk = c => /^#[0-9a-f]{6}$/i.test(String(c || ''));
  out.stores = (s.stores || []).filter(x => x && x.id && x.name && colorOk(x.color)).map(x => ({
    id: String(x.id), name: String(x.name).slice(0, 30), country: COUNTRIES.some(c => c[0] === x.country) ? String(x.country) : '', color: String(x.color).toLowerCase(),
  }));
  out.store = (STORES.some(x => x.id === s.store) || out.stores.some(x => x.id === s.store)) ? s.store : 'lidl-nl';
  const maxId = Math.max(0, ...out.items.map(i => i.id), ...out.stores.map(x => parseInt(x.id.replace(/^my-/, ''), 10) || 0), ...out.log.map(r => r.id), ...out.cats.map(c => parseInt(String(c.id).replace(/^c/, ''), 10) || 0));
  out.nextId = Math.max(num(s.nextId, 1), maxId + 1);
  out.updatedAt = num(s.updatedAt, 0);
  return out;
}

/* ---------- Google Sheet sync ---------- */
// The sheet link is a private Apps Script address. It is kept only on this phone, never in the public code.
const SHEET_KEY = 'shopping-list-sheet-url';
let sheetUrl = localStorage.getItem(SHEET_KEY) || '';
let syncStatus = sheetUrl ? 'idle' : 'off';
let pushTimer = null;

function schedulePush() {
  if (!sheetUrl) return;
  syncStatus = 'pending';
  updateSyncLabel();
  clearTimeout(pushTimer);
  pushTimer = setTimeout(pushNow, 1200);
}
async function pushNow() {
  if (!sheetUrl) return;
  if (!navigator.onLine) { syncStatus = 'pending'; updateSyncLabel(); return; }
  try {
    // A plain-text body keeps this a "simple" request, which Apps Script accepts from any site.
    const res = await fetch(sheetUrl, { method: 'POST', body: JSON.stringify({ action: 'save', state }) });
    const j = await res.json();
    if (!j.ok) throw new Error(j.error || 'save failed');
    syncStatus = 'ok';
  } catch (e) {
    syncStatus = 'error';
  }
  updateSyncLabel();
}
async function pullFrom(url) {
  const res = await fetch(url + (url.includes('?') ? '&' : '?') + 'action=load');
  const j = await res.json();
  if (!j.ok) throw new Error(j.error || 'load failed');
  const remote = normalize(j.state || {});
  // A sheet whose script predates "your own stores" sends none back: keep the phone's stores then.
  if (!Array.isArray((j.state || {}).stores)) { remote.stores = null; remote.store = String((j.state || {}).store || remote.store); }
  return remote;
}
// Decide which copy wins: an empty phone always takes the sheet; otherwise the newer one wins.
function adoptOrPush(remote) {
  if (remote.stores === null) {
    remote.stores = state.stores;
    if (!remote.stores.some(x => x.id === remote.store) && !STORES.some(x => x.id === remote.store)) remote.store = 'lidl-nl';
  }
  const localEmpty = !state.items.length && !state.log.length;
  const remoteEmpty = !remote.items.length && !remote.log.length;
  if (localEmpty && !remoteEmpty) { state = remote; writeLocal(); refreshViews(); return; }
  if (remoteEmpty && !localEmpty) { pushNow(); return; }
  if (remote.updatedAt > state.updatedAt) { state = remote; writeLocal(); refreshViews(); }
  else if (state.updatedAt > remote.updatedAt) pushNow();
}
async function syncNow() {
  if (!sheetUrl || !navigator.onLine) return;
  try {
    const remote = await pullFrom(sheetUrl);
    if (syncStatus !== 'pending') { adoptOrPush(remote); }
    else pushNow();
    if (syncStatus !== 'error') syncStatus = 'ok';
  } catch (e) {
    syncStatus = 'error';
  }
  updateSyncLabel();
}
function syncText() {
  if (syncStatus === 'off') return 'Not connected. Your list is only saved on this phone.';
  if (syncStatus === 'pending') return 'Saving to your Google Sheet…';
  if (syncStatus === 'error') return 'Couldn\'t reach your Google Sheet. It will try again.';
  return 'Saved to your Google Sheet.';
}
function updateSyncLabel() {
  const el = $('sync-status');
  if (el) el.textContent = syncText();
}
function refreshViews() {
  render();
  if (!$('history-view').hidden) renderHistory();
}

function sheetPopup() {
  const ov = openPopup(
    '<div class="pop-title">Google Sheet</div>' +
    '<div class="pop-text" style="text-align:left;margin-bottom:6px;">Paste the web app link from your sheet\'s Apps Script. It starts with https://script.google.com/</div>' +
    '<input class="field url" placeholder="https://script.google.com/macros/s/…/exec" autocomplete="off" autocapitalize="off" spellcheck="false">' +
    '<div class="perr"></div>' +
    '<div class="btns"><button class="btn cancel">Cancel</button><button class="btn primary ok">Connect</button></div>' +
    (sheetUrl ? '<button class="btn" style="width:100%;margin-top:8px;color:var(--red);" id="sheet-off">Disconnect</button>' : ''));
  const url = ov.querySelector('.url'), err = ov.querySelector('.perr'), ok = ov.querySelector('.ok');
  url.value = sheetUrl;
  setTimeout(() => url.focus(), 50);
  url.oninput = () => { err.textContent = ''; };
  ov.querySelector('.cancel').onclick = closeTop;
  ok.onclick = async () => {
    const u = url.value.trim();
    if (!/^https:\/\/script\.google(usercontent)?\.com\//.test(u)) { err.textContent = 'That doesn\'t look like an Apps Script link.'; return; }
    ok.textContent = 'Connecting…';
    ok.disabled = true;
    try {
      const remote = await pullFrom(u);
      sheetUrl = u;
      localStorage.setItem(SHEET_KEY, u);
      syncStatus = 'ok';
      closeTop();
      adoptOrPush(remote);
      updateSyncLabel();
    } catch (e) {
      err.textContent = 'Couldn\'t reach the sheet. Check the link and that the script is deployed for "Anyone".';
      ok.textContent = 'Connect';
      ok.disabled = false;
    }
  };
  const off = ov.querySelector('#sheet-off');
  if (off) off.onclick = () => {
    sheetUrl = '';
    localStorage.removeItem(SHEET_KEY);
    syncStatus = 'off';
    closeTop();
    refreshViews();
  };
}

const catById = id => state.cats.find(c => c.id === id) || state.cats[state.cats.length - 1];
const itemById = id => state.items.find(i => i.id === id);
const byPopularity = (a, b) => (b.k - a.k) || a.name.localeCompare(b.name);
const nameTaken = (name, except) => state.items.some(i => i !== except && i.name.toLowerCase() === name.toLowerCase());

/* ---------- Main view ---------- */
let view = 'buy';
let query = '';
const fading = new Set();

function render() {
  $('tab-buy').classList.toggle('on', view === 'buy');
  $('tab-all').classList.toggle('on', view === 'all');
  $('bottom-bar').hidden = view !== 'all';
  $('search-clear').classList.toggle('show', !!query);
  const listed = state.items.filter(i => i.listed);
  const need = listed.length;
  let total = 0, noPrice = 0;
  listed.forEach(i => { const e = estimate(i.id, i.c, i.s, i.u); if (e == null) noPrice++; else total += e; });
  $('count').textContent = !need ? 'Nothing to buy' : need + (need === 1 ? ' item' : ' items') + ' to buy' +
    (noPrice < need ? ' · ≈ ' + eur(total) : '') + (noPrice ? ' · ' + noPrice + ' without price' : '');
  const L = $('list');
  L.innerHTML = '';
  if (view === 'buy') renderBuy(L); else renderAll(L);
}

function renderBuy(L) {
  let any = false;
  state.cats.forEach(cat => {
    const rows = state.items.filter(i => i.cat === cat.id && (i.listed || fading.has(i.id))).sort(byPopularity);
    if (!rows.length) return;
    any = true;
    const h = document.createElement('div');
    h.className = 'sec';
    h.innerHTML = icon(cat.icon) + esc(cat.name);
    L.appendChild(h);
    rows.forEach(it => L.appendChild(buyRow(it)));
  });
  if (!any) {
    L.innerHTML = '<div class="empty">' + icon('cartCheck') + '<div class="big">All done</div><div>Add products from the All tab.</div></div>';
  }
}

function buyRow(it) {
  const done = !it.listed;
  const r = document.createElement('div');
  r.className = 'row' + (done ? ' done' : '');
  r.innerHTML = '<button class="ck" role="checkbox" aria-checked="' + done + '" aria-label="Got ' + esc(it.name) + '">' + (done ? icon('check') : '') + '</button>' +
    '<span class="nm">' + esc(it.name) + '</span>' +
    (done ? '' : (e => e == null ? '<span class="est none">no price</span>' : '<span class="est">≈ ' + eur(e) + '</span>')(estimate(it.id, it.c, it.s, it.u))) +
    '<button class="amt" aria-label="Change amount">' + amountLabel(it.c, it.s, it.u) + '</button>';
  r.querySelector('.ck').onclick = () => { if (it.listed) gotPopup(it); };
  r.querySelector('.amt').onclick = () => { if (it.listed) needPopup(it, false); };
  const w = document.createElement('div');
  w.className = 'sw';
  if (!done) {
    w.innerHTML = '<div class="sw-bg del">' + icon('trash') + 'Remove</div>';
    attachSwipe(r, { rightBg: w.querySelector('.del'), onRight: () => removePopup(it) });
  }
  w.appendChild(r);
  return w;
}

// Horizontal swipe on a row. Leave out onLeft or onRight to block that direction.
function attachSwipe(fg, { leftBg, rightBg, onLeft, onRight, onTap }) {
  let x0 = null, y0 = 0, dx = 0, moved = false;
  const reset = () => {
    fg.style.transition = 'transform .2s';
    fg.style.transform = 'translateX(0)';
    setTimeout(() => { [leftBg, rightBg].forEach(bg => { if (bg) bg.style.opacity = 0; }); }, 200);
  };
  fg.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; dx = 0; moved = false; fg.style.transition = 'none'; });
  fg.addEventListener('pointermove', e => {
    if (x0 === null) return;
    dx = e.clientX - x0;
    if (!moved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - y0)) {
      moved = true;
      try { fg.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
    }
    if (!moved) return;
    if (dx > 0 && !onRight) dx = 0;
    if (dx < 0 && !onLeft) dx = 0;
    fg.style.transform = 'translateX(' + dx + 'px)';
    if (rightBg) rightBg.style.opacity = dx > 0 ? 1 : 0;
    if (leftBg) leftBg.style.opacity = dx < 0 ? 1 : 0;
  });
  fg.addEventListener('pointerup', () => {
    if (x0 === null) return;
    const W = fg.offsetWidth;
    x0 = null;
    reset();
    if (!moved) { if (onTap) onTap(); return; }
    if (dx < -W * 0.4 && onLeft) onLeft();
    else if (dx > W * 0.4 && onRight) onRight();
  });
  fg.addEventListener('pointercancel', () => { x0 = null; reset(); });
  // A swipe that started on a button must not also press that button.
  fg.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
}

function matchesQuery(it) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return it.name.toLowerCase().includes(q) || catById(it.cat).name.toLowerCase().includes(q);
}

function renderAll(L) {
  if (!state.items.length && !query.trim()) {
    L.innerHTML = '<div class="empty"><div class="big">No products yet</div><div>Connect your Google Sheet to load your list, or type a product below.</div>' +
      '<button class="btn primary" id="connect-empty" style="max-width:220px;margin:16px auto 0;display:block;">Connect Google Sheet</button></div>';
    $('connect-empty').onclick = sheetPopup;
    return;
  }
  const rows = state.items.filter(matchesQuery).sort(byPopularity);
  rows.forEach(it => L.appendChild(allRow(it)));
  if (query.trim() && !rows.length) {
    const m = document.createElement('div');
    m.className = 'empty';
    m.textContent = 'No products match. Tap + to add "' + tidy(query) + '".';
    L.appendChild(m);
  }
}

function allRow(it) {
  const w = document.createElement('div');
  w.className = 'sw';
  if (it.listed) {
    // Already on the To buy list: greyed out and locked.
    w.innerHTML = '<div class="fg listed" aria-label="' + esc(it.name) + ', on your To buy list"><span class="nm">' + esc(it.name) + '</span><span class="amt">' + amountLabel(it.c, it.s, it.u) + '</span></div>';
    addTrendButton(w.querySelector('.fg'), it);
    return w;
  }
  w.innerHTML = '<div class="sw-bg del">' + icon('trash') + 'Delete</div>' +
    '<div class="sw-bg need">Need it' + icon('cartPlus') + '</div>' +
    '<div class="fg" tabindex="0" aria-label="' + esc(it.name) + '. Swipe left to add to list, swipe right to delete, double tap to rename"><span class="nm">' + esc(it.name) + '</span></div>';
  const fg = w.querySelector('.fg'), bgDel = w.querySelector('.del'), bgNeed = w.querySelector('.need');
  addTrendButton(fg, it);
  let lastTap = 0;
  attachSwipe(fg, {
    leftBg: bgNeed, rightBg: bgDel,
    onLeft: () => needPopup(it, false),
    onRight: () => deletePopup(it),
    onTap: () => {
      const now = Date.now();
      if (now - lastTap < 350) { lastTap = 0; renamePopup(it); } else lastTap = now;
    },
  });
  fg.addEventListener('keydown', e => {
    if (e.key === 'Enter') needPopup(it, false);
    if (e.key === 'Delete') deletePopup(it);
    if (e.key === 'F2') renamePopup(it);
  });
  return w;
}

/* ---------- Pop-ups ---------- */
let popupStack = [];
function openPopup(html, onClose) {
  const ov = document.createElement('div');
  ov.className = 'ov';
  ov.innerHTML = '<div class="pop" role="dialog">' + html + '</div>';
  // Ignore taps on the dimmed background right after opening, so a quick double tap doesn't close it again.
  const openedAt = Date.now();
  ov.addEventListener('click', e => { if (e.target === ov && Date.now() - openedAt > 450) closeTop(); });
  $('overlay-root').appendChild(ov);
  popupStack.push({ ov, onClose });
  return ov;
}
function closeTop() {
  const p = popupStack.pop();
  if (p) { p.ov.remove(); if (p.onClose) p.onClose(); }
}
function closeAll() { while (popupStack.length) closeTop(); }

// Need it: set the amount. Used for unticked products, new products, and changing a listed amount.
function needPopup(it, isNew) {
  const o = { c: it.c || 1, s: it.s, u: it.u };
  let catRow = '';
  if (isNew) {
    const opts = state.cats.map(c => '<option value="' + c.id + '"' + (c.id === 'other' ? ' selected' : '') + '>' + esc(c.name) + '</option>').join('') +
      '<option value="__new">+ New category</option>';
    catRow = '<div class="lb">Category</div><select class="field cat">' + opts + '</select>' +
      '<div class="newcat" hidden style="margin-top:8px;"><input class="field nc" placeholder="Bakery" autocomplete="off"><div class="hint nchint"></div></div>';
  }
  const last = isNew ? null : purchasesOf(it.id)[0];
  const ov = openPopup(
    '<div class="pop-title">Need ' + esc(it.name) + '</div>' + catRow +
    '<div class="lb">How many</div><div class="stepper"><button class="rb mi" aria-label="Fewer">−</button><input class="field center cn" inputmode="numeric"><button class="rb pl" aria-label="More">+</button></div>' +
    '<div class="lb">Size of each (optional)</div><div class="stepper"><input class="field center sz" inputmode="decimal" placeholder="—"><div class="seg"><button>kg</button><button>L</button><button>pcs</button></div></div>' +
    (isNew ? '' : '<div class="info"></div>') +
    '<div class="perr"></div><div class="btns"><button class="btn cancel">Cancel</button><button class="btn primary ok">Need it</button></div>');
  const q = s => ov.querySelector(s);
  const cn = q('.cn'), sz = q('.sz'), err = q('.perr'), info = q('.info'), segs = ov.querySelectorAll('.seg button');
  const cheapest = isNew ? '' : cheapestText(it.id);
  const sync = () => {
    cn.value = o.c;
    if (document.activeElement !== sz) sz.value = o.s ? fmtNum(o.s) : '';
    segs.forEach(b => b.classList.toggle('on', !!o.s && b.textContent === o.u));
    if (!info) return;
    if (!last) { info.innerHTML = 'No price yet. You\'ll enter one at Got it.'; return; }
    const e = estimate(it.id, o.c, o.s, o.u);
    info.innerHTML = 'Last paid <b>' + perUnitText(perUnit(unitPriceOf(last), last.size, last.unit)) + '</b> · ' + esc(storeName(last.store)) + ' · ' + shortDate(last.date) +
      (cheapest ? '<br>' + cheapest : '') + '<br>Estimate for this amount: <b>≈ ' + eur(e) + '</b>';
  };
  q('.mi').onclick = () => { o.c = Math.max(1, o.c - 1); sync(); };
  q('.pl').onclick = () => { o.c++; sync(); };
  cn.onchange = () => { const v = parseInt(cn.value, 10); if (v >= 1) o.c = v; sync(); };
  sz.oninput = () => { err.textContent = ''; const v = parseNum(sz.value); if (v > 0 && o.u) { o.s = v; sync(); } };
  sz.onchange = () => {
    const t = sz.value.trim();
    if (!t) { o.s = null; o.u = ''; sync(); return; }
    const v = parseNum(t);
    if (v > 0) { o.s = v; if (!o.u) err.textContent = 'Pick a unit'; }
    sync();
  };
  segs.forEach(b => b.onclick = () => {
    if (!o.s) { err.textContent = 'Enter a size first'; sz.focus(); return; }
    o.u = b.textContent; err.textContent = ''; sync();
  });
  if (isNew) {
    const cat = q('.cat'), nc = q('.nc');
    cat.onchange = () => { err.textContent = ''; q('.newcat').hidden = cat.value !== '__new'; if (cat.value === '__new') nc.focus(); };
    nc.oninput = () => {
      err.textContent = '';
      const t = tidy(nc.value);
      q('.nchint').textContent = t && t !== nc.value.trim() ? 'Will be saved as "' + t + '"' : '';
    };
  }
  q('.cancel').onclick = closeTop;
  q('.ok').onclick = () => {
    sz.onchange();
    if (o.s && !o.u) { err.textContent = 'Pick a unit'; return; }
    let cur = it;
    if (isNew) {
      let catId = q('.cat').value;
      if (catId === '__new') {
        const t = tidy(q('.nc').value);
        if (!t) { err.textContent = 'Name the new category'; q('.nc').focus(); return; }
        if (state.cats.some(c => c.name.toLowerCase() === t.toLowerCase())) { err.textContent = 'That category already exists'; return; }
        catId = 'c' + state.nextId++;
        state.cats.splice(state.cats.length - 1, 0, { id: catId, name: t, icon: 'tag', col: 's0' });
      }
      it.id = state.nextId++;
      it.cat = catId;
      it.k = 0;
      state.items.push(it);
      query = '';
      $('search').value = '';
    } else {
      cur = itemById(it.id); // a sync may have replaced the item objects meanwhile
      if (!cur) { closeTop(); render(); return; }
    }
    if (!cur.listed) cur.k = (cur.k || 0) + 1;
    cur.c = o.c; cur.s = o.s; cur.u = o.u; cur.listed = true;
    save();
    closeTop();
    render();
  };
  sync();
}

// Asked when Got it or Save is tapped with the price left empty.
function noPricePopup(name, onSave, onBack) {
  const ov = openPopup('<div class="pop-title">No price entered</div><div class="pop-text">Save ' + esc(name) + ' without a price? You can add it later in History.</div>' +
    '<div class="btns"><button class="btn cancel">Add price</button><button class="btn primary ok">Save anyway</button></div>');
  ov.querySelector('.cancel').onclick = () => { closeTop(); if (onBack) onBack(); };
  ov.querySelector('.ok').onclick = () => { closeTop(); onSave(); };
}

// Got it: at the store. Confirm quantity and size, enter the price of one item, pick the store.
function gotPopup(it) {
  const o = { c: it.c || 1, s: it.s };
  const last = purchasesOf(it.id)[0];
  const sizeRow = it.s ? '<div class="lb">Size of each</div><div class="stepper"><input class="field center sz" inputmode="decimal" style="width:96px;flex:none;"><span class="unit-fixed">' + esc(it.u) + '</span></div>' : '';
  const ov = openPopup(
    '<div class="pop-head"><button class="store-tile" aria-label="Change store"></button><div class="pop-title">Got ' + esc(it.name) + '</div></div>' +
    '<div class="lb">Quantity</div><div class="stepper"><button class="rb mi" aria-label="Fewer">−</button><input class="field center cn" inputmode="numeric"><button class="rb pl" aria-label="More">+</button></div>' +
    sizeRow +
    '<div class="lb">Price of one</div><div class="stepper"><span style="font-size:18px;font-weight:600;">€</span><input class="field pr" inputmode="decimal" placeholder="0,00" style="flex:1;font-size:18px;"></div>' +
    '<div class="info"></div>' +
    '<div class="perr"></div><div class="btns"><button class="btn cancel">Cancel</button><button class="btn primary ok">Got it</button></div>');
  const q = s => ov.querySelector(s);
  const cn = q('.cn'), sz = q('.sz'), pr = q('.pr'), err = q('.perr'), info = q('.info'), tile = q('.store-tile');
  const drawTile = () => { tile.innerHTML = logo(state.store); tile.setAttribute('aria-label', 'Store: ' + storeName(state.store) + '. Tap to change'); };
  tile.onclick = () => storePopup(ov.querySelector('.pop').offsetHeight, drawTile);
  const lastPU = last ? perUnit(unitPriceOf(last), last.size, last.unit) : null;
  const showInfo = () => {
    const one = parseNum(pr.value);
    let h = '';
    if (one >= 0 && pr.value.trim()) h += 'Total <b>' + eur(Math.round(one * o.c * 100) / 100) + '</b>';
    if (lastPU) {
      h += (h ? '<br>' : '') + 'Last time ' + perUnitText(lastPU) + ' · ' + esc(storeName(last.store)) + ' · ' + shortDate(last.date);
      if (one > 0) {
        const now = perUnit(one, o.s, it.u);
        if (now.kind === lastPU.kind && lastPU.v > 0) {
          const pct = Math.round((now.v / lastPU.v - 1) * 100);
          h += pct === 0 ? ' · <b>same price</b>' : ' · now <b class="' + (pct > 0 ? 'up' : 'down') + '">' + (pct > 0 ? '+' : '−') + Math.abs(pct) + '%</b>';
        }
      }
    }
    info.innerHTML = h;
    info.hidden = !h;
  };
  const sync = () => { cn.value = o.c; if (sz && document.activeElement !== sz) sz.value = o.s ? fmtNum(o.s) : ''; showInfo(); };
  q('.mi').onclick = () => { o.c = Math.max(1, o.c - 1); sync(); };
  q('.pl').onclick = () => { o.c++; sync(); };
  cn.onchange = () => { const v = parseInt(cn.value, 10); if (v >= 1) o.c = v; sync(); };
  if (sz) {
    sz.oninput = () => { const v = parseNum(sz.value); if (v > 0) { o.s = v; showInfo(); } };
    sz.onchange = () => { const v = parseNum(sz.value); if (v > 0) o.s = v; sync(); };
  }
  pr.oninput = () => { err.textContent = ''; showInfo(); };
  q('.cancel').onclick = closeTop;
  const gotIt = one => {
    if (sz) sz.onchange();
    const cur = itemById(it.id);
    if (!cur) { closeTop(); render(); return; }
    const before = snapshot();
    const unitPrice = one == null ? null : Math.round(one * 100) / 100;
    state.log.push({
      id: state.nextId++, date: todayISO(), store: state.store, itemId: cur.id, name: cur.name, cat: cur.cat,
      count: o.c, size: o.s || null, unit: o.s ? cur.u : '', price: unitPrice == null ? null : Math.round(unitPrice * o.c * 100) / 100, unitPrice,
    });
    cur.c = o.c; cur.s = o.s; cur.listed = false;
    save();
    closeTop();
    fading.add(cur.id);
    render();
    setTimeout(() => { fading.delete(cur.id); render(); }, 800);
    showUndo('Got ' + cur.name, before);
  };
  q('.ok').onclick = () => {
    const t = pr.value.trim();
    if (!t) { noPricePopup(it.name, () => gotIt(null), () => pr.focus()); return; }
    const one = parseNum(t);
    if (!(one >= 0)) { err.textContent = 'Enter the price of one'; pr.focus(); return; }
    gotIt(one);
  };
  drawTile();
  sync();
  setTimeout(() => pr.focus(), 50);
}

// With `selected`, it picks a store for one purchase and leaves the remembered store alone.
function storePopup(minHeight, onPick, selected) {
  const current = selected === undefined ? state.store : selected;
  const ov = openPopup('<div class="pop-title">Choose store</div><div class="store-grid"></div><div class="btns"><button class="btn cancel">Cancel</button></div>');
  ov.querySelector('.pop').style.minHeight = minHeight + 'px';
  ov.querySelector('.pop').style.display = 'flex';
  ov.querySelector('.pop').style.flexDirection = 'column';
  ov.querySelector('.store-grid').style.flex = '1';
  ov.querySelector('.store-grid').style.alignContent = 'center';
  const g = ov.querySelector('.store-grid');
  const pick = id => {
    if (selected === undefined) { state.store = id; save(); closeTop(); onPick(); }
    else { closeTop(); onPick(id); }
  };
  allStores().forEach(s => {
    const b = document.createElement('button');
    b.className = s.id === current ? 'on' : '';
    b.title = storeName(s.id);
    b.setAttribute('aria-label', storeName(s.id));
    b.innerHTML = logo(s.id);
    b.onclick = () => pick(s.id);
    g.appendChild(b);
  });
  const add = document.createElement('button');
  add.setAttribute('aria-label', 'Add a store');
  add.innerHTML = '<span class="logo add">' + icon('plus') + '<span class="other-t">Add</span></span>';
  add.onclick = () => addStorePopup(pick);
  g.appendChild(add);
  ov.querySelector('.cancel').onclick = closeTop;
}

// Add one of your own stores: a name, a country and a colour. Its logo is the first letter of the name.
const STORE_COLORS = ['#e53935', '#f4511e', '#fb8c00', '#fdd835', '#7cb342', '#2e7d32', '#00897b', '#039be5',
  '#1e3a8a', '#5e35b1', '#d81b60', '#6d4c41', '#546e7a', '#1d1d1b'];
function addStorePopup(onAdded) {
  const o = { country: 'nl', color: STORE_COLORS[7] };
  const ov = openPopup(
    '<div class="pop-head"><span class="add-preview"></span><div class="pop-title">Add a store</div></div>' +
    '<div class="lb">Name</div><input class="field nm" placeholder="Carrefour" maxlength="30" autocomplete="off" autocapitalize="words">' +
    '<div class="lb">Country</div><div class="country-grid">' +
      COUNTRIES.map(([c, n]) => '<button class="country" data-c="' + c + '">' + flag(c) + '<span>' + n + '</span></button>').join('') + '</div>' +
    '<div class="lb">Logo colour</div><div class="color-grid">' +
      STORE_COLORS.map(c => '<button class="colsw" data-col="' + c + '" style="background:' + c + '" aria-label="Colour ' + c + '"></button>').join('') +
      '<label class="colsw custom" aria-label="Pick any colour"><input type="color" value="#039be5">' + icon('plus') + '</label></div>' +
    '<div class="hint">Only you see stores you add.</div>' +
    '<div class="perr"></div><div class="btns"><button class="btn cancel">Cancel</button><button class="btn primary ok">Add</button></div>');
  const q = s => ov.querySelector(s);
  const nm = q('.nm'), err = q('.perr'), prev = q('.add-preview'), custom = q('.custom'), picker = q('input[type="color"]');
  const draw = () => {
    const letter = Array.from(nm.value.trim())[0] || '?';
    prev.innerHTML = '<span class="logo letter" style="background:' + o.color + ';color:' + textOn(o.color) + '">' + esc(letter.toUpperCase()) + flag(o.country) + '</span>';
    ov.querySelectorAll('.country').forEach(b => b.classList.toggle('on', b.dataset.c === o.country));
    let preset = false;
    ov.querySelectorAll('.colsw[data-col]').forEach(b => { const on = b.dataset.col === o.color; b.classList.toggle('on', on); preset = preset || on; });
    custom.classList.toggle('on', !preset);
    if (!preset) { custom.style.background = o.color; custom.style.color = textOn(o.color); }
  };
  ov.querySelectorAll('.country').forEach(b => { b.onclick = () => { o.country = b.dataset.c; err.textContent = ''; draw(); }; });
  ov.querySelectorAll('.colsw[data-col]').forEach(b => { b.onclick = () => { o.color = b.dataset.col; draw(); }; });
  picker.oninput = () => { o.color = picker.value.toLowerCase(); draw(); };
  nm.oninput = () => { err.textContent = ''; draw(); };
  q('.cancel').onclick = closeTop;
  q('.ok').onclick = () => {
    const name = nm.value.trim().replace(/\s+/g, ' ');
    if (!name) { err.textContent = 'Give the store a name.'; nm.focus(); return; }
    const same = allStores().find(s => s.name.toLowerCase() === name.toLowerCase() && (s.country || s.flag || '') === o.country);
    if (same) { err.textContent = 'You already have ' + storeName(same.id) + '.'; return; }
    const s = { id: 'my-' + state.nextId++, name, country: o.country, color: o.color };
    state.stores.push(s);
    save();
    closeTop();
    onAdded(s.id);
  };
  draw();
  setTimeout(() => nm.focus(), 50);
}

function deletePopup(it) {
  const ov = openPopup('<div class="pop-title">Delete ' + esc(it.name) + '?</div><div class="pop-text">It\'s removed from your list. Past purchases stay in History.</div><div class="btns"><button class="btn cancel">Cancel</button><button class="btn danger ok">Delete</button></div>');
  ov.querySelector('.cancel').onclick = closeTop;
  ov.querySelector('.ok').onclick = () => {
    const before = snapshot();
    state.items = state.items.filter(i => i.id !== it.id);
    save(); closeTop(); render();
    showUndo('Deleted ' + it.name, before);
  };
}

// Takes an item off the To buy list without buying it. Undoes the popularity point it got when it was added.
function removePopup(it) {
  const ov = openPopup('<div class="pop-title">Remove ' + esc(it.name) + '?</div><div class="pop-text">It goes off your To buy list but stays in All.</div><div class="btns"><button class="btn cancel">Cancel</button><button class="btn danger ok">Remove</button></div>');
  ov.querySelector('.cancel').onclick = closeTop;
  ov.querySelector('.ok').onclick = () => {
    const cur = itemById(it.id); // a sync may have replaced the item objects meanwhile
    if (cur && cur.listed) {
      const before = snapshot();
      cur.listed = false;
      cur.k = Math.max(0, (cur.k || 0) - 1);
      save();
      showUndo('Removed ' + cur.name, before);
    }
    closeTop(); render();
  };
}

/* ---------- Undo ---------- */
// After Got it, Remove or Delete, an Undo bar shows for 5 seconds and puts everything back as it was.
let undoTimer = null;
const snapshot = () => JSON.stringify(state);
function showUndo(text, before) {
  const t = $('toast');
  t.querySelector('.tt').textContent = text;
  t.hidden = false;
  t.classList.toggle('above-bar', view === 'all' && $('history-view').hidden);
  clearTimeout(undoTimer);
  t.querySelector('button').onclick = () => {
    clearTimeout(undoTimer);
    t.hidden = true;
    state = normalize(JSON.parse(before));
    fading.clear();
    save();
    refreshViews();
  };
  undoTimer = setTimeout(() => { t.hidden = true; }, 5000);
}

/* ---------- Price trend ---------- */
// Small chart button at the end of an All row, for items bought at least once. Read-only, so it also works on greyed items.
function addTrendButton(fg, it) {
  if (!state.log.some(r => r.itemId === it.id)) return;
  const b = document.createElement('button');
  b.className = 'trend-btn';
  b.setAttribute('aria-label', 'Price trend for ' + it.name);
  b.innerHTML = icon('trend');
  // Keep the row's swipe and double-tap from seeing taps on this button.
  ['pointerdown', 'pointerup', 'pointermove'].forEach(t => b.addEventListener(t, e => e.stopPropagation()));
  b.onclick = e => { e.stopPropagation(); trendPopup(it); };
  fg.appendChild(b);
}

// Price per 1 kg / 1 L / 1 pc for every purchase, oldest to newest. Tap a dot to see the shop and price.
function trendPopup(it) {
  const all = purchasesOf(it.id).reverse();
  if (!all.length) return;
  const pts = all.map(r => ({ r, p: perUnit(unitPriceOf(r), r.size, r.unit) }));
  const kind = pts[pts.length - 1].p.kind;
  const use = pts.filter(x => x.p.kind === kind);
  let scale = 1;
  if (kind === 'pc') { const lv = use[use.length - 1].p.v; scale = lv < 0.01 ? 100 : lv < 0.1 ? 10 : 1; }
  const per = kind === 'kg' ? 'kg' : kind === 'L' ? 'litre' : scale === 1 ? 'piece' : scale + ' pieces';
  const vals = use.map(x => x.p.v * scale);
  const days = use.map(x => Date.parse(x.r.date));
  const W = 260, H = 150, pl = 38, pr = 12, pt = 12, pb = 24;
  let mn = Math.min(...vals), mx = Math.max(...vals);
  const pad = (mx - mn) * 0.15 || mx * 0.15 || 1;
  mn = Math.max(0, mn - pad); mx += pad;
  const t0 = days[0], t1 = days[days.length - 1];
  const X = i => (t1 === t0 ? (pl + W - pr) / 2 : pl + (days[i] - t0) / (t1 - t0) * (W - pl - pr));
  const Y = v => pt + (1 - (v - mn) / (mx - mn)) * (H - pt - pb);
  const num = v => v.toFixed(2).replace('.', ',');
  let svg = '<svg class="trend-chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Price per ' + per + ' over time">';
  [mn, (mn + mx) / 2, mx].forEach(v => {
    svg += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="var(--line)" stroke-width="1"/>' +
      '<text x="' + (pl - 5) + '" y="' + (Y(v) + 4) + '" text-anchor="end" font-size="10" fill="var(--text2)">' + num(v) + '</text>';
  });
  if (use.length > 1) svg += '<polyline fill="none" stroke="var(--blue)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="' + vals.map((v, i) => X(i) + ',' + Y(v)).join(' ') + '"/>';
  vals.forEach((v, i) => { svg += '<circle data-i="' + i + '" cx="' + X(i) + '" cy="' + Y(v) + '" r="6" fill="var(--bg)" stroke="var(--blue)" stroke-width="2"/>'; });
  svg += '<text x="' + pl + '" y="' + (H - 6) + '" font-size="10" fill="var(--text2)">' + shortDate(use[0].r.date) + ' ' + use[0].r.date.slice(2, 4) + '</text>';
  if (use.length > 1) svg += '<text x="' + (W - pr) + '" y="' + (H - 6) + '" text-anchor="end" font-size="10" fill="var(--text2)">' + shortDate(use[use.length - 1].r.date) + ' ' + use[use.length - 1].r.date.slice(2, 4) + '</text>';
  svg += '</svg>';
  const left = pts.length - use.length;
  const ov = openPopup('<div class="pop-title">' + esc(it.name) + '</div><div class="trend-sub">Price per ' + per + '</div>' + svg +
    '<div class="trend-tip">&nbsp;</div>' + (left ? '<div class="hint" style="text-align:center;">' + left + ' purchase' + (left > 1 ? 's' : '') + ' in another unit not shown</div>' : '') +
    '<div class="btns" style="margin-top:8px;"><button class="btn cancel">Close</button></div>');
  const tip = ov.querySelector('.trend-tip'), dots = ov.querySelectorAll('.trend-chart circle');
  dots.forEach(c => c.addEventListener('click', () => {
    const x = use[+c.dataset.i];
    tip.textContent = storeName(x.r.store) + ' · ' + perUnitText(x.p);
    dots.forEach(d => d.setAttribute('fill', 'var(--bg)'));
    c.setAttribute('fill', 'var(--blue)');
  }));
  ov.querySelector('.cancel').onclick = closeTop;
}

function renamePopup(it) {
  const ov = openPopup('<div class="pop-title">Rename</div><input class="field rn" style="margin-top:12px;" autocomplete="off"><div class="hint"></div><div class="perr" style="margin-top:2px;"></div><div class="btns"><button class="btn cancel">Cancel</button><button class="btn primary ok">Save</button></div>');
  const rn = ov.querySelector('.rn'), hint = ov.querySelector('.hint'), err = ov.querySelector('.perr');
  rn.value = it.name;
  setTimeout(() => { rn.focus(); rn.select(); }, 50);
  rn.oninput = () => {
    err.textContent = '';
    const t = tidy(rn.value);
    hint.textContent = t && t !== rn.value.trim() ? 'Will be saved as "' + t + '"' : '';
  };
  const doSave = () => {
    const t = tidy(rn.value);
    if (!t) { err.textContent = 'Enter a name'; return; }
    if (nameTaken(t, it)) { err.textContent = '"' + t + '" is already in your list'; return; }
    it.name = t;
    save(); closeTop(); render();
  };
  rn.onkeydown = e => { if (e.key === 'Enter') doSave(); };
  ov.querySelector('.cancel').onclick = closeTop;
  ov.querySelector('.ok').onclick = doSave;
}

/* ---------- Search or add ---------- */
function addFromSearch() {
  const t = tidy(query);
  if (!t) { $('add-err').textContent = 'Type a product name first'; $('search').focus(); return; }
  if (nameTaken(t)) { $('add-err').textContent = '"' + t + '" is already in your list.'; return; }
  $('search').blur();
  needPopup({ id: 0, name: t, cat: 'other', k: 0, listed: false, c: 1, s: null, u: '' }, true);
}

/* ---------- History ---------- */
const FRAME_MONTHS = { month: 1, quarter: 3, half: 6, year: 12 };
const FRAME_BARS = { month: 6, quarter: 4, half: 4, year: 3 };
let frame = 'month', periodIdx = 0, chartCat = 'all';
// History filters: chosen by tapping a store, a category (pie, list or the Over time box) or a purchase. Tap again to clear.
let fStore = null, fItem = null;
const passes = (r, skip) => (skip === 'store' || !fStore || r.store === fStore) &&
  (skip === 'cat' || chartCat === 'all' || logCat(r).id === chartCat) &&
  (skip === 'item' || fItem === null || r.itemId === fItem);

function nowMonthIndex() { const d = new Date(); return d.getFullYear() * 12 + d.getMonth(); }
function currentPeriod(f) { return Math.floor(nowMonthIndex() / FRAME_MONTHS[f]); }
function periodRange(f, i) { const s = i * FRAME_MONTHS[f]; return [s, s + FRAME_MONTHS[f] - 1]; }
function periodName(f, i) {
  const s = periodRange(f, i)[0], y = Math.floor(s / 12), m = s % 12;
  if (f === 'month') return MONTHS[m] + ' ' + y;
  if (f === 'quarter') return 'Q' + (m / 3 + 1) + ' ' + y;
  if (f === 'half') return 'H' + (m / 6 + 1) + ' ' + y;
  return String(y);
}
function periodShort(f, i) {
  const s = periodRange(f, i)[0], y = Math.floor(s / 12), m = s % 12, yy = "'" + String(y).slice(2);
  if (f === 'month') return MONTHS[m];
  if (f === 'quarter') return 'Q' + (m / 3 + 1) + yy;
  if (f === 'half') return 'H' + (m / 6 + 1) + yy;
  return String(y);
}
function inPeriod(date, f, i) {
  const p = date.split('-');
  const k = parseInt(p[0], 10) * 12 + parseInt(p[1], 10) - 1;
  const r = periodRange(f, i);
  return k >= r[0] && k <= r[1];
}
const logCat = r => { const it = itemById(r.itemId); return catById(it ? it.cat : r.cat); };
const logName = r => { const it = itemById(r.itemId); return it ? it.name : r.name; };

function openHistory() {
  closeAll();
  periodIdx = currentPeriod(frame);
  chartCat = 'all'; fStore = null; fItem = null;
  $('main-view').hidden = true;
  $('history-view').hidden = false;
  window.scrollTo(0, 0);
  renderHistory();
}
function closeHistory() {
  $('history-view').hidden = true;
  $('main-view').hidden = false;
  render();
}

function pieSVG(slices, total) {
  const R = 62, cx = 70, cy = 70;
  if (slices.length === 1) {
    return '<svg class="pie" viewBox="0 0 140 140" width="140" height="140" role="img" aria-label="Spending by category"><circle data-i="0" cx="70" cy="70" r="' + R + '" style="fill:var(--' + slices[0].col + ')"/></svg>';
  }
  let a0 = -Math.PI / 2, out = '';
  slices.forEach((s, i) => {
    const a1 = a0 + s.v / total * Math.PI * 2;
    const x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0), x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
    const big = (a1 - a0) > Math.PI ? 1 : 0;
    out += '<path data-i="' + i + '" d="M' + cx + ' ' + cy + ' L' + x0.toFixed(2) + ' ' + y0.toFixed(2) + ' A' + R + ' ' + R + ' 0 ' + big + ' 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2) + ' Z" style="fill:var(--' + s.col + ')"/>';
    a0 = a1;
  });
  return '<svg class="pie" viewBox="0 0 140 140" width="140" height="140" role="img" aria-label="Spending by category">' + out + '</svg>';
}

function timeChart() {
  const n = FRAME_BARS[frame], idxs = [];
  for (let i = periodIdx - n + 1; i <= periodIdx; i++) idxs.push(i);
  const vals = idxs.map(i => state.log.filter(r => inPeriod(r.date, frame, i) && passes(r)).reduce((a, r) => a + paidOf(r), 0));
  const mx = Math.max(1, ...vals);
  const W = 320, H = 140, top = 20, bot = 22, ph = H - top - bot, bw = W / n, barW = Math.min(34, bw * 0.55);
  const col = chartCat === 'all' ? 'var(--blue)' : 'var(--' + catById(chartCat).col + ')';
  let s = '<svg class="tc" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Spending over time">';
  s += '<line x1="0" x2="' + W + '" y1="' + (top + ph + 0.5) + '" y2="' + (top + ph + 0.5) + '" stroke="var(--line2)" stroke-width="1"/>';
  idxs.forEach((i, k) => {
    const v = vals[k], h = v > 0 ? Math.max(3, v / mx * ph) : 0;
    const x = k * bw + (bw - barW) / 2, y = top + ph - h, sel = i === periodIdx, r = Math.min(4, h);
    if (h > 0) s += '<path d="M' + x + ' ' + (top + ph) + ' V' + (y + r) + ' Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + ' H' + (x + barW - r) + ' Q' + (x + barW) + ' ' + y + ' ' + (x + barW) + ' ' + (y + r) + ' V' + (top + ph) + ' Z" style="fill:' + col + ';opacity:' + (sel ? 1 : 0.38) + '"/>';
    if (sel) s += '<text x="' + (x + barW / 2) + '" y="' + (y - 6) + '" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text)">' + eur0(v) + '</text>';
    s += '<text x="' + (k * bw + bw / 2) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="12" fill="' + (sel ? 'var(--text)' : 'var(--text2)') + '" font-weight="' + (sel ? 600 : 400) + '">' + periodShort(frame, i) + '</text>';
    s += '<rect class="hit" data-k="' + k + '" x="' + (k * bw) + '" y="0" width="' + bw + '" height="' + H + '"/>';
  });
  return { svg: s + '</svg>', idxs, vals };
}

function renderHistory() {
  const isCurrent = periodIdx === currentPeriod(frame);
  const inPer = state.log.filter(r => inPeriod(r.date, frame, periodIdx));
  const rows = inPer.filter(r => passes(r));
  const storeRows = inPer.filter(r => passes(r, 'store'));
  const catRows = inPer.filter(r => passes(r, 'cat'));
  const total = rows.reduce((a, r) => a + paidOf(r), 0);
  const trips = {};
  rows.forEach(r => { const k = r.date + '|' + r.store; (trips[k] = trips[k] || []).push(r); });
  const tripKeys = Object.keys(trips).sort().reverse();
  const byStore = {};
  storeRows.forEach(r => { byStore[r.store] = (byStore[r.store] || 0) + paidOf(r); });
  const storeKeys = Object.keys(byStore).sort((a, b) => byStore[b] - byStore[a]);
  const storeMax = storeKeys.length ? byStore[storeKeys[0]] : 1;
  const byCat = {};
  catRows.forEach(r => { const c = logCat(r); byCat[c.id] = (byCat[c.id] || 0) + paidOf(r); });
  const catTotal = catRows.reduce((a, r) => a + paidOf(r), 0);
  const cats = Object.keys(byCat).map(id => ({ id, name: catById(id).name, v: byCat[id], col: catById(id).col })).sort((a, b) => b.v - a.v);
  const named = cats.filter(c => c.col !== 's0'), grey = cats.filter(c => c.col === 's0');
  const slices = named.map(c => ({ ...c, ids: [c.id] }));
  if (grey.length) slices.push({ name: grey.map(g => g.name).join(', '), v: grey.reduce((a, g) => a + g.v, 0), col: 's0', ids: grey.map(g => g.id) });
  const tc = timeChart();

  let h = '<button class="back" id="h-back">' + icon('chevL') + 'List</button><h1>History</h1>';
  h += '<div class="tf"><select id="h-frame" aria-label="Time frame: M month, Q quarter, H half year, Y year"><option value="month">M</option><option value="quarter">Q</option><option value="half">H</option><option value="year">Y</option></select>' +
    '<button class="arrow" id="h-prev" aria-label="Previous period">' + icon('chevL') + '</button>' +
    '<button class="pname" id="h-name" aria-label="Back to current period"><span class="a">' + periodName(frame, periodIdx) + '</span><span class="b">' + (isCurrent ? 'to date' : '') + '</span></button>' +
    '<button class="arrow' + (isCurrent ? ' hide' : '') + '" id="h-next" aria-label="Next period">' + icon('chevR') + '</button></div>';
  h += '<div class="cards"><div class="card"><div class="k">Spent</div><div class="v">' + eur(total) + '</div></div><div class="card"><div class="k">Trips</div><div class="v">' + tripKeys.length + '</div></div><div class="card"><div class="k">Items</div><div class="v">' + rows.length + '</div></div></div>';
  h += '<div class="h-sec-head"><span>Over time</span><select id="h-cat" aria-label="Category for the over time chart"><option value="all">All categories</option>' + state.cats.map(c => '<option value="' + c.id + '">' + esc(c.name) + '</option>').join('') + '</select></div>' + tc.svg + '<div class="tip" id="h-ttip">&nbsp;</div>';
  if (!inPer.length) {
    h += '<div class="h-empty">No purchases in this period.</div>';
  } else {
    if (storeKeys.length) {
      h += '<div class="sec">By store</div>';
      storeKeys.forEach(s => {
        const cls = fStore === s ? ' on' : fStore ? ' dim' : '';
        h += '<div class="store-bar' + cls + '" data-store="' + s + '" role="button" tabindex="0" aria-label="' + esc(storeName(s)) + '"><span title="' + esc(storeName(s)) + '">' + logo(s, true) + '</span><div class="track"><div class="fill" style="width:' + Math.max(6, Math.round(byStore[s] / storeMax * 100)) + '%"></div></div><span class="eu">' + eur(byStore[s]) + '</span></div>';
      });
    }
    if (cats.length) {
      h += '<div class="sec">By category</div><div style="display:flex;justify-content:center;margin-top:6px;">' + pieSVG(slices, catTotal) + '</div><div class="tip" id="h-ptip">&nbsp;</div><div>';
      cats.forEach(c => {
        const cls = chartCat === c.id ? ' on' : chartCat !== 'all' ? ' dim' : '';
        h += '<div class="lg' + cls + '" data-cat="' + c.id + '" role="button" tabindex="0"><span class="swatch" style="background:var(--' + c.col + ')"></span><span class="n">' + esc(c.name) + '</span><span class="pc">' + Math.round(c.v / catTotal * 100) + '%</span><span class="eu">' + eur(c.v) + '</span></div>';
      });
      h += '</div>';
    }
    h += '<div class="sec">Trips</div>';
    if (!rows.length) h += '<div class="h-empty">No purchases match.</div>';
    tripKeys.forEach(k => {
      const [d, s] = k.split('|'), t = trips[k], sum = t.reduce((a, r) => a + paidOf(r), 0);
      h += '<div class="trip-head"><span title="' + esc(storeName(s)) + '">' + logo(s, true) + '</span><span class="d">' + shortDate(d) + '</span><span class="t">' + eur(sum) + '</span><button class="rcpt" data-trip="' + esc(k) + '" aria-label="Check this trip against a receipt photo">' + icon('receipt') + '</button></div>';
      t.forEach(r => {
        const none = r.price == null;
        const up = none ? '' : '<div class="up">' + perUnitText(perUnit(unitPriceOf(r), r.size, r.unit)) + '</div>';
        h += '<div class="sw" data-log="' + r.id + '"><div class="sw-bg del">' + icon('trash') + 'Delete</div><div class="sw-bg edit">Edit' + icon('pencil') + '</div>' +
          '<div class="hr' + (fItem === r.itemId ? ' on' : '') + (none ? ' noprice' : '') + '" tabindex="0" aria-label="' + esc(logName(r)) + (none ? ', no price' : '') + '. Tap to show only this item, swipe left to edit, swipe right to delete"><span class="n">' + esc(logName(r)) + ' <span class="q">' + amountLabel(r.count, r.size, r.unit) + '</span></span><span class="p">' + (none ? '<span class="np">No price</span>' : eur(r.price) + up) + '</span></div></div>';
      });
    });
  }
  h += '<div class="sec" style="margin-top:28px;">Google Sheet</div><div class="sheet-row"><span id="sync-status">' + syncText() + '</span><button class="pill-btn" id="sheet-btn">' + (sheetUrl ? 'Change' : 'Connect') + '</button></div>';
  const H = $('history-view');
  H.innerHTML = h;
  $('sheet-btn').onclick = sheetPopup;
  H.querySelectorAll('.rcpt[data-trip]').forEach(b => { b.onclick = () => { const [d, s] = b.dataset.trip.split('|'); receiptStart(d, s); }; });
  H.querySelectorAll('.sw[data-log]').forEach(w => {
    const id = +w.dataset.log;
    attachSwipe(w.querySelector('.hr'), {
      leftBg: w.querySelector('.edit'), rightBg: w.querySelector('.del'),
      onLeft: () => editPurchasePopup(id), onRight: () => deletePurchasePopup(id),
      onTap: () => { const r = logById(id); if (!r) return; fItem = fItem === r.itemId ? null : r.itemId; renderHistory(); },
    });
  });
  $('h-frame').value = frame;
  $('h-cat').value = chartCat;
  $('h-back').onclick = closeHistory;
  $('h-frame').onchange = e => { frame = e.target.value; periodIdx = currentPeriod(frame); renderHistory(); };
  $('h-prev').onclick = () => { periodIdx--; renderHistory(); };
  $('h-next').onclick = () => { if (periodIdx < currentPeriod(frame)) { periodIdx++; renderHistory(); } };
  $('h-name').onclick = () => { periodIdx = currentPeriod(frame); renderHistory(); };
  $('h-cat').onchange = e => { chartCat = e.target.value; renderHistory(); };
  H.querySelectorAll('[data-store]').forEach(el => { el.onclick = () => { fStore = fStore === el.dataset.store ? null : el.dataset.store; renderHistory(); }; });
  H.querySelectorAll('.lg[data-cat]').forEach(el => { el.onclick = () => { chartCat = chartCat === el.dataset.cat ? 'all' : el.dataset.cat; renderHistory(); }; });
  const ttip = $('h-ttip');
  H.querySelectorAll('.tc .hit').forEach(r => {
    const k = +r.dataset.k;
    const show = () => { ttip.textContent = periodName(frame, tc.idxs[k]) + ' · ' + eur(tc.vals[k]); };
    r.addEventListener('mouseenter', show);
    r.addEventListener('mouseleave', () => { ttip.innerHTML = '&nbsp;'; });
    r.addEventListener('click', () => { periodIdx = tc.idxs[k]; renderHistory(); });
  });
  const ptip = $('h-ptip');
  if (ptip) {
    const parts = H.querySelectorAll('.pie [data-i]');
    // A chosen category keeps its slice bright and dims the rest.
    const rest = () => parts.forEach(q => q.classList.toggle('dim', chartCat !== 'all' && !slices[+q.dataset.i].ids.includes(chartCat)));
    rest();
    parts.forEach(p => {
      const s = slices[+p.dataset.i];
      const show = () => { ptip.textContent = s.name + ' · ' + eur(s.v) + ' · ' + Math.round(s.v / catTotal * 100) + '%'; };
      p.addEventListener('mouseenter', show);
      p.addEventListener('mouseleave', () => { ptip.innerHTML = '&nbsp;'; });
      p.addEventListener('click', () => {
        // The shared grey slice holds several small categories: pick one of those from the list under the pie.
        if (s.ids.length !== 1) { show(); return; }
        chartCat = chartCat === s.ids[0] ? 'all' : s.ids[0];
        renderHistory();
      });
    });
  }
}

/* ---------- Editing past purchases (History) ---------- */
const logById = id => state.log.find(r => r.id === id);

function editPurchasePopup(id) {
  const r = logById(id);
  if (!r) return;
  const o = { store: r.store, date: r.date, c: r.count, s: r.size, u: r.size ? r.unit : '', one: r.price == null ? null : unitPriceOf(r) };
  const ov = openPopup(
    '<div class="pop-head"><button class="store-tile" aria-label="Change store"></button><div class="pop-title">Edit ' + esc(logName(r)) + '</div></div>' +
    '<div class="lb">Date</div><input class="field dt" type="date">' +
    '<div class="lb">Quantity</div><div class="stepper"><button class="rb mi" aria-label="Fewer">−</button><input class="field center cn" inputmode="numeric"><button class="rb pl" aria-label="More">+</button></div>' +
    '<div class="lb">Size of each (optional)</div><div class="stepper"><input class="field center sz" inputmode="decimal" placeholder="—"><div class="seg"><button>kg</button><button>L</button><button>pcs</button></div></div>' +
    '<div class="lb">Price of one</div><div class="stepper"><span style="font-size:18px;font-weight:600;">€</span><input class="field pr" inputmode="decimal" style="flex:1;font-size:18px;"></div>' +
    '<div class="info"></div><div class="perr"></div>' +
    '<div class="btns"><button class="btn cancel">Cancel</button><button class="btn primary ok">Save</button></div>');
  const q = x => ov.querySelector(x);
  const tile = q('.store-tile'), dt = q('.dt'), cn = q('.cn'), sz = q('.sz'), pr = q('.pr'), info = q('.info'), err = q('.perr'), segs = ov.querySelectorAll('.seg button');
  const drawTile = () => { tile.innerHTML = logo(o.store); tile.setAttribute('aria-label', 'Store: ' + storeName(o.store) + '. Tap to change'); };
  tile.onclick = () => storePopup(ov.querySelector('.pop').offsetHeight, st => { o.store = st; drawTile(); }, o.store);
  const showTotal = () => {
    const one = parseNum(pr.value);
    info.innerHTML = one >= 0 && pr.value.trim() ? 'Total <b>' + eur(Math.round(one * o.c * 100) / 100) + '</b>' : '';
    info.hidden = !info.innerHTML;
  };
  const sync = () => {
    cn.value = o.c;
    if (document.activeElement !== sz) sz.value = o.s ? fmtNum(o.s) : '';
    segs.forEach(b => b.classList.toggle('on', !!o.s && b.textContent === o.u));
    showTotal();
  };
  dt.value = o.date;
  pr.value = o.one == null ? '' : String(Math.round(o.one * 100) / 100).replace('.', ',');
  if (o.one == null) pr.placeholder = '0,00';
  q('.mi').onclick = () => { o.c = Math.max(1, o.c - 1); sync(); };
  q('.pl').onclick = () => { o.c++; sync(); };
  cn.onchange = () => { const v = parseInt(cn.value, 10); if (v >= 1) o.c = v; sync(); };
  sz.oninput = () => { err.textContent = ''; };
  sz.onchange = () => {
    const t = sz.value.trim();
    if (!t) { o.s = null; o.u = ''; sync(); return; }
    const v = parseNum(t);
    if (v > 0) { o.s = v; if (!o.u) err.textContent = 'Pick a unit'; }
    sync();
  };
  segs.forEach(b => b.onclick = () => {
    if (!o.s) { err.textContent = 'Enter a size first'; sz.focus(); return; }
    o.u = b.textContent; err.textContent = ''; sync();
  });
  pr.oninput = () => { err.textContent = ''; showTotal(); };
  q('.cancel').onclick = closeTop;
  q('.ok').onclick = () => {
    sz.onchange();
    if (o.s && !o.u) { err.textContent = 'Pick a unit'; return; }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dt.value)) { err.textContent = 'Pick a date'; return; }
    if (dt.value > todayISO()) { err.textContent = 'The date can\'t be in the future'; return; }
    const saveEdit = one => {
      const cur = logById(id);
      if (!cur) { closeTop(); refreshViews(); return; }
      const before = snapshot();
      cur.store = o.store; cur.date = dt.value; cur.count = o.c; cur.size = o.s || null; cur.unit = o.s ? o.u : '';
      cur.unitPrice = one == null ? null : Math.round(one * 100) / 100;
      cur.price = one == null ? null : Math.round(cur.unitPrice * o.c * 100) / 100;
      save();
      closeTop();
      refreshViews();
      showUndo('Edited ' + logName(cur), before);
    };
    if (!pr.value.trim()) { noPricePopup(logName(r), () => saveEdit(null), () => pr.focus()); return; }
    const one = parseNum(pr.value);
    if (!(one >= 0)) { err.textContent = 'Enter the price of one'; pr.focus(); return; }
    saveEdit(one);
  };
  drawTile();
  sync();
}

/* ---------- Receipt check ---------- */
// Take a photo of a receipt; your Google Sheet's script asks Claude to read it and match it to this trip.
// Only the quantity, the weight of weighed items and the price change, and you confirm each change first.
const round2 = v => Math.round(v * 100) / 100;
const round3 = v => Math.round(v * 1000) / 1000;

function receiptStart(date, store) {
  if (!sheetUrl) {
    const ov = openPopup('<div class="pop-title">Receipt check</div><div class="pop-text">Reading receipts goes through your Google Sheet. Connect it first (bottom of History), then add your Anthropic API key to its script.</div><div class="btns"><button class="btn primary ok">OK</button></div>');
    ov.querySelector('.ok').onclick = closeTop;
    return;
  }
  // iPhone Safari only reports the chosen photo if the picker is part of the page, so it stays in the page (hidden).
  let input = $('receipt-input');
  if (!input) {
    input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.id = 'receipt-input';
    input.style.cssText = 'position:fixed;left:-1000px;top:0;width:1px;height:1px;opacity:0;';
    document.body.appendChild(input);
  }
  input.value = '';
  input.onchange = () => {
    const f = input.files && input.files[0];
    if (f) receiptRead(f, date, store);
  };
  input.click();
}

// Phone photos are large: shrink to at most 2000 px on the long side, as JPEG.
function shrinkPhoto(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 2000 / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * scale);
      c.height = Math.round(img.naturalHeight * scale);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/jpeg', 0.85).split(',')[1]);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('photo')); };
    img.src = url;
  });
}

const RECEIPT_ERRORS = {
  no_key: 'Your sheet\'s script has no Anthropic API key yet. Add it under Project Settings → Script Properties as ANTHROPIC_API_KEY.',
  bad_key: 'The Anthropic API key in your sheet\'s script was not accepted. Check it under Script Properties.',
  busy: 'Claude is busy right now. Try again in a minute.',
  refused: 'Claude couldn\'t read this photo. Try another photo.',
  too_long: 'This receipt was too long to read in one go. Try a photo of half of it.',
  unreadable: 'The answer couldn\'t be read. Try again.',
  'unknown action': 'Your sheet\'s script is an older version. Copy the new Code.gs into it and deploy a new version.',
};

async function receiptRead(file, date, store) {
  const trip = state.log.filter(r => r.date === date && r.store === store);
  if (!trip.length) return;
  const ov = openPopup('<div class="pop-title">Reading receipt</div>' +
    '<div class="pbar" role="progressbar" aria-label="Reading receipt"><div class="pdot"></div></div>' +
    '<div class="pstep">Matching it to your purchases…</div><div class="btns"><button class="btn cancel">Cancel</button></div>');
  // A blue dot slides back and forth while waiting.
  let cancelled = false;
  ov.querySelector('.cancel').onclick = () => { cancelled = true; closeTop(); };
  const fail = msg => {
    if (cancelled) return;
    closeTop();
    const e = openPopup('<div class="pop-title">Receipt check</div><div class="pop-text">' + esc(msg) + '</div><div class="btns"><button class="btn primary ok">OK</button></div>');
    e.querySelector('.ok').onclick = closeTop;
  };
  let image;
  try { image = await shrinkPhoto(file); } catch (e) { fail('That photo couldn\'t be opened. Try taking a new photo, or choose it again.'); return; }
  if (cancelled) return;
  const purchases = trip.map(r => ({ id: r.id, name: logName(r), count: r.count, size: r.size, unit: r.unit, price: r.price }));
  let j;
  try {
    const res = await fetch(sheetUrl, { method: 'POST', body: JSON.stringify({ action: 'receipt', image, mediaType: 'image/jpeg', purchases }) });
    j = await res.json();
  } catch (e) { fail('Couldn\'t reach your Google Sheet. Check your connection and try again.'); return; }
  if (cancelled) return;
  if (!j.ok) { fail(RECEIPT_ERRORS[j.error] || ('Something went wrong: ' + j.error)); return; }
  closeTop();
  receiptReview(trip, j.result || {});
}

// Turn what's on the receipt into new values, keeping how you track each product:
// by weight (kg) → the size becomes the weighed amount; in pieces → same pieces, price spread over them.
function receiptChange(r, m) {
  const paid = round2(Number(m.paid) || 0);
  let count = r.count, size = r.size;
  const kg = Number(m.weight_kg) || 0, n = parseInt(m.quantity, 10) || 0;
  if (kg > 0) {
    if (r.unit === 'kg' && r.size) size = round3(kg / count);
  } else if (n >= 1) {
    count = n;
  }
  const changed = r.price == null || count !== r.count || size !== r.size || Math.abs(paid - r.price) > 0.004;
  return { r, m, count, size, paid, one: Math.round(paid / count * 10000) / 10000, changed };
}

function receiptReview(trip, res) {
  const byId = new Map(trip.map(r => [r.id, r]));
  const seen = new Set();
  const rows = [];
  (res.matches || []).forEach(m => {
    const r = byId.get(m.purchase_id);
    if (!r || seen.has(r.id)) return;
    seen.add(r.id);
    rows.push(receiptChange(r, m));
  });
  const changes = rows.filter(x => x.changed);
  const same = rows.filter(x => !x.changed);
  const missing = trip.filter(r => !seen.has(r.id));
  const extra = res.not_in_app || [];
  const appTotal = trip.reduce((a, r) => a + paidOf(r), 0);
  const newTotal = appTotal + changes.reduce((a, x) => a + x.paid - paidOf(x.r), 0);

  let h = '<div class="pop-title">Receipt check</div>';
  h += '<div class="rc-sum">' + (changes.length ? changes.length + (changes.length === 1 ? ' purchase differs' : ' purchases differ') + ' from the receipt.' : 'Everything matches the receipt.') + '</div>';
  if (changes.length) {
    h += '<div class="rc-list">';
    changes.forEach((x, i) => {
      const unitNote = x.count > 1 ? ' (' + eur(x.one) + ' each)' : '';
      h += '<label class="rc-row"><input type="checkbox" checked data-i="' + i + '"><span class="rc-body">' +
        '<span class="rc-name">' + esc(logName(x.r)) + '</span>' +
        '<span class="rc-old">' + amountLabel(x.r.count, x.r.size, x.r.unit) + ' · ' + priceText(x.r) + '</span>' +
        '<span class="rc-new">→ ' + amountLabel(x.count, x.size, x.r.unit) + ' · ' + eur(x.paid) + unitNote + '</span>' +
        '<span class="rc-line">Receipt: ' + esc(x.m.receipt_line || '') + (x.m.discount > 0 ? ' · incl. ' + eur(Number(x.m.discount)) + ' discount' : '') + '</span>' +
        '</span></label>';
    });
    h += '</div>';
  }
  if (same.length) h += '<div class="rc-note">' + icon('check') + ' ' + same.length + (same.length === 1 ? ' purchase already matches.' : ' purchases already match.') + '</div>';
  if (missing.length) h += '<div class="lb">Not found on the receipt</div><div class="rc-plain">' + missing.map(r => esc(logName(r)) + ' · ' + priceText(r)).join('<br>') + '</div>';
  if (extra.length) h += '<div class="lb">On the receipt, not in the app</div><div class="rc-plain">' + extra.map(e => esc(e.receipt_line) + ' · ' + eur(Number(e.paid) || 0)).join('<br>') + '</div>';
  h += '<div class="rc-totals">';
  if (res.receipt_total != null) h += 'Receipt total <b>' + eur(Number(res.receipt_total)) + '</b><br>';
  h += 'In the app <b>' + eur(appTotal) + '</b>' + (changes.length ? ' → <b class="rc-after">' + eur(newTotal) + '</b>' : '') + '</div>';
  h += '<div class="btns"><button class="btn cancel">' + (changes.length ? 'Cancel' : 'Close') + '</button>' + (changes.length ? '<button class="btn primary ok"></button>' : '') + '</div>';
  const ov = openPopup(h);
  ov.querySelector('.cancel').onclick = closeTop;
  const ok = ov.querySelector('.ok');
  if (!ok) return;
  const boxes = [...ov.querySelectorAll('.rc-row input')];
  const label = () => {
    const n = boxes.filter(b => b.checked).length;
    ok.textContent = n ? 'Apply ' + n : 'Apply';
    ok.disabled = !n;
    const after = appTotal + boxes.reduce((a, b) => a + (b.checked ? changes[+b.dataset.i].paid - paidOf(changes[+b.dataset.i].r) : 0), 0);
    const t = ov.querySelector('.rc-after');
    if (t) t.textContent = eur(after);
  };
  boxes.forEach(b => { b.onchange = label; });
  label();
  ok.onclick = () => {
    const picked = boxes.filter(b => b.checked).map(b => changes[+b.dataset.i]);
    if (!picked.length) return;
    const before = snapshot();
    picked.forEach(x => {
      const cur = logById(x.r.id);
      if (!cur) return;
      cur.count = x.count;
      cur.size = x.size;
      cur.price = x.paid;
      cur.unitPrice = x.one;
    });
    save();
    closeTop();
    refreshViews();
    showUndo('Updated ' + picked.length + ' from receipt', before);
  };
}

function deletePurchasePopup(id) {
  const r = logById(id);
  if (!r) return;
  const ov = openPopup('<div class="pop-title">Delete this purchase?</div><div class="pop-text">' + esc(logName(r)) + ' · ' + amountLabel(r.count, r.size, r.unit) + ' · ' + priceText(r) + '<br>' + esc(storeName(r.store)) + ' · ' + shortDate(r.date) + '<br>It\'s removed from History completely.</div><div class="btns"><button class="btn cancel">Cancel</button><button class="btn danger ok">Delete</button></div>');
  ov.querySelector('.cancel').onclick = closeTop;
  ov.querySelector('.ok').onclick = () => {
    const before = snapshot();
    state.log = state.log.filter(x => x.id !== id);
    save(); closeTop(); refreshViews();
    showUndo('Deleted purchase', before);
  };
}

/* ---------- Wire up ---------- */
function init() {
  load();
  fillIcons(document);
  $('tab-buy').onclick = () => { view = 'buy'; render(); };
  $('tab-all').onclick = () => { view = 'all'; render(); };
  $('history-btn').onclick = openHistory;
  const S = $('search');
  S.oninput = () => { query = S.value; $('add-err').textContent = ''; render(); $('list').scrollTop = 0; };
  S.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); addFromSearch(); } };
  $('search-clear').onclick = () => { query = ''; S.value = ''; $('add-err').textContent = ''; render(); S.focus(); };
  $('add-btn').onclick = addFromSearch;
  // iPhone: the keyboard covers the page instead of shrinking it, and iOS slides the page under it.
  // Keep the main screen exactly the size and position of the visible area so the bar stays put.
  const vv = window.visualViewport;
  if (vv) {
    const place = () => {
      const mv = $('main-view');
      mv.style.setProperty('--vvh', vv.height + 'px');
      mv.style.transform = vv.offsetTop > 0.5 ? 'translateY(' + vv.offsetTop + 'px)' : '';
      const kb = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      $('toast').style.transform = kb > 1 ? 'translateY(' + (-kb) + 'px)' : '';
    };
    vv.addEventListener('resize', place);
    vv.addEventListener('scroll', place);
    place();
  }
  // Keyboard open = typing in a field. (In a Home Screen app iOS shrinks the page for the keyboard,
  // so sizes alone can't tell.) While typing, the bar drops its home-indicator spacing.
  const typing = el => el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && !['checkbox', 'radio', 'button'].includes(el.type);
  document.addEventListener('focusin', e => { if (typing(e.target)) document.body.classList.add('kb-open'); });
  document.addEventListener('focusout', () => { setTimeout(() => { if (!typing(document.activeElement)) document.body.classList.remove('kb-open'); }, 50); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeTop(); });
  render();
  syncNow();
  window.addEventListener('online', () => { if (syncStatus === 'pending' || syncStatus === 'error') pushNow(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && !popupStack.length) syncNow(); });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').catch(() => { /* offline support unavailable */ });
  }
}
init();
