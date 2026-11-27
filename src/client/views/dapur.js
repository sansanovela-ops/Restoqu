// Dapur (Kitchen Display): tiket Masuk → Diproses → Siap Diantar, plus stok menu.
import { html, setHtml, $, on, toast, modal, askText, since, beep, rp } from '../ui.js';
import { store, dispatch, printerHeader } from '../store.js';
import * as PR from '../../printer/printer.js';
import { kitchenQueue, cookingOrders, readyOrders, awaitingPay, kitchenSince, orderLabel } from '../sel.js';

/** Tiket dapur untuk printer thermal. */
export function kitchenDoc(s, o) {
  const d = [{ t: 'center', v: printerHeader().name }, { t: 'big', v: o.no }, { t: 'center', v: orderLabel(s, o) }, { t: 'center', v: new Date(o.ts.created).toLocaleString('id-ID') }, { t: 'line' }];
  for (const i of o.items) { d.push({ t: 'text', v: i.qty + 'x ' + i.name }); if (i.note) d.push({ t: 'text', v: '   > ' + i.note }); }
  if (o.note) d.push({ t: 'line' }, { t: 'text', v: 'Catatan: ' + o.note });
  if (o.customer) d.push({ t: 'text', v: 'a.n. ' + o.customer });
  return d;
}

