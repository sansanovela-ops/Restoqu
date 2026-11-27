// Selektor tambahan untuk tampilan (tidak mengubah data).
import { isActive, tableInfo, inKitchenQueue, billOrders, tableLabel, findTable } from '../shared/core.js';

export const kitchenQueue = (s) => s.orders.filter((o) => inKitchenQueue(o, s.settings)).sort((a, b) => kitchenSince(a, s) - kitchenSince(b, s));
export const cookingOrders = (s) => s.orders.filter((o) => o.status === 'cooking').sort((a, b) => (a.ts.cooking || 0) - (b.ts.cooking || 0));
export const readyOrders = (s) => s.orders.filter((o) => o.status === 'ready').sort((a, b) => (a.ts.ready || 0) - (b.ts.ready || 0));
export const awaitingPay = (s) => s.orders.filter((o) => o.status === 'ordered' && !o.paid && s.settings.payFirst).length;
// mulai hitung waktu tunggu dapur: saat lunas (bayar di depan) atau saat order masuk
export const kitchenSince = (o, s) => (s.settings.payFirst ? o.ts.paid || o.ts.created : o.ts.created);

export const unpaidOrders = (s) => s.orders.filter((o) => isActive(o) && !o.paid).sort((a, b) => a.ts.created - b.ts.created);
export const waitingGuests = (s) => s.guests.filter((g) => ['waiting', 'called', 'skipped'].includes(g.status)).sort((a, b) => a.ts.created - b.ts.created);
export const dirtyTables = (s) => s.tables.filter((t) => t.dirty);

// kelompok tagihan: pesanan dine-in per meja digabung, take-away sendiri-sendiri
export function billGroups(s) {
  const map = new Map();
  for (const o of unpaidOrders(s)) {
    const key = o.type === 'dine' ? 't:' + o.tableId : 'o:' + o.id;
    if (!map.has(key)) map.set(key, { key, type: o.type, tableId: o.tableId, orders: [], since: o.ts.created });
    map.get(key).orders.push(o);
  }
  return [...map.values()].map((g) => ({
    ...g,
    label: g.type === 'dine' ? tableLabel(s, g.tableId) : 'Bawa Pulang ' + g.orders[0].no,
    sub: g.type === 'dine' ? g.orders.map((o) => o.no).join(', ') : g.orders[0].customer || '',
    total: billOrders(g.orders, null, s.settings.rounding).total,
  })).sort((a, b) => a.since - b.since);
}

// meja kosong yang paling pas untuk rombongan (kursi cukup, selisih terkecil)
export function suggestTable(s, pax) {
  return s.tables
    .filter((t) => tableInfo(s, t).status === 'free' && t.seats >= pax)
    .sort((a, b) => a.seats - b.seats || a.no.localeCompare(b.no, undefined, { numeric: true }))[0] || null;
}
export const freeTables = (s) => s.tables.filter((t) => tableInfo(s, t).status === 'free');

export function statusCounts(s) {
  const c = { free: 0, seated: 0, ordered: 0, paid: 0, cooking: 0, ready: 0, served: 0, dirty: 0 };
  s.tables.forEach((t) => { c[tableInfo(s, t).status]++; });
  return c;
}

export const orderLabel = (s, o) => (o.type === 'dine' ? (findTable(s, o.tableId) ? 'Meja ' + findTable(s, o.tableId).no : 'Meja ?') : 'Bawa Pulang');
export const itemCount = (o) => o.items.reduce((a, i) => a + i.qty, 0);
export const todayKey = (s) => new Date(Date.now() + s.settings.tzOffsetMin * 60000).toISOString().slice(0, 10);
export const dayOf = (s, ts) => new Date(ts + s.settings.tzOffsetMin * 60000).toISOString().slice(0, 10);
