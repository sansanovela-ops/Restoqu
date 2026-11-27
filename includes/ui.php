<?php
/** Menu & kerangka halaman PHP (laporan, pengguna, audit, ganti password). Layar operasional ada di index.php (SPA). */
require_once __DIR__ . '/functions.php';

function app_menu(): array
{
    $role = current_role();
    $path = str_replace('\\', '/', $_SERVER['PHP_SELF'] ?? '');
    $isActive = fn(string $rel) => substr($path, -strlen($rel)) === $rel;
    $item = fn(string $nama, string $rel, string $icon) => ['nama' => $nama, 'href' => url($rel), 'icon' => $icon, 'aktif' => $isActive(explode('#', $rel)[0]) && !str_contains($rel, '#')];
    $names = ['monitor' => ['Monitor Meja 3D', '🧊'], 'antrian' => ['Antrian', '👥'], 'kasir' => ['Kasir', '💳'], 'dapur' => ['Dapur', '🍳'], 'pelayan' => ['Pelayan', '🛎️'], 'admin' => ['Menu, Meja & Pengaturan', '⚙️']];
    $app = [];
    foreach (ROLE_ROUTES[$role] ?? [] as $r) {
        $app[] = ['nama' => $names[$r][0], 'href' => url('index.php#/' . $r), 'icon' => $names[$r][1], 'aktif' => false];
    }
    $menu = $app ? [['Layar Dine-In', $app]] : [];
    $antar = [];
    if (in_array($role, ['admin', 'manajer', 'kasir', 'dapur'], true)) {
        $antar[] = $item('Pesanan Antar', 'pages/antar.php', '🛵');
        $antar[] = $item('Live Tracking Kurir', 'pages/lacak.php', '🗺️');
    }
    if ($role === 'kurir') {
        $antar[] = $item('Tugas Pengantaran', 'pages/kurir.php', '🛵');
    }
    if (in_array($role, ['admin', 'manajer'], true)) {
        $antar[] = $item('Data Pelanggan', 'pages/pelanggan.php', '🧑‍🤝‍🧑');
        $antar[] = $item('Foto Menu', 'pages/menu_foto.php', '📷');
    }
    if ($antar) {
        $menu[] = ['Pesan Antar', $antar];
    }
    $atur = [];
    if (in_array($role, ['admin', 'manajer'], true)) {
        $atur[] = $item('Branding Restoran', 'pages/branding.php', '🎨');
        $atur[] = $item('Antar & Kurir', 'pages/pengaturan_antar.php', '🛵');
    }
    if (in_array($role, ['admin', 'manajer', 'kasir', 'dapur', 'pelayan', 'host'], true)) {
        $atur[] = $item('Printer Struk', 'pages/printer.php', '🖨️');
    }
    if ($atur) {
        $menu[] = ['Pengaturan', $atur];
    }
    if (in_array($role, ['admin', 'manajer'], true)) {
        $menu[] = ['Laporan', [$item('Laporan Penjualan', 'pages/laporan.php', '📊')]];
    }
    if ($role === 'admin') {
        $menu[] = ['Administrasi', [$item('Pengguna', 'pages/users.php', '👤'), $item('Audit Log', 'pages/audit.php', '🧾'), $item('Pembaruan Database', 'pages/pembaruan.php', '🔄')]];
    }
    return $menu;
}

