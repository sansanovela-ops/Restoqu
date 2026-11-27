<?php
/**
 * Fungsi inti: sesi, autentikasi, peran, CSRF, flash message, helper umum.
 * (Helper database/pengaturan/audit ada di includes/db.php)
 */
require_once dirname(__DIR__) . '/config/koneksi.php';

// Peran akun dan halaman utama masing-masing.
const ROLES = [
    'admin'   => 'Admin',
    'manajer' => 'Manajer',
    'kasir'   => 'Kasir',
    'dapur'   => 'Dapur',
    'pelayan' => 'Pelayan',
    'host'    => 'Host (Penerima Tamu)',
    'kurir'   => 'Kurir',
];
// Halaman SPA yang boleh dibuka tiap peran (hash route).
const ROLE_ROUTES = [
    'admin'   => ['monitor', 'antrian', 'kasir', 'dapur', 'pelayan', 'admin'],
    'manajer' => ['monitor', 'antrian', 'kasir', 'dapur', 'pelayan', 'admin'],
    'kasir'   => ['kasir', 'monitor'],
    'dapur'   => ['dapur'],
    'pelayan' => ['pelayan', 'monitor'],
    'host'    => ['antrian', 'monitor'],
    'kurir'   => [],
];
// Halaman PHP pesan antar per peran (kurir tidak memakai layar SPA dine-in).
const ROLE_ANTAR = [
    'admin'   => 'pages/antar.php',
    'manajer' => 'pages/antar.php',
    'kasir'   => 'pages/antar.php',
    'dapur'   => 'pages/antar.php',
    'kurir'   => 'pages/kurir.php',
];

/** IP pengunjung (hormati header proxy hanya bila TRUST_PROXY aktif). */
function client_ip(): string
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
    if (TRUST_PROXY) {
        foreach (['HTTP_CF_CONNECTING_IP', 'HTTP_X_REAL_IP', 'HTTP_X_FORWARDED_FOR'] as $h) {
            if (!empty($_SERVER[$h])) {
                $c = trim(explode(',', (string)$_SERVER[$h])[0]);
                if (filter_var($c, FILTER_VALIDATE_IP)) {
                    return $c;
                }
            }
        }
    }
    return $ip;
}

// ---------------------------------------------------------------------
// SESI (cookie aman + timeout tidak aktif)
// ---------------------------------------------------------------------
if (session_status() === PHP_SESSION_NONE && PHP_SAPI !== 'cli') {
    $https = request_is_https();
    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    ini_set('session.gc_maxlifetime', (string)(SESSION_TIMEOUT + 3600));
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'secure' => $https,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    session_start();

    if (!empty($_SESSION['user_id'])) {
        $now = time();
        if (isset($_SESSION['last_activity']) && ($now - $_SESSION['last_activity']) > SESSION_TIMEOUT) {
            $_SESSION = [];
            session_regenerate_id(true);
            $_SESSION['flash_message'] = ['type' => 'info', 'message' => 'Sesi berakhir karena tidak ada aktivitas. Silakan login kembali.'];
        } else {
            $_SESSION['last_activity'] = $now;
        }
    }
} elseif (session_status() === PHP_SESSION_NONE) {
    $_SESSION = []; // CLI (uji/instalasi)
}

require_once __DIR__ . '/db.php';

// Tangani exception yang tidak tertangkap: log detail, tampilkan pesan ramah di produksi.
set_exception_handler(function (Throwable $e) {
    error_log('[dinein] ' . get_class($e) . ': ' . $e->getMessage() . ' @ ' . $e->getFile() . ':' . $e->getLine());
    if (PHP_SAPI === 'cli') {
        fwrite(STDERR, $e . PHP_EOL);
        exit(1);
    }
    http_response_code(500);
    if (str_contains($_SERVER['SCRIPT_NAME'] ?? '', '/api/')) {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => false, 'error' => APP_ENV === 'development' ? $e->getMessage() : 'Terjadi kesalahan pada server.']);
    } elseif (APP_ENV === 'development') {
        echo '<pre style="padding:16px;white-space:pre-wrap">' . htmlspecialchars((string)$e) . '</pre>';
    } else {
        echo '<div style="font-family:sans-serif;max-width:560px;margin:15vh auto;text-align:center">'
            . '<h2>Terjadi kesalahan pada sistem</h2><p>Silakan coba lagi. Jika berulang, hubungi administrator.</p></div>';
    }
    exit;
});

/** URL absolut ke path relatif dari root aplikasi. */
function url($path = '')
{
    return rtrim(BASE_URL, '/') . '/' . ltrim($path, '/');
}

function redirect($path)
{
    $target = preg_match('#^https?://#', $path) ? $path : url($path);
    header('Location: ' . $target);
    exit;
}

// ---------------------------------------------------------------------
// AUTENTIKASI & OTORISASI
// ---------------------------------------------------------------------

function isLoggedIn(): bool
{
    return !empty($_SESSION['user_id']);
}

function current_role(): string
{
    return strtolower($_SESSION['role'] ?? '');
}

function current_user_id()
{
    return $_SESSION['user_id'] ?? null;
}

function has_role(...$roles): bool
{
    $roles = is_array($roles[0] ?? null) ? $roles[0] : $roles;
    return in_array(current_role(), array_map('strtolower', $roles), true);
}

/** Halaman SPA pertama yang dibuka setelah login. */
function role_home(?string $role = null): string
{
    $role = $role ?? current_role();
    if ($role === 'kurir') {
        return 'pages/kurir.php';
    }
    $r = ROLE_ROUTES[$role] ?? ['monitor'];
    return 'index.php#/' . ($r[0] ?? 'monitor');
}

