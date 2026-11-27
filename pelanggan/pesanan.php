<?php
/** Daftar & detail pesanan antar milik pelanggan, dengan pelacakan status dan lokasi kurir. */
require_once dirname(__DIR__) . '/includes/ui_pelanggan.php';

$p = requirePelanggan();
$aktor = ['tipe' => 'pelanggan', 'id' => (int)$p['id'], 'nama' => 'pelanggan'];
$id = (int)($_GET['id'] ?? $_POST['id'] ?? 0);

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST' && $id) {
    if (validate_csrf_token()) {
        $aksi = (string)($_POST['aksi'] ?? '');
        if (in_array($aksi, ['batal', 'selesai', 'bayar_demo'], true)) {
            $r = antar_aksi($id, $aksi, $aktor, ['alasan' => $_POST['alasan'] ?? '']);
            set_flash_message($r['ok'] ? 'success' : 'error', $r['ok'] ? [
                'batal' => 'Pesanan dibatalkan.', 'selesai' => 'Terima kasih! Pesanan selesai.', 'bayar_demo' => 'Pembayaran QRIS berhasil (simulasi).',
            ][$aksi] : $r['error']);
        }
    }
    redirect('pelanggan/pesanan.php?id=' . $id);
}

if ($id) {
    $o = antar_get($id);
    if (!$o || !antar_boleh_lihat($o, $aktor)) {
        http_response_code(404);
        pelanggan_header('Pesanan tidak ditemukan', 'pesanan');
        echo '<div class="rounded-3xl bg-white p-6 text-center shadow-sm"><p class="mb-4">Pesanan tidak ditemukan.</p><a class="btn btn-o" href="' . e(url('pelanggan/pesanan.php')) . '">Pesanan saya</a></div>';
        pelanggan_footer();
        exit;
    }
    $items = antar_items($id);
    $logs = antar_logs($id);
    $loc = antar_lokasi_terakhir($id);
    $aksi = antar_aksi_tersedia($o, $aktor);
    $set = antar_settings();
    $alur = ['menunggu', 'diterima', 'dimasak', 'siap', 'diambil', 'diantar', 'terkirim', 'selesai'];
    $pos = array_search($o['status'], $alur, true);
    pelanggan_header('Pesanan ' . $o['no'], 'pesanan');
    ?>
    <a href="<?= e(url('pelanggan/pesanan.php')) ?>" class="text-sm font-bold text-orange-700 hover:underline">← Semua pesanan</a>
    <section class="mt-2 rounded-3xl bg-white p-5 shadow-sm">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h1 class="text-2xl font-extrabold text-[#172554]">Pesanan <?= e($o['no']) ?></h1>
        <?= badge_status($o['status']) ?>
      </div>
      <p class="text-sm text-gray-500"><?= e(date('d/m/Y H:i', strtotime($o['dibuat_at']))) ?> · <?= e(ANTAR_METODE[$o['metode_bayar']] ?? $o['metode_bayar']) ?> ·
        <b class="<?= $o['status_bayar'] === 'lunas' ? 'text-emerald-700' : 'text-amber-700' ?>"><?= $o['status_bayar'] === 'lunas' ? 'Lunas' : 'Belum dibayar' ?></b></p>
      <?php if (in_array($o['status'], ['ditolak', 'batal'], true) && $o['alasan'] !== ''): ?>
        <p class="mt-3 rounded-2xl bg-red-50 p-3 text-sm font-semibold text-red-800">Alasan: <?= e($o['alasan']) ?></p>
      <?php endif; ?>
      <?php if ($o['metode_bayar'] === 'qris' && $o['status_bayar'] !== 'lunas' && $o['status'] === 'menunggu'): ?>
        <p class="mt-3 rounded-2xl bg-amber-50 p-3 text-sm text-amber-900">Selesaikan pembayaran QRIS sebesar <b><?= e(rupiah($o['total'])) ?></b>. Restoran memproses pesanan setelah pembayaran terkonfirmasi.</p>
      <?php endif; ?>

      <?php if ($pos !== false): ?>
        <ol class="mt-4 grid grid-cols-4 gap-1 text-center text-[11px] font-bold sm:grid-cols-8" aria-label="Tahapan pesanan">
          <?php foreach ($alur as $i => $st): ?>
            <li class="rounded-xl px-1 py-2 <?= $i < $pos ? 'bg-orange-100 text-orange-800' : ($i === $pos ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-400') ?>" <?= $i === $pos ? 'aria-current="step"' : '' ?>><?= e(ANTAR_STATUS[$st]) ?></li>
          <?php endforeach; ?>
        </ol>
      <?php endif; ?>

      <?php if ($o['id_kurir'] && in_array($o['status'], ['diterima', 'dimasak', 'siap', 'diambil', 'diantar', 'terkirim'], true)): ?>
        <div class="mt-4 rounded-2xl bg-indigo-50 p-3 text-sm">
          🛵 Kurir: <b><?= e($o['nama_kurir'] ?: $o['user_kurir']) ?></b><?= $o['kendaraan'] ? ' · ' . e($o['kendaraan']) . ($o['plat'] ? ' ' . e($o['plat']) : '') : '' ?>
          <?php if ($o['telepon_kurir'] && in_array($o['status'], ['diambil', 'diantar'], true)): ?> · <a class="font-bold text-indigo-700 underline" href="tel:<?= e($o['telepon_kurir']) ?>">Telepon kurir</a><?php endif; ?>
        </div>
      <?php endif; ?>

      <?php if (in_array($o['status'], ['diambil', 'diantar'], true)): ?>
        <div class="mt-4">
          <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h2 class="font-extrabold">📍 Lacak kurir (live)</h2>
            <button type="button" id="ikuti" class="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">Ikuti kurir</button>
          </div>
          <div id="peta" class="rq-map tall" role="region" aria-label="Peta posisi kurir"></div>
          <p id="lacak-info" class="mt-2 text-sm font-semibold text-gray-700" aria-live="polite"><?= $loc ? 'Memuat posisi kurir…' : 'Menunggu kurir mengaktifkan lokasi…' ?></p>
        </div>
      <?php endif; ?>

      <div class="mt-4 flex flex-wrap gap-2">
        <?php if (in_array('bayar_demo', $aksi, true)): ?>
          <form method="post"><?php csrf_input(); ?><input type="hidden" name="id" value="<?= $id ?>"><input type="hidden" name="aksi" value="bayar_demo"><button class="btn btn-o">Bayar QRIS (simulasi demo)</button></form>
        <?php endif; ?>
        <?php if (in_array('selesai', $aksi, true)): ?>
          <form method="post"><?php csrf_input(); ?><input type="hidden" name="id" value="<?= $id ?>"><input type="hidden" name="aksi" value="selesai"><button class="btn btn-o">✅ Pesanan sudah saya terima</button></form>
        <?php endif; ?>
        <?php if (in_array('batal', $aksi, true)): ?>
          <form method="post" onsubmit="return confirm('Batalkan pesanan ini?')"><?php csrf_input(); ?><input type="hidden" name="id" value="<?= $id ?>"><input type="hidden" name="aksi" value="batal"><button class="btn btn-g">Batalkan pesanan</button></form>
        <?php endif; ?>
      </div>
    </section>

    <section class="mt-4 rounded-3xl bg-white p-5 shadow-sm">
      <h2 class="mb-2 font-extrabold">Rincian</h2>
      <ul class="divide-y divide-orange-50 text-sm">
        <?php foreach ($items as $it): ?>
          <li class="flex justify-between py-2"><span><?= (int)$it['qty'] ?>× <?= e($it['nama']) ?><?= $it['catatan'] !== '' ? ' <span class="text-gray-500">(' . e($it['catatan']) . ')</span>' : '' ?></span><span><?= e(rupiah($it['harga'] * $it['qty'])) ?></span></li>
        <?php endforeach; ?>
      </ul>
      <dl class="mt-3 space-y-1 border-t border-orange-100 pt-3 text-sm">
        <div class="flex justify-between"><dt>Subtotal</dt><dd><?= e(rupiah($o['subtotal'])) ?></dd></div>
        <div class="flex justify-between"><dt>Pajak</dt><dd><?= e(rupiah($o['pajak'])) ?></dd></div>
        <div class="flex justify-between"><dt>Ongkos kirim</dt><dd><?= e(rupiah($o['ongkir'])) ?></dd></div>
        <?php if ((int)$o['pembulatan']): ?><div class="flex justify-between text-gray-500"><dt>Pembulatan</dt><dd><?= e(rupiah($o['pembulatan'])) ?></dd></div><?php endif; ?>
        <div class="flex justify-between text-lg font-extrabold"><dt>Total</dt><dd><?= e(rupiah($o['total'])) ?></dd></div>
      </dl>
      <p class="mt-3 text-sm"><b>Dikirim ke:</b> <?= e($o['penerima']) ?> (<?= e($o['telepon']) ?>)<br><?= e($o['alamat']) ?><?= $o['patokan'] !== '' ? '<br>Patokan: ' . e($o['patokan']) : '' ?></p>
      <?php if ($o['catatan'] !== ''): ?><p class="mt-2 text-sm"><b>Catatan:</b> <?= e($o['catatan']) ?></p><?php endif; ?>
    </section>

    <section class="mt-4 rounded-3xl bg-white p-5 shadow-sm">
      <h2 class="mb-2 font-extrabold">Riwayat status</h2>
      <ol class="space-y-1 text-sm">
        <?php foreach ($logs as $l): ?>
          <li><span class="text-gray-500"><?= e(date('H:i', strtotime($l['waktu']))) ?></span> · <?= e(ANTAR_STATUS[$l['ke']] ?? $l['ke']) ?><?= $l['dari'] === $l['ke'] && $l['catatan'] ? ' — ' . e(str_starts_with($l['catatan'], 'Kurir:') ? 'kurir ditugaskan' : $l['catatan']) : '' ?></li>
        <?php endforeach; ?>
      </ol>
    </section>
    <?php
    $js = in_array($o['status'], ANTAR_AKTIF, true) ? antar_poll_js(5000) : '';
    if (in_array($o['status'], ['diambil', 'diantar'], true)) {
        $js .= antar_peta_assets() . '<script>(function(){var o=' . json_encode(antar_peta_opsi() + ['id' => $id], JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP) . ';
var info=document.getElementById("lacak-info");
o.onInfo=function(j){if(j.error){info.textContent=j.error;return;}
 if(!j.terakhir){info.textContent="Menunggu kurir mengaktifkan lokasi…";return;}
 var t=j.terakhir.waktu.slice(11,16),s="Posisi kurir pukul "+t;
 if(j.jarak_m!=null)s+=" · jarak "+RQPeta.teksJarak(j.jarak_m)+" lagi";
 if(j.eta_menit!=null)s+=" · perkiraan tiba ± "+j.eta_menit+" menit";
 info.textContent=s;};
var l=RQPeta.lacakPesanan(document.getElementById("peta"),o);
document.getElementById("ikuti").addEventListener("click",function(){l.ikuti();});})();</script>';
    }
    pelanggan_footer($js);
    exit;
}