/** Awal halaman PHP staf/kurir: sidebar di desktop, laci (drawer) di ponsel. */
function page_header(string $title): void
{
    requireLogin();
    $menu = app_menu();
    $nama = $_SESSION['username'] ?? 'Pengguna';
    $peran = ROLES[current_role()] ?? '';
    $b = brand();
    ?>
<!DOCTYPE html>
<html lang="id" class="h-full">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="theme-color" content="#172554">
<title><?= e($title) ?> - <?= e($b['nama']) ?></title>
<?= brand_favicon() ?>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="<?= e(url('assets/php.css')) ?>?v=<?= (int)@filemtime(dirname(__DIR__) . '/assets/php.css') ?>">
<?= brand_css() ?>
<style>
html,body{background:#F6F7FB} body{font-family:'Manrope',system-ui,sans-serif;color:#1F2937}
:focus-visible{outline:2px solid rgb(var(--b-600));outline-offset:2px} [x-cloak]{display:none!important}
@media print{.no-print{display:none!important} body,html{background:#fff!important} main{margin:0!important}}
</style>
</head>
<body class="h-full">
<!-- Bar atas (ponsel & tablet) -->
<header class="no-print sticky top-0 z-30 flex items-center gap-3 border-b border-gray-200 bg-white/95 px-3 py-2 backdrop-blur lg:hidden">
  <button type="button" data-drawer-target="rq-side" data-drawer-toggle="rq-side" aria-controls="rq-side" class="rounded-xl p-2 text-gray-700 hover:bg-gray-100" aria-label="Buka menu">
    <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
  <a href="<?= e(url(role_home())) ?>" class="flex min-w-0 items-center gap-2"><?= brand_mark('h-9 w-9 rounded-xl text-base') ?><span class="truncate font-extrabold text-[#172554]"><?= e($b['nama']) ?></span></a>
  <span class="ml-auto truncate rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700"><?= e($peran) ?></span>
</header>

<!-- Sidebar -->
<aside id="rq-side" class="no-print fixed left-0 top-0 z-40 flex h-screen w-72 -translate-x-full flex-col bg-[#172554] text-white transition-transform lg:translate-x-0" aria-label="Navigasi utama" tabindex="-1">
  <a href="<?= e(url(role_home())) ?>" class="flex items-center gap-3 px-5 pb-4 pt-5">
    <?= brand_mark('h-11 w-11 rounded-2xl text-lg') ?>
    <span class="min-w-0 leading-tight"><span class="block truncate text-[15px] font-extrabold"><?= e($b['nama']) ?></span><span class="block text-xs font-semibold text-blue-200"><?= current_role() === 'kurir' ? 'Aplikasi kurir' : 'Panel staf' ?></span></span>
  </a>
  <nav class="flex-1 space-y-5 overflow-y-auto px-3 pb-4">
    <?php foreach ($menu as [$judul, $items]): ?>
      <div>
        <p class="px-3 pb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-blue-300/80"><?= e($judul) ?></p>
        <ul class="space-y-0.5">
          <?php foreach ($items as $it): ?>
            <li><a href="<?= e($it['href']) ?>" class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition <?= $it['aktif'] ? 'bg-orange-500 text-white shadow-lg shadow-black/20' : 'text-blue-50/90 hover:bg-white/10' ?>"<?= $it['aktif'] ? ' aria-current="page"' : '' ?>>
              <span class="w-5 text-center text-base"><?= $it['icon'] ?></span><span class="truncate"><?= e($it['nama']) ?></span></a></li>
          <?php endforeach; ?>
        </ul>
      </div>
    <?php endforeach; ?>
  </nav>
  <div class="border-t border-white/10 p-3">
    <div class="flex items-center gap-3 rounded-2xl bg-white/5 p-2.5">
      <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-200 text-sm font-extrabold text-orange-900"><?= e(strtoupper(substr($nama, 0, 1))) ?></span>
      <span class="min-w-0 flex-1 leading-tight"><span class="block truncate text-sm font-bold"><?= e($nama) ?></span><span class="block text-xs text-blue-200"><?= e($peran) ?></span></span>
    </div>
    <div class="mt-2 grid grid-cols-2 gap-2">
      <a href="<?= e(url('pages/ganti_password.php')) ?>" class="rounded-xl bg-white/5 px-3 py-2 text-center text-xs font-bold hover:bg-white/10">🔑 Password</a>
      <a href="<?= e(url('auth/logout.php')) ?>" class="rounded-xl bg-white/5 px-3 py-2 text-center text-xs font-bold hover:bg-red-500/80">⎋ Keluar</a>
    </div>
  </div>
</aside>

<main class="pb-16 pt-4 lg:ml-72 lg:pt-8"><div class="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
<?php
    if (current_role() === 'admin' && basename($_SERVER['PHP_SELF'] ?? '') !== 'pembaruan.php') {
        require_once __DIR__ . '/migrator.php';
        if (migrate_pending() > 0) {
            echo '<div class="mb-4 rounded-2xl border-l-4 border-amber-400 bg-amber-50 p-4 text-sm font-semibold text-amber-900">Database perlu diperbarui untuk versi aplikasi ini. <a class="underline" href="' . e(url('pages/pembaruan.php')) . '">Perbarui sekarang</a>.</div>';
        }
    }
    display_flash_message();
}

function page_footer(string $extraJs = ''): void
{
    ?>
</div></main>
<script src="<?= e(url('assets/flowbite.min.js')) ?>?v=<?= (int)@filemtime(dirname(__DIR__) . '/assets/flowbite.min.js') ?>"></script>
<?= $extraJs ?>
</body></html>
<?php
}
