// Monitoring meja: 3D (three.js) dengan cadangan denah 2D. Klik meja untuk detail dan tindakan cepat.
import { html, setHtml, $, on, rp, toast, since, clock, statusBadge } from '../ui.js';
import { store, dispatch } from '../store.js';
import { STATUS_META, STATUS_ORDER, tableInfo, findTable, billOrders, stageOf, inKitchenQueue, zonesOf } from '../../shared/core.js';
import { statusCounts } from '../sel.js';
import { denahHtml } from '../denah.js';
import { stepper } from './order.js';
import { Monitor3D } from '../monitor3d.js';

export default {
  title: 'Monitor Meja', theme: 'dark', layout: 'shell', staff: true,
  mount(root) {
    const S = () => store.state;
    let view3d = null, mode = 'auto', filter = null, zone = null, selected = null, auto = false;

    setHtml(root, html`<div class="mon">
      <div class="mon-stage" id="stage"></div>
      <div class="mon-top"><div id="legend" class="legend"></div>
        <div class="mon-tools"><div class="seg" id="seg-mode"><button data-a="mode" data-v="3d">3D</button><button data-a="mode" data-v="2d">2D</button></div>
          <div class="seg" id="seg-view"><button data-a="view" data-v="iso">Miring</button><button data-a="view" data-v="top">Atas</button><button data-a="view" data-v="front">Depan</button></div>
          <button class="seg-b" id="rot" data-a="rot" title="Putar otomatis">⟳</button></div></div>
      <div class="mon-hint" id="hint"></div>
      <aside id="panel" class="mon-panel" hidden></aside></div>`);

    function setMode(m) {
      mode = m;
      if (view3d) { view3d.dispose(); view3d = null; }
      const stage = $('#stage');
      stage.innerHTML = '';
      let use3d = m !== '2d';
      if (use3d) {
        try {
          const c = document.createElement('canvas');
          if (!(c.getContext('webgl2') || c.getContext('webgl'))) throw new Error('no webgl');
          view3d = new Monitor3D(stage, { onPick: pick, onHover: (id) => { const h = $('#hint'); if (h) h.textContent = id ? 'Meja ' + findTable(S(), id).no + ' — klik untuk detail' : hintText; } });
          view3d.setState(S()); view3d.setFilter(filter); view3d.setZone(zone); view3d.setSelected(selected); view3d.setAutoRotate(auto);
        } catch (e) {
          console.warn('3D tidak tersedia:', e);
          use3d = false;
          if (m === '3d') toast('WebGL tidak tersedia di perangkat ini — memakai denah 2D', 'err');
        }
      }
      root.querySelectorAll('#seg-mode button').forEach((b) => b.classList.toggle('on', b.dataset.v === (use3d ? '3d' : '2d')));
      $('#seg-view').hidden = !use3d; $('#rot').hidden = !use3d;
      if (!use3d) draw2d();
    }
    const hintText = 'Klik meja untuk detail · seret untuk memutar · gulir untuk zoom';
    function draw2d() { if (!view3d) setHtml($('#stage'), html`<div class="denah-wrap">${denahHtml(S(), { selected, filter, zone })}</div>`); }
    function pick(id) { selected = id; if (view3d) { view3d.setSelected(id); if (id) view3d.focusTable(id); } drawPanel(); draw2d(); }

    function drawLegend() {
      const s = S(), c = statusCounts(s);
      const occ = s.tables.length - c.free;
      setHtml($('#legend'), [...STATUS_ORDER.map((k) => html`<button class="lg ${filter === k ? 'on' : ''} ${filter && filter !== k ? 'dim' : ''}" data-a="filter" data-v="${k}" style="--c:${STATUS_META[k].color}"><i></i>${STATUS_META[k].label}<b>${c[k]}</b></button>`),
        html`<span class="lg occ">Terisi <b>${occ}/${s.tables.length}</b></span>`,
        ...zonesOf(s).filter((z) => s.tables.some((t) => t.zone === z.name)).map((z) => html`<button class="lg zone-f ${zone === z.name ? 'on' : ''}" data-a="zone" data-v="${z.name}" title="Sorot zona ${z.name}">${z.icon} ${z.name}<b>${s.tables.filter((t) => t.zone === z.name).length}</b></button>`)]);
    }

    const timeline = (o) => {
      const ev = [['Order', o.ts.created], ['Bayar', o.ts.paid], ['Masak', o.ts.cooking], ['Siap', o.ts.ready], ['Tersaji', o.ts.served]].filter((e) => e[1]);
      return html`<div class="mp-tl">${ev.map(([l, t]) => html`<span><em>${l}</em>${clock(t)}</span>`)}</div>`;
    };
    function orderBtns(o, s) {
      const kitchenOk = inKitchenQueue(o, s.settings);
      if (o.status === 'ordered') return html`${kitchenOk ? html`<button class="btn warn sm" data-a="cook" data-id="${o.id}">🔥 Mulai Masak</button>` : ''}${o.paid ? '' : html`<a class="btn primary sm" href="#/kasir?pay=${o.id}">💳 Ke Kasir</a>`}`;
      if (o.status === 'cooking') return html`<button class="btn ok sm" data-a="ready" data-id="${o.id}">✓ Siap Saji</button>`;
      if (o.status === 'ready') return html`<button class="btn ok sm" data-a="serve" data-id="${o.id}">🍽️ Sudah Disajikan</button>`;
      if (o.status === 'served') return o.paid ? html`<button class="btn primary sm" data-a="done" data-id="${o.id}">Tamu Selesai</button>` : html`<a class="btn primary sm" href="#/kasir?pay=${o.id}">💳 Ke Kasir</a>`;
      return '';
    }
    function drawPanel() {
      const p = $('#panel');
      const s = S();
      const t = selected && findTable(s, selected);
      if (!t) { p.hidden = true; return; }
      p.hidden = false;
      const i = tableInfo(s, t); const m = STATUS_META[i.status];
      setHtml(p, html`<div class="mp-h"><div><h2>Meja ${t.no}</h2><small>${t.zone} · ${t.seats} kursi${i.pax ? ' · ' + i.pax + ' tamu' : ''}</small></div><button class="x" data-a="close" aria-label="Tutup">✕</button></div>
        <div class="mp-s">${statusBadge(m)}${i.since ? html`<span class="hint">sejak ${since(i.since)}</span>` : ''}</div>
        ${t.hold ? html`<p class="msg">🙋 ${t.hold.name} (${t.hold.pax} orang) sudah duduk — menunggu memesan.</p>` : ''}
        ${i.orders.map((o) => {
          const b = billOrders([o], null, s.settings.rounding); const st = STATUS_META[stageOf(o)];
          return html`<div class="mp-o"><div class="mp-oh"><b>${o.no}</b><span class="badge sm" style="--c:${st.color}"><i></i>${st.label}</span><span class="paid ${o.paid ? 'y' : 'n'}">${o.paid ? '✓ Lunas' : 'Belum bayar'}</span></div>
            ${stepper(o)}<ul class="mp-items">${o.items.map((it) => html`<li><span>${it.qty}× ${it.name}${it.note ? html` <em>(${it.note})</em>` : ''}</span></li>`)}</ul>
            ${timeline(o)}<div class="mp-ot"><span>Total</span><b>${rp(b.total)}</b></div><div class="mp-btns">${orderBtns(o, s)}</div></div>`;
        })}
        <div class="mp-btns main">${t.dirty ? html`<button class="btn rose" data-a="clean" data-id="${t.id}">🧹 Sudah Bersih</button>` : ''}
          ${t.hold && !i.orders.length ? html`<button class="btn ghost" data-a="release" data-id="${t.id}">Lepas meja</button>` : ''}
          ${!t.dirty ? html`<a class="btn ghost" href="#/order?staff=1&meja=${t.id}">＋ Pesanan baru</a>` : ''}</div>`);
    }

    const off = [
      on(root, 'click', '[data-a]', async (e, el) => {
        const a = el.dataset.a, id = el.dataset.id;
        if (a === 'mode') return setMode(el.dataset.v);
        if (a === 'view') { if (view3d) view3d.setView(el.dataset.v); root.querySelectorAll('#seg-view button').forEach((b) => b.classList.toggle('on', b === el)); auto = false; if (view3d) view3d.setAutoRotate(false); $('#rot').classList.remove('on'); return; }
        if (a === 'rot') { auto = !auto; if (view3d) view3d.setAutoRotate(auto); el.classList.toggle('on', auto); return; }
        if (a === 'zone') { zone = zone === el.dataset.v ? null : el.dataset.v; if (view3d) view3d.setZone(zone); drawLegend(); draw2d(); return; }
        if (a === 'filter') { filter = filter === el.dataset.v ? null : el.dataset.v; if (view3d) view3d.setFilter(filter); drawLegend(); draw2d(); return; }
        if (a === 'close') { pick(null); return; }
        let r;
        if (a === 'cook') r = await dispatch({ type: 'ORDER_STATUS', id, to: 'cooking' });
        else if (a === 'ready') r = await dispatch({ type: 'ORDER_STATUS', id, to: 'ready' });
        else if (a === 'serve') r = await dispatch({ type: 'ORDER_STATUS', id, to: 'served' });
        else if (a === 'done') r = await dispatch({ type: 'ORDER_STATUS', id, to: 'done' });
        else if (a === 'clean') r = await dispatch({ type: 'TABLE_CLEAN', tableId: id });
        else if (a === 'release') r = await dispatch({ type: 'TABLE_RELEASE', tableId: id });
        if (r && !r.ok) toast(r.error, 'err');
      }),
      on(root, 'click', '[data-tid]', (e, el) => pick(el.dataset.tid)),
    ];

    setMode('auto');
    drawLegend();
    $('#hint').textContent = hintText;
    const iv = setInterval(() => { if (view3d) view3d.refresh(); }, 15000);

    return {
      update(s) {
        if (view3d) view3d.setState(s); else draw2d();
        drawLegend();
        if (selected) { if (!findTable(s, selected)) { selected = null; if (view3d) view3d.setSelected(null); } drawPanel(); }
      },
      destroy() { clearInterval(iv); off.forEach((f) => f()); if (view3d) view3d.dispose(); },
    };
  },
};
