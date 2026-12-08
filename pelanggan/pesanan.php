<?php
/** Daftar & detail pesanan antar milik pelanggan, dengan pelacakan status dan lokasi kurir. */
require_once dirname(__DIR__) . '/includes/ui_pelanggan.php';

$p = requirePelanggan();
$aktor = ['tipe' => 'pelanggan', 'id' => (int)$p['id'], 'nama' => 'pelanggan'];
$id = (int)($_GET['id'] ?? $_POST['id'] ?? 0);

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST' && $id) {
    if (validate_csrf_token()) {
        $aksi = (string)($_POST['aksi'] ?? '');
        if ($aksi === 'bukti') {
            $r = antar_bukti_simpan($id, $aktor, $_FILES['bukti'] ?? []);
            set_flash_message($r['ok'] ? 'success' : 'error', $r['ok'] ? 'Bukti transfer terkirim. Restoran akan memverifikasinya.' : $r['error']);
        } elseif (in_array($aksi, ['batal', 'selesai'], true)) {
            $r = antar_aksi($id, $aksi, $aktor, ['alasan' => $_POST['alasan'] ?? '']);
            set_flash_message($r['ok'] ? 'success' : 'error', $r['ok'] ? [
                'batal' => 'Pesanan dibatalkan.', 'selesai' => 'Terima kasih! Pesanan selesai.',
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
    $tahap = [['menunggu', 'Dikirim', '📝'], ['diterima', 'Diterima', '✅'], ['dimasak', 'Dimasak', '🍳'], ['siap', 'Siap', '🛍️'], ['diantar', 'Diantar', '🛵'], ['terkirim', 'Sampai', '🏠']];
    $posTahap = ['menunggu' => 0, 'diterima' => 1, 'dimasak' => 2, 'siap' => 3, 'diambil' => 4, 'diantar' => 4, 'terkirim' => 5, 'selesai' => 6][$o['status']] ?? -1;
    $pesanStatus = [
        'menunggu' => 'Menunggu restoran mengonfirmasi pesanan Anda.', 'diterima' => 'Restoran sudah menerima pesanan Anda.',
        'dimasak' => 'Pesanan sedang dimasak di dapur.', 'siap' => 'Pesanan siap, menunggu kurir mengambil.',
        'diambil' => 'Kurir sudah mengambil pesanan Anda.', 'diantar' => 'Kurir sedang menuju alamat Anda.',
        'terkirim' => 'Pesanan sudah sampai. Konfirmasi bila sudah diterima.', 'selesai' => 'Pesanan selesai. Terima kasih!',
        'ditolak' => 'Maaf, restoran tidak dapat memproses pesanan ini.', 'batal' => 'Pesanan dibatalkan.',
    ][$o['status']] ?? '';
    if ($o['status'] === 'menunggu' && $o['metode_bayar'] !== 'cod' && $o['status_bayar'] !== 'lunas') {
        $pesanStatus = $o['bukti_status'] === 'menunggu' ? 'Bukti transfer terkirim, menunggu verifikasi restoran.' : 'Silakan transfer dan unggah bukti pembayaran.';
    }
    ?>
    <a href="<?= e(url('pelanggan/pesanan.php')) ?>" class="inline-flex items-center gap-1 text-sm font-bold text-orange-700 hover:underline"><?= ikon('kiri', 'h-4 w-4') ?> Semua pesanan</a>
    <section class="mt-2 overflow-hidden rounded-3xl bg-white shadow-sm">
      <div class="bg-[#172554] p-5 text-white">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <p class="text-sm font-bold text-blue-200">Pesanan <?= e($o['no']) ?> · <?= e(date('d/m/Y H:i', strtotime($o['dibuat_at']))) ?></p>
          <?= badge_status($o['status']) ?>
        </div>
        <h1 class="mt-2 text-xl font-extrabold leading-snug md:text-2xl"><?= e($pesanStatus) ?></h1>
        <p class="mt-1 text-sm text-blue-100"><?= e(antar_metode_label($o['metode_bayar'])) ?> ·
          <b class="<?= $o['status_bayar'] === 'lunas' ? 'text-emerald-300' : 'text-amber-300' ?>"><?= $o['status_bayar'] === 'lunas' ? 'Lunas' : 'Belum dibayar' ?></b> · Total <b><?= e(rupiah($o['total'])) ?></b></p>
      </div>
      <div class="p-5">
      <?php if ($posTahap >= 0): ?>
        <ol class="flex items-start" aria-label="Tahapan pesanan">
          <?php foreach ($tahap as $i => [$st, $lbl, $em]): $done = $i < $posTahap || $posTahap === 6; $now = $i === $posTahap; ?>
            <li class="relative flex flex-1 flex-col items-center text-center" <?= $now ? 'aria-current="step"' : '' ?>>
              <?php if ($i > 0): ?><span class="absolute right-1/2 top-5 h-1 w-full -translate-y-1/2 <?= $done || $now ? 'bg-orange-400' : 'bg-gray-200' ?>" aria-hidden="true"></span><?php endif; ?>
              <span class="relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-lg <?= $done ? 'bg-orange-500 text-white' : ($now ? 'bg-orange-100 ring-4 ring-orange-300 animate-pulse' : 'bg-gray-100 grayscale') ?>"><?= $done ? ikon('cek', 'h-5 w-5') : $em ?></span>
              <span class="mt-1.5 text-[11px] font-bold <?= $done || $now ? 'text-gray-900' : 'text-gray-400' ?>"><?= e($lbl) ?></span>
            </li>
          <?php endforeach; ?>
        </ol>
      <?php endif; ?>

      <?php if (in_array($o['status'], ['ditolak', 'batal'], true) && $o['alasan'] !== ''): ?>
        <p class="mt-4 rounded-2xl bg-red-50 p-3 text-sm font-semibold text-red-800">Alasan: <?= e($o['alasan']) ?></p>
      <?php endif; ?>
      <?php if ($o['metode_bayar'] !== 'cod' && $o['status_bayar'] !== 'lunas' && !in_array($o['status'], ['selesai', 'ditolak', 'batal'], true)):
          $rek = antar_rekening(); $bs = (string)$o['bukti_status']; ?>
        <section class="mt-4 rounded-2xl border-2 <?= $bs === 'ditolak' ? 'border-red-200 bg-red-50' : ($bs === 'menunggu' ? 'border-sky-200 bg-sky-50' : 'border-orange-200 bg-orange-50') ?> p-4" aria-label="Pembayaran transfer">
          <?php if ($bs === 'menunggu'): ?>
            <h2 class="font-extrabold text-sky-900">Bukti transfer sedang diperiksa</h2>
            <p class="mt-1 text-sm text-sky-900">Restoran mencocokkan bukti Anda dengan mutasi rekening. Pesanan diproses setelah pembayaran dinyatakan lunas.</p>
          <?php else: ?>
            <h2 class="font-extrabold text-[#172554]"><?= $bs === 'ditolak' ? 'Bukti transfer ditolak, unggah ulang' : 'Transfer lalu unggah bukti' ?></h2>
            <?php if ($bs === 'ditolak'): ?><p class="mt-1 text-sm font-semibold text-red-800">Alasan: <?= e($o['bukti_catatan']) ?></p><?php endif; ?>
            <p class="mt-1 text-sm text-gray-700">Transfer tepat <b class="text-lg text-gray-900"><?= e(rupiah($o['total'])) ?></b> ke salah satu rekening berikut:</p>
          <?php endif; ?>
          <?php if ($bs !== 'menunggu'): ?>
          <ul class="mt-3 space-y-2">
            <?php foreach ($rek as $r): ?>
              <li class="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
                <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-lg" aria-hidden="true">🏦</span>
                <span class="min-w-0 flex-1 text-sm"><b><?= e($r['bank']) ?></b> · a.n. <?= e($r['nama']) ?><br><span class="font-mono text-base font-bold tracking-wide" data-rek><?= e($r['no']) ?></span></span>
                <button type="button" class="rounded-full bg-gray-100 px-3 py-2 text-xs font-bold" data-salin="<?= e(preg_replace('/\D/', '', $r['no'])) ?>">Salin</button>
              </li>
            <?php endforeach; ?>
          </ul>
          <?php endif; ?>
          <?php if ($o['bukti_file']): ?>
            <a href="<?= e(url('pages/bukti.php?id=' . (int)$o['id'])) ?>" target="_blank" rel="noopener" class="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#172554] underline"><img src="<?= e(url('pages/bukti.php?id=' . (int)$o['id'] . '&v=' . strtotime((string)$o['bukti_at']))) ?>" alt="Bukti transfer yang diunggah" class="h-12 w-12 rounded-lg object-cover"> Lihat bukti yang dikirim</a>
          <?php endif; ?>
          <form method="post" enctype="multipart/form-data" class="mt-3 flex flex-wrap items-center gap-2"><?php csrf_input(); ?>
            <input type="hidden" name="id" value="<?= $id ?>"><input type="hidden" name="aksi" value="bukti">
            <label class="btn <?= $bs === 'menunggu' ? 'btn-g' : 'btn-o' ?> cursor-pointer"><?= ikon('plus', 'h-4 w-4') ?> <span><?= $o['bukti_file'] ? 'Ganti foto bukti' : 'Unggah foto bukti transfer' ?></span>
              <input type="file" name="bukti" accept="image/jpeg,image/png,image/webp" required class="sr-only" onchange="this.form.submit()"></label>
            <span class="text-xs text-gray-500">Foto atau tangkapan layar, JPG/PNG/WEBP, maks. 5 MB.</span>
          </form>
        </section>
      <?php endif; ?>

      <?php if ($o['id_kurir'] && in_array($o['status'], ['diterima', 'dimasak', 'siap', 'diambil', 'diantar', 'terkirim'], true)): ?>
        <div class="mt-4 flex items-center gap-3 rounded-2xl bg-indigo-50 p-3">
          <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-xl text-white">🛵</span>
          <span class="min-w-0 flex-1 text-sm"><b><?= e($o['nama_kurir'] ?: $o['user_kurir']) ?></b><br><span class="text-gray-600">Kurir<?= $o['kendaraan'] ? ' · ' . e($o['kendaraan']) . ($o['plat'] ? ' ' . e($o['plat']) : '') : '' ?></span></span>
          <?php if ($o['telepon_kurir'] && in_array($o['status'], ['diambil', 'diantar'], true)): ?><a class="flex h-11 w-11 items-center justify-center rounded-full bg-white text-indigo-700 shadow-sm" href="tel:<?= e($o['telepon_kurir']) ?>" aria-label="Telepon kurir"><?= ikon('telepon', 'h-5 w-5') ?></a><?php endif; ?>
        </div>
      <?php endif; ?>

      <?php if (in_array($o['status'], ['diambil', 'diantar'], true)): ?>
        <div class="mt-4">
          <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h2 class="flex items-center gap-2 font-extrabold"><span class="relative flex h-2.5 w-2.5"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span><span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500"></span></span> Lacak kurir (live)</h2>
            <button type="button" id="ikuti" class="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">Ikuti kurir</button>
          </div>
          <div id="peta" class="rq-map tall overflow-hidden rounded-2xl" role="region" aria-label="Peta posisi kurir"></div>
          <p id="lacak-info" class="mt-2 text-sm font-semibold text-gray-700" aria-live="polite"><?= $loc ? 'Memuat posisi kurir…' : 'Menunggu kurir mengaktifkan lokasi…' ?></p>
        </div>
      <?php endif; ?>

      <?php if (array_intersect(['selesai', 'batal'], $aksi)): ?>
      <div class="mt-4 flex flex-wrap gap-2">
        <?php if (in_array('selesai', $aksi, true)): ?>
          <form method="post"><?php csrf_input(); ?><input type="hidden" name="id" value="<?= $id ?>"><input type="hidden" name="aksi" value="selesai"><button class="btn btn-o">✅ Pesanan sudah saya terima</button></form>
        <?php endif; ?>
        <?php if (in_array('batal', $aksi, true)): ?>
          <form method="post" onsubmit="return confirm('Batalkan pesanan ini?')"><?php csrf_input(); ?><input type="hidden" name="id" value="<?= $id ?>"><input type="hidden" name="aksi" value="batal"><button class="btn btn-g">Batalkan pesanan</button></form>
        <?php endif; ?>
      </div>
      <?php endif; ?>
      </div>
    </section>

    <section class="mt-4 rounded-3xl bg-white p-5 shadow-sm">
      <h2 class="mb-2 font-extrabold text-[#172554]">Rincian pesanan</h2>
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
      <h2 class="mb-3 font-extrabold text-[#172554]">Riwayat status</h2>
      <ol class="relative ml-2 space-y-3 border-l-2 border-orange-100 pl-5 text-sm">
        <?php foreach ($logs as $l): ?>
          <li class="relative"><span class="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-orange-400 ring-4 ring-white"></span><span class="font-bold text-gray-500"><?= e(date('H:i', strtotime($l['waktu']))) ?></span> · <?= e(ANTAR_STATUS[$l['ke']] ?? $l['ke']) ?><?= $l['dari'] === $l['ke'] && $l['catatan'] ? ' — ' . e(str_starts_with($l['catatan'], 'Kurir:') ? 'kurir ditugaskan' : $l['catatan']) : '' ?></li>
        <?php endforeach; ?>
      </ol>
    </section>
    <?php
    $js = in_array($o['status'], ANTAR_AKTIF, true) ? antar_poll_js(5000) : '';
    $js .= '<script>document.querySelectorAll("[data-salin]").forEach(function(b){b.addEventListener("click",function(){var t=b.dataset.salin;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent="Tersalin";setTimeout(function(){b.textContent="Salin"},1500)}).catch(function(){prompt("Salin nomor rekening:",t)})})});</script>';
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
$ringkas = [];
if ($list) {
    $ids = implode(',', array_map(fn($o) => (int)$o['id'], $list));
    foreach (db_all("SELECT id_pesanan, GROUP_CONCAT(CONCAT(qty, 'x ', nama) ORDER BY id SEPARATOR ', ') t, SUM(qty) n FROM antar_item WHERE id_pesanan IN ($ids) GROUP BY id_pesanan") as $r) {
        $ringkas[(int)$r['id_pesanan']] = $r;
    }
}
$aktif = array_values(array_filter($list, fn($o) => in_array($o['status'], ANTAR_AKTIF, true)));
$lalu = array_values(array_filter($list, fn($o) => !in_array($o['status'], ANTAR_AKTIF, true)));
$kartu = function (array $o) use ($ringkas) {
    $r = $ringkas[(int)$o['id']] ?? null;
    $em = ['menunggu' => '📝', 'diterima' => '✅', 'dimasak' => '🍳', 'siap' => '🛍️', 'diambil' => '🛵', 'diantar' => '🛵', 'terkirim' => '🏠', 'selesai' => '🎉', 'ditolak' => '⛔', 'batal' => '✖️'][$o['status']] ?? '🧾';
    ?>
    <a href="<?= e(url('pelanggan/pesanan.php?id=' . (int)$o['id'])) ?>" class="flex items-center gap-3 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-orange-50 transition hover:shadow-md">
      <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-2xl" aria-hidden="true"><?= $em ?></span>
      <span class="min-w-0 flex-1">
        <span class="flex flex-wrap items-center gap-x-2"><b class="text-[#172554]"><?= e($o['no']) ?></b><span class="text-xs text-gray-500"><?= e(date('d/m H:i', strtotime($o['dibuat_at']))) ?></span></span>
        <?php if ($r): ?><span class="block truncate text-sm text-gray-600"><?= e($r['t']) ?></span><?php endif; ?>
        <span class="mt-1 flex flex-wrap items-center gap-2"><?= badge_status($o['status']) ?><b class="text-sm"><?= e(rupiah($o['total'])) ?></b></span>
      </span>
      <?= ikon('kanan', 'h-5 w-5 shrink-0 text-gray-400') ?>
    </a>
    <?php
};
pelanggan_header('Pesanan Saya', 'pesanan');
?>
<h1 class="mb-3 text-2xl font-extrabold text-[#172554]">Pesanan saya</h1>
<?php if (!$list): ?>
  <div class="rounded-3xl bg-white p-8 text-center shadow-sm">
    <div class="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 text-orange-600"><?= ikon('struk', 'h-8 w-8') ?></div>
    <p class="font-extrabold text-gray-800">Belum ada pesanan</p>
    <p class="mb-4 text-sm text-gray-500">Pesanan yang Anda buat akan muncul di sini, lengkap dengan pelacakan kurir.</p>
    <a class="btn btn-o" href="<?= e(url('pelanggan/index.php')) ?>">Pesan sekarang</a>
  </div>
<?php endif; ?>
<?php if ($aktif): ?>
  <h2 class="mb-2 mt-1 text-sm font-extrabold uppercase tracking-wider text-gray-500">Sedang berjalan</h2>
  <div class="mb-5 space-y-3"><?php foreach ($aktif as $o) $kartu($o); ?></div>
<?php endif; ?>
<?php if ($lalu): ?>
  <h2 class="mb-2 text-sm font-extrabold uppercase tracking-wider text-gray-500">Riwayat</h2>
  <div class="space-y-3"><?php foreach ($lalu as $o) $kartu($o); ?></div>
<?php endif; ?>
<?php pelanggan_footer($aktif ? antar_poll_js(8000) : '');
