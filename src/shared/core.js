// RESTOQU Dine-In — inti logika (dipakai bersama oleh browser dan server Node).
// Semua perubahan data lewat apply(state, action) sehingga aturan SOP terpusat dan bisa diuji.

export const STATUS_META = {
  free:    { label: 'Kosong',            color: '#94A3B8', emoji: '🪑' },
  seated:  { label: 'Tamu Duduk',        color: '#A78BFA', emoji: '🙋' },
  ordered: { label: 'Sudah Order',       color: '#60A5FA', emoji: '📝' },
  paid:    { label: 'Sudah Bayar',       color: '#2DD4BF', emoji: '💳' },
  cooking: { label: 'Sedang Diproses',   color: '#FB923C', emoji: '🔥' },
  ready:   { label: 'Siap Diantar',      color: '#FACC15', emoji: '🔔' },
  served:  { label: 'Tersaji',           color: '#22C55E', emoji: '🍽️' },
  dirty:   { label: 'Perlu Dibersihkan', color: '#F43F5E', emoji: '🧹' },
};
export const STATUS_ORDER = ['free', 'seated', 'ordered', 'paid', 'cooking', 'ready', 'served', 'dirty'];
// urutan tahap pesanan aktif; meja menampilkan tahap paling awal yang belum selesai
const STAGE_RANK = ['ordered', 'paid', 'cooking', 'ready', 'served'];

export const PAY_METHODS = { cash: 'Tunai', qris: 'QRIS', card: 'Kartu Debit/Kredit', ewallet: 'E-Wallet' };
export const PUBLIC_ACTIONS = ['ORDER_CREATE', 'GUEST_ADD'];

export const DEFAULT_SETTINGS = {
  name: 'RESTOQU',
  tax: 10,            // PB1 restoran (%)
  service: 5,         // service charge (%)
  rounding: 100,      // pembulatan total (Rp), 0 = tanpa pembulatan
  payFirst: true,     // true: bayar di depan, dapur baru masak setelah lunas
  targetMin: 15,      // target waktu saji (menit) -> pewarna timer dapur
  demoQris: true,     // tombol simulasi "pembayaran QRIS berhasil" di layar pelanggan
  baseUrl: '',        // alamat dasar untuk QR meja
  tzOffsetMin: 420,   // WIB
};

export const uid = (p = 'x') => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const pad3 = (n) => String(n).padStart(3, '0');
const clean = (x, max) => String(x ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);
const isInt = (n) => Number.isInteger(n);
export const dayKey = (ts, tz = 420) => new Date(ts + tz * 60000).toISOString().slice(0, 10);
export const spellNo = (no) => String(no).replace('-', ' ').split('').join(' ').replace(/\s+/g, ' ');

// ───────────── Tagihan ─────────────
export function discountValue(subtotal, d) {
  if (!d || !d.value) return 0;
  const v = Number(d.value);
  if (!(v > 0)) return 0;
  if (d.type === 'pct') return Math.min(subtotal, Math.round((subtotal * Math.min(v, 100)) / 100));
  return Math.min(subtotal, Math.round(v));
}

// Hitung tagihan satu atau beberapa pesanan (satu meja). Diskon dibagi proporsional.
export function billOrders(orders, discount, rounding = 0) {
  const subtotal = orders.reduce((a, o) => a + o.subtotal, 0);
  const dTotal = discountValue(subtotal, discount);
  let allocated = 0, service = 0, tax = 0;
  orders.forEach((o, i) => {
    const share = i === orders.length - 1 ? dTotal - allocated : Math.round((dTotal * o.subtotal) / (subtotal || 1));
    allocated += share;
    const net = o.subtotal - share;
    const sv = Math.round((net * o.rates.service) / 100);
    const tx = Math.round(((net + sv) * o.rates.tax) / 100);
    service += sv; tax += tx;
  });
  const raw = subtotal - dTotal + service + tax;
  const total = rounding > 0 ? Math.round(raw / rounding) * rounding : raw;
  return { subtotal, discount: dTotal, service, tax, rounding: total - raw, total };
}

