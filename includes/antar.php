<?php
/**
 * RESTOQU Pesan Antar (delivery): akun pelanggan, alamat, pesanan antar, penugasan kurir.
 *
 * Semua perubahan status pesanan lewat antar_aksi(): satu tempat untuk alur status DAN izin per peran.
 * Harga selalu dihitung server dari tabel dine_menu (menu yang sama dengan dine-in).
 */
require_once __DIR__ . '/functions.php';

const ANTAR_STATUS = [
    'menunggu' => 'Menunggu konfirmasi',
    'diterima' => 'Diterima restoran',
    'dimasak'  => 'Sedang dimasak',
    'siap'     => 'Siap diambil kurir',
    'diambil'  => 'Diambil kurir',
    'diantar'  => 'Dalam perjalanan',
    'terkirim' => 'Sudah sampai',
    'selesai'  => 'Selesai',
    'ditolak'  => 'Ditolak restoran',
    'batal'    => 'Dibatalkan',
];
const ANTAR_AKTIF = ['menunggu', 'diterima', 'dimasak', 'siap', 'diambil', 'diantar', 'terkirim'];
const ANTAR_METODE = ['cod' => 'Bayar di tempat (tunai)', 'transfer' => 'Transfer rekening'];
/** Label metode untuk tampilan, termasuk metode lama yang tidak bisa dipilih lagi. */
const ANTAR_METODE_LABEL = ANTAR_METODE + ['qris' => 'QRIS (lama)'];
const ANTAR_BUKTI_STATUS = ['' => 'Belum ada bukti', 'menunggu' => 'Bukti menunggu verifikasi', 'diterima' => 'Bukti diterima', 'ditolak' => 'Bukti ditolak'];
const ANTAR_BUKTI_DIR = __DIR__ . '/../storage/bukti';
const ANTAR_BUKTI_MAX_BYTES = 5 * 1024 * 1024;
/** Peran staf yang boleh membuka layar pesan antar restoran. */
const ANTAR_STAF_RESTO = ['admin', 'manajer', 'kasir', 'dapur'];

/**
 * Aturan aksi: [status asal yang sah, status tujuan (null = tetap), siapa yang boleh].
 * Siapa: daftar peran staf, 'kurir' = hanya kurir yang ditugaskan, 'pemilik' = pelanggan pemilik pesanan.
 */
const ANTAR_ATURAN = [
    'terima'    => [['menunggu'], 'diterima', ['admin', 'manajer', 'kasir']],
    'tolak'     => [['menunggu'], 'ditolak', ['admin', 'manajer', 'kasir']],
    'masak'     => [['diterima'], 'dimasak', ['admin', 'manajer', 'kasir', 'dapur']],
    'siap'      => [['dimasak'], 'siap', ['admin', 'manajer', 'kasir', 'dapur']],
    'tugaskan'  => [['diterima', 'dimasak', 'siap'], null, ['admin', 'manajer', 'kasir']],
    'lunas'     => [['menunggu', 'diterima', 'dimasak', 'siap', 'diambil', 'diantar', 'terkirim', 'selesai'], null, ['admin', 'manajer', 'kasir']],
    'ambil'     => [['siap'], 'diambil', ['kurir']],
    'berangkat' => [['diambil'], 'diantar', ['kurir']],
    'terkirim'  => [['diantar'], 'terkirim', ['kurir']],
    'selesai'   => [['terkirim'], 'selesai', ['pemilik', 'admin', 'manajer']],
    'batal'     => [['menunggu', 'diterima', 'dimasak', 'siap'], 'batal', ['pemilik', 'admin', 'manajer', 'kasir']],
    'tolak_bukti' => [['menunggu', 'diterima', 'dimasak', 'siap', 'diambil', 'diantar', 'terkirim'], null, ['admin', 'manajer', 'kasir']],
];

// ---------------------------------------------------------------------
// PENGATURAN
// ---------------------------------------------------------------------

/** Nilai pengaturan dine-in (disimpan JSON dengan awalan "dine."). */
function antar_dine_setting(string $k, $default)
{
    $v = setting('dine.' . $k);
    if ($v === null) {
        return $default;
    }
    $d = json_decode((string)$v, true);
    return $d === null ? $default : $d;
}

