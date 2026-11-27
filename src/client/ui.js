// Helper UI: template HTML yang otomatis meng-escape, format, modal, toast, suara.

class Safe { constructor(s) { this.s = s; } toString() { return this.s; } }
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC[c]);
export const raw = (s) => new Safe(String(s));
const toStr = (v) => {
  if (v instanceof Safe) return v.s;
  if (Array.isArray(v)) return v.map(toStr).join('');
  if (v === false || v == null || v === true) return '';
  return esc(v);
};
// html`...` — semua nilai yang disisipkan di-escape kecuali hasil html`` lain atau raw().
export const html = (strings, ...vals) => {
  let out = strings[0];
  vals.forEach((v, i) => { out += toStr(v) + strings[i + 1]; });
  return new Safe(out);
};
export const setHtml = (el, v) => { el.innerHTML = toStr(v); };

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// delegasi event: on(root, 'click', '[data-act]', (e, el) => ...)
export function on(root, type, sel, fn) {
  const h = (e) => { const el = e.target.closest(sel); if (el && root.contains(el)) fn(e, el); };
  root.addEventListener(type, h);
  return () => root.removeEventListener(type, h);
}

// ───────────── Format ─────────────
const nf = new Intl.NumberFormat('id-ID');
export const num = (n) => nf.format(Math.round(n || 0));
export const rp = (n) => 'Rp ' + nf.format(Math.round(n || 0));
export const clock = (ts) => ts ? new Date(ts).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false }).replace('.', ':') : '--:--';
export const dateTime = (ts) => new Date(ts).toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).replace(/\./g, ':');
export const dur = (ms) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
  return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(ss).padStart(2, '0');
};
export const mins = (ms) => Math.max(0, Math.round(ms / 60000));

// elemen dengan data-since="<ts>" otomatis menampilkan lama waktu; data-target="<menit>" memberi warna ok/warn/late
export const since = (ts, target) => raw(`<span class="since" data-since="${Number(ts) || 0}"${target ? ` data-target="${Number(target)}"` : ''}>${dur(Date.now() - ts)}</span>`);
function tick() {
  const now = Date.now();
  document.querySelectorAll('[data-since]').forEach((el) => {
    const t = Number(el.dataset.since);
    if (!t) return;
    const ms = now - t;
    el.textContent = dur(ms);
    const target = Number(el.dataset.target);
    if (target) {
      const r = ms / (target * 60000);
      el.classList.toggle('ok', r < 0.75);
      el.classList.toggle('warn', r >= 0.75 && r < 1);
      el.classList.toggle('late', r >= 1);
    }
  });
  document.querySelectorAll('[data-clock]').forEach((el) => { el.textContent = clock(now); });
}
setInterval(tick, 1000);
export const tickNow = tick;

// ───────────── Toast & modal ─────────────
export function toast(msg, kind = 'info') {
  let box = document.getElementById('toasts');
  if (!box) { box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
  const t = document.createElement('div');
  t.className = 'toast ' + kind;
  t.textContent = msg;
  box.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, kind === 'err' ? 4500 : 2500);
}

// modal({title, body, actions:[{label, kind, value}], wide, onMount}) -> Promise<value|null>
export function modal({ title = '', body = '', actions = [], wide = false, sheet = false, onMount = null, dismissable = true }) {
  return new Promise((resolve) => {
    const wrap = document.createElement('div');
    wrap.className = 'modal-wrap' + (sheet ? ' sheet' : '');
    wrap.innerHTML = `<div class="modal${wide ? ' wide' : ''}" role="dialog" aria-modal="true">
      ${title ? `<div class="modal-h"><h3>${toStr(title instanceof Safe ? title : esc(title))}</h3>${dismissable ? '<button class="x" data-close aria-label="Tutup">✕</button>' : ''}</div>` : ''}
      <div class="modal-b">${toStr(body)}</div>
      ${actions.length ? `<div class="modal-f">${actions.map((a, i) => `<button class="btn ${esc(a.kind || 'ghost')}" data-i="${i}">${esc(a.label)}</button>`).join('')}</div>` : ''}
    </div>`;
    document.body.appendChild(wrap);
    document.body.classList.add('modal-open');
    const close = (v = null) => { wrap.remove(); if (!document.querySelector('.modal-wrap')) document.body.classList.remove('modal-open'); resolve(v); };
    wrap.addEventListener('click', (e) => {
      if (dismissable && (e.target === wrap || e.target.closest('[data-close]'))) return close(null);
      const b = e.target.closest('[data-i]');
      if (b) {
        const a = actions[Number(b.dataset.i)];
        if (!a) return;
        if (a.onClick) { const r = a.onClick(wrap, close); if (r === false) return; }
        else close(a.value ?? true);
      }
    });
    if (onMount) onMount(wrap, close);
    const first = wrap.querySelector('[autofocus],input,select,textarea');
    if (first) setTimeout(() => first.focus(), 30);
  });
}
export const confirmBox = (message, { okLabel = 'Ya, lanjutkan', kind = 'primary', title = 'Konfirmasi' } = {}) =>
  modal({ title, body: html`<p class="msg">${message}</p>`, actions: [{ label: 'Batal', kind: 'ghost', value: false }, { label: okLabel, kind, value: true }] }).then((v) => v === true);
export const askText = (title, label, { placeholder = '', okLabel = 'Simpan' } = {}) =>
  modal({
    title, body: html`<label class="field"><span>${label}</span><input class="input" id="ask-in" placeholder="${placeholder}" maxlength="100" autofocus></label>`,
    actions: [{ label: 'Batal', kind: 'ghost', value: null }, { label: okLabel, kind: 'primary', onClick: (w, close) => close(w.querySelector('#ask-in').value.trim() || ' ') }],
  }).then((v) => (v == null ? null : v.trim()));

// cetak: isi #print-root lalu window.print()
export function printHtml(v) {
  let root = document.getElementById('print-root');
  if (!root) { root = document.createElement('div'); root.id = 'print-root'; document.body.appendChild(root); }
  root.innerHTML = toStr(v);
  setTimeout(() => window.print(), 50);
}

// ───────────── Suara ─────────────
let actx = null;
export function unlockAudio() {
  try {
    if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
  } catch { /* tidak didukung */ }
}
document.addEventListener('pointerdown', unlockAudio, { once: false, passive: true });
export function beep(kind = 'new') {
  if (!actx || actx.state !== 'running') return;
  const notes = kind === 'ready' ? [880, 1175] : kind === 'alert' ? [440, 330, 440] : [660, 880];
  notes.forEach((f, i) => {
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = 'sine'; o.frequency.value = f;
    const t = actx.currentTime + i * 0.16;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.25, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
    o.connect(g).connect(actx.destination);
    o.start(t); o.stop(t + 0.16);
  });
}
export function speak(text) {
  if (!('speechSynthesis' in window)) return false;
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'id-ID'; u.rate = 0.92;
    const v = speechSynthesis.getVoices().find((x) => x.lang && x.lang.toLowerCase().startsWith('id'));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
    return true;
  } catch { return false; }
}

export const statusBadge = (meta) => html`<span class="badge" style="--c:${meta.color}"><i></i>${meta.label}</span>`;
