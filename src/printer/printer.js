// RESTOQU Printer: cetak struk/tiket ke printer thermal lewat browser.
//
// Mode koneksi (disimpan per perangkat di localStorage, karena printer menempel ke perangkat itu):
//   browser   : dialog cetak sistem. Untuk printer USB/LAN yang sudah terpasang driver-nya (Windows/Mac/Linux).
//               Bisa tanpa dialog bila Chrome dijalankan dengan --kiosk-printing.
//   usb       : USB langsung (WebUSB, perintah ESC/POS). Chrome/Edge desktop & Android.
//   bluetooth : Bluetooth Low Energy (Web Bluetooth, ESC/POS). Chrome Android/desktop, Edge.
//   rawbt     : Android + aplikasi RawBT untuk printer Bluetooth klasik (SPP) yang tidak didukung Web Bluetooth.
//
// Dokumen cetak (doc) adalah daftar baris:
//   { t: 'title', v }  { t: 'center', v }  { t: 'text', v }  { t: 'row', l, r, b }  { t: 'big', v }  { t: 'line' }  { t: 'feed', n }

const KEY = 'rq_printer';
const DEFAULT = { mode: 'browser', paper: 58, copies: 1, cut: true, auto: { struk: false, dapur: false, antar: false, antrian: false }, device: null };

// Layanan BLE yang umum dipakai printer thermal murah (Xprinter, MTP, GOOJPRT, Epson TM-m30/P20, dll).
export const BLE_SERVICES = [
  '000018f0-0000-1000-8000-00805f9b34fb',
  'e7810a71-73ae-499d-8c15-faa9aef0c3f2',
  '49535343-fe7d-4ae5-8fa9-9fafd205e455',
  '0000ff00-0000-1000-8000-00805f9b34fb',
  '0000fee7-0000-1000-8000-00805f9b34fb',
  '0000ae30-0000-1000-8000-00805f9b34fb',
  '0000af30-0000-1000-8000-00805f9b34fb',
  '6e400001-b5a3-f393-e0a9-e50e24dcca9e',
];

const ls = () => { try { return window.localStorage; } catch { return null; } };

export function getConfig() {
  try {
    const raw = ls() && ls().getItem(KEY);
    const c = raw ? JSON.parse(raw) : {};
    return { ...DEFAULT, ...c, auto: { ...DEFAULT.auto, ...(c.auto || {}) } };
  } catch { return { ...DEFAULT, auto: { ...DEFAULT.auto } }; }
}
export function saveConfig(patch) {
  const c = { ...getConfig(), ...patch };
  if (patch.auto) c.auto = { ...getConfig().auto, ...patch.auto };
  try { ls() && ls().setItem(KEY, JSON.stringify(c)); } catch { /* penyimpanan penuh/diblokir */ }
  return c;
}
export const cols = (paper) => (Number(paper) === 80 ? 48 : 32);

export const support = () => ({
  usb: typeof navigator !== 'undefined' && !!navigator.usb,
  bluetooth: typeof navigator !== 'undefined' && !!navigator.bluetooth,
  android: typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent),
  secure: typeof window !== 'undefined' && !!window.isSecureContext,
});

// ───────────── Teks → ASCII aman untuk printer thermal ─────────────
const MAP = { '×': 'x', '–': '-', '—': '-', '·': '-', '…': '...', '’': "'", '‘': "'", '“': '"', '”': '"', '↳': '>', '✓': 'v', '•': '*', 'é': 'e', 'è': 'e', 'á': 'a', 'à': 'a', 'ó': 'o', 'ú': 'u', 'í': 'i', 'ñ': 'n' };
export function ascii(s) {
  return String(s ?? '')
    .replace(/[×–—·…’‘“”↳✓•éèáàóúíñ]/g, (c) => MAP[c] || '')
    .replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '')
    .replace(/[^\x20-\x7E\n]/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim();
}
export function wrap(text, width) {
  const out = [];
  for (const para of ascii(text).split('\n')) {
    let line = '';
    for (const word of para.split(' ')) {
      if (!word) continue;
      if (word.length > width) {
        if (line) out.push(line);
        let i = 0;
        for (; i + width < word.length; i += width) out.push(word.slice(i, i + width));
        line = word.slice(i); // potongan terakhir lanjut di baris berjalan
        continue;
      }
      if ((line ? line.length + 1 : 0) + word.length > width) { out.push(line); line = word; } else line = line ? line + ' ' + word : word;
    }
    out.push(line);
  }
  return out;
}
export function row(l, r, width) {
  const R = ascii(r);
  const L = wrap(l, Math.max(4, width - R.length - 1));
  return L.map((x, i) => (i === L.length - 1 ? x + ' '.repeat(Math.max(1, width - x.length - R.length)) + R : x));
}

