<?php
/** Checkout: ringkasan keranjang (harga dari server), pilih/tambah alamat, metode bayar, kirim pesanan. */
require_once dirname(__DIR__) . '/includes/ui_pelanggan.php';

$p = requirePelanggan();
$pid = (int)$p['id'];
$set = antar_settings();
$cart = is_array($_SESSION['keranjang'] ?? null) ? $_SESSION['keranjang'] : [];
$items = array_map(fn($id, $q) => ['menu' => (string)$id, 'qty' => $q], array_keys($cart), $cart);
$errors = [];
$alamatErrors = [];
$formAlamat = [];
$pilihAlamat = (int)($_POST['id_alamat'] ?? 0);
$catatan = (string)($_POST['catatan'] ?? '');
$metode = (string)($_POST['metode'] ?? 'cod');

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST' && validate_csrf_token()) {
    $op = (string)($_POST['op'] ?? '');
    if ($op === 'alamat') {
        $formAlamat = $_POST;
        $r = alamat_simpan($pid, $_POST);
        if ($r['ok']) {
            set_flash_message('success', 'Alamat disimpan.');
            redirect('pelanggan/checkout.php?alamat=' . $r['id']);
        }
        $alamatErrors = $r['errors'];
    } elseif ($op === 'pesan') {
        if (throttled('pesan:' . $pid, 10, 600)) {
            set_flash_message('error', 'Terlalu banyak pesanan dalam waktu singkat. Coba lagi beberapa menit lagi.');
        } else {
            $r = antar_buat($pid, ['items' => $items, 'id_alamat' => $pilihAlamat, 'metode' => $metode, 'catatan' => $catatan, 'idem' => $_POST['idem'] ?? '']);
            if ($r['ok']) {
                unset($_SESSION['keranjang']);
                set_flash_message('success', 'Pesanan terkirim ke restoran. Pantau statusnya di sini.');
                redirect('pelanggan/pesanan.php?id=' . $r['id']);
            }
            set_flash_message('error', $r['error']);
        }
    }
}

$alamat = alamat_list($pid);
if (!$pilihAlamat) {
    $pilihAlamat = (int)($_GET['alamat'] ?? 0) ?: (int)($alamat[0]['id'] ?? 0);
}
$calc = $cart ? antar_hitung($items, $set) : null;

pelanggan_header('Checkout', 'menu');
$bisa = $alamat && $calc && $calc['ok'] && $set['aktif'];
$judul = fn(int $n, string $ic, string $t) => '<h2 class="mb-3 flex items-center gap-2.5 font-extrabold text-[#172554]"><span class="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-700">' . ikon($ic, 'h-4 w-4') . '</span>' . e($t) . '</h2>';
$ikonMetode = ['cod' => '💵', 'transfer' => '🏦'];
$ketMetode = ['cod' => 'Bayar tunai ke kurir saat pesanan tiba', 'transfer' => 'Transfer ke rekening restoran, lalu unggah foto bukti transfer'];
?>
<a href="<?= e(url('pelanggan/index.php')) ?>" class="inline-flex items-center gap-1 text-sm font-bold text-orange-700 hover:underline"><?= ikon('kiri', 'h-4 w-4') ?> Kembali ke menu</a>
<h1 class="mb-4 mt-1 text-2xl font-extrabold text-[#172554]">Checkout</h1>
<?php if (!$cart): ?>
  <div class="rounded-3xl bg-white p-8 text-center shadow-sm">
    <div class="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 text-orange-600"><?= ikon('keranjang', 'h-8 w-8') ?></div>
    <p class="mb-4 font-bold text-gray-700">Keranjang Anda masih kosong.</p>
    <a class="btn btn-o" href="<?= e(url('pelanggan/index.php')) ?>">Lihat menu</a>
  </div>
<?php pelanggan_footer(); exit; endif; ?>