export default {
  title: 'Dapur', theme: 'dark', layout: 'shell', staff: true,
  mount(root) {
    const S = () => store.state;
    let prevQ = kitchenQueue(S()).length;
    // Tiket yang sudah ada saat layar dibuka tidak dicetak ulang; hanya pesanan baru.
    for (const o of kitchenQueue(S())) PR.once('dapur-' + o.id);
    const autoPrint = () => {
      if (!PR.getConfig().auto.dapur) return;
      for (const o of kitchenQueue(S())) if (PR.once('dapur-' + o.id)) PR.printDoc(kitchenDoc(S(), o)).then((r) => { if (!r.ok) toast('Printer: ' + r.error, 'err'); });
    };

    setHtml(root, html`<div class="kd">
      <div class="kd-bar"><div id="kd-stats"></div><button class="btn ghost" data-a="stock">📦 Stok Menu</button></div>
      <div class="kd-cols">
        <section class="kd-col"><h2>Masuk <em id="c1"></em></h2><div id="col1" class="kd-list"></div></section>
        <section class="kd-col"><h2>Diproses <em id="c2"></em></h2><div id="col2" class="kd-list"></div></section>
        <section class="kd-col"><h2>Siap Diantar <em id="c3"></em></h2><div id="col3" class="kd-list"></div></section>
      </div></div>`);

    const ticket = (o, col) => {
      const s = S();
      return html`<article class="kt ${col}"><header><b>${o.no}</b><span class="where ${o.type}">${orderLabel(s, o)}</span><span class="t">${since(kitchenSince(o, s), s.settings.targetMin)}</span></header>
        <ul>${o.items.map((i) => html`<li><b>${i.qty}×</b> ${i.emoji} ${i.name}${i.note ? html`<em class="inote">${i.note}</em>` : ''}</li>`)}</ul>
        ${o.note ? html`<p class="onote">📝 ${o.note}</p>` : ''}${o.customer ? html`<p class="cust">a.n. ${o.customer}</p>` : ''}
        <footer>${col === 'c1' ? html`<button class="btn warn lg" data-a="cook" data-id="${o.id}">🔥 Mulai Masak</button><button class="btn ghost sm" data-a="cancel" data-id="${o.id}">Batalkan</button><button class="btn ghost sm" data-a="print" data-id="${o.id}" aria-label="Cetak tiket ${o.no}">🖨️</button>`
          : col === 'c2' ? html`<button class="btn ok lg" data-a="ready" data-id="${o.id}">✓ Siap Saji</button><button class="btn ghost sm" data-a="back" data-id="${o.id}">↩</button>`
          : html`<span class="hint">Menunggu ${o.type === 'take' ? 'diambil tamu' : 'diantar pelayan'}</span><button class="btn ghost sm" data-a="back" data-id="${o.id}">↩ Kembalikan</button>`}</footer></article>`;
    };

    function draw() {
      const s = S();
      const q = kitchenQueue(s), c = cookingOrders(s), r = readyOrders(s);
      $('#c1').textContent = q.length; $('#c2').textContent = c.length; $('#c3').textContent = r.length;
      const wait = awaitingPay(s);
      setHtml($('#kd-stats'), html`<span class="kd-pill">Target saji <b>${s.settings.targetMin} mnt</b></span>${s.settings.payFirst ? html`<span class="kd-pill ${wait ? 'a' : ''}">💳 Menunggu pembayaran <b>${wait}</b></span>` : ''}
        <span class="kd-pill">Mode: <b>${s.settings.payFirst ? 'Bayar di depan' : 'Bayar setelah makan'}</b></span>`);
      setHtml($('#col1'), q.length ? q.map((o) => ticket(o, 'c1')) : html`<p class="kd-empty">Tidak ada tiket masuk</p>`);
      setHtml($('#col2'), c.length ? c.map((o) => ticket(o, 'c2')) : html`<p class="kd-empty">Belum ada yang dimasak</p>`);
      setHtml($('#col3'), r.length ? r.map((o) => ticket(o, 'c3')) : html`<p class="kd-empty">—</p>`);
    }

    const off = on(root, 'click', '[data-a]', async (e, el) => {
      const a = el.dataset.a, id = el.dataset.id;
      let r;
      if (a === 'cook') r = await dispatch({ type: 'ORDER_STATUS', id, to: 'cooking' });
      else if (a === 'ready') { r = await dispatch({ type: 'ORDER_STATUS', id, to: 'ready' }); if (r.ok) beep('ready'); }
      else if (a === 'back') r = await dispatch({ type: 'ORDER_REWIND', id });
      else if (a === 'cancel') {
        const reason = await askText('Batalkan pesanan', 'Alasan (mis. bahan habis)', { okLabel: 'Batalkan pesanan' });
        if (!reason) return;
        r = await dispatch({ type: 'ORDER_CANCEL', id, reason: 'Dapur: ' + reason });
      } else if (a === 'stock') return openStock();
      else if (a === 'print') { const o = S().orders.find((x) => x.id === id); if (o) { const pr = await PR.printDoc(kitchenDoc(S(), o)); if (!pr.ok) toast('Printer: ' + pr.error, 'err'); } return; }
      if (r && !r.ok) toast(r.error, 'err');
    });

    function openStock() {
      const s = S();
      modal({
        title: 'Stok Menu — tandai yang habis', wide: true,
        body: html`<div class="stock">${s.cats.map((cat) => {
          const items = s.menu.filter((m) => m.cat === cat);
          return items.length ? html`<h4>${cat}</h4><div class="stock-g">${items.map((m) => html`<button class="stk ${m.avail ? '' : 'off'}" data-id="${m.id}"><span>${m.emoji} ${m.name}</span><b>${m.avail ? 'Tersedia' : 'HABIS'}</b></button>`)}</div>` : '';
        })}</div>`,
        actions: [{ label: 'Selesai', kind: 'primary' }],
        onMount: (w) => w.addEventListener('click', async (ev) => {
          const b = ev.target.closest('.stk'); if (!b) return;
          const m = S().menu.find((x) => x.id === b.dataset.id); if (!m) return;
          const r = await dispatch({ type: 'MENU_AVAIL', id: m.id, avail: !m.avail });
          if (!r.ok) return toast(r.error, 'err');
          const now = S().menu.find((x) => x.id === m.id);
          b.classList.toggle('off', !now.avail); b.querySelector('b').textContent = now.avail ? 'Tersedia' : 'HABIS';
        }),
      });
    }

    draw();
    return {
      update(s) {
        const n = kitchenQueue(s).length;
        if (n > prevQ) beep('new');
        prevQ = n;
        draw();
        autoPrint();
      },
      destroy: off,
    };
  },
};