// ───────────── Encoder ESC/POS ─────────────
const ESC = 0x1b, GS = 0x1d;
export function encode(doc, { paper = 58, cut = true, copies = 1 } = {}) {
  const w = cols(paper);
  const bytes = [];
  const push = (...b) => bytes.push(...b);
  const text = (s) => { for (const ch of ascii(s)) push(ch.charCodeAt(0)); };
  const nl = () => push(0x0a);
  const align = (n) => push(ESC, 0x61, n);
  const bold = (on) => push(ESC, 0x45, on ? 1 : 0);
  const size = (n) => push(GS, 0x21, n);
  for (let c = 0; c < Math.max(1, Math.min(5, copies)); c++) {
    push(ESC, 0x40); // init
    for (const b of doc) {
      if (b.t === 'title') { align(1); bold(true); size(0x11); for (const l of wrap(b.v, Math.floor(w / 2))) { text(l); nl(); } size(0); bold(false); align(0); }
      else if (b.t === 'big') { align(1); bold(true); size(0x11); text(b.v); nl(); size(0); bold(false); align(0); }
      else if (b.t === 'center') { align(1); for (const l of wrap(b.v, w)) { text(l); nl(); } align(0); }
      else if (b.t === 'text') { for (const l of wrap(b.v, w)) { text(l); nl(); } }
      else if (b.t === 'row') { if (b.b) bold(true); for (const l of row(b.l, b.r, w)) { text(l); nl(); } if (b.b) bold(false); }
      else if (b.t === 'line') { text('-'.repeat(w)); nl(); }
      else if (b.t === 'feed') { for (let i = 0; i < (b.n || 1); i++) nl(); }
    }
    push(0x0a, 0x0a, 0x0a);
    if (cut) push(GS, 0x56, 0x42, 0x00); // potong sebagian (diabaikan printer tanpa pisau)
  }
  return new Uint8Array(bytes);
}

// ───────────── Teks polos (pratinjau) & HTML (mode browser) ─────────────
export function toText(doc, paper = 58) {
  const w = cols(paper);
  const c = (s) => { const x = ascii(s); const p = Math.max(0, Math.floor((w - x.length) / 2)); return ' '.repeat(p) + x; };
  const out = [];
  for (const b of doc) {
    if (b.t === 'title' || b.t === 'big' || b.t === 'center') wrap(b.v, w).forEach((l) => out.push(c(l)));
    else if (b.t === 'text') out.push(...wrap(b.v, w));
    else if (b.t === 'row') out.push(...row(b.l, b.r, w));
    else if (b.t === 'line') out.push('-'.repeat(w));
    else if (b.t === 'feed') for (let i = 0; i < (b.n || 1); i++) out.push('');
  }
  return out.join('\n');
}
const escHtml = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export function toHtml(doc, paper = 58) {
  const body = doc.map((b) => {
    if (b.t === 'title') return `<div class="rqp-t">${escHtml(b.v)}</div>`;
    if (b.t === 'big') return `<div class="rqp-big">${escHtml(b.v)}</div>`;
    if (b.t === 'center') return `<div class="rqp-c">${escHtml(b.v)}</div>`;
    if (b.t === 'text') return `<div>${escHtml(b.v)}</div>`;
    if (b.t === 'row') return `<div class="rqp-r${b.b ? ' rqp-b' : ''}"><span>${escHtml(b.l)}</span><span>${escHtml(b.r)}</span></div>`;
    if (b.t === 'line') return '<hr>';
    if (b.t === 'feed') return '<br>'.repeat(b.n || 1);
    return '';
  }).join('');
  return `<div class="rqp" style="width:${Number(paper) === 80 ? 72 : 48}mm">${body}</div>`;
}
const PRINT_CSS = `@page{margin:0;size:auto}html,body{margin:0;padding:0;background:#fff}
.rqp{font:12px/1.35 'Courier New',ui-monospace,monospace;color:#000;padding:2mm 3mm}
.rqp-t{text-align:center;font-weight:800;font-size:16px;margin-bottom:2px}.rqp-big{text-align:center;font-weight:900;font-size:28px;margin:4px 0}
.rqp-c{text-align:center}.rqp-r{display:flex;justify-content:space-between;gap:6px}.rqp-b{font-weight:800}
.rqp hr{border:0;border-top:1px dashed #000;margin:4px 0}`;

