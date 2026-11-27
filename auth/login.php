<?php
require_once dirname(__DIR__) . '/includes/functions.php';

/** Hanya izinkan tujuan di dalam aplikasi ini (cegah open-redirect). */
function login_next(): string
{
    $n = (string)($_GET['next'] ?? $_POST['next'] ?? '');
    $base = parse_url(BASE_URL, PHP_URL_PATH) ?: '';
    if ($n !== '' && $n[0] === '/' && !str_starts_with($n, '//') && !str_contains($n, '\\') && ($base === '' || str_starts_with($n, $base . '/'))) {
        return $n;
    }
    return '';
}

if (!empty($_SESSION['user_id']) && !empty($_SESSION['role'])) {
    redirect(login_next() ?: role_home());
}

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    $ip = client_ip();
    $username = mb_substr(trim($_POST['username'] ?? ''), 0, 50);
    $password = (string)($_POST['password'] ?? '');
    $next = login_next();
    if (!validate_csrf_token()) {
        // pesan sudah di-set
    } elseif ($username === '' || $password === '') {
        set_flash_message('error', 'Username dan password wajib diisi.');
    } else {
        $window = LOGIN_LOCK_MINUTES;
        $failUser = (int)db_val("SELECT COUNT(*) FROM login_attempt WHERE username = ? AND sukses = 0 AND waktu > (NOW() - INTERVAL $window MINUTE)", [$username]);
        $failIp = (int)db_val("SELECT COUNT(*) FROM login_attempt WHERE ip = ? AND sukses = 0 AND waktu > (NOW() - INTERVAL $window MINUTE)", [$ip]);
        if ($failUser >= LOGIN_MAX_ATTEMPTS || $failIp >= LOGIN_MAX_ATTEMPTS * 4) {
            set_flash_message('error', "Terlalu banyak percobaan gagal. Coba lagi dalam {$window} menit.");
        } else {
            $user = db_one('SELECT id_user, username, password, akses, aktif, must_change_password FROM user WHERE username = ?', [$username]);
            // verifikasi dummy agar waktu respons tidak membedakan username ada/tidak
            $hash = $user['password'] ?? '$2y$10$usesomesillystringforsaltuHfM9b4xG0Uv3Qk0e8dD3x0m1Vd8y1QWm';
            $okPass = password_verify($password, $hash);
            if ($user && $okPass && (int)$user['aktif'] === 1) {
                db_exec('INSERT INTO login_attempt (username, ip, sukses) VALUES (?,?,1)', [$username, $ip]);
                db_exec('DELETE FROM login_attempt WHERE username = ? AND sukses = 0', [$username]);
                session_regenerate_id(true);
                $_SESSION['user_id'] = $user['id_user'];
                $_SESSION['username'] = $user['username'];
                $_SESSION['role'] = strtolower($user['akses']);
                $_SESSION['must_change_password'] = (int)$user['must_change_password'];
                $_SESSION['last_activity'] = time();
                $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
                db_exec('UPDATE user SET last_login = NOW() WHERE id_user = ?', [$user['id_user']]);
                if (password_needs_rehash($user['password'], PASSWORD_DEFAULT)) {
                    db_exec('UPDATE user SET password = ? WHERE id_user = ?', [password_hash($password, PASSWORD_DEFAULT), $user['id_user']]);
                }
                audit_log('login', 'user', $user['id_user']);
                if ($_SESSION['must_change_password']) {
                    set_flash_message('warning', 'Demi keamanan, silakan ganti password bawaan Anda sekarang.');
                    redirect('pages/ganti_password.php');
                }
                redirect($next ?: role_home());
            }
            db_exec('INSERT INTO login_attempt (username, ip, sukses) VALUES (?,?,0)', [$username, $ip]);
            audit_log('login_gagal', 'user', $username);
            set_flash_message('error', ($user && !$user['aktif'] && $okPass) ? 'Akun dinonaktifkan. Hubungi administrator.' : 'Username atau password salah.');
        }
    }
    redirect('auth/login.php' . ($next !== '' ? '?next=' . rawurlencode($next) : ''));
}
csrf_token();
$nama = json_decode((string)setting('dine.name', '"RESTOQU"'), true);
?>
<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#172554">
<title>Masuk - <?= e(APP_NAME) ?></title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='16' fill='%23F97316'/%3E%3Ctext x='32' y='46' font-size='40' font-weight='900' text-anchor='middle' fill='white' font-family='sans-serif'%3ER%3C/text%3E%3C/svg%3E">
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="<?= e(url('assets/php.css')) ?>?v=<?= (int)@filemtime(dirname(__DIR__) . '/assets/php.css') ?>">
<style>body{font-family:'Manrope',system-ui,sans-serif;background:linear-gradient(160deg,#172554 0%,#1e3a8a 55%,#F97316 160%);min-height:100vh}</style>
</head>
<body class="flex items-center justify-center p-4">
<div class="w-full max-w-sm rounded-[2rem] bg-white p-8 shadow-2xl">
  <div class="mb-6 text-center">
    <span class="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500 text-3xl font-extrabold text-white">R</span>
    <h1 class="text-xl font-extrabold text-[#172554]"><?= e(is_string($nama) ? $nama : 'RESTOQU') ?></h1>
    <p class="text-sm text-gray-500">Masuk untuk staf restoran &amp; kurir</p>
  </div>
  <?php display_flash_message(); ?>
  <form method="post" class="space-y-4" autocomplete="on">
    <?php csrf_input(); ?>
    <input type="hidden" name="next" value="<?= e(login_next()) ?>">
    <label class="block text-sm font-semibold text-gray-700">Username
      <input name="username" required maxlength="50" autofocus autocomplete="username" class="mt-1 w-full rounded-2xl border border-gray-200 px-4 py-3 text-base focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200">
    </label>
    <label class="block text-sm font-semibold text-gray-700">Password
      <input type="password" name="password" required autocomplete="current-password" class="mt-1 w-full rounded-2xl border border-gray-200 px-4 py-3 text-base focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200">
    </label>
    <button class="w-full rounded-full bg-orange-500 px-4 py-3.5 text-base font-extrabold text-white shadow hover:bg-orange-600">Masuk</button>
  </form>
  <?= demo_whatsapp_link('staf') ?>
<p class="mt-5 text-center text-sm">Pelanggan? <a class="font-semibold text-orange-600 hover:underline" href="<?= e(url('pelanggan/masuk.php')) ?>">Masuk di sini</a> · <a class="font-semibold text-orange-600 hover:underline" href="<?= e(url('index.php')) ?>">Beranda</a></p>
</div>
</body></html>