function antar_settings(): array
{
    return [
        'aktif' => (string)setting('antar.aktif', '1') === '1',
        'ongkir' => max(0, (int)setting('antar.ongkir', '10000')),
        'min_order' => max(0, (int)setting('antar.min_order', '0')),
        'catatan_area' => (string)setting('antar.catatan_area', ''),
        'tax' => (float)antar_dine_setting('tax', 10),
        'rounding' => (int)antar_dine_setting('rounding', 100),
        'rekening' => antar_rekening(),
        'nama' => (string)antar_dine_setting('name', 'RESTOQU'),
        // Lokasi restoran & batas jarak antar (0 = tanpa batas). Dipakai untuk peta dan validasi alamat.
        'resto_lat' => is_numeric(setting('antar.resto_lat', '')) ? (float)setting('antar.resto_lat') : null,
        'resto_lng' => is_numeric(setting('antar.resto_lng', '')) ? (float)setting('antar.resto_lng') : null,
        'radius_km' => max(0, (float)setting('antar.radius_km', '0')),
        // Server tile peta (tanpa Google Maps). Bawaan OpenStreetMap; bisa diganti server tile sendiri.
        'tile_url' => (string)(setting('antar.tile_url', '') ?: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'),
        'tile_attr' => (string)(setting('antar.tile_attr', '') ?: '&copy; OpenStreetMap'),
    ];
}

/** Rekening tujuan transfer: [['bank','no','nama'], ...] (maks. 5), diatur di Pengaturan Antar. */
function antar_rekening(): array
{
    $d = json_decode((string)setting('antar.rekening', '[]'), true);
    $out = [];
    foreach (is_array($d) ? $d : [] as $r) {
        if (!is_array($r)) continue;
        $bank = antar_bersih($r['bank'] ?? '', 40); $no = preg_replace('/[^0-9\- ]/', '', (string)($r['no'] ?? '')); $nama = antar_bersih($r['nama'] ?? '', 60);
        if ($bank !== '' && $no !== '' && $nama !== '') $out[] = ['bank' => $bank, 'no' => mb_substr($no, 0, 30), 'nama' => $nama];
    }
    return array_slice($out, 0, 5);
}

function antar_metode_label(string $m): string
{
    return ANTAR_METODE_LABEL[$m] ?? $m;
}

/** Metode yang bisa dipilih pelanggan saat ini (transfer hanya bila rekening sudah diisi). */
function antar_metode_tersedia(): array
{
    $m = ANTAR_METODE;
    if (!antar_rekening()) unset($m['transfer']);
    return $m;
}

// ---------------------------------------------------------------------
// UTIL
// ---------------------------------------------------------------------

/** Normalisasi nomor HP Indonesia ke 08xxxxxxxxxx; null bila tidak valid. */
function antar_telepon(?string $v): ?string
{
    $c = preg_replace('/[\s\-\.\(\)]/', '', trim((string)$v)) ?? '';
    if (str_starts_with($c, '+62')) {
        $c = '0' . substr($c, 3);
    } elseif (str_starts_with($c, '62')) {
        $c = '0' . substr($c, 2);
    }
    return preg_match('/^08[0-9]{8,11}$/', $c) ? $c : null;
}

function antar_bersih($v, int $max): string
{
    $s = preg_replace('/[\x00-\x1f\x7f]/u', ' ', (string)($v ?? '')) ?? '';
    return mb_substr(trim($s), 0, $max);
}

/** Jarak dua koordinat dalam meter (haversine). */
function antar_jarak_m(float $lat1, float $lng1, float $lat2, float $lng2): float
{
    $r = M_PI / 180;
    $h = sin(($lat2 - $lat1) * $r / 2) ** 2 + cos($lat1 * $r) * cos($lat2 * $r) * sin(($lng2 - $lng1) * $r / 2) ** 2;
    return 2 * 6371000 * asin(min(1, sqrt($h)));
}

/** Alamat di luar radius antar? Mengembalikan pesan error atau null. Alamat tanpa titik peta tidak dicek. */
function antar_cek_radius(array $alamat, array $set): ?string
{
    if ($set['radius_km'] <= 0 || $set['resto_lat'] === null || $alamat['lat'] === null || $alamat['lat'] === '') {
        return null;
    }
    $km = antar_jarak_m($set['resto_lat'], $set['resto_lng'], (float)$alamat['lat'], (float)$alamat['lng']) / 1000;
    return $km > $set['radius_km'] ? sprintf('Alamat berjarak %.1f km, di luar area antar (maks. %s km).', $km, rtrim(rtrim(number_format($set['radius_km'], 1, ',', ''), '0'), ',')) : null;
}

function antar_bump_rev(): void
{
    db_exec("INSERT INTO dine_meta (kunci, nilai) VALUES ('antar_rev', '1')
             ON DUPLICATE KEY UPDATE nilai = CAST(nilai AS UNSIGNED) + 1");
}

function antar_rev(): int
{
    return (int)db_val("SELECT nilai FROM dine_meta WHERE kunci = 'antar_rev'");
}

function antar_err(string $msg, int $code = 422): array
{
    return ['ok' => false, 'error' => $msg, 'code' => $code];
}

// ---------------------------------------------------------------------
// HITUNG HARGA
// ---------------------------------------------------------------------

/**
 * Validasi keranjang & hitung total dari harga server.
 * $items: [['menu' => id, 'qty' => n, 'catatan' => '...'], ...]
 */
function antar_hitung(array $items, ?array $set = null): array
{
    $set = $set ?? antar_settings();
    $byMenu = [];
    foreach ($items as $it) {
        if (!is_array($it)) {
            continue;
        }
        $id = (string)($it['menu'] ?? '');
        $qty = filter_var($it['qty'] ?? null, FILTER_VALIDATE_INT);
        if ($id === '' || strlen($id) > 30 || $qty === false || $qty < 1) {
            continue;
        }
        if ($qty > 50) {
            return antar_err('Jumlah per menu maksimal 50.');
        }
        $byMenu[$id] = [
            'qty' => ($byMenu[$id]['qty'] ?? 0) + $qty,
            'catatan' => antar_bersih($it['catatan'] ?? ($byMenu[$id]['catatan'] ?? ''), 120),
        ];
    }
    if (!$byMenu) {
        return antar_err('Keranjang masih kosong.');
    }
    if (count($byMenu) > 30) {
        return antar_err('Terlalu banyak jenis menu dalam satu pesanan.');
    }
    $ph = implode(',', array_fill(0, count($byMenu), '?'));
    $menus = [];
    foreach (db_all("SELECT id, nama, harga, tersedia FROM dine_menu WHERE id IN ($ph)", array_keys($byMenu)) as $m) {
        $menus[$m['id']] = $m;
    }
    $lines = [];
    $subtotal = 0;
    foreach ($byMenu as $id => $x) {
        $m = $menus[$id] ?? null;
        if (!$m) {
            return antar_err('Ada menu yang sudah tidak tersedia. Muat ulang halaman.');
        }
        if (!(int)$m['tersedia']) {
            return antar_err('Menu "' . $m['nama'] . '" sedang habis.');
        }
        if ($x['qty'] > 50) {
            return antar_err('Jumlah per menu maksimal 50.');
        }
        $sum = (int)$m['harga'] * $x['qty'];
        $subtotal += $sum;
        $lines[] = ['id_menu' => $id, 'nama' => $m['nama'], 'harga' => (int)$m['harga'], 'qty' => $x['qty'], 'catatan' => $x['catatan'], 'jumlah' => $sum];
    }
    if ($subtotal < $set['min_order']) {
        return antar_err('Minimal belanja untuk pesan antar ' . rupiah($set['min_order']) . '.');
    }
    $pajak = (int)floor($subtotal * $set['tax'] / 100 + 0.5);
    $raw = $subtotal + $pajak + $set['ongkir'];
    $total = $set['rounding'] > 0 ? (int)(floor($raw / $set['rounding'] + 0.5) * $set['rounding']) : $raw;
    return [
        'ok' => true,
        'lines' => $lines,
        'subtotal' => $subtotal,
        'pajak' => $pajak,
        'ongkir' => $set['ongkir'],
        'pembulatan' => $total - $raw,
        'total' => $total,
    ];
}

// ---------------------------------------------------------------------
// PELANGGAN
// ---------------------------------------------------------------------

function current_pelanggan_id(): ?int
{
    return !empty($_SESSION['pelanggan_id']) ? (int)$_SESSION['pelanggan_id'] : null;
}

/** Data pelanggan yang login (dan masih aktif), atau null. */
function current_pelanggan(): ?array
{
    static $cache = [];
    $id = current_pelanggan_id();
    if (!$id) {
        return null;
    }
    if (!array_key_exists($id, $cache)) {
        $cache[$id] = db_one('SELECT id, nama, telepon, email, aktif FROM pelanggan WHERE id = ?', [$id]);
    }
    $p = $cache[$id];
    if (!$p || !(int)$p['aktif']) {
        unset($_SESSION['pelanggan_id'], $_SESSION['pelanggan_nama']);
        return null;
    }
    return $p;
}

function requirePelanggan(): array
{
    $p = current_pelanggan();
    if (!$p) {
        $next = $_SERVER['REQUEST_URI'] ?? '';
        redirect('pelanggan/masuk.php' . ($next !== '' ? '?next=' . rawurlencode($next) : ''));
    }
    return $p;
}

function pelanggan_logout(): void
{
    unset($_SESSION['pelanggan_id'], $_SESSION['pelanggan_nama'], $_SESSION['keranjang']);
    if (session_status() === PHP_SESSION_ACTIVE) {
        session_regenerate_id(true);
    }
}

/** Daftar akun pelanggan. Mengembalikan ['ok'=>true,'id'=>..] atau ['ok'=>false,'errors'=>[field=>pesan]]. */
function pelanggan_daftar(array $in): array
{
    $err = [];
    $nama = antar_bersih($in['nama'] ?? '', 80);
    $tel = antar_telepon($in['telepon'] ?? '');
    $emailRaw = strtolower(trim((string)($in['email'] ?? '')));
    $email = $emailRaw === '' ? null : $emailRaw;
    $pw = (string)($in['password'] ?? '');
    if (mb_strlen($nama) < 2) {
        $err['nama'] = 'Nama wajib diisi.';
    }
    if ($tel === null) {
        $err['telepon'] = 'Nomor HP harus nomor seluler Indonesia, contoh 081234567890.';
    } elseif (db_val('SELECT COUNT(*) FROM pelanggan WHERE telepon = ?', [$tel])) {
        $err['telepon'] = 'Nomor HP sudah terdaftar. Silakan masuk.';
    }
    if ($email !== null) {
        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 120) {
            $err['email'] = 'Format email tidak valid.';
        } elseif (db_val('SELECT COUNT(*) FROM pelanggan WHERE email = ?', [$email])) {
            $err['email'] = 'Email sudah terdaftar.';
        }
    }
    if (strlen($pw) < 8 || !preg_match('/[A-Za-z]/', $pw) || !preg_match('/[0-9]/', $pw)) {
        $err['password'] = 'Password minimal 8 karakter, kombinasi huruf dan angka.';
    } elseif ($pw !== (string)($in['password2'] ?? '')) {
        $err['password2'] = 'Konfirmasi password tidak sama.';
    }
    if ($err) {
        return ['ok' => false, 'errors' => $err];
    }
    try {
        db_exec('INSERT INTO pelanggan (nama, telepon, email, password) VALUES (?,?,?,?)', [$nama, $tel, $email, password_hash($pw, PASSWORD_DEFAULT)]);
    } catch (mysqli_sql_exception $e) {
        if ((int)$e->getCode() === 1062) {
            return ['ok' => false, 'errors' => ['telepon' => 'Nomor HP atau email sudah terdaftar.']];
        }
        throw $e;
    }
    return ['ok' => true, 'id' => db_insert_id()];
}

/** Login pelanggan dengan nomor HP atau email. Mengembalikan id atau pesan error. */
function pelanggan_masuk(string $login, string $password, string $ip): array
{
    $login = trim($login);
    $key = 'p:' . mb_substr(strtolower($login), 0, 48);
    $w = LOGIN_LOCK_MINUTES;
    $failUser = (int)db_val("SELECT COUNT(*) FROM login_attempt WHERE username = ? AND sukses = 0 AND waktu > (NOW() - INTERVAL $w MINUTE)", [$key]);
    $failIp = (int)db_val("SELECT COUNT(*) FROM login_attempt WHERE ip = ? AND sukses = 0 AND waktu > (NOW() - INTERVAL $w MINUTE)", [$ip]);
    if ($failUser >= LOGIN_MAX_ATTEMPTS || $failIp >= LOGIN_MAX_ATTEMPTS * 4) {
        return ['ok' => false, 'error' => "Terlalu banyak percobaan gagal. Coba lagi dalam {$w} menit."];
    }
    $p = null;
    if (str_contains($login, '@')) {
        $p = db_one('SELECT id, nama, password, aktif FROM pelanggan WHERE email = ?', [strtolower($login)]);
    } elseif (($tel = antar_telepon($login)) !== null) {
        $p = db_one('SELECT id, nama, password, aktif FROM pelanggan WHERE telepon = ?', [$tel]);
    }
    $hash = $p['password'] ?? '$2y$10$usesomesillystringforsaltuHfM9b4xG0Uv3Qk0e8dD3x0m1Vd8y1QWm';
    $okPass = password_verify($password, $hash);
    if ($p && $okPass && (int)$p['aktif'] === 1) {
        db_exec('INSERT INTO login_attempt (username, ip, sukses) VALUES (?,?,1)', [$key, $ip]);
        db_exec('DELETE FROM login_attempt WHERE username = ? AND sukses = 0', [$key]);
        db_exec('UPDATE pelanggan SET last_login = NOW() WHERE id = ?', [$p['id']]);
        if (password_needs_rehash($p['password'], PASSWORD_DEFAULT)) {
            db_exec('UPDATE pelanggan SET password = ? WHERE id = ?', [password_hash($password, PASSWORD_DEFAULT), $p['id']]);
        }
        return ['ok' => true, 'id' => (int)$p['id'], 'nama' => $p['nama']];
    }
    db_exec('INSERT INTO login_attempt (username, ip, sukses) VALUES (?,?,0)', [$key, $ip]);
    return ['ok' => false, 'error' => 'Nomor HP/email atau password salah.'];
}

/** Masukkan pelanggan ke sesi (dipanggil setelah daftar/masuk berhasil). */
function pelanggan_sesi(int $id, string $nama): void
{
    if (session_status() === PHP_SESSION_ACTIVE) {
        session_regenerate_id(true);
    }
    $_SESSION['pelanggan_id'] = $id;
    $_SESSION['pelanggan_nama'] = $nama;
    $_SESSION['last_activity'] = time();
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}

// ---------------------------------------------------------------------
// ALAMAT
// ---------------------------------------------------------------------

function alamat_list(int $pelangganId): array
{
    return db_all('SELECT * FROM pelanggan_alamat WHERE id_pelanggan = ? AND dihapus = 0 ORDER BY utama DESC, id DESC', [$pelangganId]);
}

function alamat_milik(int $pelangganId, int $id): ?array
{
    return db_one('SELECT * FROM pelanggan_alamat WHERE id = ? AND id_pelanggan = ? AND dihapus = 0', [$id, $pelangganId]);
}

function alamat_simpan(int $pelangganId, array $in): array
{
    $err = [];
    $label = antar_bersih($in['label'] ?? 'Rumah', 30) ?: 'Rumah';
    $penerima = antar_bersih($in['penerima'] ?? '', 80);
    $tel = antar_telepon($in['telepon'] ?? '');
    $alamat = antar_bersih($in['alamat'] ?? '', 300);
    $patokan = antar_bersih($in['patokan'] ?? '', 150);
    $lat = isset($in['lat']) && $in['lat'] !== '' ? filter_var($in['lat'], FILTER_VALIDATE_FLOAT) : null;
    $lng = isset($in['lng']) && $in['lng'] !== '' ? filter_var($in['lng'], FILTER_VALIDATE_FLOAT) : null;
    if ($penerima === '') {
        $err['penerima'] = 'Nama penerima wajib diisi.';
    }
    if ($tel === null) {
        $err['telepon'] = 'Nomor HP penerima tidak valid.';
    }
    if (mb_strlen($alamat) < 10) {
        $err['alamat'] = 'Tulis alamat lengkap (jalan, nomor, RT/RW, kelurahan).';
    }
    if ($lat === false || $lng === false || ($lat !== null && ($lat < -90 || $lat > 90)) || ($lng !== null && ($lng < -180 || $lng > 180))) {
        $lat = $lng = null;
    }
    if ($err) {
        return ['ok' => false, 'errors' => $err];
    }
    if ((int)db_val('SELECT COUNT(*) FROM pelanggan_alamat WHERE id_pelanggan = ? AND dihapus = 0', [$pelangganId]) >= 10) {
        return ['ok' => false, 'errors' => ['alamat' => 'Maksimal 10 alamat. Hapus alamat lama terlebih dahulu.']];
    }
    $utama = (int)db_val('SELECT COUNT(*) FROM pelanggan_alamat WHERE id_pelanggan = ? AND dihapus = 0', [$pelangganId]) === 0 ? 1 : 0;
    db_exec(
        'INSERT INTO pelanggan_alamat (id_pelanggan, label, penerima, telepon, alamat, patokan, lat, lng, utama) VALUES (?,?,?,?,?,?,?,?,?)',
        [$pelangganId, $label, $penerima, $tel, $alamat, $patokan, $lat, $lng, $utama]
    );
    return ['ok' => true, 'id' => db_insert_id()];
}

function alamat_hapus(int $pelangganId, int $id): bool
{
    return db_exec('UPDATE pelanggan_alamat SET dihapus = 1, utama = 0 WHERE id = ? AND id_pelanggan = ?', [$id, $pelangganId]) > 0;
}

function alamat_utama(int $pelangganId, int $id): bool
{
    if (!alamat_milik($pelangganId, $id)) {
        return false;
    }
    db_exec('UPDATE pelanggan_alamat SET utama = (id = ?) WHERE id_pelanggan = ?', [$id, $pelangganId]);
    return true;
}

// ---------------------------------------------------------------------
// KURIR
// ---------------------------------------------------------------------

/** Akun staf berperan kurir yang aktif, beserta profil & jumlah tugas aktif. */
function kurir_list(bool $hanyaAktif = true): array
{
    return db_all(
        "SELECT u.id_user, u.username, u.nama, u.aktif, COALESCE(k.tersedia, 1) AS tersedia, COALESCE(k.kendaraan, '') AS kendaraan,
                COALESCE(k.plat, '') AS plat, COALESCE(k.telepon, '') AS telepon,
                (SELECT COUNT(*) FROM antar_pesanan a WHERE a.id_kurir = u.id_user AND a.status IN ('diterima','dimasak','siap','diambil','diantar')) AS tugas
           FROM user u LEFT JOIN kurir k ON k.id_user = u.id_user
          WHERE LOWER(u.akses) = 'kurir'" . ($hanyaAktif ? ' AND u.aktif = 1' : '') . '
          ORDER BY u.nama, u.username'
    );
}

function kurir_profil(string $idUser): array
{
    $k = db_one('SELECT * FROM kurir WHERE id_user = ?', [$idUser]);
    if (!$k) {
        db_exec('INSERT IGNORE INTO kurir (id_user) VALUES (?)', [$idUser]);
        $k = db_one('SELECT * FROM kurir WHERE id_user = ?', [$idUser]);
    }
    return $k;
}

function kurir_set_tersedia(string $idUser, bool $tersedia): void
{
    kurir_profil($idUser);
    db_exec('UPDATE kurir SET tersedia = ? WHERE id_user = ?', [$tersedia ? 1 : 0, $idUser]);
    antar_bump_rev();
}

// ---------------------------------------------------------------------
// PESANAN
// ---------------------------------------------------------------------

/** Buat pesanan antar untuk pelanggan. $in: items, id_alamat, metode, catatan, idem. */
function antar_buat(int $pelangganId, array $in): array
{
    $set = antar_settings();
    if (!$set['aktif']) {
        return antar_err('Layanan pesan antar sedang ditutup.');
    }
    $metode = (string)($in['metode'] ?? '');
    if (!isset(antar_metode_tersedia()[$metode])) {
        return antar_err('Pilih metode pembayaran.');
    }
    $alamat = alamat_milik($pelangganId, (int)($in['id_alamat'] ?? 0));
    if (!$alamat) {
        return antar_err('Pilih alamat pengantaran yang valid.');
    }
    if (($e = antar_cek_radius($alamat, $set)) !== null) {
        return antar_err($e);
    }
    $idem = preg_match('/^[A-Za-z0-9_-]{8,64}$/', (string)($in['idem'] ?? '')) ? (string)$in['idem'] : null;
    if ($idem !== null) {
        $dup = db_val('SELECT id FROM antar_pesanan WHERE id_pelanggan = ? AND idem_key = ?', [$pelangganId, $idem]);
        if ($dup) {
            return ['ok' => true, 'id' => (int)$dup, 'duplikat' => true];
        }
    }
    $calc = antar_hitung(is_array($in['items'] ?? null) ? $in['items'] : [], $set);
    if (!$calc['ok']) {
        return $calc;
    }
    $catatan = antar_bersih($in['catatan'] ?? '', 300);

    return db_tx(function () use ($pelangganId, $alamat, $metode, $idem, $calc, $catatan) {
        // Penomoran harian A-001 dengan kunci baris agar tidak bentrok saat pesanan bersamaan.
        db_exec("INSERT IGNORE INTO dine_meta (kunci, nilai) VALUES ('antar_counter', '{}')");
        $raw = db_val("SELECT nilai FROM dine_meta WHERE kunci = 'antar_counter' FOR UPDATE");
        $c = json_decode((string)$raw, true) ?: [];
        $today = date('Y-m-d');
        $n = (($c['tanggal'] ?? '') === $today ? (int)($c['n'] ?? 0) : 0) + 1;
        db_exec("UPDATE dine_meta SET nilai = ? WHERE kunci = 'antar_counter'", [json_encode(['tanggal' => $today, 'n' => $n])]);
        $no = 'A-' . str_pad((string)$n, 3, '0', STR_PAD_LEFT);
        $now = date('Y-m-d H:i:s');
        db_exec(
            'INSERT INTO antar_pesanan (no, tanggal, id_pelanggan, id_alamat, penerima, telepon, alamat, patokan, lat, lng, catatan, status,
                metode_bayar, status_bayar, subtotal, pajak, ongkir, pembulatan, total, idem_key, dibuat_at, diubah_at)
             VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
            [$no, $today, $pelangganId, $alamat['id'], $alamat['penerima'], $alamat['telepon'], $alamat['alamat'], $alamat['patokan'],
             $alamat['lat'], $alamat['lng'], $catatan, 'menunggu', $metode, 'belum', $calc['subtotal'], $calc['pajak'], $calc['ongkir'],
             $calc['pembulatan'], $calc['total'], $idem, $now, $now]
        );
        $id = db_insert_id();
        foreach ($calc['lines'] as $l) {
            db_exec('INSERT INTO antar_item (id_pesanan, id_menu, nama, harga, qty, catatan) VALUES (?,?,?,?,?,?)',
                [$id, $l['id_menu'], $l['nama'], $l['harga'], $l['qty'], $l['catatan']]);
        }
        db_exec('INSERT INTO antar_log (id_pesanan, dari, ke, oleh, waktu) VALUES (?,?,?,?,?)', [$id, '', 'menunggu', 'pelanggan', $now]);
        antar_bump_rev();
        return ['ok' => true, 'id' => $id, 'no' => $no];
    });
}