function printViaBrowser(doc, cfg) {
  return new Promise((resolve) => {
    const f = document.createElement('iframe');
    f.setAttribute('aria-hidden', 'true');
    f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';
    document.body.appendChild(f);
    const d = f.contentWindow.document;
    const copies = Array.from({ length: Math.max(1, Math.min(5, cfg.copies || 1)) }, () => toHtml(doc, cfg.paper)).join('<div style="page-break-after:always"></div>');
    d.open(); d.write(`<!doctype html><html><head><meta charset="utf-8"><style>${PRINT_CSS}</style></head><body>${copies}</body></html>`); d.close();
    setTimeout(() => {
      try { f.contentWindow.focus(); f.contentWindow.print(); } catch { /* diblokir */ }
      setTimeout(() => { f.remove(); resolve({ ok: true }); }, 1000);
    }, 150);
  });
}

// ───────────── Bluetooth (BLE) ─────────────
let ble = null; // { device, char }
async function bleFindChar(server) {
  const services = await server.getPrimaryServices().catch(() => []);
  for (const svc of services) {
    const chars = await svc.getCharacteristics().catch(() => []);
    const c = chars.find((x) => x.properties.writeWithoutResponse) || chars.find((x) => x.properties.write);
    if (c) return c;
  }
  return null;
}
async function bleOpen(device) {
  const server = device.gatt.connected ? device.gatt : await device.gatt.connect();
  const char = await bleFindChar(server);
  if (!char) throw new Error('Printer tidak menyediakan jalur tulis Bluetooth. Kemungkinan printer memakai Bluetooth klasik: pakai mode RawBT (Android).');
  ble = { device, char };
  device.addEventListener('gattserverdisconnected', () => { if (ble && ble.device === device) ble.char = null; }, { once: true });
  return ble;
}
export async function connectBluetooth() {
  if (!navigator.bluetooth) throw new Error('Browser ini tidak mendukung Web Bluetooth. Pakai Chrome di Android/Windows/Mac/Linux, atau mode RawBT.');
  const device = await navigator.bluetooth.requestDevice({ acceptAllDevices: true, optionalServices: BLE_SERVICES });
  await bleOpen(device);
  saveConfig({ mode: 'bluetooth', device: { type: 'bluetooth', name: device.name || 'Printer Bluetooth', id: device.id } });
  return { name: device.name || 'Printer Bluetooth' };
}
async function bleReconnect() {
  if (ble && ble.char && ble.device.gatt.connected) return ble;
  if (ble && ble.device) return bleOpen(ble.device);
  // Chrome (fitur getDevices) bisa menyambung ulang tanpa memilih lagi
  const saved = getConfig().device;
  if (navigator.bluetooth && navigator.bluetooth.getDevices && saved) {
    const list = await navigator.bluetooth.getDevices();
    const d = list.find((x) => x.id === saved.id) || list[0];
    if (d) return bleOpen(d);
  }
  throw new Error('Printer Bluetooth belum tersambung. Buka Pengaturan Printer lalu ketuk "Sambungkan Bluetooth".');
}
async function bleWrite(data) {
  const { char } = await bleReconnect();
  const size = 100;
  for (let i = 0; i < data.length; i += size) {
    const part = data.slice(i, i + size);
    if (char.writeValueWithoutResponse && char.properties.writeWithoutResponse) await char.writeValueWithoutResponse(part);
    else await char.writeValue(part);
    await new Promise((r) => setTimeout(r, 20));
  }
}

