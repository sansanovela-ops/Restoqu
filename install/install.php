<?php
/**
 * Installer / pembaruan skema.
 *
 * CLI : php install/install.php [--demo|--kosong] [--admin-password=RAHASIA]
 *       (juga dipakai untuk MEMPERBARUI skema setelah upload versi baru)
 * Web : buka /install/index.php (hanya jalan bila belum ada akun admin)
 *
 * Aman dijalankan berulang: hanya langkah migrasi yang belum pernah dijalankan yang dieksekusi.
 */
require_once dirname(__DIR__) . '/includes/functions.php';
require_once dirname(__DIR__) . '/includes/migrator.php';
require_once dirname(__DIR__) . '/includes/dine_repo.php';

function install_ensure_database(): void
{
    mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
    $c = new mysqli(DB_HOST, DB_USER, DB_PASS, '', (int)DB_PORT, DB_SOCKET ?: null);
    $c->query('CREATE DATABASE IF NOT EXISTS `' . str_replace('`', '', DB_NAME) . '` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');
    $c->close();
}

/** Buat akun admin awal bila belum ada admin. Mengembalikan [username, password] atau null. */
function install_ensure_admin(?string $password = null): ?array
{
    if ((int)db_val("SELECT COUNT(*) FROM user WHERE akses = 'admin'") > 0) {
        return null;
    }
    $password = $password ?: substr(bin2hex(random_bytes(6)), 0, 10);
    db_exec(
        "INSERT INTO user (id_user, username, nama, password, akses, must_change_password) VALUES (?,?,?,?,'admin',1)",
        [new_id('U', 2), 'admin', 'Administrator', password_hash($password, PASSWORD_DEFAULT)]
    );
    return ['admin', $password];
}

/**
 * Mode demo: akun contoh untuk mencoba semua peran. Password sama dengan admin dan WAJIB diganti saat login pertama.
 * Jangan pilih mode demo untuk restoran sungguhan.
 */
function install_demo_accounts(string $password): array
{
    $made = [];
    foreach ([['manajer1', 'Manajer Demo', 'manajer'], ['kasir1', 'Kasir Demo', 'kasir'], ['dapur1', 'Dapur Demo', 'dapur'],
              ['pelayan1', 'Pelayan Demo', 'pelayan'], ['host1', 'Host Demo', 'host'], ['kurir1', 'Kurir Demo', 'kurir']] as [$u, $n, $r]) {
        if (db_val('SELECT COUNT(*) FROM user WHERE username = ?', [$u])) {
            continue;
        }
        $id = new_id('U', 3);
        db_exec('INSERT INTO user (id_user, username, nama, password, akses, must_change_password) VALUES (?,?,?,?,?,1)',
            [$id, $u, $n, password_hash($password, PASSWORD_DEFAULT), $r]);
        if ($r === 'kurir') {
            db_exec("INSERT IGNORE INTO kurir (id_user, kendaraan, plat, telepon) VALUES (?, 'Motor', 'AB 1234 XY', '081200000099')", [$id]);
        }
        $made[] = $u;
    }
    if (!db_val("SELECT COUNT(*) FROM pelanggan WHERE telepon = '081200000001'")) {
        db_exec('INSERT INTO pelanggan (nama, telepon, email, password) VALUES (?,?,?,?)',
            ['Pelanggan Demo', '081200000001', 'pelanggan@demo.test', password_hash($password, PASSWORD_DEFAULT)]);
        $pid = db_insert_id();
        db_exec('INSERT INTO pelanggan_alamat (id_pelanggan, label, penerima, telepon, alamat, patokan, utama) VALUES (?,?,?,?,?,?,1)',
            [$pid, 'Rumah', 'Pelanggan Demo', '081200000001', 'Jl. Contoh No. 1, RT 01/RW 02, Kelurahan Contoh', 'Pagar hijau']);
        $made[] = 'pelanggan 081200000001';
    }
    return $made;
}

/** $data: 'demo' (menu+meja+contoh pesanan), 'kosong' (menu+meja contoh tanpa pesanan), 'tidak' (jangan isi apa pun bila sudah ada data). */
function install_run(string $data = 'kosong', ?string $adminPassword = null, ?callable $out = null): array
{
    install_ensure_database();
    $log = migrate_run($out);
    $cred = install_ensure_admin($adminPassword);
    if (!dn_is_seeded() || (int)dn_meta_get('rev', 0) === 0) {
        dn_seed($data === 'demo' ? 'demo' : 'kosong');
        $m = $data === 'demo' ? 'Data demo dimuat (menu, meja, contoh pesanan & antrian).' : 'Menu & denah meja contoh dimuat (tanpa pesanan).';
        $log[] = $m;
        if ($out) $out($m);
    }
    $demo = [];
    if ($data === 'demo') {
        $pwDemo = $cred[1] ?? $adminPassword;
        if ($pwDemo) {
            $demo = install_demo_accounts($pwDemo);
            if ((string)setting('antar.rekening', '') === '') {
                // Rekening contoh agar pilihan transfer muncul di mode demo. Ganti di Pengaturan > Antar & Kurir.
                setting_set('antar.rekening', json_encode([['bank' => 'BCA', 'no' => '1234567890', 'nama' => 'RESTOQU Demo']]), 'antar');
            }
            if ($demo) {
                $m = 'Akun demo dibuat (password sama dengan admin): ' . implode(', ', $demo);
                $log[] = $m;
                if ($out) $out($m);
            }
        }
    }
    return ['log' => $log, 'admin' => $cred, 'demo' => $demo];
}

if (PHP_SAPI === 'cli' && realpath($_SERVER['SCRIPT_FILENAME'] ?? '') === __FILE__) {
    $demo = in_array('--demo', $argv, true);
    $pw = null;
    foreach ($argv as $a) {
        if (str_starts_with($a, '--admin-password=')) {
            $pw = substr($a, 17);
        }
    }
    $res = install_run($demo ? 'demo' : 'kosong', $pw, fn($m) => print($m . PHP_EOL));
    if ($res['admin']) {
        echo PHP_EOL . "Akun admin dibuat -> username: {$res['admin'][0]}  password: {$res['admin'][1]}" . PHP_EOL
            . "Anda akan diminta mengganti password saat login pertama." . PHP_EOL;
    }
    exit(0);
}
