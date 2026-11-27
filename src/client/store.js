// Store: sinkron lewat server (SSE) bila ada, atau mode lokal (localStorage + BroadcastChannel).
import { apply, demoState } from '../shared/core.js';

const LS_STATE = 'rq_state_v1';

export const store = { state: null, mode: 'local', online: true, user: null };
const listeners = new Set();
const connListeners = new Set();
let bc = null;

export const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
export const onConn = (fn) => { connListeners.add(fn); return () => connListeners.delete(fn); };

function setState(next, { fromRemote = true } = {}) {
  if (store.state && next.rev < store.state.rev) return;
  const prev = store.state;
  store.state = next;
  listeners.forEach((fn) => { try { fn(next, prev); } catch (e) { console.error(e); } });
  return fromRemote;
}
function setOnline(v) {
  if (store.online === v) return;
  store.online = v;
  connListeners.forEach((fn) => fn(v));
}

// Konfigurasi dari index.php (window.RQ). Tanpa itu (mis. dibuka dari file://) aplikasi berjalan mode lokal/demo.
const RQ = window.RQ || null;
export const user = () => (RQ && RQ.user) || null;
export const links = () => ({ login: RQ && RQ.loginUrl, logout: RQ && RQ.logoutUrl, base: RQ && RQ.base, antar: (RQ && RQ.antarUrl) || '', pelanggan: (RQ && RQ.pelangganUrl) || 'pelanggan/index.php', printer: (RQ && RQ.printerUrl) || '' });
export const printerHeader = () => ({ ...((RQ && RQ.printer) || {}), name: (store.state && store.state.settings && store.state.settings.name) || (RQ && RQ.printer && RQ.printer.name) || 'RESTOQU' });

// Jam server: semua perhitungan "sejak …" memakai jam server agar tidak terpengaruh jam tablet yang meleset.
const realNow = Date.now.bind(Date);
let clockOffset = 0;
Date.now = () => realNow() + clockOffset;
const syncClock = (serverNow) => { if (Number.isFinite(serverNow)) clockOffset = serverNow - realNow(); };

const myIds = () => {
  const ids = [];
  try {
    const a = JSON.parse(sessionStorage.getItem('rq_my_orders')) || [];
    if (Array.isArray(a)) ids.push(...a);
    const g = sessionStorage.getItem('rq_my_guest');
    if (g) ids.push(g);
  } catch { /* abaikan */ }
  return ids.filter((x) => typeof x === 'string').slice(-20);
};
const rememberMine = (action, j) => {
  // id yang baru dibuat tamu dikirim sebagai ?mine= agar data pribadinya (nama, catatan) tidak disamarkan
  if (user()) return;
  const id = action && action.id; if (!id) return;
  try {
    const a = JSON.parse(sessionStorage.getItem('rq_my_orders')) || [];
    if (action.type === 'ORDER_CREATE' && j.ok && !a.includes(id)) { a.push(id); sessionStorage.setItem('rq_my_orders', JSON.stringify(a.slice(-12))); }
  } catch { /* abaikan */ }
};

export async function init() {
  if (RQ && location.protocol.startsWith('http')) {
    try {
      const r = await fetch(RQ.api + 'state.php?mine=' + encodeURIComponent(myIds().join(',')), { cache: 'no-store', credentials: 'same-origin' });
      const j = await r.json().catch(() => null);
      if (j && j.ok && j.state) {
        syncClock(j.now);
        store.state = j.state;
        store.mode = 'server';
        store.user = RQ.user;
        startPolling();
        return;
      }
      if (j && j.error) throw new Error(j.error);
    } catch (e) { if (e && e.message && !/fetch|network|Failed/i.test(e.message)) throw e; }
  }
  initLocal();
}

// Polling ringan: server membalas {changed:false} bila tidak ada perubahan (satu query kecil).
let pollTimer = null;
let pollFails = 0;
const pollDelay = () => {
  if (document.hidden) return 15000;
  const base = user() ? 2000 : 3000;
  return Math.min(30000, base * (1 + pollFails));
};
async function pollOnce() {
  try {
    const url = RQ.api + 'state.php?rev=' + (store.state ? store.state.rev : 0) + '&mine=' + encodeURIComponent(myIds().join(','));
    const r = await fetch(url, { cache: 'no-store', credentials: 'same-origin' });
    const j = await r.json();
    if (!j.ok) throw new Error(j.error || 'gagal');
    syncClock(j.now);
    pollFails = 0; setOnline(true);
    if (j.changed && j.state) {
      if (user() && j.staff === false) { location.reload(); return; } // sesi staf habis
      setState(j.state);
    }
  } catch { pollFails = Math.min(pollFails + 1, 6); setOnline(false); }
}
function startPolling() {
  const loop = async () => { await pollOnce(); pollTimer = setTimeout(loop, pollDelay()); };
  pollTimer = setTimeout(loop, pollDelay());
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { clearTimeout(pollTimer); loop(); } });
}

function initLocal() {
  store.mode = 'local';
  let s = null;
  try { s = JSON.parse(localStorage.getItem(LS_STATE)); } catch { /* kosong */ }
  if (!s || !s.orders) { s = demoState(); persist(s); }
  store.state = s;
  try {
    bc = new BroadcastChannel('rq_sync');
    bc.onmessage = (e) => setState(e.data);
  } catch { /* BroadcastChannel tidak ada */ }
  window.addEventListener('storage', (e) => {
    if (e.key === LS_STATE && e.newValue) { try { setState(JSON.parse(e.newValue)); } catch { /* abaikan */ } }
  });
}
function persist(s) { try { localStorage.setItem(LS_STATE, JSON.stringify(s)); } catch { /* penuh/diblokir */ } }

export async function dispatch(action) {
  if (store.mode === 'server') {
    try {
      const headers = { 'content-type': 'application/json' };
      if (RQ.csrf) headers['x-csrf-token'] = RQ.csrf;
      const r = await fetch(RQ.api + 'dispatch.php', { method: 'POST', headers, credentials: 'same-origin', body: JSON.stringify({ action }) });
      const j = await r.json().catch(() => ({ ok: false, error: 'Respons server tidak valid' }));
      syncClock(j.now);
      if (j.ok && j.state) { setOnline(true); setState(j.state); rememberMine(action, j); }
      if (r.status === 401 && user()) {
        // sesi staf habis → login ulang
        location.href = RQ.loginUrl + '?next=' + encodeURIComponent(location.pathname + location.hash);
      } else if (r.status === 419) {
        j.error = 'Sesi kedaluwarsa. Halaman dimuat ulang…';
        setTimeout(() => location.reload(), 1200);
      }
      return j;
    } catch {
      setOnline(false);
      return { ok: false, error: 'Tidak bisa terhubung ke server' };
    }
  }
  const r = apply(store.state, { ...action, ts: Date.now() });
  if (!r.ok) return { ok: false, error: r.error };
  if (!r.noop) {
    setState(r.state);
    persist(r.state);
    if (bc) bc.postMessage(r.state);
  }
  return { ok: true, result: r.result, state: r.state };
}

// ───────────── Autentikasi staf (sesi PHP; login di auth/login.php) ─────────────
export const isStaff = () => (store.mode === 'server' ? !!user() : true);
export const canRoute = (path) => (store.mode !== 'server' ? true : !!user() && (user().routes || []).includes(path));
