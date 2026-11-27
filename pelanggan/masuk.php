<?php
/** Login pelanggan dengan nomor HP atau email. */
require_once dirname(__DIR__) . '/includes/ui_pelanggan.php';

/** Tujuan setelah login: hanya halaman di dalam area pelanggan (cegah open-redirect). */
function pelanggan_next(): string
{
    $n = (string)($_GET['next'] ?? $_POST['next'] ?? '');
    $base = (parse_url(BASE_URL, PHP_URL_PATH) ?: '') . '/pelanggan/';
    return ($n !== '' && str_starts_with($n, $base) && !str_contains($n, '\\') && !str_contains($n, '//')) ? $n : '';
}

if (current_pelanggan()) {
    redirect(pelanggan_next() ?: 'pelanggan/index.php');
}
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    $next = pelanggan_next();
    if (validate_csrf_token()) {
        $login = mb_substr(trim((string)($_POST['login'] ?? '')), 0, 120);
        $pw = (string)($_POST['password'] ?? '');
        if ($login === '' || $pw === '') {
            set_flash_message('error', 'Nomor HP/email dan password wajib diisi.');
        } else {
            $r = pelanggan_masuk($login, $pw, client_ip());
            if ($r['ok']) {
                pelanggan_sesi($r['id'], $r['nama']);
                redirect($next ?: (empty($_SESSION['keranjang']) ? 'pelanggan/index.php' : 'pelanggan/checkout.php'));
            }
            set_flash_message('error', $r['error']);
        }
    }
    redirect('pelanggan/masuk.php' . ($next !== '' ? '?next=' . rawurlencode($next) : ''));
}
pelanggan_header('Masuk', 'masuk');
?>
<section class="mx-auto max-w-md rounded-3xl bg-white p-6 shadow-sm">
  <div class="mb-5 text-center"><span class="mx-auto mb-3 flex w-fit"><?= brand_mark('h-16 w-16 rounded-2xl text-2xl') ?></span>
    <h1 class="text-2xl font-extrabold text-[#172554]">Selamat datang kembali</h1>
    <p class="text-sm text-gray-600">Masuk untuk memesan dan melacak pesanan Anda.</p></div>
  <form method="post" class="space-y-4">
    <?php csrf_input(); ?>
    <input type="hidden" name="next" value="<?= e(pelanggan_next()) ?>">
    <label class="block"><span class="text-sm font-bold">Nomor HP atau email</span>
      <input class="inp mt-1" name="login" required autocomplete="username" autofocus></label>
    <label class="block"><span class="text-sm font-bold">Password</span>
      <input class="inp mt-1" type="password" name="password" required autocomplete="current-password"></label>
    <button class="btn btn-o w-full">Masuk</button>
  </form>
  <p class="mt-5 text-center text-sm">Belum punya akun? <a class="font-bold text-orange-600 hover:underline" href="<?= e(url('pelanggan/daftar.php')) ?>">Daftar gratis</a></p>
  <p class="mt-2 text-center text-xs text-gray-500">Lupa password? Hubungi restoran untuk mengatur ulang.</p>
  <?= demo_whatsapp_link('pelanggan') ?>
</section>
<?php pelanggan_footer();
