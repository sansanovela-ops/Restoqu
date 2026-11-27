// Denah 2D (tampilan atas): cadangan bila WebGL tidak ada, dan editor tata meja di Admin.
import { html } from './ui.js';
import { STATUS_META, tableInfo } from '../shared/core.js';
import { since } from './ui.js';

export const ROOM = { w: 24, d: 16 };
const DIM = { round: [1.9, 1.9], square: [1.9, 1.9], long: [3.5, 1.5] };

// sumbu: x ∈ [-12,12], z ∈ [-8,8] → persen
export const toPct = (x, z) => [((x + 12) / ROOM.w) * 100, ((z + 8) / ROOM.d) * 100];

export function denahHtml(s, { selected = null, filter = null, zone = null, editable = false } = {}) {
  return html`<div class="denah ${editable ? 'edit' : ''}" data-room>
    <div class="dz indoor"><span>INDOOR</span></div><div class="dz teras"><span>TERAS</span></div>
    <div class="dk">🍳 DAPUR</div><div class="dc">💳 KASIR</div><div class="dd">⬇ PINTU MASUK</div>
    ${s.tables.map((t) => {
      const i = tableInfo(s, t); const m = STATUS_META[i.status];
      const [w, d] = DIM[t.shape];
      const [lx, tz] = toPct(t.x, t.z);
      const dim = (filter && filter !== i.status) || (zone && t.zone !== zone);
      const zi = (s.zones || []).find((z) => z.name === t.zone);
      return html`<button class="dt ${t.shape} ${selected === t.id ? 'sel' : ''} ${dim ? 'dim' : ''} ${i.hasReady ? 'bell' : ''}" data-tid="${t.id}" title="Meja ${t.no} · ${t.zone}"
        style="left:${lx}%;top:${tz}%;width:${(w / ROOM.w) * 100}%;height:${(d / ROOM.d) * 100}%;--c:${m.color};transform:translate(-50%,-50%) rotate(${t.rot}deg)">
        <b>${t.no}</b><small>${editable ? (zi ? zi.icon + ' ' : '') + t.seats + ' kursi' : m.emoji}</small>${!editable && i.since ? html`<em>${since(i.since)}</em>` : ''}</button>`;
    })}</div>`;
}
