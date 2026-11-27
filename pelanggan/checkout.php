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
?>
<h1 class="mb-3 text-2xl font-extrabold text-[#172554]">Checkout</h1>
<?php if (!$cart): ?>
  <div class="rounded-3xl bg-white p-6 text-center shadow-sm">
    <p class="mb-4 text-gray-600">Keranjang Anda masih kosong.</p>
    <a class="btn btn-o" href="<?= e(url('pelanggan/index.php')) ?>">Lihat menu</a>
  </div>
<?php pelanggan_footer(); exit; endif; ?>

<section class="mb-4 rounded-3xl bg-white p-5 shadow-sm">
  <div class="mb-2 flex items-center justify-between"><h2 class="font-extrabold">Pesanan</h2><a class="text-sm font-bold text-orange-600 hover:underline" href="<?= e(url('pelanggan/index.php')) ?>">Ubah</a></div>
  <?php if (!$calc['ok']): ?>
    <p class="rounded-2xl bg-red-50 p-3 text-sm font-semibold text-red-800"><?= e($calc['error']) ?></p>
  <?php else: ?>
    <ul class="divide-y divide-orange-50">
      <?php foreach ($calc['lines'] as $l): ?>
        <li class="flex justify-between py-2 text-sm"><span><?= (int)$l['qty'] ?>× <?= e($l['nama']) ?></span><span class="font-bold"><?= e(rupiah($l['jumlah'])) ?></span></li>
      <?php endforeach; ?>
    </ul>
    <dl class="mt-3 space-y-1 border-t border-orange-100 pt-3 text-sm">
      <div class="flex justify-between"><dt>Subtotal</dt><dd><?= e(rupiah($calc['subtotal'])) ?></dd></div>
      <div class="flex justify-between"><dt>Pajak (<?= e((string)$set['tax']) ?>%)</dt><dd><?= e(rupiah($calc['pajak'])) ?></dd></div>
      <div class="flex justify-between"><dt>Ongkos kirim</dt><dd><?= e(rupiah($calc['ongkir'])) ?></dd></div>
      <?php if ($calc['pembulatan']): ?><div class="flex justify-between text-gray-500"><dt>Pembulatan</dt><dd><?= e(rupiah($calc['pembulatan'])) ?></dd></div><?php endif; ?>
      <div class="flex justify-between text-lg font-extrabold"><dt>Total</dt><dd><?= e(rupiah($calc['total'])) ?></dd></div>
    </dl>
  <?php endif; ?>
</section>

<form method="post" class="space-y-4">
  <?php csrf_input(); ?>
  <input type="hidden" name="op" value="pesan">
  <input type="hidden" name="idem" value="<?= e(bin2hex(random_bytes(12))) ?>">
  <section class="rounded-3xl bg-white p-5 shadow-sm">
    <h2 class="mb-2 font-extrabold">Alamat pengantaran</h2>
    <?php if (!$alamat): ?>
      <p class="text-sm text-gray-600">Belum ada alamat. Tambahkan alamat di bawah.</p>
    <?php endif; ?>
    <div class="space-y-2">
      <?php foreach ($alamat as $a): ?>
        <label class="flex cursor-pointer gap-3 rounded-2xl border border-orange-100 p-3 has-[:checked]:border-orange-500 has-[:checked]:bg-orange-50">
          <input type="radio" name="id_alamat" value="<?= (int)$a['id'] ?>" class="mt-1" <?= (int)$a['id'] === $pilihAlamat ? 'checked' : '' ?>>
          <span class="text-sm"><b><?= e($a['label']) ?></b> · <?= e($a['penerima']) ?> (<?= e($a['telepon']) ?>)<br><?= e($a['alamat']) ?><?= $a['patokan'] !== '' ? '<br><span class="text-gray-500">Patokan: ' . e($a['patokan']) . '</span>' : '' ?></span>
        </label>
      <?php endforeach; ?>
    </div>
  </section>
  <section class="rounded-3xl bg-white p-5 shadow-sm">
    <h2 class="mb-2 font-extrabold">Pembayaran</h2>
    <?php foreach (ANTAR_METODE as $k => $label): ?>
      <label class="mb-2 flex cursor-pointer items-center gap-3 rounded-2xl border border-orange-100 p-3 has-[:checked]:border-orange-500 has-[:checked]:bg-orange-50">
        <input type="radio" name="metode" value="<?= e($k) ?>" <?= $metode === $k ? 'checked' : '' ?>>
        <span class="text-sm font-bold"><?= e($label) ?></span>
      </label>
    <?php endforeach; ?>
    <p class="text-xs text-gray-500">QRIS: pesanan diproses setelah pembayaran terkonfirmasi. Tunai: siapkan uang pas untuk kurir.</p>
  </section>
  <section class="rounded-3xl bg-white p-5 shadow-sm">
    <label class="block"><span class="font-extrabold">Catatan untuk restoran/kurir (opsional)</span>
      <textarea name="catatan" maxlength="300" rows="2" class="inp mt-2" placeholder="Contoh: pedas sedang, pagar hijau"><?= e($catatan) ?></textarea></label>
  </section>
  <button class="btn btn-o w-full text-lg" <?= (!$alamat || !$calc['ok'] || !$set['aktif']) ? 'disabled style="opacity:.5"' : '' ?>>
    <?= $set['aktif'] ? 'Pesan sekarang' . ($calc['ok'] ? ' · ' . e(rupiah($calc['total'])) : '') : 'Layanan antar sedang tutup' ?>
  </button>
</form>

<details class="mt-4 rounded-3xl bg-white p-5 shadow-sm" <?= (!$alamat || $alamatErrors) ? 'open' : '' ?>>
  <summary class="cursor-pointer font-extrabold">+ Tambah alamat baru</summary>
  <?php require __DIR__ . '/_form_alamat.php'; ?>
</details>
<?php pelanggan_footer();
