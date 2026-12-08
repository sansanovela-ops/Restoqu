<?php
/** Layar pesanan antar untuk restoran: konfirmasi, masak, siap, tugaskan kurir, pembayaran, batal. */
require_once dirname(__DIR__) . '/includes/ui.php';
require_once dirname(__DIR__) . '/includes/antar.php';
requireRole(ANTAR_STAF_RESTO);

$aktor = antar_aktor_saat_ini();
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    require_post_csrf('pages/antar.php');
    $id = (int)($_POST['id'] ?? 0);
    $aksi = (string)($_POST['aksi'] ?? '');
    $r = antar_aksi($id, $aksi, $aktor, ['alasan' => $_POST['alasan'] ?? '', 'id_kurir' => $_POST['id_kurir'] ?? '']);
    if ($r['ok']) {
        audit_log('antar:' . $aksi, 'antar_pesanan', $id, ['alasan' => $_POST['alasan'] ?? '', 'kurir' => $_POST['id_kurir'] ?? '']);
        set_flash_message('success', antar_label_aksi($aksi) . ' berhasil.');
    } else {
        set_flash_message('error', $r['error']);
    }
    redirect('pages/antar.php?f=' . rawurlencode((string)($_POST['f'] ?? 'aktif')) . '#o' . $id);
}

$f = in_array($_GET['f'] ?? '', ['aktif', 'selesai', 'semua'], true) ? $_GET['f'] : 'aktif';
$list = antar_list_resto($f);
$kurir = kurir_list();
$set = antar_settings();
$hitung = array_count_values(array_column(antar_list_resto('aktif'), 'status'));

page_header('Pesanan Antar');
?>
<div class="mb-4 flex flex-wrap items-center gap-2">
  <h1 class="mr-auto text-2xl font-extrabold text-[#172554]">🛵 Pesanan Antar</h1>
  <a href="<?= e(url('pages/lacak.php')) ?>" class="rounded-full bg-indigo-600 px-3 py-1.5 text-sm font-bold text-white">🗺️ Live tracking</a>
  <?php if (!$set['aktif']): ?><span class="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">Layanan antar DITUTUP</span><?php endif; ?>
  <?php foreach (['aktif' => 'Aktif', 'selesai' => 'Selesai/Batal (3 hari)', 'semua' => 'Semua (3 hari)'] as $k => $l): ?>
    <a href="?f=<?= $k ?>" class="rounded-full px-3 py-1.5 text-sm font-bold <?= $f === $k ? 'bg-green-600 text-white' : 'bg-white text-gray-700' ?>"><?= e($l) ?></a>
  <?php endforeach; ?>
</div>
<div class="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
  <?php foreach (ANTAR_AKTIF as $st): ?>
    <div class="rounded-2xl bg-white p-3 text-center"><div class="text-2xl font-extrabold"><?= (int)($hitung[$st] ?? 0) ?></div><div class="text-xs font-bold text-gray-500"><?= e(ANTAR_STATUS[$st]) ?></div></div>
  <?php endforeach; ?>
</div>

<?php if (!$list): ?>
  <div class="rounded-3xl bg-white p-8 text-center text-gray-500">Belum ada pesanan pada daftar ini.</div>
