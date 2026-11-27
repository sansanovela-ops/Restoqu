// Kasir & Payment: tagihan per meja/pesanan, diskon, tunai/QRIS/kartu/e-wallet, struk.
import { html, setHtml, $, on, rp, num, toast, modal, askText, confirmBox, since, clock, dateTime, printHtml, beep } from '../ui.js';
import { store, dispatch, printerHeader } from '../store.js';
import * as PR from '../../printer/printer.js';
import { uid, billOrders, PAY_METHODS, findTable } from '../../shared/core.js';
import { billGroups, itemCount, dayOf, todayKey } from '../sel.js';
import { qrSvg } from '../qr.js';

const M_ICON = { cash: '💵', qris: '📱', card: '💳', ewallet: '👛' };

/** Struk untuk printer thermal (ESC/POS / dialog cetak). */
export function receiptDoc(s, p) {
  const orders = p.ids.map((id) => s.orders.find((o) => o.id === id)).filter(Boolean);
  const t = orders[0] && orders[0].tableId ? findTable(s, orders[0].tableId) : null;
  const h = printerHeader();
  const d = [...PR.header(h), { t: 'center', v: 'STRUK PEMBAYARAN' }, { t: 'center', v: dateTime(p.ts) },
    { t: 'center', v: (t ? 'Meja ' + t.no + (t.zone ? ' (' + t.zone + ')' : '') : 'Bawa Pulang') + ' - ' + orders.map((o) => o.no).join(', ') }, { t: 'line' }];
  for (const o of orders) for (const i of o.items) { d.push({ t: 'row', l: i.qty + 'x ' + i.name, r: PR.num(i.price * i.qty) }); if (i.note) d.push({ t: 'text', v: '  > ' + i.note }); }
  d.push({ t: 'line' }, { t: 'row', l: 'Subtotal', r: PR.num(p.subtotal) });
  if (p.discount) d.push({ t: 'row', l: 'Diskon', r: '-' + PR.num(p.discount) });
  if (p.service) d.push({ t: 'row', l: 'Service', r: PR.num(p.service) });
  if (p.tax) d.push({ t: 'row', l: 'Pajak (PB1)', r: PR.num(p.tax) });
  if (p.rounding) d.push({ t: 'row', l: 'Pembulatan', r: PR.num(p.rounding) });
  d.push({ t: 'row', l: 'TOTAL', r: PR.money(p.total), b: true }, { t: 'line' }, { t: 'row', l: 'Metode', r: PAY_METHODS[p.method] });
  if (p.method === 'cash') d.push({ t: 'row', l: 'Diterima', r: PR.money(p.received) }, { t: 'row', l: 'Kembali', r: PR.money(p.change) });
  if (p.ref) d.push({ t: 'row', l: 'Ref', r: p.ref });
  return [...d, ...PR.footer(h)];
}
async function printReceipt(s, p) {
  const r = await PR.printDoc(receiptDoc(s, p));
  if (!r.ok) toast('Printer: ' + r.error, 'err');
}

export function receiptHtml(s, p) {
  const orders = p.ids.map((id) => s.orders.find((o) => o.id === id)).filter(Boolean);
  const t = orders[0] && orders[0].tableId ? findTable(s, orders[0].tableId) : null;
  const row = (a, b, cls = '') => html`<div class="r ${cls}"><span>${a}</span><span>${b}</span></div>`;
  return html`<div class="receipt"><h3>${s.settings.name}</h3><p class="c">STRUK PEMBAYARAN</p>
    <p class="c small">${dateTime(p.ts)}</p><p class="c small">${t ? 'Meja ' + t.no : 'Bawa Pulang'} · ${orders.map((o) => o.no).join(', ')}</p><hr>
    ${orders.map((o) => o.items.map((i) => html`<div class="r"><span>${i.qty}× ${i.name}</span><span>${num(i.price * i.qty)}</span></div>${i.note ? html`<div class="r small"><span>&nbsp;&nbsp;↳ ${i.note}</span></div>` : ''}`))}<hr>
    ${row('Subtotal', num(p.subtotal))}
    ${p.discount ? row('Diskon', '-' + num(p.discount)) : ''}
    ${p.service ? row('Service', num(p.service)) : ''}
    ${p.tax ? row('Pajak (PB1)', num(p.tax)) : ''}
    ${p.rounding ? row('Pembulatan', num(p.rounding)) : ''}
    ${row('TOTAL', rp(p.total), 'b')}<hr>
    ${row('Metode', PAY_METHODS[p.method])}
    ${p.method === 'cash' ? html`${row('Diterima', rp(p.received))}${row('Kembali', rp(p.change))}` : ''}
    ${p.ref ? row('Ref', p.ref) : ''}
    <p class="c small">Terima kasih atas kunjungan Anda 🙏</p></div>`;
}

