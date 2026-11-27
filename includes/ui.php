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
        $antar[] = $item('Pengaturan Antar & Kurir', 'pages/pengaturan_antar.php', '⚙️');
        $antar[] = $item('Data Pelanggan', 'pages/pelanggan.php', '🧑‍🤝‍🧑');
        $antar[] = $item('Foto Menu', 'pages/menu_foto.php', '📷');
    }
    if ($antar) {
        $menu[] = ['Pesan Antar', $antar];
    }
    if (in_array($role, ['admin', 'manajer', 'kasir', 'dapur', 'pelayan', 'host'], true)) {
        $menu[] = ['Perangkat', [$item('Pengaturan Printer', 'pages/printer.php', '🖨️')]];
    }
    if (in_array($role, ['admin', 'manajer'], true)) {
        $menu[] = ['Laporan', [$item('Laporan Penjualan', 'pages/laporan.php', '📊')]];
    }
    if ($role === 'admin') {
        $menu[] = ['Administrasi', [$item('Pengguna', 'pages/users.php', '👤'), $item('Audit Log', 'pages/audit.php', '🧾'), $item('Pembaruan Database', 'pages/pembaruan.php', '🔄')]];
    }
    return $menu;
}

/** Awal halaman PHP. Variabel opsional: $page_title. */
function page_header(string $title): void
{
    requireLogin();
    $menu = app_menu();
    $nama = $_SESSION['username'] ?? 'Pengguna';
    $peran = ROLES[current_role()] ?? '';
    $resto = setting('dine.name') ? json_decode((string)setting('dine.name'), true) : 'RESTOQU';
    ?>
<!DOCTYPE html>
<html lang="id" class="h-full">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#172554">
<title><?= e($title) ?> - <?= e(APP_NAME) ?></title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%23F97316'/%3E%3Ctext x='32' y='46' font-size='40' font-weight='900' text-anchor='middle' fill='white' font-family='sans-serif'%3ER%3C/text%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="<?= e(url('assets/php.css')) ?>?v=<?= (int)@filemtime(dirname(__DIR__) . '/assets/php.css') ?>">
<style>
html,body{background:#FFF7ED} body{font-family:'Manrope',system-ui,sans-serif;color:#1F2937}
:focus-visible{outline:2px solid #EA580C;outline-offset:2px} [x-cloak]{display:none!important}
@media print{.no-print{display:none!important} body,html{background:#fff!important}}
</style>
</head>
<body class="h-full">
<header class="no-print sticky top-0 z-40 bg-[#FFF7ED]/95 px-4 pb-3 pt-3 backdrop-blur sm:px-6 lg:px-8">
  <div class="mx-auto flex max-w-[1200px] items-center gap-3 rounded-3xl bg-white px-3 py-2.5 shadow-[0_1px_0_#FED7AA] sm:px-4">
    <a href="<?= e(url(role_home())) ?>" class="flex items-center gap-2.5 pr-1">
      <span class="flex h-10 w-10 items-center justify-center rounded-2xl bg-green-500 text-lg font-extrabold text-white">R</span>
      <span class="hidden text-[15px] font-extrabold tracking-tight text-[#172554] sm:block"><?= e(is_string($resto) ? $resto : 'RESTOQU') ?> <span class="font-semibold text-gray-500"><?= current_role() === 'kurir' ? 'Kurir' : 'Staf' ?></span></span>
    </a>
    <nav class="ml-2 flex flex-1 flex-wrap items-center gap-1" aria-label="Navigasi utama">
      <?php foreach ($menu as $gi => [$judul, $items]): ?>
        <div class="relative group">
          <button type="button" class="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold <?= array_filter($items, fn($x) => $x['aktif']) ? 'bg-green-600 text-white' : 'text-gray-600 hover:bg-gray-100' ?>" onclick="this.nextElementSibling.classList.toggle('hidden')"><?= e($judul) ?> <span class="text-[10px] opacity-70">▾</span></button>
          <div class="absolute left-0 z-50 mt-2 hidden w-64 rounded-3xl bg-white p-2 shadow-xl ring-1 ring-black/5">
            <?php foreach ($items as $it): ?>
              <a href="<?= e($it['href']) ?>" class="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold <?= $it['aktif'] ? 'bg-green-50 text-green-800' : 'text-gray-700 hover:bg-gray-50' ?>"><span class="w-5 text-center"><?= $it['icon'] ?></span><span class="truncate"><?= e($it['nama']) ?></span></a>
            <?php endforeach; ?>
          </div>
        </div>
      <?php endforeach; ?>
    </nav>
    <div class="relative">
      <button type="button" class="flex items-center gap-3 rounded-full p-1 pr-2 hover:bg-gray-50" onclick="this.nextElementSibling.classList.toggle('hidden')">
        <span class="flex h-10 w-10 items-center justify-center rounded-full bg-[#FED7AA] text-sm font-extrabold text-[#7C2D12]"><?= e(strtoupper(substr($nama, 0, 1))) ?></span>
        <span class="hidden text-left leading-tight md:block"><span class="block text-sm font-bold"><?= e($nama) ?></span><span class="block text-xs text-gray-600"><?= e($peran) ?></span></span>
      </button>
      <div class="absolute right-0 z-50 mt-2 hidden w-56 rounded-3xl bg-white p-2 shadow-xl ring-1 ring-black/5">
        <a href="<?= e(url('pages/ganti_password.php')) ?>" class="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50">🔑 Ubah Password</a>
        <a href="<?= e(url('auth/logout.php')) ?>" class="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-gray-700 hover:bg-red-50 hover:text-red-700">⎋ Logout</a>
      </div>
    </div>
  </div>
</header>
<main class="pb-16 pt-4"><div class="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
<?php
    if (current_role() === 'admin' && basename($_SERVER['PHP_SELF'] ?? '') !== 'pembaruan.php') {
        require_once __DIR__ . '/migrator.php';
        if (migrate_pending() > 0) {
            echo '<div class="mb-4 rounded-2xl border-l-4 border-amber-400 bg-amber-50 p-4 text-sm font-semibold text-amber-900">Database perlu diperbarui untuk versi aplikasi ini. <a class="underline" href="' . e(url('pages/pembaruan.php')) . '">Perbarui sekarang</a>.</div>';
        }
    }
    display_flash_message();
}

function page_footer(): void
{
    ?>
</div></main>
<script>document.addEventListener('click',function(e){document.querySelectorAll('header .absolute').forEach(function(m){if(!m.parentElement.contains(e.target))m.classList.add('hidden')})});</script>
</body></html>
<?php
}