// ───────────── Selektor ─────────────
export const isActive = (o) => o.status !== 'done' && o.status !== 'cancelled';
export function stageOf(o) {
  if (o.status === 'ordered') return o.paid ? 'paid' : 'ordered';
  return o.status;
}
export const inKitchenQueue = (o, settings) => o.status === 'ordered' && (o.paid || !settings.payFirst);

export function tableInfo(state, table) {
  const orders = state.orders.filter((o) => o.tableId === table.id && isActive(o));
  let status = 'free';
  if (orders.length) {
    status = orders.map(stageOf).reduce((min, s) => (STAGE_RANK.indexOf(s) < STAGE_RANK.indexOf(min) ? s : min));
  } else if (table.dirty) status = 'dirty';
  else if (table.hold) status = 'seated';
  const unpaid = orders.filter((o) => !o.paid);
  const since = orders.length ? Math.min(...orders.map((o) => o.ts.created)) : table.hold ? table.hold.ts : null;
  const pax = (table.hold && table.hold.pax) || orders.map((o) => o.pax || 0).find(Boolean) || null;
  return {
    status, orders, since, pax,
    hasReady: orders.some((o) => o.status === 'ready'),
    unpaid, unpaidTotal: unpaid.length ? billOrders(unpaid, null, state.settings.rounding).total : 0,
  };
}

export const findTable = (state, id) => state.tables.find((t) => t.id === id);
export const tableLabel = (state, id) => { const t = findTable(state, id); return t ? 'Meja ' + t.no : '-'; };

// ───────────── Data awal ─────────────
const MENU = [
  ['Nasi Goreng Spesial', 'Makanan Utama', 28000, '🍛', 'Telur, ayam suwir, kerupuk', 8],
  ['Mie Goreng Jawa', 'Makanan Utama', 26000, '🍜', 'Bumbu manis gurih khas Jawa', 8],
  ['Ayam Goreng Kremes', 'Makanan Utama', 32000, '🍗', 'Dengan nasi, lalapan, sambal', 12],
  ['Rendang Sapi', 'Makanan Utama', 42000, '🥩', 'Masak 4 jam, bumbu Padang', 6],
  ['Nasi Putih', 'Makanan Utama', 6000, '🍚', '', 2],
  ['Ayam Bakar Madu', 'Sate & Bakar', 34000, '🍖', 'Bumbu bacem, dibakar arang', 14],
  ['Sate Ayam (10 tusuk)', 'Sate & Bakar', 30000, '🍢', 'Bumbu kacang, lontong', 12],
  ['Ikan Nila Bakar', 'Sate & Bakar', 38000, '🐟', 'Sambal dabu-dabu', 15],
  ['Soto Ayam', 'Sup & Sayur', 24000, '🍲', 'Kuah kuning, soun, telur', 7],
  ['Sop Buntut', 'Sup & Sayur', 52000, '🍖', 'Kuah bening, wortel, kentang', 10],
  ['Gado-gado', 'Sup & Sayur', 22000, '🥗', 'Sayur rebus, bumbu kacang', 6],
  ['Cap Cay Kuah', 'Sup & Sayur', 27000, '🥬', 'Sayur segar, bakso, udang', 9],
  ['Kentang Goreng', 'Camilan', 18000, '🍟', 'Saus sambal & mayones', 6],
  ['Pisang Goreng Keju', 'Camilan', 17000, '🍌', 'Keju, susu kental manis', 6],
  ['Tahu Crispy', 'Camilan', 15000, '🥟', 'Cabai garam', 6],
  ['Es Teh Manis', 'Minuman', 7000, '🧋', '', 2],
  ['Es Jeruk Peras', 'Minuman', 12000, '🥤', 'Jeruk segar', 3],
  ['Kopi Susu Gula Aren', 'Minuman', 20000, '☕', '', 4],
  ['Jus Alpukat', 'Minuman', 18000, '🥑', 'Dengan susu coklat', 4],
  ['Air Mineral', 'Minuman', 5000, '💧', '', 1],
  ['Es Campur', 'Dessert', 20000, '🍧', 'Kolang-kaling, alpukat, sirup', 5],
  ['Pudding Coklat', 'Dessert', 16000, '🍮', 'Saus vanila', 3],
];
const CATS = ['Makanan Utama', 'Sate & Bakar', 'Sup & Sayur', 'Camilan', 'Minuman', 'Dessert'];