$list = antar_list_pelanggan((int)$p['id']);
pelanggan_header('Pesanan Saya', 'pesanan');
?>
<h1 class="mb-3 text-2xl font-extrabold text-[#172554]">Pesanan saya</h1>
<?php if (!$list): ?>
  <div class="rounded-3xl bg-white p-6 text-center shadow-sm"><p class="mb-4 text-gray-600">Belum ada pesanan.</p><a class="btn btn-o" href="<?= e(url('pelanggan/index.php')) ?>">Pesan sekarang</a></div>
<?php endif; ?>
<div class="space-y-3">
  <?php foreach ($list as $o): ?>
    <a href="<?= e(url('pelanggan/pesanan.php?id=' . (int)$o['id'])) ?>" class="flex items-center justify-between gap-3 rounded-3xl bg-white p-4 shadow-sm hover:ring-2 hover:ring-orange-200">
      <span><b class="text-[#172554]"><?= e($o['no']) ?></b> <span class="text-sm text-gray-500">· <?= e(date('d/m H:i', strtotime($o['dibuat_at']))) ?></span><br><span class="text-sm font-bold"><?= e(rupiah($o['total'])) ?></span></span>
      <?= badge_status($o['status']) ?>
    </a>
  <?php endforeach; ?>
</div>
<?php pelanggan_footer($list && array_filter($list, fn($o) => in_array($o['status'], ANTAR_AKTIF, true)) ? antar_poll_js(8000) : '');