<?php endif; ?>
<div class="grid gap-4 lg:grid-cols-2">
<?php foreach ($list as $o):
    $items = antar_items((int)$o['id']);
    $aksi = antar_aksi_tersedia($o, $aktor);
    ?>
  <article id="o<?= (int)$o['id'] ?>" class="rounded-3xl bg-white p-5 shadow-sm <?= $o['status'] === 'menunggu' ? 'ring-2 ring-amber-300' : '' ?>">
    <header class="flex flex-wrap items-center gap-2">
      <h2 class="text-xl font-extrabold text-[#172554]"><?= e($o['no']) ?></h2>
      <span class="inline-block rounded-full px-2.5 py-1 text-xs font-extrabold <?= antar_warna($o['status']) ?>"><?= e(ANTAR_STATUS[$o['status']]) ?></span>
      <span class="rounded-full px-2.5 py-1 text-xs font-bold <?= $o['status_bayar'] === 'lunas' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800' ?>"><?= e($o['metode_bayar'] === 'cod' ? 'COD' : antar_metode_label($o['metode_bayar'])) ?> · <?= $o['status_bayar'] === 'lunas' ? 'Lunas' : ($o['bukti_status'] === 'menunggu' ? 'Cek bukti' : 'Belum bayar') ?></span>
      <span class="ml-auto text-xs text-gray-500"><?= e(date('d/m H:i', strtotime($o['dibuat_at']))) ?></span>
    </header>
    <ul class="mt-3 text-sm">
      <?php foreach ($items as $it): ?><li><b><?= (int)$it['qty'] ?>×</b> <?= e($it['nama']) ?><?= $it['catatan'] !== '' ? ' <i class="text-gray-500">— ' . e($it['catatan']) . '</i>' : '' ?></li><?php endforeach; ?>
    </ul>
    <?php if ($o['catatan'] !== ''): ?><p class="mt-2 rounded-xl bg-yellow-50 px-3 py-2 text-sm">📝 <?= e($o['catatan']) ?></p><?php endif; ?>
    <p class="mt-2 text-sm"><b><?= e($o['penerima']) ?></b> · <a class="text-orange-700 underline" href="tel:<?= e($o['telepon']) ?>"><?= e($o['telepon']) ?></a><br><span class="text-gray-600"><?= e($o['alamat']) ?><?= $o['patokan'] !== '' ? ' (' . e($o['patokan']) . ')' : '' ?></span></p>
    <p class="mt-1 text-sm">Total <b><?= e(rupiah($o['total'])) ?></b> · Kurir: <b><?= e($o['nama_kurir'] ?: ($o['user_kurir'] ?: 'belum ditugaskan')) ?></b></p>
    <?php if ($o['alasan'] !== ''): ?><p class="mt-1 text-sm text-red-700">Alasan: <?= e($o['alasan']) ?></p><?php endif; ?>
    <?php if ($o['metode_bayar'] !== 'cod' && $o['status_bayar'] !== 'lunas'): ?>
      <div class="mt-2 flex items-center gap-3 rounded-2xl <?= $o['bukti_status'] === 'menunggu' ? 'bg-sky-50' : 'bg-amber-50' ?> p-3 text-sm">
        <?php if ($o['bukti_file']): ?>
          <a href="<?= e(url('pages/bukti.php?id=' . (int)$o['id'])) ?>" target="_blank" rel="noopener" class="shrink-0" aria-label="Buka bukti transfer <?= e($o['no']) ?>"><img src="<?= e(url('pages/bukti.php?id=' . (int)$o['id'] . '&v=' . strtotime((string)$o['bukti_at']))) ?>" alt="Bukti transfer <?= e($o['no']) ?>" class="h-16 w-16 rounded-xl object-cover ring-1 ring-sky-200"></a>
        <?php endif; ?>
        <p class="<?= $o['bukti_status'] === 'menunggu' ? 'text-sky-900' : 'text-amber-900' ?>">
          <?php if ($o['bukti_status'] === 'menunggu'): ?><b>Bukti transfer masuk</b> <?= e(date('H:i', strtotime((string)$o['bukti_at']))) ?>. Cocokkan dengan mutasi rekening sebesar <b><?= e(rupiah($o['total'])) ?></b>, lalu tandai lunas atau tolak bukti.
          <?php elseif ($o['bukti_status'] === 'ditolak'): ?>Bukti ditolak (<?= e($o['bukti_catatan']) ?>). Menunggu pelanggan mengunggah ulang.
          <?php else: ?>Menunggu pelanggan mentransfer <b><?= e(rupiah($o['total'])) ?></b> dan mengunggah bukti.<?php endif; ?>
        </p>
      </div>
    <?php endif; ?>

    <?php $doc = antar_print_doc($o, $items); ?>
    <div class="mt-3 flex flex-wrap items-end gap-2 border-t border-orange-50 pt-3">
      <button type="button" class="rounded-full bg-gray-100 px-4 py-2 text-sm font-bold" data-print='<?= e(json_encode($doc, JSON_UNESCAPED_UNICODE)) ?>' data-id="<?= (int)$o['id'] ?>" data-status="<?= e($o['status']) ?>" aria-label="Cetak pesanan <?= e($o['no']) ?>">🖨️ Cetak</button>
    <?php if ($aksi): ?>
      <?php foreach ($aksi as $a):
          $base = '<input type="hidden" name="id" value="' . (int)$o['id'] . '"><input type="hidden" name="aksi" value="' . e($a) . '"><input type="hidden" name="f" value="' . e($f) . '">'; ?>
        <?php if ($a === 'tugaskan'): ?>
          <form method="post" class="flex items-center gap-1"><?php csrf_input(); ?><?= $base ?>
            <select name="id_kurir" required class="rounded-full border border-gray-200 px-3 py-2 text-sm" aria-label="Pilih kurir untuk <?= e($o['no']) ?>">
              <option value="">Pilih kurir…</option>
              <?php foreach ($kurir as $k): ?><option value="<?= e($k['id_user']) ?>" <?= $k['id_user'] === $o['id_kurir'] ? 'selected' : '' ?>><?= e(($k['nama'] ?: $k['username']) . ' · ' . ((int)$k['tersedia'] ? 'siap' : 'off') . ' · ' . $k['tugas'] . ' tugas') ?></option><?php endforeach; ?>
            </select>
            <button class="rounded-full bg-indigo-600 px-4 py-2 text-sm font-bold text-white"><?= $o['id_kurir'] ? 'Ganti kurir' : 'Tugaskan' ?></button>
          </form>
        <?php elseif (in_array($a, ['tolak', 'batal', 'tolak_bukti'], true)): ?>
          <form method="post" class="flex items-center gap-1" onsubmit="return confirm('<?= e(antar_label_aksi($a)) ?> pesanan <?= e($o['no']) ?>?')"><?php csrf_input(); ?><?= $base ?>
            <input name="alasan" required maxlength="200" placeholder="Alasan" class="w-36 rounded-full border border-gray-200 px-3 py-2 text-sm" aria-label="Alasan <?= e(antar_label_aksi($a)) ?>">
            <button class="rounded-full bg-red-50 px-4 py-2 text-sm font-bold text-red-700"><?= e(antar_label_aksi($a)) ?></button>
          </form>
        <?php else: ?>
          <form method="post"><?php csrf_input(); ?><?= $base ?><button class="rounded-full <?= $a === 'lunas' ? 'bg-emerald-600' : 'bg-green-600' ?> px-4 py-2 text-sm font-bold text-white"><?= e(antar_label_aksi($a)) ?></button></form>
        <?php endif; ?>
      <?php endforeach; ?>
    <?php endif; ?>
    </div>
  </article>
