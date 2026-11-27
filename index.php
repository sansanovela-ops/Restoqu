<?php
/**
 * Pintu masuk aplikasi (SPA). Halaman pelanggan (#/order, #/ambil-antrian, #/tv) terbuka tanpa login;
 * layar staf (#/monitor, #/kasir, #/dapur, #/pelayan, #/antrian, #/admin) butuh login dan dibatasi per peran.
 * Konfigurasi untuk JavaScript disuntikkan sebagai window.RQ.
 */
require_once __DIR__ . '/includes/functions.php';

if (!db_ready()) {
    // Belum dipasang / database belum terhubung: arahkan ke installer
    header('Location: ' . url('install/index.php'));
    exit;
}

$staff = isLoggedIn() && isset(ROLES[current_role()]);
if ($staff && !empty($_SESSION['must_change_password'])) {
    redirect('pages/ganti_password.php');
}
if ($staff && current_role() === 'kurir') {
    redirect('pages/kurir.php'); // kurir hanya memakai layar tugas antar
}
$dirUrl = rtrim(BASE_URL, '/') . '/';
$rq = [
    'base' => $dirUrl,
    'api' => $dirUrl . 'api/',
    'csrf' => $staff ? csrf_token() : '',
    'user' => $staff ? ['name' => $_SESSION['username'], 'role' => current_role(), 'roleLabel' => ROLES[current_role()], 'routes' => ROLE_ROUTES[current_role()] ?? []] : null,
    'loginUrl' => $dirUrl . 'auth/login.php',
    'logoutUrl' => $dirUrl . 'auth/logout.php',
    'phpUrl' => $dirUrl,
    'antarUrl' => $staff && isset(ROLE_ANTAR[current_role()]) ? $dirUrl . ROLE_ANTAR[current_role()] : '',
    'pelangganUrl' => $dirUrl . 'pelanggan/index.php',
    'printerUrl' => $staff ? $dirUrl . 'pages/printer.php' : '',
    'printer' => printer_header(),
];
$ver = max(@filemtime(__DIR__ . '/assets/app.js') ?: 1, @filemtime(__DIR__ . '/assets/app.css') ?: 1);
session_write_close();
header('Cache-Control: no-cache');
?>
<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#172554">
<title>RESTOQU</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%23F97316'/%3E%3Ctext x='32' y='46' font-size='40' font-weight='900' text-anchor='middle' fill='white' font-family='sans-serif'%3ER%3C/text%3E%3C/svg%3E">
<link rel="stylesheet" href="assets/app.css?v=<?= $ver ?>">
</head>
<body>
<div id="app"><p style="padding:24px;font-family:system-ui">Memuat…</p></div>
<noscript>Aplikasi ini membutuhkan JavaScript.</noscript>
<script>window.RQ = <?= json_encode($rq, JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;</script>
<script src="assets/app.js?v=<?= $ver ?>"></script>
</body>
</html>