function antar_get(int $id): ?array
{
    return db_one('SELECT a.*, p.nama AS nama_pelanggan, u.nama AS nama_kurir, u.username AS user_kurir, k.telepon AS telepon_kurir,
                          k.kendaraan, k.plat
                     FROM antar_pesanan a
                     JOIN pelanggan p ON p.id = a.id_pelanggan
                LEFT JOIN user u ON u.id_user = a.id_kurir
                LEFT JOIN kurir k ON k.id_user = a.id_kurir
                    WHERE a.id = ?', [$id]);
}

function antar_items(int $id): array
{
    return db_all('SELECT nama, harga, qty, catatan FROM antar_item WHERE id_pesanan = ? ORDER BY id', [$id]);
}

function antar_logs(int $id): array
{
    return db_all('SELECT dari, ke, oleh, catatan, waktu FROM antar_log WHERE id_pesanan = ? ORDER BY id', [$id]);
}

function antar_lokasi_terakhir(int $id): ?array
{
    return db_one('SELECT lat, lng, akurasi, waktu FROM kurir_lokasi WHERE id_pesanan = ? ORDER BY id DESC LIMIT 1', [$id]);
}

/**
 * Siapa yang sedang bertindak.
 * ['tipe' => 'staf', 'role' => 'kasir', 'id' => id_user, 'nama' => username] atau ['tipe' => 'pelanggan', 'id' => id].
 */
function antar_aktor_saat_ini(): ?array
{
    if (isLoggedIn() && isset(ROLES[current_role()]) && empty($_SESSION['must_change_password'])) {
        return ['tipe' => 'staf', 'role' => current_role(), 'id' => (string)current_user_id(), 'nama' => (string)($_SESSION['username'] ?? '')];
    }
    if (($pid = current_pelanggan_id()) && current_pelanggan()) {
        return ['tipe' => 'pelanggan', 'id' => $pid, 'nama' => 'pelanggan'];
    }
    return null;
}

/** Boleh melihat pesanan ini? Pelanggan: miliknya. Kurir: yang ditugaskan kepadanya. Staf resto: semua. */
function antar_boleh_lihat(array $o, array $aktor): bool
{
    if ($aktor['tipe'] === 'pelanggan') {
        return (int)$o['id_pelanggan'] === (int)$aktor['id'];
    }
    if ($aktor['role'] === 'kurir') {
        return $o['id_kurir'] !== null && $o['id_kurir'] === $aktor['id'];
    }
    return in_array($aktor['role'], ANTAR_STAF_RESTO, true);
}

/** Apakah aktor termasuk pihak yang diizinkan untuk aksi ini (tanpa melihat status)? */
function antar_pihak_boleh(string $aksi, array $o, array $aktor): bool
{
    $siapa = ANTAR_ATURAN[$aksi][2] ?? [];
    if ($aktor['tipe'] === 'pelanggan') {
        return in_array('pemilik', $siapa, true) && (int)$o['id_pelanggan'] === (int)$aktor['id'];
    }
    if ($aktor['role'] === 'kurir') {
        return in_array('kurir', $siapa, true) && $o['id_kurir'] !== null && $o['id_kurir'] === $aktor['id'];
    }
    return in_array($aktor['role'], $siapa, true);
}

/** Aksi yang tersedia saat ini untuk aktor (dipakai untuk menampilkan tombol). */
function antar_aksi_tersedia(array $o, array $aktor): array
{
    $out = [];
    foreach (ANTAR_ATURAN as $aksi => [$dari]) {
        if (!in_array($o['status'], $dari, true) || !antar_pihak_boleh($aksi, $o, $aktor)) {
            continue;
        }
        // "Tandai lunas" untuk pembayaran non-tunai; tunai (COD) dilunasi kurir saat serah terima.
        if ($aksi === 'lunas' && ($o['status_bayar'] === 'lunas' || $o['metode_bayar'] === 'cod')) continue;
        if ($aksi === 'tolak_bukti' && ($o['status_bayar'] === 'lunas' || ($o['bukti_status'] ?? '') !== 'menunggu')) continue;
        // Saat masih menunggu, staf memakai "Tolak" (bukan "Batalkan").
        if ($aksi === 'batal' && $aktor['tipe'] === 'staf' && $o['status'] === 'menunggu') continue;
        if ($aksi === 'terima' && $o['metode_bayar'] !== 'cod' && $o['status_bayar'] !== 'lunas') continue;
        if ($aksi === 'batal' && $aktor['tipe'] === 'pelanggan' && ($o['status'] !== 'menunggu' || $o['status_bayar'] === 'lunas')) continue;
        $out[] = $aksi;
    }
    return $out;
}

/**
 * Jalankan aksi pada pesanan. $p: parameter tambahan (alasan, id_kurir, uang_diterima).
 * Pesanan yang tidak boleh dilihat aktor dijawab 404 agar keberadaannya tidak bocor.
 */
function antar_aksi(int $id, string $aksi, array $aktor, array $p = []): array
{
    if (!isset(ANTAR_ATURAN[$aksi])) {
        return antar_err('Aksi tidak dikenal.', 400);
    }
    [$dari, $ke] = ANTAR_ATURAN[$aksi];

    return db_tx(function () use ($id, $aksi, $aktor, $p, $dari, $ke) {
        $o = db_one('SELECT * FROM antar_pesanan WHERE id = ? FOR UPDATE', [$id]);
        if (!$o || !antar_boleh_lihat($o, $aktor)) {
            return antar_err('Pesanan tidak ditemukan.', 404);
        }
        if (!antar_pihak_boleh($aksi, $o, $aktor)) {
            return antar_err('Anda tidak berwenang melakukan aksi ini.', 403);
        }
        if (!in_array($o['status'], $dari, true)) {
            return antar_err('Aksi tidak bisa dilakukan saat status "' . (ANTAR_STATUS[$o['status']] ?? $o['status']) . '".', 409);
        }
        $now = date('Y-m-d H:i:s');
        $set = ['diubah_at' => $now];
        $catatan = '';

        switch ($aksi) {
            case 'terima':
                if ($o['metode_bayar'] !== 'cod' && $o['status_bayar'] !== 'lunas') {
                    return antar_err('Pembayaran transfer belum diverifikasi. Periksa bukti transfer lalu tandai lunas.', 409);
                }
                break;
            case 'tolak':
            case 'batal':
                $alasan = antar_bersih($p['alasan'] ?? '', 200);
                if ($aktor['tipe'] === 'staf' && $alasan === '') {
                    return antar_err('Tuliskan alasan agar pelanggan mengetahuinya.');
                }
                if ($aktor['tipe'] === 'pelanggan') {
                    if ($o['status'] !== 'menunggu') {
                        return antar_err('Pesanan yang sudah diterima restoran tidak bisa dibatalkan sendiri. Hubungi restoran.', 409);
                    }
                    if ($o['status_bayar'] === 'lunas') {
                        return antar_err('Pesanan sudah dibayar. Hubungi restoran untuk pembatalan & pengembalian dana.', 409);
                    }
                    $alasan = $alasan ?: 'Dibatalkan pelanggan';
                }
                $set['alasan'] = $alasan;
                $catatan = $alasan;
                break;
            case 'tugaskan':
                $kid = (string)($p['id_kurir'] ?? '');
                $k = db_one("SELECT id_user, username FROM user WHERE id_user = ? AND LOWER(akses) = 'kurir' AND aktif = 1", [$kid]);
                if (!$k) {
                    return antar_err('Pilih kurir yang aktif.');
                }
                if ($o['id_kurir'] === $k['id_user']) {
                    return antar_err('Kurir tersebut sudah ditugaskan.', 409);
                }
                $set['id_kurir'] = $k['id_user'];
                $catatan = 'Kurir: ' . $k['username'];
                break;
            case 'ambil':
                break;
            case 'terkirim':
                if ($o['metode_bayar'] === 'cod' && $o['status_bayar'] !== 'lunas') {
                    if (empty($p['uang_diterima'])) {
                        return antar_err('Konfirmasi bahwa uang tunai ' . rupiah($o['total']) . ' sudah diterima.');
                    }
                    $set['status_bayar'] = 'lunas';
                    $set['dibayar_at'] = $now;
                    $catatan = 'Tunai diterima kurir';
                }
                break;
            case 'lunas':
                if ($o['status_bayar'] === 'lunas') {
                    return antar_err('Pesanan sudah lunas.', 409);
                }
                if ($o['metode_bayar'] === 'cod') {
                    return antar_err('Pesanan tunai dilunasi kurir saat serah terima.', 409);
                }
                $set['status_bayar'] = 'lunas';
                $set['dibayar_at'] = $now;
                if ($o['metode_bayar'] === 'transfer') {
                    $set['bukti_status'] = 'diterima';
                    $set['bukti_catatan'] = '';
                }
                $catatan = $o['metode_bayar'] === 'transfer' ? 'Bukti transfer diverifikasi, lunas' : 'Pembayaran dikonfirmasi staf';
                break;
            case 'tolak_bukti':
                if ($o['status_bayar'] === 'lunas' || ($o['bukti_status'] ?? '') !== 'menunggu') {
                    return antar_err('Tidak ada bukti transfer yang menunggu verifikasi.', 409);
                }
                $alasan = antar_bersih($p['alasan'] ?? '', 200);
                if ($alasan === '') {
                    return antar_err('Tuliskan alasan bukti ditolak agar pelanggan bisa mengunggah ulang.');
                }
                $set['bukti_status'] = 'ditolak';
                $set['bukti_catatan'] = $alasan;
                $catatan = 'Bukti transfer ditolak: ' . $alasan;
                break;
        }
        if ($ke !== null) {
            $set['status'] = $ke;
            if (in_array($ke, ['selesai', 'ditolak', 'batal'], true)) {
                $set['selesai_at'] = $now;
            }
        }
        $cols = implode(', ', array_map(fn($k) => "`$k` = ?", array_keys($set)));
        db_exec("UPDATE antar_pesanan SET $cols WHERE id = ?", [...array_values($set), $id]);
        $oleh = $aktor['tipe'] === 'pelanggan' ? 'pelanggan' : ($aktor['nama'] . ' (' . (ROLES[$aktor['role']] ?? $aktor['role']) . ')');
        db_exec('INSERT INTO antar_log (id_pesanan, dari, ke, oleh, catatan, waktu) VALUES (?,?,?,?,?,?)',
            [$id, $o['status'], $ke ?? $o['status'], mb_substr($oleh, 0, 60), mb_substr($catatan ?: $aksi, 0, 200), $now]);
        antar_bump_rev();
        return ['ok' => true, 'status' => $ke ?? $o['status']];
    });
}

/**
 * Pelanggan mengunggah bukti transfer. Gambar diperiksa isinya lalu diproses ulang (GD) dan disimpan di
 * storage/bukti (tidak bisa diakses langsung dari web; ditampilkan lewat pages/bukti.php dengan cek hak akses).
 */
function antar_bukti_simpan(int $id, array $aktor, array $file): array
{
    if ($aktor['tipe'] !== 'pelanggan') return antar_err('Hanya pelanggan yang bisa mengunggah bukti.', 403);
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
        return antar_err(in_array($file['error'] ?? 0, [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true) ? 'Ukuran foto terlalu besar (maks. 5 MB).' : 'Pilih foto bukti transfer terlebih dahulu.');
    }
    if (($file['size'] ?? 0) > ANTAR_BUKTI_MAX_BYTES) return antar_err('Ukuran foto terlalu besar (maks. 5 MB).');
    if (!is_uploaded_file($file['tmp_name']) && PHP_SAPI !== 'cli') return antar_err('Unggahan tidak valid.');
    $info = @getimagesize($file['tmp_name']);
    $types = [IMAGETYPE_JPEG => 'imagecreatefromjpeg', IMAGETYPE_PNG => 'imagecreatefrompng', IMAGETYPE_WEBP => 'imagecreatefromwebp'];
    if (!$info || !isset($types[$info[2]])) return antar_err('Bukti harus berupa foto/tangkapan layar JPG, PNG, atau WEBP.');
    if ($info[0] * $info[1] > 40_000_000) return antar_err('Resolusi foto terlalu besar.');
    if (!function_exists('imagecreatetruecolor')) return antar_err('Ekstensi PHP GD belum aktif di server.', 500);

    return db_tx(function () use ($id, $aktor, $file, $info, $types) {
        $o = db_one('SELECT * FROM antar_pesanan WHERE id = ? FOR UPDATE', [$id]);
        if (!$o || !antar_boleh_lihat($o, $aktor)) return antar_err('Pesanan tidak ditemukan.', 404);
        if ($o['metode_bayar'] !== 'transfer') return antar_err('Pesanan ini tidak dibayar dengan transfer.', 409);
        if ($o['status_bayar'] === 'lunas') return antar_err('Pembayaran sudah diverifikasi lunas.', 409);
        if (in_array($o['status'], ['selesai', 'ditolak', 'batal'], true)) return antar_err('Pesanan sudah ditutup.', 409);
        $src = @$types[$info[2]]($file['tmp_name']);
        if (!$src) return antar_err('Foto tidak bisa dibaca.');
        [$w, $h] = [$info[0], $info[1]];
        $sc = min(1, 1600 / max($w, $h));
        $tw = max(1, (int)round($w * $sc)); $th = max(1, (int)round($h * $sc));
        $dst = imagecreatetruecolor($tw, $th);
        imagefill($dst, 0, 0, imagecolorallocate($dst, 255, 255, 255));
        imagecopyresampled($dst, $src, 0, 0, 0, 0, $tw, $th, $w, $h);
        if (!is_dir(ANTAR_BUKTI_DIR) && !@mkdir(ANTAR_BUKTI_DIR, 0750, true)) return antar_err('Folder storage/bukti tidak bisa dibuat. Periksa izin folder.', 500);
        $name = 'b' . (int)$o['id'] . '-' . bin2hex(random_bytes(8)) . '.jpg';
        $ok = imagejpeg($dst, ANTAR_BUKTI_DIR . '/' . $name, 85);
        imagedestroy($src); imagedestroy($dst);
        if (!$ok) return antar_err('Gagal menyimpan bukti. Periksa izin folder storage/bukti.', 500);
        $now = date('Y-m-d H:i:s');
        db_exec("UPDATE antar_pesanan SET bukti_file = ?, bukti_at = ?, bukti_status = 'menunggu', bukti_catatan = '', diubah_at = ? WHERE id = ?", [$name, $now, $now, $id]);
        if (!empty($o['bukti_file']) && $o['bukti_file'] !== $name) @unlink(ANTAR_BUKTI_DIR . '/' . basename($o['bukti_file']));
        db_exec('INSERT INTO antar_log (id_pesanan, dari, ke, oleh, catatan, waktu) VALUES (?,?,?,?,?,?)',
            [$id, $o['status'], $o['status'], 'pelanggan', $o['bukti_status'] === 'ditolak' ? 'Bukti transfer diunggah ulang' : 'Bukti transfer diunggah', $now]);
        antar_bump_rev();
        return ['ok' => true];
    });
}

/** Simpan posisi GPS kurir untuk pesanan yang sedang ia antar. */
function antar_simpan_lokasi(int $id, array $aktor, $lat, $lng, $akurasi = null): array
{
    if ($aktor['tipe'] !== 'staf' || $aktor['role'] !== 'kurir') {
        return antar_err('Hanya kurir yang dapat mengirim lokasi.', 403);
    }
    $lat = filter_var($lat, FILTER_VALIDATE_FLOAT);
    $lng = filter_var($lng, FILTER_VALIDATE_FLOAT);
    if ($lat === false || $lng === false || $lat < -90 || $lat > 90 || $lng < -180 || $lng > 180) {
        return antar_err('Koordinat tidak valid.', 400);
    }
    $o = db_one('SELECT id, status, id_kurir FROM antar_pesanan WHERE id = ?', [$id]);
    if (!$o || $o['id_kurir'] !== $aktor['id']) {
        return antar_err('Pesanan tidak ditemukan.', 404);
    }
    if (!in_array($o['status'], ['diambil', 'diantar'], true)) {
        return antar_err('Lokasi hanya dikirim saat pesanan sedang diantar.', 409);
    }
    $acc = filter_var($akurasi, FILTER_VALIDATE_INT);
    db_exec('INSERT INTO kurir_lokasi (id_pesanan, id_kurir, lat, lng, akurasi, waktu) VALUES (?,?,?,?,?,NOW())',
        [$id, $aktor['id'], round($lat, 7), round($lng, 7), $acc === false ? null : max(0, min($acc, 100000))]);
    return ['ok' => true];
}

/** Daftar pesanan untuk layar staf resto. $filter: 'aktif' | 'selesai' | 'semua'. */
function antar_list_resto(string $filter = 'aktif', int $limit = 100): array
{
    $where = match ($filter) {
        'selesai' => "a.status IN ('selesai','ditolak','batal') AND a.dibuat_at > (NOW() - INTERVAL 3 DAY)",
        'semua' => 'a.dibuat_at > (NOW() - INTERVAL 3 DAY)',
        default => "a.status IN ('menunggu','diterima','dimasak','siap','diambil','diantar','terkirim')",
    };
    return db_all("SELECT a.*, p.nama AS nama_pelanggan, u.username AS user_kurir, u.nama AS nama_kurir
                     FROM antar_pesanan a JOIN pelanggan p ON p.id = a.id_pelanggan LEFT JOIN user u ON u.id_user = a.id_kurir
                    WHERE $where ORDER BY FIELD(a.status,'menunggu','diterima','dimasak','siap','diambil','diantar','terkirim') , a.id DESC
                    LIMIT " . (int)$limit);
}

function antar_list_kurir(string $idKurir, bool $aktif = true): array
{
    $st = $aktif ? "a.status IN ('diterima','dimasak','siap','diambil','diantar')" : "a.status IN ('terkirim','selesai') AND a.diubah_at > (NOW() - INTERVAL 2 DAY)";
    return db_all("SELECT a.*, p.nama AS nama_pelanggan FROM antar_pesanan a JOIN pelanggan p ON p.id = a.id_pelanggan
                    WHERE a.id_kurir = ? AND $st ORDER BY FIELD(a.status,'diantar','diambil','siap','dimasak','diterima'), a.id DESC LIMIT 50", [$idKurir]);
}

function antar_list_pelanggan(int $pelangganId, int $limit = 30): array
{
    return db_all('SELECT * FROM antar_pesanan WHERE id_pelanggan = ? ORDER BY id DESC LIMIT ' . (int)$limit, [$pelangganId]);
}

/** Label tombol aksi. */
function antar_label_aksi(string $aksi): string
{
    return [
        'terima' => 'Terima pesanan', 'tolak' => 'Tolak', 'masak' => 'Mulai masak', 'siap' => 'Siap diambil',
        'tugaskan' => 'Tugaskan kurir', 'lunas' => 'Tandai lunas', 'ambil' => 'Ambil di restoran', 'berangkat' => 'Berangkat antar',
        'terkirim' => 'Sudah sampai', 'selesai' => 'Pesanan diterima', 'batal' => 'Batalkan', 'tolak_bukti' => 'Tolak bukti transfer',
    ][$aksi] ?? $aksi;
}

/** Warna badge status (kelas Tailwind). */
function antar_warna(string $status): string
{
    return [
        'menunggu' => 'bg-amber-100 text-amber-800', 'diterima' => 'bg-sky-100 text-sky-800', 'dimasak' => 'bg-orange-100 text-orange-800',
        'siap' => 'bg-lime-100 text-lime-800', 'diambil' => 'bg-indigo-100 text-indigo-800', 'diantar' => 'bg-violet-100 text-violet-800',
        'terkirim' => 'bg-teal-100 text-teal-800', 'selesai' => 'bg-emerald-100 text-emerald-800', 'ditolak' => 'bg-red-100 text-red-800',
        'batal' => 'bg-gray-200 text-gray-700',
    ][$status] ?? 'bg-gray-100 text-gray-700';
}

/** Skrip kecil: muat ulang halaman bila data pesan antar berubah (polling ringan). */
function antar_poll_js(int $intervalMs = 5000): string
{
    $api = e(url('api/antar.php?op=rev'));
    return "<script>(function(){var rev=null;function busy(){var a=document.activeElement;return a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA'||a.tagName==='SELECT');}
function tick(){if(document.hidden)return;fetch('{$api}',{credentials:'same-origin',headers:{Accept:'application/json'}}).then(function(r){return r.json()}).then(function(j){if(!j||!j.ok)return;if(rev!==null&&j.rev!==rev){if(!busy())location.reload();return;}rev=j.rev;}).catch(function(){});}
tick();setInterval(tick,{$intervalMs});})();</script>";
}

/** Dokumen cetak pesanan antar (tiket dapur + label alamat) untuk RQPrinter. */
function antar_print_doc(array $o, array $items): array
{
    $h = printer_header();
    $d = [['t' => 'title', 'v' => $h['name']], ['t' => 'center', 'v' => 'PESAN ANTAR'], ['t' => 'big', 'v' => $o['no']],
        ['t' => 'center', 'v' => date('d/m/Y H:i', strtotime($o['dibuat_at']))], ['t' => 'line']];
    foreach ($items as $it) {
        $d[] = ['t' => 'row', 'l' => $it['qty'] . 'x ' . $it['nama'], 'r' => number_format($it['harga'] * $it['qty'], 0, ',', '.')];
        if ($it['catatan'] !== '') $d[] = ['t' => 'text', 'v' => '  > ' . $it['catatan']];
    }
    $d[] = ['t' => 'line'];
    $d[] = ['t' => 'row', 'l' => 'Subtotal', 'r' => number_format($o['subtotal'], 0, ',', '.')];
    if ((int)$o['pajak']) $d[] = ['t' => 'row', 'l' => 'Pajak', 'r' => number_format($o['pajak'], 0, ',', '.')];
    $d[] = ['t' => 'row', 'l' => 'Ongkir', 'r' => number_format($o['ongkir'], 0, ',', '.')];
    if ((int)$o['pembulatan']) $d[] = ['t' => 'row', 'l' => 'Pembulatan', 'r' => number_format($o['pembulatan'], 0, ',', '.')];
    $d[] = ['t' => 'row', 'l' => 'TOTAL', 'r' => rupiah($o['total']), 'b' => true];
    $d[] = ['t' => 'row', 'l' => 'Bayar', 'r' => strtoupper($o['metode_bayar']) . ($o['status_bayar'] === 'lunas' ? ' (LUNAS)' : ' (TAGIH)')];
    $d[] = ['t' => 'line'];
    $d[] = ['t' => 'text', 'v' => 'Kirim ke: ' . $o['penerima'] . ' (' . $o['telepon'] . ')'];
    $d[] = ['t' => 'text', 'v' => $o['alamat']];
    if ($o['patokan'] !== '') $d[] = ['t' => 'text', 'v' => 'Patokan: ' . $o['patokan']];
    if ($o['catatan'] !== '') $d[] = ['t' => 'text', 'v' => 'Catatan: ' . $o['catatan']];
    if (!empty($o['nama_kurir']) || !empty($o['user_kurir'])) $d[] = ['t' => 'text', 'v' => 'Kurir: ' . ($o['nama_kurir'] ?: $o['user_kurir'])];
    $d[] = ['t' => 'line'];
    $d[] = ['t' => 'center', 'v' => $h['footer']];
    return $d;
}

/**
 * Data live tracking satu pesanan untuk aktor yang berhak.
 * Titik GPS kurir hanya dibuka saat pesanan sedang diantar (diambil/diantar).
 */
function antar_lacak(array $o, int $setelah = 0): array
{
    $set = antar_settings();
    $aktif = in_array($o['status'], ['diambil', 'diantar'], true);
    $titik = [];
    $terakhir = null;
    if ($aktif) {
        $rows = db_all('SELECT id, lat, lng, akurasi, waktu FROM kurir_lokasi WHERE id_pesanan = ? AND id > ? ORDER BY id DESC LIMIT 300', [$o['id'], max(0, $setelah)]);
        foreach (array_reverse($rows) as $r) {
            $titik[] = ['id' => (int)$r['id'], 'lat' => (float)$r['lat'], 'lng' => (float)$r['lng'], 'waktu' => $r['waktu']];
        }
        $last = antar_lokasi_terakhir((int)$o['id']);
        if ($last) {
            $terakhir = ['lat' => (float)$last['lat'], 'lng' => (float)$last['lng'], 'waktu' => $last['waktu'], 'akurasi' => $last['akurasi'] !== null ? (int)$last['akurasi'] : null];
        }
    }
    $tujuan = $o['lat'] !== null ? ['lat' => (float)$o['lat'], 'lng' => (float)$o['lng']] : null;
    $jarak = $eta = null;
    if ($terakhir && $tujuan) {
        $jarak = (int)round(antar_jarak_m($terakhir['lat'], $terakhir['lng'], $tujuan['lat'], $tujuan['lng']));
        // Kecepatan rata-rata 5 menit terakhir; bila terlalu kecil, pakai 20 km/jam. Jalan ≈ 1,3 × jarak lurus.
        $rec = db_all('SELECT lat, lng, UNIX_TIMESTAMP(waktu) t FROM kurir_lokasi WHERE id_pesanan = ? AND waktu > (NOW() - INTERVAL 5 MINUTE) ORDER BY id', [$o['id']]);
        $dist = 0.0;
        for ($i = 1; $i < count($rec); $i++) {
            $dist += antar_jarak_m((float)$rec[$i - 1]['lat'], (float)$rec[$i - 1]['lng'], (float)$rec[$i]['lat'], (float)$rec[$i]['lng']);
        }
        $dt = count($rec) > 1 ? max(1, (int)$rec[count($rec) - 1]['t'] - (int)$rec[0]['t']) : 0;
        $kmh = $dt ? $dist / $dt * 3.6 : 0;
        $kmh = $kmh >= 5 && $kmh <= 80 ? $kmh : 20;
        $eta = max(1, min(180, (int)ceil($jarak * 1.3 / 1000 / $kmh * 60)));
    }
    return [
        'ok' => true, 'id' => (int)$o['id'], 'no' => $o['no'], 'status' => $o['status'], 'label' => ANTAR_STATUS[$o['status']] ?? $o['status'],
        'aktif' => $aktif, 'kurir' => $o['id_kurir'] ? ['nama' => $o['nama_kurir'] ?: $o['user_kurir'], 'kendaraan' => $o['kendaraan'] ?? '', 'plat' => $o['plat'] ?? ''] : null,
        'tujuan' => $tujuan, 'resto' => $set['resto_lat'] !== null ? ['lat' => $set['resto_lat'], 'lng' => $set['resto_lng']] : null,
        'titik' => $titik, 'terakhir' => $terakhir, 'jarak_m' => $jarak, 'eta_menit' => $eta,
    ];
}

/** Opsi peta untuk JavaScript (tanpa Google Maps). */
function antar_peta_opsi(): array
{
    $set = antar_settings();
    return ['tileUrl' => $set['tile_url'], 'tileAttr' => $set['tile_attr'], 'api' => url('api/antar.php'),
        'center' => $set['resto_lat'] !== null ? [$set['resto_lat'], $set['resto_lng']] : null];
}

/** Tag <link>/<script> aset peta lokal. */
function antar_peta_assets(): string
{
    $v = (int)@filemtime(dirname(__DIR__) . '/assets/peta.js');
    return '<link rel="stylesheet" href="' . e(url('assets/peta.css')) . '?v=' . $v . '"><script src="' . e(url('assets/peta.js')) . '?v=' . $v . '"></script>';
}