<?php endforeach; ?>
</div>
<?php if (!$kurir): ?>
  <p class="mt-4 text-sm text-gray-600">Belum ada akun kurir aktif. Admin dapat menambahkannya di <a class="font-bold text-orange-700 underline" href="<?= e(url('pages/users.php')) ?>">Pengguna</a> (peran Kurir).</p>
<?php endif; ?>
<script src="<?= e(url('assets/printer.js')) ?>?v=<?= (int)@filemtime(dirname(__DIR__) . '/assets/printer.js') ?>"></script>
<script>
(function () {
  var P = window.RQPrinter; if (!P) return;
  function cetak(btn) { P.printDoc(JSON.parse(btn.dataset.print)).then(function (r) { if (!r.ok) alert('Printer: ' + r.error); }); }
  document.querySelectorAll('[data-print]').forEach(function (b) { b.addEventListener('click', function () { cetak(b); }); });
  // Cetak otomatis sekali saat pesanan sudah diterima restoran (diatur per perangkat di Pengaturan Printer).
  if (P.getConfig().auto.antar) document.querySelectorAll('[data-print][data-status="diterima"]').forEach(function (b) { if (P.once('antar-' + b.dataset.id)) cetak(b); });
})();
</script>
<?= antar_poll_js(5000) ?>
<?php page_footer();