export default {
  title: 'Kasir', theme: 'light', layout: 'shell', staff: true,
  mount(root, { query }) {
    const S = () => store.state;
    let tab = 'unpaid', sel = null, method = 'cash', discType = 'pct', discVal = '', received = '', ref = '';
    let lastSig = '', prevCount = billGroups(S()).length;

    setHtml(root, html`<div class="ks">
      <section class="card ks-l"><div class="tabs"><button data-a="tab" data-v="unpaid">Belum Bayar <em id="cnt"></em></button><button data-a="tab" data-v="hist">Riwayat Hari Ini</button><a class="btn primary sm" href="#/order?staff=1">＋ Pesanan Baru</a></div><div id="kl"></div></section>
      <section class="card ks-r" id="kr"></section></div>`);

    const group = () => billGroups(S()).find((g) => g.key === sel) || null;
    const spec = () => ({ type: discType, value: Number(discVal) || 0 });
    const sigOf = (g) => (g ? g.orders.map((o) => o.id + o.status).join('|') : '');

    if (query.pay || query.order) {
      const id = query.pay || query.order;
      const g = billGroups(S()).find((x) => x.orders.some((o) => o.id === id));
      if (g) sel = g.key;
    }

    function drawList() {
      const s = S();
      const groups = billGroups(s);
      $('#cnt').textContent = groups.length || '';
      root.querySelectorAll('.tabs [data-a=tab]').forEach((b) => b.classList.toggle('on', b.dataset.v === tab));
      if (tab === 'unpaid') {
        setHtml($('#kl'), groups.length ? groups.map((g) => html`<button class="kg ${g.key === sel ? 'on' : ''}" data-a="sel" data-k="${g.key}">
          <div><b>${g.label}</b><small>${g.sub} · ${g.orders.reduce((a, o) => a + itemCount(o), 0)} item · ${since(g.since)}</small></div><strong>${rp(g.total)}</strong></button>`) : html`<p class="empty">Tidak ada tagihan. ✨</p>`);
      } else {
        const pays = todays().slice().reverse();
        setHtml($('#kl'), pays.length ? pays.map((p) => {
          const os = p.ids.map((id) => s.orders.find((o) => o.id === id)).filter(Boolean);
          const t = os[0] && os[0].tableId ? findTable(s, os[0].tableId) : null;
          return html`<div class="kg hist"><div><b>${t ? 'Meja ' + t.no : 'Bawa Pulang'} · ${os.map((o) => o.no).join(', ')}</b><small>${clock(p.ts)} · ${M_ICON[p.method]} ${PAY_METHODS[p.method]}${p.by ? ' · ' + p.by : ''}</small></div><div class="r"><strong>${rp(p.total)}</strong><button class="btn ghost sm" data-a="reprint" data-id="${p.id}">🖨️</button></div></div>`;
        }) : html`<p class="empty">Belum ada transaksi hari ini.</p>`);
      }
    }
    const todays = () => S().payments.filter((p) => dayOf(S(), p.ts) === todayKey(S()));

    function drawPanel() {
      const s = S();
      if (tab === 'hist') {
        const pays = todays();
        const by = {}; pays.forEach((p) => { by[p.method] = by[p.method] || { n: 0, sum: 0 }; by[p.method].n++; by[p.method].sum += p.total; });
        const refunds = s.orders.filter((o) => o.cancel && o.cancel.refundDue && dayOf(s, o.cancel.ts) === todayKey(s));
        setHtml($('#kr'), html`<h2>Ringkasan Shift</h2><div class="kpis"><div class="kpi"><small>Total penerimaan</small><b>${rp(pays.reduce((a, p) => a + p.total, 0))}</b></div><div class="kpi"><small>Transaksi</small><b>${pays.length}</b></div></div>
          <table class="tbl"><thead><tr><th>Metode</th><th>Transaksi</th><th class="r">Jumlah</th></tr></thead><tbody>${Object.keys(PAY_METHODS).map((m) => html`<tr><td>${M_ICON[m]} ${PAY_METHODS[m]}</td><td>${(by[m] || { n: 0 }).n}</td><td class="r">${rp((by[m] || { sum: 0 }).sum)}</td></tr>`)}</tbody></table>
          ${refunds.length ? html`<p class="msg bad">⚠ ${refunds.length} pesanan lunas dibatalkan hari ini — dana perlu dikembalikan: ${refunds.map((o) => o.no).join(', ')}</p>` : ''}`);
        lastSig = '';
        return;
      }
      const g = group();
      if (!g) { sel = null; lastSig = ''; setHtml($('#kr'), html`<div class="ks-empty"><span>💳</span><p>Pilih tagihan di sebelah kiri untuk menerima pembayaran.</p></div>`); return; }
      lastSig = sigOf(g);
      setHtml($('#kr'), html`<div class="bill-h"><h2>${g.label}</h2><small>${g.sub}</small></div>
        <div class="bill-orders">${g.orders.map((o) => html`<div class="bo"><div class="bo-h"><b>${o.no}</b><span>${clock(o.ts.created)}${o.customer ? ' · ' + o.customer : ''}</span><button class="btn ghost sm danger-t" data-a="cancelorder" data-id="${o.id}">Batalkan</button></div>
          <ul>${o.items.map((i) => html`<li><span>${i.qty}× ${i.name}${i.note ? html` <em>(${i.note})</em>` : ''}</span><span>${rp(i.price * i.qty)}</span></li>`)}</ul>${o.note ? html`<p class="hint">Catatan: ${o.note}</p>` : ''}</div>`)}</div>
        <div class="disc"><span>Diskon</span><select id="dt" class="input sm"><option value="pct" ${discType === 'pct' ? 'selected' : ''}>%</option><option value="amt" ${discType === 'amt' ? 'selected' : ''}>Rp</option></select><input id="dv" class="input sm" type="number" min="0" inputmode="numeric" placeholder="0" value="${discVal}"></div>
        <div id="totals"></div>
        <div class="methods">${Object.keys(PAY_METHODS).map((m) => html`<button class="mbtn ${m === method ? 'on' : ''}" data-a="method" data-m="${m}"><span>${M_ICON[m]}</span>${PAY_METHODS[m]}</button>`)}</div>
        <div id="mblock"></div>
        <button class="btn ok xl" id="paybtn" data-a="pay">✓ Terima Pembayaran</button>`);
      drawTotals(); drawMethod();
    }

    function drawTotals() {
      const g = group(); if (!g) return;
      const b = billOrders(g.orders, spec(), S().settings.rounding);
      setHtml($('#totals'), html`<dl class="tot"><div><dt>Subtotal</dt><dd>${rp(b.subtotal)}</dd></div>
        ${b.discount ? html`<div class="disc-r"><dt>Diskon</dt><dd>−${rp(b.discount)}</dd></div>` : ''}
        ${b.service ? html`<div><dt>Service</dt><dd>${rp(b.service)}</dd></div>` : ''}
        ${b.tax ? html`<div><dt>Pajak PB1</dt><dd>${rp(b.tax)}</dd></div>` : ''}
        ${b.rounding ? html`<div><dt>Pembulatan</dt><dd>${rp(b.rounding)}</dd></div>` : ''}
        <div class="grand"><dt>TOTAL</dt><dd>${rp(b.total)}</dd></div></dl>`);
      updateCash();
    }
    function drawMethod() {
      const g = group(); if (!g) return;
      const b = billOrders(g.orders, spec(), S().settings.rounding);
      let h;
      if (method === 'cash') {
        h = html`<div class="cashbox"><label class="field"><span>Uang diterima</span><input id="rv" class="input lg" type="number" min="0" inputmode="numeric" value="${received}" placeholder="0"></label>
          <div class="quick"><button class="btn ghost sm" data-a="amt" data-v="exact">Uang Pas</button>${[50000, 100000, 200000].map((v) => html`<button class="btn ghost sm" data-a="amt" data-v="${v}">${num(v)}</button>`)}</div>
          <div id="change" class="change"></div></div>`;
      } else if (method === 'qris') {
        h = html`<div class="qrpay"><div class="qrbox sm">${qrSvg(`QRIS|${S().settings.name}|${g.label}|${b.total}`)}</div><p class="hint">Tunjukkan ke tamu. Konfirmasi hanya setelah dana terlihat masuk di aplikasi bank/merchant.<br><b>Demo:</b> QR ini contoh, belum terhubung payment gateway.</p></div>`;
      } else {
        h = html`<label class="field"><span>No. referensi / approval (opsional)</span><input id="rf" class="input" maxlength="60" value="${ref}" placeholder="${method === 'card' ? '6 digit kode approval EDC' : 'ID transaksi e-wallet'}"></label>`;
      }
      setHtml($('#mblock'), h);
      updateCash();
    }
    function updateCash() {
      const g = group(); const btn = $('#paybtn'); if (!g || !btn) return;
      const b = billOrders(g.orders, spec(), S().settings.rounding);
      if (method === 'cash') {
        const r = Number(received) || 0;
        const ch = $('#change');
        if (ch) { ch.className = 'change ' + (r >= b.total ? 'ok' : r ? 'bad' : ''); ch.textContent = r >= b.total ? `Kembalian ${rp(r - b.total)}` : r ? `Kurang ${rp(b.total - r)}` : 'Masukkan uang yang diterima'; }
        btn.disabled = !(r >= b.total);
      } else btn.disabled = false;
    }

    function draw() { drawList(); drawPanel(); }

    const off = [
      on(root, 'click', '[data-a]', async (e, el) => {
        const a = el.dataset.a;
        if (a === 'tab') { tab = el.dataset.v; sel = null; draw(); }
        else if (a === 'sel') { sel = el.dataset.k; received = ''; ref = ''; draw(); $('#kr').scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        else if (a === 'method') { method = el.dataset.m; root.querySelectorAll('.mbtn').forEach((b) => b.classList.toggle('on', b.dataset.m === method)); drawMethod(); }
        else if (a === 'amt') {
          const g = group(); if (!g) return;
          const b = billOrders(g.orders, spec(), S().settings.rounding);
          received = String(el.dataset.v === 'exact' ? b.total : el.dataset.v);
          $('#rv').value = received; updateCash();
        }
        else if (a === 'cancelorder') {
          const reason = await askText('Batalkan pesanan', 'Alasan pembatalan', { placeholder: 'mis. tamu berubah pikiran', okLabel: 'Batalkan pesanan' });
          if (!reason) return;
          const r = await dispatch({ type: 'ORDER_CANCEL', id: el.dataset.id, reason });
          r.ok ? toast('Pesanan dibatalkan', 'ok') : toast(r.error, 'err');
        }
        else if (a === 'reprint') { const p = S().payments.find((x) => x.id === el.dataset.id); if (p) printReceipt(S(), p); }
        else if (a === 'pay') {
          const g = group(); if (!g) return;
          const b = billOrders(g.orders, spec(), S().settings.rounding);
          el.disabled = true;
          const r = await dispatch({ type: 'ORDER_PAY', id: uid('p'), ids: g.orders.map((o) => o.id), method, received: method === 'cash' ? Number(received) : undefined, discount: spec(), ref: method === 'cash' || method === 'qris' ? '' : ($('#rf') ? $('#rf').value : ''), by: 'kasir', expectedTotal: b.total });
          if (!r.ok) { el.disabled = false; return toast(r.error, 'err'); }
          const p = r.state.payments.find((x) => x.id === r.result.paymentId);
          sel = null; received = ''; ref = ''; discVal = '';
          draw();
          beep('new');
          if (p && PR.getConfig().auto.struk && PR.once('struk-' + p.id)) printReceipt(S(), p);
          if (p) modal({ title: 'Pembayaran Berhasil ✓', body: html`<div class="receipt-wrap">${receiptHtml(S(), p)}</div>${p.method === 'cash' ? html`<p class="change ok big">Kembalian ${rp(p.change)}</p>` : ''}`, actions: [{ label: 'Tutup', kind: 'ghost' }, { label: '🖨️ Cetak Struk', kind: 'primary', onClick: () => { printReceipt(S(), p); return false; } }] });
        }
      }),
      on(root, 'input', '#dv', (e, el) => { discVal = el.value; drawTotals(); }),
      on(root, 'change', '#dt', (e, el) => { discType = el.value; drawTotals(); }),
      on(root, 'input', '#rv', (e, el) => { received = el.value; updateCash(); }),
      on(root, 'input', '#rf', (e, el) => { ref = el.value; }),
    ];

    draw();
    return {
      update(s) {
        const n = billGroups(s).length;
        if (n > prevCount) { beep('new'); toast('Tagihan baru menunggu pembayaran', 'info'); }
        prevCount = n;
        drawList();
        const g = group();
        if (tab === 'hist' || sigOf(g) !== lastSig || (!g && sel)) drawPanel();
      },
      destroy() { off.forEach((f) => f()); },
    };
  },
};