function requireLogin()
{
    if (!isLoggedIn()) {
        redirect('auth/login.php?next=' . rawurlencode($_SERVER['REQUEST_URI'] ?? ''));
    }
    if (!empty($_SESSION['must_change_password']) && !in_array(basename($_SERVER['PHP_SELF'] ?? ''), ['ganti_password.php', 'logout.php'], true)) {
        redirect('pages/ganti_password.php');
    }
}

function requireRole($role)
{
    requireLogin();
    $allowed = array_map('strtolower', (array)$role);
    if (!in_array(current_role(), $allowed, true)) {
        set_flash_message('error', 'Anda tidak memiliki hak akses ke halaman ini.');
        redirect(role_home());
    }
}

function logout()
{
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $p = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000, $p['path'], $p['domain'], $p['secure'], $p['httponly']);
    }
    session_destroy();
    redirect('auth/login.php');
}

// ---------------------------------------------------------------------
// FLASH MESSAGE, ESCAPING, CSRF
// ---------------------------------------------------------------------

function set_flash_message($type, $message)
{
    $_SESSION['flash_message'] = ['type' => $type, 'message' => $message];
}

function display_flash_message()
{
    if (!isset($_SESSION['flash_message'])) {
        return;
    }
    $type = $_SESSION['flash_message']['type'];
    $message = htmlspecialchars($_SESSION['flash_message']['message'], ENT_QUOTES, 'UTF-8');
    $icons = ['success' => '✅', 'error' => '⛔', 'warning' => '⚠️', 'info' => 'ℹ️'];
    $colors = [
        'success' => 'bg-green-50 border-green-400 text-green-800',
        'error'   => 'bg-red-50 border-red-400 text-red-800',
        'warning' => 'bg-yellow-50 border-yellow-400 text-yellow-800',
        'info'    => 'bg-blue-50 border-blue-400 text-blue-800',
    ];
    $cls = $colors[$type] ?? $colors['info'];
    echo "<div class='mb-4 flex items-center gap-3 rounded-2xl border-l-4 p-4 text-sm {$cls}'><span>" . ($icons[$type] ?? $icons['info']) . "</span><span>{$message}</span></div>";
    unset($_SESSION['flash_message']);
}

/** Escape HTML. */
function e($string)
{
    return htmlspecialchars((string)($string ?? ''), ENT_QUOTES, 'UTF-8');
}

function csrf_token(): string
{
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function csrf_input()
{
    echo '<input type="hidden" name="csrf_token" value="' . e(csrf_token()) . '">';
}

/** Validasi token CSRF (field csrf_token atau header X-CSRF-Token). Token WAJIB ada. */
function validate_csrf_token(): bool
{
    $sent = $_POST['csrf_token'] ?? ($_SERVER['HTTP_X_CSRF_TOKEN'] ?? '');
    $known = $_SESSION['csrf_token'] ?? '';
    if ($sent === '' || $known === '' || !hash_equals($known, (string)$sent)) {
        set_flash_message('error', 'Sesi tidak valid atau telah kedaluwarsa. Silakan muat ulang halaman dan coba lagi.');
        return false;
    }
    return true;
}

/** Hentikan request jika bukan POST yang valid. */
function require_post_csrf(string $backUrl = 'index.php')
{
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
        http_response_code(405);
        exit('Metode tidak diizinkan.');
    }
    if (!validate_csrf_token()) {
        redirect($backUrl);
    }
}

/** Pembatasan laju sederhana berbasis database. true bila sudah melewati batas. */
function throttled(string $kunci, int $max, int $windowSec): bool
{
    $kunci = mb_substr($kunci, 0, 80);
    if (random_int(1, 50) === 1) {
        db_exec('DELETE FROM dine_throttle WHERE waktu < (NOW() - INTERVAL 1 HOUR)');
    }
    $n = (int)db_val('SELECT COUNT(*) FROM dine_throttle WHERE kunci = ? AND waktu > (NOW() - INTERVAL ' . (int)$windowSec . ' SECOND)', [$kunci]);
    if ($n >= $max) {
        return true;
    }
    db_exec('INSERT INTO dine_throttle (kunci) VALUES (?)', [$kunci]);
    return false;
}

/** Data kop struk untuk printer (dipakai layar dine-in & halaman PHP). */
function printer_header(): array
{
    $name = json_decode((string)setting('dine.name', '"RESTOQU"'), true);
    return [
        'name' => is_string($name) && $name !== '' ? $name : 'RESTOQU',
        'address' => (string)setting('printer.alamat', ''),
        'phone' => (string)setting('printer.telepon', ''),
        'footer' => (string)setting('printer.footer', 'Terima kasih atas kunjungan Anda'),
    ];
}

/** Tautan WhatsApp permintaan akun demo (hanya bila DEMO_WHATSAPP diisi di config/local.php). */
function demo_whatsapp_link(string $untuk): string
{
    if (!defined('DEMO_WHATSAPP') || !preg_match('/^[0-9]{8,15}$/', (string)DEMO_WHATSAPP)) {
        return '';
    }
    $teks = rawurlencode('Halo, saya ingin mencoba akun demo RESTOQU (' . $untuk . ').');
    return '<p class="mt-3 text-center text-xs text-gray-500">Ingin mencoba akun demo? <a class="font-bold text-green-700 hover:underline" target="_blank" rel="noopener" href="https://wa.me/' . DEMO_WHATSAPP . '?text=' . $teks . '">Hubungi via WhatsApp</a></p>';
}