const TABLES = [
  // no, zona, kursi, bentuk, x, z, rot
  ['1', 'Indoor', 2, 'round', -9, -2.5, 0],
  ['2', 'Indoor', 2, 'round', -9, 1, 0],
  ['3', 'Indoor', 4, 'square', -5.5, -3, 0],
  ['4', 'Indoor', 4, 'square', -5.5, 1, 0],
  ['5', 'Indoor', 4, 'square', -5.5, 4.8, 0],
  ['6', 'Indoor', 4, 'square', -1.5, -3, 0],
  ['7', 'Indoor', 6, 'long', -1.5, 1.2, 0],
  ['8', 'Indoor', 4, 'square', -1.5, 4.8, 0],
  ['9', 'Teras', 4, 'round', 8, -3, 0],
  ['10', 'Teras', 4, 'round', 8, 0.5, 0],
  ['11', 'Teras', 6, 'long', 8, 4.2, 0],
  ['12', 'Indoor', 2, 'round', -9, 4.8, 0],
];

export const DEFAULT_ZONES = [
  { name: 'Indoor', icon: '🏠' }, { name: 'Outdoor', icon: '🌳' }, { name: 'Teras', icon: '☂️' },
  { name: 'Halaman Depan', icon: '🌿' }, { name: 'VIP', icon: '⭐' },
];
const zoneIdx = (zones, name) => zones.findIndex((z) => z.name.toLowerCase() === String(name || '').toLowerCase());
/** Daftar zona berurutan; zona yang dipakai meja tapi belum terdaftar ikut ditampilkan. */
export function zonesOf(s) {
  const list = (s.zones && s.zones.length ? s.zones : DEFAULT_ZONES).map((z) => ({ ...z }));
  for (const t of s.tables || []) if (t.zone && zoneIdx(list, t.zone) < 0) list.push({ name: t.zone, icon: '📍' });
  return list;
}

export function emptyState() {
  return {
    v: 1, rev: 0,
    settings: { ...DEFAULT_SETTINGS },
    cats: [...CATS],
    zones: DEFAULT_ZONES.map((z) => ({ ...z })),
    menu: MENU.map(([name, cat, price, emoji, desc, prep], i) => ({ id: 'm' + (i + 1), name, cat, price, emoji, desc, prep, avail: true })),
    tables: TABLES.map(([no, zone, seats, shape, x, z, rot]) => ({ id: 'T' + no, no, zone, seats, shape, x, z, rot, hold: null, dirty: false })),
    orders: [], payments: [], guests: [], calls: [],
    counters: { day: '', dine: 0, take: 0, guest: 0, call: 0 },
  };
}