// ───────────── USB (WebUSB) ─────────────
let usb = null; // { device, ep, iface }
async function usbOpen(device) {
  if (!device.opened) await device.open();
  if (device.configuration === null) await device.selectConfiguration(1);
  let pick = null;
  for (const itf of device.configuration.interfaces) {
    for (const alt of itf.alternates) {
      const out = alt.endpoints.find((e) => e.direction === 'out' && e.type === 'bulk');
      if (out && (!pick || alt.interfaceClass === 7)) pick = { iface: itf.interfaceNumber, ep: out.endpointNumber, cls: alt.interfaceClass };
    }
  }
  if (!pick) throw new Error('Perangkat USB ini bukan printer yang bisa ditulis langsung.');
  try { await device.claimInterface(pick.iface); } catch {
    throw new Error('Printer sedang dipakai driver sistem. Di Windows, ganti driver ke WinUSB (aplikasi Zadig) atau pakai mode "Dialog cetak (driver)". Di Linux, beri izin udev.');
  }
  usb = { device, ...pick };
  return usb;
}
export async function connectUsb() {
  if (!navigator.usb) throw new Error('Browser ini tidak mendukung WebUSB. Pakai Chrome/Edge, atau mode "Dialog cetak (driver)".');
  const device = await navigator.usb.requestDevice({ filters: [] });
  await usbOpen(device);
  saveConfig({ mode: 'usb', device: { type: 'usb', name: device.productName || 'Printer USB', vendorId: device.vendorId, productId: device.productId } });
  return { name: device.productName || 'Printer USB' };
}
async function usbReconnect() {
  if (usb && usb.device.opened) return usb;
  const saved = getConfig().device;
  const list = navigator.usb ? await navigator.usb.getDevices() : [];
  const d = list.find((x) => saved && x.vendorId === saved.vendorId && x.productId === saved.productId) || list[0];
  if (!d) throw new Error('Printer USB belum tersambung. Buka Pengaturan Printer lalu ketuk "Sambungkan USB".');
  return usbOpen(d);
}
async function usbWrite(data) {
  const u = await usbReconnect();
  for (let i = 0; i < data.length; i += 4096) await u.device.transferOut(u.ep, data.slice(i, i + 4096));
}

// ───────────── RawBT (Android) ─────────────
function b64(bytes) { let s = ''; for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]); return btoa(s); }
function rawbtWrite(data) { window.location.href = 'rawbt:base64,' + b64(data); }

// ───────────── API utama ─────────────
export async function printDoc(doc, override = {}) {
  const cfg = { ...getConfig(), ...override };
  try {
    if (cfg.mode === 'browser') return await printViaBrowser(doc, cfg);
    const data = encode(doc, cfg);
    if (cfg.mode === 'bluetooth') await bleWrite(data);
    else if (cfg.mode === 'usb') await usbWrite(data);
    else if (cfg.mode === 'rawbt') rawbtWrite(data);
    else return await printViaBrowser(doc, cfg);
    return { ok: true };
  } catch (e) {
    return { ok: false, error: (e && e.message) || 'Gagal mencetak' };
  }
}
export async function disconnect() {
  try { if (ble && ble.device.gatt.connected) ble.device.gatt.disconnect(); } catch { /* */ }
  try { if (usb && usb.device.opened) await usb.device.close(); } catch { /* */ }
  ble = null; usb = null;
  saveConfig({ device: null });
}
export function statusText() {
  const c = getConfig();
  const names = { browser: 'Dialog cetak (driver USB/LAN)', usb: 'USB langsung', bluetooth: 'Bluetooth', rawbt: 'RawBT (Android)' };
  return names[c.mode] + (c.device ? ' · ' + c.device.name : '') + ' · ' + c.paper + 'mm';
}

/** Hanya cetak otomatis sekali per kunci (mis. id pesanan) di perangkat ini. */
export function once(key) {
  try {
    const k = 'rq_printed', list = JSON.parse(ls().getItem(k) || '[]');
    if (list.includes(key)) return false;
    list.push(key);
    ls().setItem(k, JSON.stringify(list.slice(-300)));
    return true;
  } catch { return true; }
}

// ───────────── Template dokumen ─────────────
export function header(h = {}) {
  const out = [{ t: 'title', v: h.name || 'RESTOQU' }];
  if (h.address) out.push({ t: 'center', v: h.address });
  if (h.phone) out.push({ t: 'center', v: 'Telp ' + h.phone });
  return out;
}
export function footer(h = {}) {
  return [{ t: 'line' }, { t: 'center', v: h.footer || 'Terima kasih atas kunjungan Anda' }];
}
export const money = (n) => 'Rp ' + Math.round(Number(n) || 0).toLocaleString('id-ID');
export const num = (n) => Math.round(Number(n) || 0).toLocaleString('id-ID');

export function testDoc(h = {}, paper = 58) {
  return [...header(h), { t: 'line' }, { t: 'center', v: 'TES PRINTER' }, { t: 'text', v: 'Lebar kertas ' + paper + 'mm (' + cols(paper) + ' karakter)' },
    { t: 'row', l: '1x Nasi Goreng Spesial Pedas Level 3', r: num(28000) }, { t: 'row', l: '2x Es Teh Manis', r: num(10000) },
    { t: 'row', l: 'TOTAL', r: money(38000), b: true }, { t: 'text', v: new Date().toLocaleString('id-ID') }, ...footer(h)];
}