<div class="grid gap-4 md:grid-cols-[1fr_340px] md:items-start">
<form method="post" id="f-pesan" class="space-y-4">
  <?php csrf_input(); ?>
  <input type="hidden" name="op" value="pesan">
  <input type="hidden" name="idem" value="<?= e(bin2hex(random_bytes(12))) ?>">
  <section class="rounded-3xl bg-white p-5 shadow-sm">
    <?= $judul(1, 'pin', 'Alamat pengantaran') ?>
    <?php if (!$alamat): ?>
      <p class="rounded-2xl bg-amber-50 p-3 text-sm font-semibold text-amber-900">Belum ada alamat. Tambahkan alamat di bawah dulu.</p>
    <?php endif; ?>
    <div class="space-y-2">
      <?php foreach ($alamat as $a): ?>
        <label class="flex cursor-pointer gap-3 rounded-2xl border-2 border-gray-100 p-3 transition has-[:checked]:border-orange-500 has-[:checked]:bg-orange-50">
          <input type="radio" name="id_alamat" value="<?= (int)$a['id'] ?>" class="mt-1 text-orange-600 focus:ring-orange-500" <?= (int)$a['id'] === $pilihAlamat ? 'checked' : '' ?>>
          <span class="min-w-0 text-sm"><span class="flex flex-wrap items-center gap-2"><b><?= e($a['label']) ?></b><?= $a['lat'] !== null ? '<span class="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">titik peta ✓</span>' : '' ?></span>
            <?= e($a['penerima']) ?> · <?= e($a['telepon']) ?><br><span class="text-gray-600"><?= e($a['alamat']) ?></span><?= $a['patokan'] !== '' ? '<br><span class="text-gray-500">Patokan: ' . e($a['patokan']) . '</span>' : '' ?></span>
        </label>
      <?php endforeach; ?>
    </div>
    <button type="button" class="mt-3 inline-flex items-center gap-1 text-sm font-bold text-orange-700 hover:underline" onclick="var d=document.getElementById('tambah-alamat');d.open=true;d.scrollIntoView({behavior:'smooth'})"><?= ikon('plus', 'h-4 w-4') ?> Tambah alamat baru</button>
  </section>

  <section class="rounded-3xl bg-white p-5 shadow-sm">
    <?= $judul(2, 'dompet', 'Pembayaran') ?>
    <div class="grid gap-2 sm:grid-cols-2">
      <?php foreach (antar_metode_tersedia() as $k => $label): ?>
        <label class="flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-gray-100 p-3 transition has-[:checked]:border-orange-500 has-[:checked]:bg-orange-50">
          <input type="radio" name="metode" value="<?= e($k) ?>" class="sr-only" <?= $metode === $k ? 'checked' : '' ?>>
          <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-2xl"><?= $ikonMetode[$k] ?? '💳' ?></span>
          <span class="text-sm"><b><?= e($label) ?></b><br><span class="text-xs text-gray-500"><?= e($ketMetode[$k] ?? '') ?></span></span>
        </label>
      <?php endforeach; ?>
    </div>
  </section>

  <section class="rounded-3xl bg-white p-5 shadow-sm">
    <?= $judul(3, 'catatan', 'Catatan (opsional)') ?>
    <textarea name="catatan" maxlength="300" rows="2" class="inp" placeholder="Contoh: pedas sedang, pagar hijau, titip satpam"><?= e($catatan) ?></textarea>
  </section>
</form>

<aside class="rounded-3xl bg-white p-5 shadow-sm md:sticky md:top-24">
  <div class="mb-2 flex items-center justify-between"><h2 class="font-extrabold text-[#172554]">Ringkasan pesanan</h2><a class="text-sm font-bold text-orange-600 hover:underline" href="<?= e(url('pelanggan/index.php')) ?>">Ubah</a></div>
  <?php if (!$calc['ok']): ?>
    <p class="rounded-2xl bg-red-50 p-3 text-sm font-semibold text-red-800"><?= e($calc['error']) ?></p>
  <?php else: ?>
    <ul class="divide-y divide-gray-100">
      <?php foreach ($calc['lines'] as $l): ?>
        <li class="flex justify-between gap-3 py-2 text-sm"><span><span class="mr-1 rounded-md bg-orange-100 px-1.5 py-0.5 text-xs font-extrabold text-orange-700"><?= (int)$l['qty'] ?>×</span> <?= e($l['nama']) ?></span><span class="whitespace-nowrap font-bold"><?= e(rupiah($l['jumlah'])) ?></span></li>
      <?php endforeach; ?>
    </ul>
    <dl class="mt-3 space-y-1.5 border-t border-dashed border-gray-200 pt-3 text-sm text-gray-600">
      <div class="flex justify-between"><dt>Subtotal</dt><dd><?= e(rupiah($calc['subtotal'])) ?></dd></div>
      <div class="flex justify-between"><dt>Pajak (<?= e((string)$set['tax']) ?>%)</dt><dd><?= e(rupiah($calc['pajak'])) ?></dd></div>
      <div class="flex justify-between"><dt>Ongkos kirim</dt><dd><?= e(rupiah($calc['ongkir'])) ?></dd></div>
      <?php if ($calc['pembulatan']): ?><div class="flex justify-between"><dt>Pembulatan</dt><dd><?= e(rupiah($calc['pembulatan'])) ?></dd></div><?php endif; ?>
      <div class="flex justify-between pt-1 text-lg font-extrabold text-gray-900"><dt>Total</dt><dd><?= e(rupiah($calc['total'])) ?></dd></div>
    </dl>
  <?php endif; ?>
  <button form="f-pesan" class="btn btn-o mt-4 hidden w-full text-base md:flex" <?= $bisa ? '' : 'disabled style="opacity:.5"' ?>><?= $set['aktif'] ? 'Pesan sekarang' : 'Layanan antar sedang tutup' ?></button>
</aside>
</div>

<details id="tambah-alamat" class="mt-4 scroll-mt-24 rounded-3xl bg-white p-5 shadow-sm" <?= (!$alamat || $alamatErrors) ? 'open' : '' ?>>
  <summary class="cursor-pointer font-extrabold text-[#172554]">+ Tambah alamat baru</summary>
  <?php require __DIR__ . '/_form_alamat.php'; ?>
</details>

<!-- Tombol pesan menempel di atas navigasi bawah (ponsel) -->
<div class="fixed inset-x-0 bottom-[68px] z-30 px-3 md:hidden">
  <button form="f-pesan" class="mx-auto flex w-full max-w-xl items-center justify-between rounded-full bg-[#172554] py-3.5 pl-5 pr-5 font-extrabold text-white shadow-xl shadow-blue-950/20" <?= $bisa ? '' : 'disabled style="opacity:.6"' ?>>
    <span><?= $set['aktif'] ? ($alamat ? 'Pesan sekarang' : 'Tambah alamat dulu') : 'Layanan antar tutup' ?></span>
    <span><?= $calc['ok'] ? e(rupiah($calc['total'])) : '' ?> →</span>
  </button>
</div>
<?php pelanggan_footer();