// Data demo dibuat dengan menjalankan aksi sungguhan pada timestamp lampau,
// sehingga seluruh aturan SOP ikut teruji setiap kali demo dimuat.
export function demoState(now = Date.now()) {
  let s = emptyState();
  const min = 60000;
  const run = (a) => { const r = apply(s, a); if (!r.ok) throw new Error('demo: ' + a.type + ' ' + r.error); s = r.state; };
  const order = (id, type, tableId, items, ago, customer = '', pax = null) =>
    run({ type: 'ORDER_CREATE', id, orderType: type, tableId, items, customer, pax, ts: now - ago * min });
  const pay = (id, ids, method, ago) =>
    run({ type: 'ORDER_PAY', id, ids, method, received: 1000000, ts: now - ago * min });
  const st = (id, to, ago) => run({ type: 'ORDER_STATUS', id, to, ts: now - ago * min });
  const it = (m, qty = 1, note = '') => ({ menuId: m, qty, note });

  // Meja 3: sudah tersaji
  order('o1', 'dine', 'T3', [it('m1', 2), it('m16', 2), it('m3')], 24, '', 3);
  pay('p1', ['o1'], 'qris', 23); st('o1', 'cooking', 22); st('o1', 'ready', 10); st('o1', 'served', 7);
  // Meja 4: sedang diproses
  order('o2', 'dine', 'T4', [it('m9', 2), it('m6', 1, 'Tidak pedas'), it('m17', 2)], 9, '', 3);
  pay('p2', ['o2'], 'cash', 8); st('o2', 'cooking', 6);
  // Meja 5: sudah bayar, antre dapur
  order('o3', 'dine', 'T5', [it('m4', 1), it('m5', 1), it('m18', 1)], 3, '', 2);
  pay('p3', ['o3'], 'qris', 2);
  // Meja 6: sudah order, belum bayar
  order('o4', 'dine', 'T6', [it('m11', 1), it('m12', 1), it('m16', 2)], 1, '', 2);
  // Meja 7: siap diantar
  order('o5', 'dine', 'T7', [it('m7', 3), it('m2', 2), it('m19', 3), it('m21', 1)], 16, '', 5);
  pay('p5', ['o5'], 'card', 15); st('o5', 'cooking', 14); st('o5', 'ready', 1);
  // Meja 8: perlu dibersihkan
  order('o6', 'dine', 'T8', [it('m1', 1), it('m16', 1)], 50, '', 1);
  pay('p6', ['o6'], 'cash', 49); st('o6', 'cooking', 48); st('o6', 'ready', 42); st('o6', 'served', 40); st('o6', 'done', 4);
  // Bawa pulang
  order('o7', 'take', null, [it('m3', 2), it('m5', 2)], 7, 'Bu Sari');
  pay('p7', ['o7'], 'qris', 6); st('o7', 'cooking', 5);
  order('o8', 'take', null, [it('m13', 2), it('m17', 2)], 13, 'Dimas');
  pay('p8', ['o8'], 'ewallet', 12); st('o8', 'cooking', 11); st('o8', 'ready', 2);
  // Antrian tamu
  run({ type: 'GUEST_ADD', id: 'g0', name: 'Andi', pax: 2, ts: now - 20 * min });
  run({ type: 'GUEST_ADD', id: 'g1', name: 'Pak Hendra', pax: 4, ts: now - 12 * min });
  run({ type: 'GUEST_ADD', id: 'g2', name: 'Keluarga Wulan', pax: 6, ts: now - 8 * min });
  run({ type: 'GUEST_ADD', id: 'g3', name: 'Rina', pax: 2, ts: now - 4 * min });
  run({ type: 'GUEST_SEAT', id: 'g0', tableId: 'T1', ts: now - 2 * min });
  run({ type: 'GUEST_CALL', id: 'g1', ts: now - 1 * min });
  return s;
}

// ───────────── Reducer ─────────────
function pushCall(s, kind, text, spoken, ref, ts) {
  s.counters.call++;
  s.calls.push({ id: 'c' + s.counters.call, kind, text, spoken, ref, ts });
  if (s.calls.length > 30) s.calls = s.calls.slice(-30);
}
function rollDay(s, ts) {
  const d = dayKey(ts, s.settings.tzOffsetMin);
  if (s.counters.day !== d) { s.counters.day = d; s.counters.dine = 0; s.counters.take = 0; s.counters.guest = 0; }
}
const ERR = (msg) => ({ error: msg });
const getOrder = (s, id) => s.orders.find((o) => o.id === id);
const getGuest = (s, id) => s.guests.find((g) => g.id === id);
const tableBusy = (s, t) => s.orders.some((o) => o.tableId === t.id && isActive(o)) || t.hold || t.dirty;

const NEXT = { ordered: 'cooking', cooking: 'ready', ready: 'served', served: 'done' };
const PREV = { cooking: 'ordered', ready: 'cooking', served: 'ready' };

