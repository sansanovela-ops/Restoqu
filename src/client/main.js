import { init, store, subscribe, onConn, isStaff, canRoute, user, links } from './store.js';
import { html, setHtml, $, on, toast, tickNow } from './ui.js';
import { kitchenQueue, readyOrders, dirtyTables, billGroups, waitingGuests } from './sel.js';
import home from './views/home.js';
import order from './views/order.js';
import { host, kiosk, tv } from './views/queue.js';
import kasir from './views/kasir.js';
import dapur from './views/dapur.js';
import pelayan from './views/pelayan.js';
import monitor from './views/monitor.js';
import admin from './views/admin.js';

const routes = { '': home, order, antrian: host, 'ambil-antrian': kiosk, tv, kasir, dapur, pelayan, monitor, admin };
const NAV = [
  ['monitor', '🧊', 'Monitor Meja'], ['antrian', '👥', 'Antrian'], ['kasir', '💳', 'Kasir'],
  ['dapur', '🍳', 'Dapur'], ['pelayan', '🛎️', 'Pelayan'], ['admin', '⚙️', 'Admin'],
];

let current = null;
let currentPath = '';

function parse() {
  const h = location.hash.replace(/^#\/?/, '');
  const [path, qs] = h.split('?');
  return { path: path || '', query: Object.fromEntries(new URLSearchParams(qs || '')) };
}

function badgeCounts(s) {
  return {
    kasir: billGroups(s).length,
    dapur: kitchenQueue(s).length,
    pelayan: readyOrders(s).length + dirtyTables(s).length,
    antrian: waitingGuests(s).filter((g) => g.status !== 'skipped').length,
  };
}
function updateBadges(s) {
  const c = badgeCounts(s);
  document.querySelectorAll('[data-badge]').forEach((el) => {
    const n = c[el.dataset.badge] || 0;
    el.textContent = n;
    el.hidden = !n;
  });
}

function connLabel() {
  if (store.mode === 'local') return ['local', 'Mode lokal'];
  return store.online ? ['on', 'Terhubung'] : ['off', 'Terputus…'];
}
function updateConn() {
  const el = $('#conn');
  if (!el) return;
  const [k, t] = connLabel();
  el.className = 'conn ' + k;
  el.title = store.mode === 'local' ? 'Mode demo lokal: data hanya di browser ini. Buka lewat index.php di server agar sinkron.' : 'Tersinkron otomatis dengan server';
  el.innerHTML = `<i></i>${t}`;
}

function shell(path) {
  const u = user();
  const nav = NAV.filter(([p]) => canRoute(p));
  const L = links();
  const extra = (L.antar ? [[L.antar, '🛵', 'Pesan Antar']] : []).concat(L.printer ? [[L.printer, '🖨️', 'Printer']] : []).concat(u && ['admin', 'manajer'].includes(u.role)
    ? [[L.base + 'pages/laporan.php', '📊', 'Laporan'], [L.base + 'pages/users.php', '👤', 'Pengguna']].filter((x, i) => i === 0 || u.role === 'admin') : []);
  return html`<header class="top">
    <a class="brand" href="#/" title="Beranda">${RQ.brand && RQ.brand.logo ? html`<img class="logo" src="${RQ.brand.logo}" alt="" style="background:#fff;object-fit:contain">` : html`<span class="logo">${(RQ.brand && RQ.brand.initial) || 'R'}</span>`}<b>${store.state.settings.name}</b><small>Dine-In</small></a>
    <nav class="nav">${nav.map(([p, ic, label]) => html`<a href="#/${p}" class="${p === path ? 'on' : ''}"><span>${ic}</span>${label}<em class="nb" data-badge="${p}" hidden></em></a>`)}${extra.map(([h, ic, label]) => html`<a href="${h}"><span>${ic}</span>${label}</a>`)}</nav>
    <div class="top-r"><span id="conn" class="conn"></span><span class="clk" data-clock></span>${u ? html`<span class="who" title="${u.roleLabel}">${u.name}</span><button class="btn ghost sm" id="logout">Keluar</button>` : ''}</div>
  </header><main id="view"></main>`;
}

function go() {
  const { path, query } = parse();
  const view = routes[path] || home;
  if (current && current.destroy) { try { current.destroy(); } catch (e) { console.error(e); } }
  current = null;
  if (path === 'login') { location.replace(store.mode === 'server' ? links().login + '?next=' + encodeURIComponent(location.pathname + '#/monitor') : '#/monitor'); return; }
  if (view.staff && !isStaff()) { location.replace(links().login + '?next=' + encodeURIComponent(location.pathname + location.hash)); return; }
  if (view.staff && !canRoute(path)) { toast('Peran Anda tidak memiliki akses ke halaman itu', 'err'); location.replace('#/' + ((user() && user().routes[0]) || '')); return; }
  currentPath = path;
  document.body.className = `theme-${view.theme || 'light'} route-${path || 'home'}`;
  document.title = `${view.title} · ${store.state.settings.name}`;
  const app = $('#app');
  let root = app;
  if (view.layout === 'shell') {
    setHtml(app, shell(path));
    root = $('#view');
    const lo = $('#logout'); if (lo) lo.onclick = () => { location.href = links().logout; };
    updateConn();
    updateBadges(store.state);
  } else app.innerHTML = '';
  window.scrollTo(0, 0);
  try { current = view.mount(root, { query, state: store.state }) || {}; }
  catch (e) { console.error(e); toast('Terjadi kesalahan menampilkan halaman', 'err'); }
  tickNow();
}

subscribe((s, p) => {
  document.querySelector('[data-badge]') && updateBadges(s);
  if (current && current.update) { try { current.update(s, p); } catch (e) { console.error(e); } }
});
onConn(() => { updateConn(); if (!store.online) toast('Koneksi ke server terputus, mencoba menyambung lagi…', 'err'); else toast('Tersambung kembali', 'ok'); });
window.addEventListener('hashchange', go);

init().then(() => {
  go();
}).catch((e) => {
  console.error(e);
  document.getElementById('app').textContent = 'Gagal memuat aplikasi: ' + e.message;
});
