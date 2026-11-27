<?php
/** Pendaftaran akun pelanggan (pesan antar). Peran selalu pelanggan; tidak ada pilihan peran. */
require_once dirname(__DIR__) . '/includes/ui_pelanggan.php';

if (current_pelanggan()) {
    redirect('pelanggan/index.php');
}
$errors = [];
$old = ['nama' => '', 'telepon' => '', 'email' => ''];
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    $old = array_intersect_key(array_map(fn($v) => is_string($v) ? $v : '', $_POST), $old) + $old;
    if (!validate_csrf_token()) {
        // pesan sudah di-set
    } elseif (throttled('daftar:' . client_ip(), 10, 3600)) {
        set_flash_message('error', 'Terlalu banyak pendaftaran dari jaringan ini. Coba lagi nanti.');
    } else {
        $r = pelanggan_daftar($_POST);
        if ($r['ok']) {
            pelanggan_sesi($r['id'], antar_bersih($_POST['nama'] ?? '', 80));
            set_flash_message('success', 'Akun berhasil dibuat. Selamat memesan!');
            redirect(empty($_SESSION['keranjang']) ? 'pelanggan/index.php' : 'pelanggan/checkout.php');
        }
        $errors = $r['errors'];
    }
}
pelanggan_header('Daftar', 'daftar');
$f = fn($k, $label, $type = 'text', $ac = '', $hint = '') => '<label class="block"><span class="text-sm font-bold">' . e($label) . '</span>'
    . '<input class="inp mt-1" name="' . $k . '" type="' . $type . '" autocomplete="' . $ac . '" value="' . ($type === 'password' ? '' : e($old[$k] ?? '')) . '"'
    . (isset($errors[$k]) ? ' aria-invalid="true" aria-describedby="' . $k . '-err"' : '') . '>'
    . ($hint && !isset($errors[$k]) ? '<span class="mt-1 block text-xs text-gray-500">' . e($hint) . '</span>' : '') . field_err($errors, $k) . '</label>';
?>
<section class="mx-auto max-w-md rounded-3xl bg-white p-6 shadow-sm">
  <h1 class="text-2xl font-extrabold text-[#172554]">Daftar pelanggan</h1>
  <p class="mb-5 text-sm text-gray-600">Untuk memesan makanan dan melacak pengantaran.</p>
  <form method="post" class="space-y-4" novalidate>
    <?php csrf_input(); ?>
    <?= $f('nama', 'Nama lengkap', 'text', 'name') ?>
    <?= $f('telepon', 'Nomor HP (WhatsApp)', 'tel', 'tel', 'Contoh: 081234567890. Dipakai untuk masuk & dihubungi kurir.') ?>
    <?= $f('email', 'Email (opsional)', 'email', 'email') ?>
    <?= $f('password', 'Password', 'password', 'new-password', 'Minimal 8 karakter, kombinasi huruf dan angka.') ?>
    <?= $f('password2', 'Ulangi password', 'password', 'new-password') ?>
    <button class="btn btn-o w-full">Daftar</button>
  </form>
  <p class="mt-5 text-center text-sm">Sudah punya akun? <a class="font-bold text-orange-600 hover:underline" href="<?= e(url('pelanggan/masuk.php')) ?>">Masuk</a></p>
</section>
<?php pelanggan_footer();