const handlers = {
  ORDER_CREATE(s, a) {
    if (!a.id || typeof a.id !== 'string') return ERR('ID pesanan tidak valid');
    if (getOrder(s, a.id)) return { noop: true };
    const type = a.orderType;
    if (type !== 'dine' && type !== 'take') return ERR('Jenis pesanan tidak valid');
    let table = null;
    if (type === 'dine') {
      table = findTable(s, a.tableId);
      if (!table) return ERR('Meja tidak ditemukan');
      if (table.dirty) return ERR('Meja ' + table.no + ' belum dibersihkan, pilih meja lain');
    }
    if (!Array.isArray(a.items) || !a.items.length || a.items.length > 60) return ERR('Keranjang kosong');
    const items = [];
    for (const raw of a.items) {
      const m = s.menu.find((x) => x.id === raw.menuId);
      if (!m) return ERR('Menu tidak ditemukan');
      if (!m.avail) return ERR(m.name + ' sedang habis');
      const qty = Number(raw.qty);
      if (!isInt(qty) || qty < 1 || qty > 99) return ERR('Jumlah tidak valid');
      items.push({ menuId: m.id, name: m.name, emoji: m.emoji, price: m.price, qty, note: clean(raw.note, 120) });
    }
    rollDay(s, a.ts);
    const n = ++s.counters[type === 'dine' ? 'dine' : 'take'];
    const subtotal = items.reduce((t, i) => t + i.price * i.qty, 0);
    const pax = table ? (table.hold && table.hold.pax) || (isInt(a.pax) && a.pax > 0 && a.pax <= 30 ? a.pax : null) : null;
    s.orders.push({
      id: a.id, no: (type === 'dine' ? 'D-' : 'T-') + pad3(n), type, tableId: table ? table.id : null,
      customer: clean(a.customer, 40), note: clean(a.note, 200), pax, items, subtotal,
      rates: { tax: s.settings.tax, service: s.settings.service },
      status: 'ordered', paid: false, payId: null, ts: { created: a.ts },
    });
    if (table) table.hold = null;
    return {};
  },

  ORDER_PAY(s, a) {
    if (a.id && s.payments.some((p) => p.id === a.id)) return { noop: true };
    if (a.ref && s.payments.some((p) => p.ref === a.ref)) return { noop: true };
    if (!Array.isArray(a.ids) || !a.ids.length) return ERR('Pilih pesanan yang dibayar');
    if (!PAY_METHODS[a.method]) return ERR('Metode pembayaran tidak valid');
    const orders = a.ids.map((id) => getOrder(s, id));
    if (orders.some((o) => !o)) return ERR('Pesanan tidak ditemukan');
    if (orders.some((o) => o.paid)) return ERR('Pesanan sudah dibayar');
    if (orders.some((o) => o.status === 'cancelled')) return ERR('Pesanan sudah dibatalkan');
    if (orders.length > 1 && orders.some((o) => o.tableId !== orders[0].tableId || o.type !== 'dine')) {
      return ERR('Pembayaran gabungan hanya untuk pesanan di meja yang sama');
    }
    const bill = billOrders(orders, a.discount, s.settings.rounding);
    let received = bill.total, change = 0;
    if (a.method === 'cash') {
      received = Number(a.received);
      if (!(received >= bill.total)) return ERR('Uang diterima kurang dari total tagihan');
      change = received - bill.total;
    }
    if (a.expectedTotal != null && Number(a.expectedTotal) !== bill.total) return ERR('Jumlah pembayaran tidak sesuai tagihan');
    const id = a.id || uid('p');
    s.payments.push({
      id, ids: a.ids.slice(), method: a.method, ref: clean(a.ref, 60), ...bill, received, change,
      discountSpec: a.discount && a.discount.value ? { type: a.discount.type === 'pct' ? 'pct' : 'amt', value: Number(a.discount.value) } : null,
      by: clean(a.by, 30), ts: a.ts,
    });
    orders.forEach((o) => { o.paid = true; o.payId = id; o.ts.paid = a.ts; });
    return { result: { paymentId: id } };
  },

  ORDER_STATUS(s, a) {
    const o = getOrder(s, a.id);
    if (!o) return ERR('Pesanan tidak ditemukan');
    if (NEXT[o.status] !== a.to) return ERR('Perubahan status tidak valid');
    if (a.to === 'cooking' && !(o.paid || !s.settings.payFirst)) return ERR('Pesanan belum dibayar');
    if (a.to === 'done' && !o.paid) return ERR('Pesanan belum dibayar — arahkan tamu ke kasir');
    if (o.type === 'take' && a.to === 'served' && !o.paid) return ERR('Bayar dulu sebelum pesanan diserahkan');
    o.status = a.to; o.ts[a.to] = a.ts;
    if (o.type === 'take') {
      if (a.to === 'ready') {
        pushCall(s, 'order', `Pesanan nomor ${o.no}${o.customer ? ' atas nama ' + o.customer : ''} sudah siap, silakan diambil`,
          `Pesanan nomor ${spellNo(o.no)}${o.customer ? ' atas nama ' + o.customer : ''} sudah siap, silakan diambil`, o.id, a.ts);
      }
      if (a.to === 'served') { o.status = 'done'; o.ts.done = a.ts; }
    } else if (a.to === 'done') {
      const others = s.orders.some((x) => x.id !== o.id && x.tableId === o.tableId && isActive(x));
      if (!others) { const t = findTable(s, o.tableId); if (t) t.dirty = true; }
    }
    return {};
  },

  ORDER_REWIND(s, a) {
    const o = getOrder(s, a.id);
    if (!o) return ERR('Pesanan tidak ditemukan');
    const prev = PREV[o.status];
    if (!prev) return ERR('Status tidak bisa dikembalikan');
    delete o.ts[o.status];
    o.status = prev;
    return {};
  },

  ORDER_CANCEL(s, a) {
    const o = getOrder(s, a.id);
    if (!o) return ERR('Pesanan tidak ditemukan');
    if (!['ordered', 'cooking', 'ready'].includes(o.status)) return ERR('Pesanan tidak bisa dibatalkan pada tahap ini');
    o.status = 'cancelled';
    o.cancel = { reason: clean(a.reason, 100) || 'Dibatalkan', ts: a.ts, refundDue: o.paid };
    return {};
  },

  GUEST_ADD(s, a) {
    if (!a.id || getGuest(s, a.id)) return getGuest(s, a.id) ? { noop: true } : ERR('ID tidak valid');
    const pax = Number(a.pax);
    if (!isInt(pax) || pax < 1 || pax > 30) return ERR('Jumlah tamu 1–30 orang');
    rollDay(s, a.ts);
    const n = ++s.counters.guest;
    s.guests.push({
      id: a.id, no: 'W-' + pad3(n), name: clean(a.name, 40) || 'Tamu', pax, phone: clean(a.phone, 20),
      status: 'waiting', calls: 0, tableId: null, ts: { created: a.ts },
    });
    return { result: { no: 'W-' + pad3(n) } };
  },

  GUEST_CALL(s, a) {
    const g = getGuest(s, a.id);
    if (!g) return ERR('Tamu tidak ditemukan');
    if (!['waiting', 'called', 'skipped'].includes(g.status)) return ERR('Tamu sudah tidak dalam antrian');
    g.status = 'called'; g.calls++; g.ts.called = a.ts;
    const t = a.tableId ? findTable(s, a.tableId) : null;
    const dest = t ? 'meja ' + t.no : 'petugas penerima tamu';
    pushCall(s, 'guest', `Nomor antrian ${g.no}, atas nama ${g.name}, ${g.pax} orang, silakan menuju ${dest}`,
      `Nomor antrian ${spellNo(g.no)}, atas nama ${g.name}, ${g.pax} orang, silakan menuju ${dest}`, g.id, a.ts);
    return {};
  },

  GUEST_SEAT(s, a) {
    const g = getGuest(s, a.id);
    if (!g) return ERR('Tamu tidak ditemukan');
    if (!['waiting', 'called', 'skipped'].includes(g.status)) return ERR('Tamu sudah tidak dalam antrian');
    const t = findTable(s, a.tableId);
    if (!t) return ERR('Meja tidak ditemukan');
    if (tableBusy(s, t)) return ERR('Meja ' + t.no + ' sedang tidak kosong');
    t.hold = { guestId: g.id, name: g.name, pax: g.pax, ts: a.ts };
    g.status = 'seated'; g.tableId = t.id; g.ts.seated = a.ts;
    return {};
  },

  GUEST_SKIP(s, a) {
    const g = getGuest(s, a.id);
    if (!g || !['waiting', 'called'].includes(g.status)) return ERR('Tamu tidak bisa dilewati');
    g.status = 'skipped';
    return {};
  },

  GUEST_CANCEL(s, a) {
    const g = getGuest(s, a.id);
    if (!g || !['waiting', 'called', 'skipped'].includes(g.status)) return ERR('Antrian tidak bisa dibatalkan');
    g.status = 'cancelled'; g.ts.cancelled = a.ts;
    return {};
  },

  TABLE_RELEASE(s, a) {
    const t = findTable(s, a.tableId);
    if (!t) return ERR('Meja tidak ditemukan');
    if (t.hold) {
      const g = getGuest(s, t.hold.guestId);
      if (g && g.status === 'seated') { g.status = 'cancelled'; g.ts.cancelled = a.ts; }
    }
    t.hold = null;
    return {};
  },

  TABLE_CLEAN(s, a) {
    const t = findTable(s, a.tableId);
    if (!t) return ERR('Meja tidak ditemukan');
    t.dirty = false;
    return {};
  },

  TABLE_UPSERT(s, a) {
    const x = a.table || {};
    const no = clean(x.no, 6);
    if (!no) return ERR('Nomor meja wajib diisi');
    if (!['round', 'square', 'long'].includes(x.shape)) return ERR('Bentuk meja tidak valid');
    const seats = Number(x.seats);
    if (!isInt(seats) || seats < 1 || seats > 20) return ERR('Jumlah kursi 1–20');
    const num = (v, lo, hi) => Math.max(lo, Math.min(hi, Number.isFinite(Number(v)) ? Number(v) : 0));
    s.zones = s.zones || DEFAULT_ZONES.map((z) => ({ ...z }));
    let zone = clean(x.zone, 20) || (s.zones[0] ? s.zones[0].name : 'Indoor');
    const zi = zoneIdx(s.zones, zone);
    if (zi < 0) { if (s.zones.length >= 30) return ERR('Maksimal 30 zona'); s.zones.push({ name: zone, icon: '📍' }); } else zone = s.zones[zi].name;
    const rec = { no, zone, seats, shape: x.shape, x: num(x.x, -11, 11), z: num(x.z, -7, 7), rot: num(x.rot, -360, 360) };
    if (s.tables.some((t) => t.no === no && t.id !== x.id)) return ERR('Nomor meja ' + no + ' sudah dipakai');
    const cur = x.id && findTable(s, x.id);
    if (cur) Object.assign(cur, rec);
    else s.tables.push({ id: x.id || uid('T'), ...rec, hold: null, dirty: false });
    return {};
  },

  ZONE_UPSERT(s, a) {
    s.zones = s.zones || DEFAULT_ZONES.map((z) => ({ ...z }));
    const name = clean(a.name, 20), icon = clean(a.icon, 4) || '📍', old = clean(a.old, 20);
    if (!name) return ERR('Nama zona wajib diisi');
    const dup = zoneIdx(s.zones, name);
    if (!old) {
      if (dup >= 0) return ERR('Zona "' + name + '" sudah ada');
      if (s.zones.length >= 30) return ERR('Maksimal 30 zona');
      s.zones.push({ name, icon });
      return {};
    }
    const oi = zoneIdx(s.zones, old);
    if (oi < 0) return ERR('Zona tidak ditemukan');
    if (dup >= 0 && dup !== oi) return ERR('Zona "' + name + '" sudah ada');
    const oldName = s.zones[oi].name;
    s.zones[oi] = { name, icon };
    for (const t of s.tables) if (t.zone === oldName) t.zone = name;
    return {};
  },

  ZONE_DELETE(s, a) {
    s.zones = s.zones || DEFAULT_ZONES.map((z) => ({ ...z }));
    const zi = zoneIdx(s.zones, a.name);
    if (zi < 0) return ERR('Zona tidak ditemukan');
    const nm = s.zones[zi].name;
    const n = s.tables.filter((t) => t.zone === nm).length;
    if (n > 0) return ERR(`Zona ${nm} masih dipakai ${n} meja. Pindahkan mejanya dulu.`);
    if (s.zones.length <= 1) return ERR('Minimal harus ada satu zona');
    s.zones.splice(zi, 1);
    return {};
  },

  ZONE_MOVE(s, a) {
    s.zones = s.zones || DEFAULT_ZONES.map((z) => ({ ...z }));
    const zi = zoneIdx(s.zones, a.name);
    if (zi < 0) return ERR('Zona tidak ditemukan');
    const to = zi + (Number(a.dir) < 0 ? -1 : 1);
    if (!Number(a.dir) || to < 0 || to >= s.zones.length) return { noop: true };
    [s.zones[zi], s.zones[to]] = [s.zones[to], s.zones[zi]];
    return {};
  },

  TABLE_DELETE(s, a) {
    const t = findTable(s, a.id);
    if (!t) return ERR('Meja tidak ditemukan');
    if (tableBusy(s, t)) return ERR('Meja masih dipakai');
    s.tables = s.tables.filter((x) => x.id !== a.id);
    return {};
  },

  MENU_UPSERT(s, a) {
    const x = a.item || {};
    const name = clean(x.name, 60);
    const price = Number(x.price);
    if (!name) return ERR('Nama menu wajib diisi');
    if (!isInt(price) || price < 0 || price > 10000000) return ERR('Harga tidak valid');
    const cat = clean(x.cat, 30) || 'Lainnya';
    const rec = { name, cat, price, emoji: clean(x.emoji, 4) || '🍽️', desc: clean(x.desc, 100), prep: Math.max(1, Math.min(120, Number(x.prep) || 5)), avail: x.avail !== false };
    const cur = x.id && s.menu.find((m) => m.id === x.id);
    if (cur) Object.assign(cur, rec);
    else s.menu.push({ id: x.id || uid('m'), ...rec });
    if (!s.cats.includes(cat)) s.cats.push(cat);
    return {};
  },

  MENU_AVAIL(s, a) {
    const m = s.menu.find((x) => x.id === a.id);
    if (!m) return ERR('Menu tidak ditemukan');
    m.avail = !!a.avail;
    return {};
  },

  MENU_DELETE(s, a) {
    s.menu = s.menu.filter((m) => m.id !== a.id);
    return {};
  },

  SETTINGS_SET(s, a) {
    const p = a.patch || {};
    const out = {};
    const num = (k, lo, hi) => { if (k in p) { const v = Number(p[k]); if (!(v >= lo && v <= hi)) throw new Error('Nilai ' + k + ' di luar batas'); out[k] = v; } };
    if ('name' in p) out.name = clean(p.name, 40) || 'RESTOQU';
    num('tax', 0, 30); num('service', 0, 30); num('targetMin', 1, 120);
    if ('rounding' in p) { if (![0, 100, 500, 1000].includes(Number(p.rounding))) return ERR('Pembulatan tidak valid'); out.rounding = Number(p.rounding); }
    if ('payFirst' in p) out.payFirst = !!p.payFirst;
    if ('demoQris' in p) out.demoQris = !!p.demoQris;
    if ('baseUrl' in p) out.baseUrl = clean(p.baseUrl, 200).replace(/\/+$/, '');
    Object.assign(s.settings, out);
    return {};
  },

  RESET(s, a) {
    const fresh = a.mode === 'demo' ? demoState(a.ts) : emptyState();
    const keep = a.keepSettings ? s.settings : null;
    for (const k of Object.keys(s)) delete s[k];
    Object.assign(s, fresh);
    if (keep) s.settings = { ...fresh.settings, ...keep };
    return {};
  },
};

export function apply(state, action) {
  const h = handlers[action && action.type];
  if (!h) return { ok: false, error: 'Aksi tidak dikenal' };
  const s = structuredClone(state);
  try {
    const out = h(s, action) || {};
    if (out.error) return { ok: false, error: out.error };
    if (out.noop) return { ok: true, state, noop: true };
    s.rev = (state.rev || 0) + 1;
    return { ok: true, state: s, result: out.result };
  } catch (e) {
    return { ok: false, error: e.message || 'Terjadi kesalahan' };
  }
}
