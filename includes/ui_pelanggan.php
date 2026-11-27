<?php
/** Kerangka halaman area pelanggan (pesan antar). Ramah ponsel, satu kolom. */
require_once __DIR__ . '/antar.php';

function pelanggan_header(string $title, string $aktif = ''): void
{
    $p = current_pelanggan();
    $set = antar_settings();
    $link = function (string $key, string $href, string $label) use ($aktif) {
        $on = $aktif === $key;
        return '<a href="' . e(url($href)) . '" class="rounded-full px-3 py-2 text-sm font-bold ' . ($on ? 'bg-orange-500 text-white' : 'text-gray-700 hover:bg-orange-50') . '"' . ($on ? ' aria-current="page"' : '') . '>' . e($label) . '</a>';
    };
    header('Cache-Control: no-store');
    ?>
<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="theme-color" content="#F97316">
<meta name="csrf-token" content="<?= e(csrf_token()) ?>">
<title><?= e($title) ?> - <?= e($set['nama']) ?></title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%23F97316'/%3E%3Ctext x='32' y='46' font-size='40' font-weight='900' text-anchor='middle' fill='white' font-family='sans-serif'%3ER%3C/text%3E%3C/svg%3E">
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="<?= e(url('assets/php.css')) ?>?v=<?= (int)@filemtime(dirname(__DIR__) . '/assets/php.css') ?>">
<style>
body{font-family:'Manrope',system-ui,sans-serif;background:#FFF7ED;color:#1F2937}
:focus-visible{outline:3px solid #EA580C;outline-offset:2px}
.inp{width:100%;border:1px solid #FED7AA;border-radius:14px;padding:12px 14px;font-size:16px;background:#fff}
.inp:focus{border-color:#F97316;outline:none;box-shadow:0 0 0 3px #FFEDD5}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border-radius:9999px;padding:12px 18px;font-weight:800;min-height:44px}
.btn-o{background:#F97316;color:#fff}.btn-o:hover{background:#EA580C}
.btn-g{background:#fff;color:#172554;border:1px solid #E5E7EB}.btn-g:hover{background:#F9FAFB}
.err{color:#B91C1C;font-size:14px;margin-top:4px}
</style>
</head>
<body class="min-h-screen pb-28">
<header class="sticky top-0 z-30 bg-[#FFF7ED]/95 px-3 py-2 backdrop-blur">
  <div class="mx-auto flex max-w-3xl flex-wrap items-center gap-2 rounded-3xl bg-white px-3 py-2 shadow-[0_1px_0_#FED7AA]">
    <a href="<?= e(url('pelanggan/index.php')) ?>" class="mr-auto flex items-center gap-2">
      <span class="flex h-9 w-9 items-center justify-center rounded-2xl bg-orange-500 text-lg font-extrabold text-white">R</span>
      <span class="font-extrabold text-[#172554]"><?= e($set['nama']) ?> <span class="font-semibold text-gray-500">Antar</span></span>
    </a>
    <nav class="flex flex-wrap items-center gap-1" aria-label="Navigasi pelanggan">
      <?= $link('menu', 'pelanggan/index.php', 'Menu') ?>
      <?php if ($p): ?>
        <?= $link('pesanan', 'pelanggan/pesanan.php', 'Pesanan Saya') ?>
        <?= $link('akun', 'pelanggan/akun.php', 'Akun') ?>
      <?php else: ?>
        <?= $link('masuk', 'pelanggan/masuk.php', 'Masuk') ?>
        <?= $link('daftar', 'pelanggan/daftar.php', 'Daftar') ?>
      <?php endif; ?>
    </nav>
  </div>
</header>
<main class="mx-auto max-w-3xl px-3 pt-3">
<?php display_flash_message();
}

function pelanggan_footer(string $extraJs = ''): void
{
    ?>
</main>
<footer class="mx-auto mt-10 max-w-3xl px-4 text-center text-xs text-gray-500">
  <a class="hover:underline" href="<?= e(url('index.php')) ?>">Beranda</a> · <a class="hover:underline" href="<?= e(url('auth/login.php')) ?>">Masuk staf</a>
</footer>
<?= $extraJs ?>
</body></html>
<?php
}

/** Pesan error field di bawah input. */
function field_err(array $errors, string $k): string
{
    return isset($errors[$k]) ? '<p class="err" id="' . e($k) . '-err">' . e($errors[$k]) . '</p>' : '';
}

/** Badge status pesanan. */
function badge_status(string $st): string
{
    return '<span class="inline-block rounded-full px-2.5 py-1 text-xs font-extrabold ' . antar_warna($st) . '">' . e(ANTAR_STATUS[$st] ?? $st) . '</span>';
}
