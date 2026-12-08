<?php
/**
 * Uji modul pesan antar dengan database MySQL/MariaDB sungguhan.
 *
 *   RQ_TEST_DB=restoqu_test RQ_TEST_USER=root RQ_TEST_PASS=rahasia php tests/AntarTest.php
 *
 * Database uji DIHAPUS & dibuat ulang setiap kali dijalankan, jadi namanya wajib berakhiran "_test".
 */
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }

$dbName = getenv('RQ_TEST_DB') ?: 'restoqu_test';
if (!str_ends_with($dbName, '_test')) {
    fwrite(STDERR, "Nama database uji harus berakhiran _test (sekarang: $dbName). Dibatalkan agar data asli aman.\n");
    exit(2);
}
define('RQ_TESTING', true);
define('DB_HOST', getenv('RQ_TEST_HOST') ?: '127.0.0.1');
define('DB_USER', getenv('RQ_TEST_USER') ?: 'root');
define('DB_PASS', getenv('RQ_TEST_PASS') ?: '');
define('DB_NAME', $dbName);
define('APP_ENV', 'development');

$boot = new mysqli(DB_HOST, DB_USER, DB_PASS);
$boot->query("DROP DATABASE IF EXISTS `$dbName`");
$boot->query("CREATE DATABASE `$dbName` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
$boot->close();

require_once dirname(__DIR__) . '/includes/functions.php';
require_once dirname(__DIR__) . '/includes/migrator.php';
require_once dirname(__DIR__) . '/includes/dine_repo.php';
require_once dirname(__DIR__) . '/includes/antar.php';
require_once dirname(__DIR__) . '/includes/dine_api.php';

migrate_run();
dn_seed('kosong');

$pass = 0;
$fail = 0;
function check(bool $c, string $m): void { global $pass, $fail; if ($c) { $pass++; } else { $fail++; echo "  GAGAL: $m\n"; } }
function eq($a, $b, string $m): void { check($a === $b, $m . ' (dapat ' . json_encode($a) . ', seharusnya ' . json_encode($b) . ')'); }
function test(string $name, callable $fn): void { echo "• $name\n"; $fn(); }

function staf(string $role, string $username, bool $aktif = true): array
{
    $id = new_id('U', 3);
    db_exec('INSERT INTO user (id_user, username, nama, password, akses, aktif) VALUES (?,?,?,?,?,?)',
        [$id, $username, ucfirst($username), password_hash('x', PASSWORD_DEFAULT), $role, $aktif ? 1 : 0]);
    return ['tipe' => 'staf', 'role' => $role, 'id' => $id, 'nama' => $username];
}
function pelanggan(string $tel, string $nama = 'Budi'): array
{
    $r = pelanggan_daftar(['nama' => $nama, 'telepon' => $tel, 'password' => 'Rahasia123', 'password2' => 'Rahasia123']);
    check($r['ok'], "daftar $tel: " . json_encode($r['errors'] ?? null));
    $a = alamat_simpan($r['id'], ['penerima' => $nama, 'telepon' => $tel, 'alamat' => 'Jl. Melati No. 10 RT 01/02, Bantul']);
    check($a['ok'], 'alamat ' . json_encode($a['errors'] ?? null));
    return ['tipe' => 'pelanggan', 'id' => $r['id'], 'nama' => 'pelanggan', 'alamat' => $a['id']];
}
function pesan(array $p, string $metode = 'cod', array $items = [['menu' => 'm1', 'qty' => 2]]): int
{
    $r = antar_buat($p['id'], ['items' => $items, 'id_alamat' => $p['alamat'], 'metode' => $metode]);
    check($r['ok'], 'buat pesanan: ' . ($r['error'] ?? ''));
    return (int)($r['id'] ?? 0);
}
function aksi(int $id, string $a, array $aktor, array $p = []): array { return antar_aksi($id, $a, $aktor, $p); }
function status(int $id): string { return (string)db_val('SELECT status FROM antar_pesanan WHERE id = ?', [$id]); }

$admin = staf('admin', 'admin_t');
$kasir = staf('kasir', 'kasir_t');
$dapur = staf('dapur', 'dapur_t');
$host = staf('host', 'host_t');
$kurirA = staf('kurir', 'kurir_a');
$kurirB = staf('kurir', 'kurir_b');
$kurirOff = staf('kurir', 'kurir_off', false);
$harga1 = (int)db_val("SELECT harga FROM dine_menu WHERE id = 'm1'");

test('pendaftaran pelanggan: validasi, normalisasi nomor, duplikat', function () {
    $r = pelanggan_daftar(['nama' => 'Siti', 'telepon' => '+62 812-1111-2222', 'email' => 'SITI@Example.com', 'password' => 'Rahasia123', 'password2' => 'Rahasia123']);
    check($r['ok'], 'daftar valid');
    eq(db_val('SELECT telepon FROM pelanggan WHERE id = ?', [$r['id']]), '081211112222', 'nomor dinormalisasi');
    eq(db_val('SELECT email FROM pelanggan WHERE id = ?', [$r['id']]), 'siti@example.com', 'email huruf kecil');
    check(!password_verify('x', db_val('SELECT password FROM pelanggan WHERE id = ?', [$r['id']])) && password_verify('Rahasia123', db_val('SELECT password FROM pelanggan WHERE id = ?', [$r['id']])), 'password di-hash');
    $d = pelanggan_daftar(['nama' => 'Siti 2', 'telepon' => '6281211112222', 'password' => 'Rahasia123', 'password2' => 'Rahasia123']);
    check(!$d['ok'] && isset($d['errors']['telepon']), 'nomor sama (format lain) ditolak');
    $d = pelanggan_daftar(['nama' => 'Siti 3', 'telepon' => '081299990000', 'email' => 'siti@example.com', 'password' => 'Rahasia123', 'password2' => 'Rahasia123']);
    check(!$d['ok'] && isset($d['errors']['email']), 'email sama ditolak');
    $d = pelanggan_daftar(['nama' => '', 'telepon' => '0211234567', 'email' => 'bukan', 'password' => 'pendek', 'password2' => 'x']);
    check(!$d['ok'] && isset($d['errors']['nama'], $d['errors']['telepon'], $d['errors']['email'], $d['errors']['password']), 'semua field salah dilaporkan');
    $d = pelanggan_daftar(['nama' => 'A B', 'telepon' => '081299990001', 'password' => 'hurufsajahuruf', 'password2' => 'hurufsajahuruf']);
    check(!$d['ok'] && isset($d['errors']['password']), 'password tanpa angka ditolak');
});

test('login pelanggan: HP berbagai format/email, pesan seragam, nonaktif, kunci setelah 5 gagal', function () {
    pelanggan_daftar(['nama' => 'Rina', 'telepon' => '081233334444', 'email' => 'rina@example.com', 'password' => 'Rahasia123', 'password2' => 'Rahasia123']);
    foreach (['081233334444', '+6281233334444', '0812 3333 4444', 'RINA@example.com'] as $l) {
        check(pelanggan_masuk($l, 'Rahasia123', '10.0.0.1')['ok'], "masuk dengan $l");
    }
    $a = pelanggan_masuk('081233334444', 'salah123', '10.0.0.2');
    $b = pelanggan_masuk('089999999999', 'salah123', '10.0.0.2');
    check(!$a['ok'] && !$b['ok'] && $a['error'] === $b['error'], 'pesan gagal sama untuk akun ada/tidak ada');
    db_exec("UPDATE pelanggan SET aktif = 0 WHERE telepon = '081233334444'");
    check(!pelanggan_masuk('081233334444', 'Rahasia123', '10.0.0.3')['ok'], 'akun nonaktif tidak bisa masuk');
    db_exec("UPDATE pelanggan SET aktif = 1 WHERE telepon = '081233334444'");
    for ($i = 0; $i < 5; $i++) pelanggan_masuk('081233334444', 'salah' . $i . 'x', '10.0.0.9');
    $r = pelanggan_masuk('081233334444', 'Rahasia123', '10.0.0.9');
    check(!$r['ok'] && str_contains($r['error'], 'Terlalu banyak'), 'dikunci setelah 5 kali gagal walau password benar');
});

test('harga dihitung server: pajak, ongkir, pembulatan, menu habis, minimal belanja', function () use ($harga1) {
    setting_set('antar.ongkir', '10000', 'antar');
    setting_set('antar.min_order', '0', 'antar');
    $c = antar_hitung([['menu' => 'm1', 'qty' => 2, 'harga' => 1], ['menu' => 'm1', 'qty' => 1]]);
    check($c['ok'], 'hitung ok');
    eq($c['subtotal'], $harga1 * 3, 'qty menu sama digabung, harga dari server');
    $set = antar_settings();
    $pajak = (int)floor($harga1 * 3 * $set['tax'] / 100 + 0.5);
    eq($c['pajak'], $pajak, 'pajak');
    eq($c['total'] % max(1, $set['rounding']), 0, 'total dibulatkan');
    eq($c['total'] - $c['pembulatan'], $harga1 * 3 + $pajak + 10000, 'total = subtotal + pajak + ongkir (+ pembulatan)');
    check(!antar_hitung([])['ok'], 'keranjang kosong ditolak');
    check(!antar_hitung([['menu' => 'tidak-ada', 'qty' => 1]])['ok'], 'menu tak dikenal ditolak');
    check(!antar_hitung([['menu' => 'm1', 'qty' => 51]])['ok'], 'qty > 50 ditolak');
    db_exec("UPDATE dine_menu SET tersedia = 0 WHERE id = 'm2'");
    $h = antar_hitung([['menu' => 'm2', 'qty' => 1]]);
    check(!$h['ok'] && str_contains($h['error'], 'habis'), 'menu habis ditolak');
    db_exec("UPDATE dine_menu SET tersedia = 1 WHERE id = 'm2'");
    settings_cache(null);
    setting_set('antar.min_order', (string)($harga1 * 5), 'antar');
    check(!antar_hitung([['menu' => 'm1', 'qty' => 1]])['ok'], 'di bawah minimal belanja ditolak');
    setting_set('antar.min_order', '0', 'antar');
});

test('buat pesanan: nomor harian, idempoten, alamat orang lain ditolak, layanan tutup', function () {
    $p = pelanggan('081300000001', 'Andi');
    $q = pelanggan('081300000002', 'Bela');
    $r = antar_buat($p['id'], ['items' => [['menu' => 'm1', 'qty' => 1]], 'id_alamat' => $q['alamat'], 'metode' => 'cod']);
    check(!$r['ok'], 'alamat milik pelanggan lain ditolak');
    check(!antar_buat($p['id'], ['items' => [['menu' => 'm1', 'qty' => 1]], 'id_alamat' => $p['alamat'], 'metode' => 'bitcoin'])['ok'], 'metode tak dikenal ditolak');
    $n0 = (int)db_val('SELECT COUNT(*) FROM antar_pesanan');
    $x = antar_buat($p['id'], ['items' => [['menu' => 'm1', 'qty' => 1]], 'id_alamat' => $p['alamat'], 'metode' => 'cod', 'idem' => 'kunci-unik-123']);
    $y = antar_buat($p['id'], ['items' => [['menu' => 'm1', 'qty' => 1]], 'id_alamat' => $p['alamat'], 'metode' => 'cod', 'idem' => 'kunci-unik-123']);
    check($x['ok'] && $y['ok'] && $x['id'] === $y['id'] && !empty($y['duplikat']), 'kirim ulang (idem sama) tidak membuat pesanan ganda');
    eq((int)db_val('SELECT COUNT(*) FROM antar_pesanan'), $n0 + 1, 'hanya satu baris');
    $z = antar_buat($p['id'], ['items' => [['menu' => 'm1', 'qty' => 1]], 'id_alamat' => $p['alamat'], 'metode' => 'cod']);
    check((int)substr($z['no'], 2) === (int)substr($x['no'], 2) + 1, 'nomor berurutan (' . $x['no'] . ' → ' . $z['no'] . ')');
    eq(db_val('SELECT alamat FROM antar_pesanan WHERE id = ?', [$z['id']]), 'Jl. Melati No. 10 RT 01/02, Bantul', 'alamat disalin ke pesanan');
    setting_set('antar.aktif', '0', 'antar');
    check(!antar_buat($p['id'], ['items' => [['menu' => 'm1', 'qty' => 1]], 'id_alamat' => $p['alamat'], 'metode' => 'cod'])['ok'], 'layanan tutup menolak pesanan');
    setting_set('antar.aktif', '1', 'antar');
});

test('alur lengkap COD: kasir → dapur → kurir → pelanggan', function () use ($kasir, $dapur, $kurirA) {
    $p = pelanggan('081300000010', 'Cici');
    $id = pesan($p);
    eq(status($id), 'menunggu', 'awal menunggu');
    check(aksi($id, 'terima', $kasir)['ok'], 'kasir menerima');
    check(aksi($id, 'masak', $dapur)['ok'], 'dapur mulai masak');
    check(aksi($id, 'tugaskan', $kasir, ['id_kurir' => $kurirA['id']])['ok'], 'kasir menugaskan kurir A');
    check(aksi($id, 'siap', $dapur)['ok'], 'dapur: siap');
    check(aksi($id, 'ambil', $kurirA)['ok'], 'kurir A mengambil');
    check(aksi($id, 'berangkat', $kurirA)['ok'], 'kurir A berangkat');
    check(antar_simpan_lokasi($id, $kurirA, -7.9, 110.3, 12)['ok'], 'kurir A kirim lokasi');
    eq((float)antar_lokasi_terakhir($id)['lat'], -7.9, 'lokasi tersimpan');
    $r = aksi($id, 'terkirim', $kurirA);
    check(!$r['ok'], 'COD: terkirim wajib konfirmasi uang diterima');
    check(aksi($id, 'terkirim', $kurirA, ['uang_diterima' => true])['ok'], 'terkirim + uang diterima');
    eq(db_val('SELECT status_bayar FROM antar_pesanan WHERE id = ?', [$id]), 'lunas', 'COD otomatis lunas');
    check(aksi($id, 'selesai', $p)['ok'], 'pelanggan konfirmasi diterima');
    eq(status($id), 'selesai', 'status akhir selesai');
    eq(array_column(antar_logs($id), 'ke'), ['menunggu', 'diterima', 'dimasak', 'dimasak', 'siap', 'diambil', 'diantar', 'terkirim', 'selesai'], 'riwayat status lengkap');
});

function gambar_uji(): string
{
    $f = tempnam(sys_get_temp_dir(), 'rqb') . '.png';
    $im = imagecreatetruecolor(320, 200);
    imagefill($im, 0, 0, imagecolorallocate($im, 30, 120, 200));
    imagepng($im, $f);
    imagedestroy($im);
    return $f;
}

test('Transfer: rekening wajib, bukti diunggah pemilik, kasir verifikasi atau tolak', function () use ($kasir) {
    $p = pelanggan('081300000020', 'Dodi');
    $q = pelanggan('081300000021', 'Eka');
    setting_set('antar.rekening', '[]', 'antar');
    $r = antar_buat($p['id'], ['items' => [['menu' => 'm1', 'qty' => 1]], 'id_alamat' => $p['alamat'], 'metode' => 'transfer']);
    check(!$r['ok'], 'transfer tidak bisa dipilih bila rekening belum diisi');
    $r = antar_buat($p['id'], ['items' => [['menu' => 'm1', 'qty' => 1]], 'id_alamat' => $p['alamat'], 'metode' => 'qris']);
    check(!$r['ok'], 'QRIS tidak lagi tersedia untuk pesan antar');
    setting_set('antar.rekening', json_encode([['bank' => 'BCA', 'no' => '1234567890', 'nama' => 'Resto Uji']]), 'antar');
    eq(array_keys(antar_metode_tersedia()), ['cod', 'transfer'], 'metode: COD dan transfer');
    $id = pesan($p, 'transfer');
    $r = aksi($id, 'terima', $kasir);
    check(!$r['ok'] && $r['code'] === 409, 'terima sebelum lunas ditolak');
    eq(antar_aksi_tersedia(antar_get($id), $kasir), ['tolak', 'lunas'], 'belum ada bukti: kasir hanya bisa tolak / tandai lunas');

    $img = gambar_uji();
    $file = ['error' => UPLOAD_ERR_OK, 'size' => filesize($img), 'tmp_name' => $img];
    eq(antar_bukti_simpan($id, $q, $file)['code'] ?? null, 404, 'pelanggan lain tidak bisa mengunggah bukti');
    eq(antar_bukti_simpan($id, $kasir, $file)['code'] ?? null, 403, 'staf tidak mengunggah bukti atas nama pelanggan');
    $palsu = tempnam(sys_get_temp_dir(), 'rqx'); file_put_contents($palsu, '<?php echo 1;');
    check(!antar_bukti_simpan($id, $p, ['error' => UPLOAD_ERR_OK, 'size' => 13, 'tmp_name' => $palsu])['ok'], 'file bukan gambar ditolak');
    check(antar_bukti_simpan($id, $p, $file)['ok'], 'pemilik mengunggah bukti');
    $o = antar_get($id);
    eq($o['bukti_status'], 'menunggu', 'bukti menunggu verifikasi');
    check(is_file(ANTAR_BUKTI_DIR . '/' . $o['bukti_file']), 'file bukti tersimpan di storage/bukti');
    eq(getimagesize(ANTAR_BUKTI_DIR . '/' . $o['bukti_file'])[2], IMAGETYPE_JPEG, 'bukti diproses ulang menjadi JPEG');
    eq(antar_aksi_tersedia($o, $kasir), ['tolak', 'lunas', 'tolak_bukti'], 'ada bukti: kasir bisa tandai lunas / tolak bukti');

    check(!aksi($id, 'tolak_bukti', $kasir)['ok'], 'tolak bukti wajib alasan');
    check(aksi($id, 'tolak_bukti', $kasir, ['alasan' => 'Nominal kurang'])['ok'], 'kasir menolak bukti');
    $o = antar_get($id);
    eq([$o['bukti_status'], $o['bukti_catatan'], $o['status_bayar']], ['ditolak', 'Nominal kurang', 'belum'], 'bukti ditolak, belum lunas');
    $lama = $o['bukti_file'];
    check(antar_bukti_simpan($id, $p, $file)['ok'], 'pelanggan mengunggah ulang');
    check(!is_file(ANTAR_BUKTI_DIR . '/' . $lama), 'file bukti lama dihapus');
    check(aksi($id, 'lunas', $kasir)['ok'], 'kasir menandai lunas');
    $o = antar_get($id);
    eq([$o['status_bayar'], $o['bukti_status']], ['lunas', 'diterima'], 'lunas & bukti diterima');
    eq(antar_bukti_simpan($id, $p, $file)['code'] ?? null, 409, 'tidak bisa unggah lagi setelah lunas');
    check(!aksi($id, 'batal', $p)['ok'], 'pelanggan tidak bisa membatalkan pesanan yang sudah dibayar');
    check(aksi($id, 'terima', $kasir)['ok'], 'setelah lunas, kasir bisa menerima');
    eq(aksi(pesan($p), 'lunas', $kasir)['ok'], false, 'COD tidak bisa ditandai lunas oleh kasir');
    @unlink(ANTAR_BUKTI_DIR . '/' . $o['bukti_file']); @unlink($img); @unlink($palsu);
});

test('RBAC: setiap peran hanya bisa aksi miliknya', function () use ($admin, $kasir, $dapur, $host, $kurirA, $kurirB) {
    $p = pelanggan('081300000030', 'Fajar');
    $id = pesan($p);
    eq(aksi($id, 'terima', $dapur)['code'] ?? null, 403, 'dapur tidak bisa menerima pesanan');
    eq(aksi($id, 'terima', $kurirA)['code'] ?? null, 404, 'kurir tidak melihat pesanan yang bukan tugasnya');
    eq(aksi($id, 'terima', $host)['code'] ?? null, 404, 'host tidak punya akses pesan antar');
    eq(aksi($id, 'terima', $p)['code'] ?? null, 403, 'pelanggan tidak bisa menerima pesanannya sendiri');
    check(aksi($id, 'terima', $admin)['ok'], 'admin bisa menerima');
    eq(aksi($id, 'tugaskan', $dapur, ['id_kurir' => $kurirA['id']])['code'] ?? null, 403, 'dapur tidak bisa menugaskan kurir');
    check(aksi($id, 'tugaskan', $kasir, ['id_kurir' => $kurirA['id']])['ok'], 'kasir menugaskan kurir A');
    check(aksi($id, 'masak', $kasir)['ok'] && aksi($id, 'siap', $kasir)['ok'], 'kasir bisa masak/siap (resto kecil tanpa layar dapur)');
    eq(aksi($id, 'ambil', $kurirB)['code'] ?? null, 404, 'kurir B tidak bisa mengambil tugas kurir A');
    eq(aksi($id, 'ambil', $admin)['code'] ?? null, 403, 'admin tidak bisa melakukan aksi kurir');
    eq(aksi($id, 'ambil', $kasir)['code'] ?? null, 403, 'kasir tidak bisa melakukan aksi kurir');
    check(!antar_simpan_lokasi($id, $kurirB, -7, 110)['ok'], 'kurir B tidak bisa kirim lokasi tugas kurir A');
    check(!antar_simpan_lokasi($id, $kurirA, -7, 110)['ok'], 'lokasi ditolak sebelum diambil');
    check(aksi($id, 'ambil', $kurirA)['ok'], 'kurir A mengambil');
    eq(aksi($id, 'tugaskan', $kasir, ['id_kurir' => $kurirB['id']])['code'] ?? null, 409, 'tidak bisa ganti kurir setelah diambil');
    check(!antar_simpan_lokasi($id, $kurirA, 999, 110)['ok'], 'koordinat tidak valid ditolak');
    $o = antar_get($id);
    check(antar_boleh_lihat($o, $kurirA) && !antar_boleh_lihat($o, $kurirB), 'visibilitas kurir');
    $q = pelanggan('081300000031', 'Gita');
    check(antar_boleh_lihat($o, $p) && !antar_boleh_lihat($o, $q), 'visibilitas pelanggan');
    eq(array_map('intval', array_column(antar_list_kurir($kurirB['id']), 'id')), [], 'daftar tugas kurir B kosong');
    check(in_array($id, array_map('intval', array_column(antar_list_kurir($kurirA['id']), 'id')), true), 'tugas muncul di daftar kurir A');
});

test('penugasan kurir: hanya akun kurir aktif', function () use ($kasir, $dapur, $kurirOff) {
    $p = pelanggan('081300000040', 'Hadi');
    $id = pesan($p);
    aksi($id, 'terima', $kasir);
    check(!aksi($id, 'tugaskan', $kasir, ['id_kurir' => $kurirOff['id']])['ok'], 'kurir nonaktif ditolak');
    check(!aksi($id, 'tugaskan', $kasir, ['id_kurir' => $dapur['id']])['ok'], 'akun non-kurir ditolak');
    check(!aksi($id, 'tugaskan', $kasir, ['id_kurir' => 'palsu'])['ok'], 'id palsu ditolak');
});

test('pembatalan & penolakan', function () use ($kasir, $dapur) {
    $p = pelanggan('081300000050', 'Indah');
    $id = pesan($p);
    check(!aksi($id, 'tolak', $kasir)['ok'], 'tolak tanpa alasan ditolak');
    check(aksi($id, 'tolak', $kasir, ['alasan' => 'Di luar area antar'])['ok'], 'tolak dengan alasan');
    eq(db_val('SELECT alasan FROM antar_pesanan WHERE id = ?', [$id]), 'Di luar area antar', 'alasan tersimpan');
    eq(aksi($id, 'terima', $kasir)['code'] ?? null, 409, 'pesanan ditolak tidak bisa diterima lagi');
    $id2 = pesan($p);
    check(aksi($id2, 'batal', $p)['ok'], 'pelanggan bisa batal saat menunggu');
    $id3 = pesan($p);
    aksi($id3, 'terima', $kasir);
    check(!aksi($id3, 'batal', $p)['ok'], 'pelanggan tidak bisa batal setelah diterima');
    eq(aksi($id3, 'batal', $dapur, ['alasan' => 'x'])['code'] ?? null, 403, 'dapur tidak bisa membatalkan');
    check(aksi($id3, 'batal', $kasir, ['alasan' => 'Bahan habis'])['ok'], 'kasir bisa membatalkan dengan alasan');
    eq(aksi($id3, 'masak', $kasir)['code'] ?? null, 409, 'pesanan batal tidak bisa dimasak');
    eq(aksi($id3, 'hack', $kasir)['code'] ?? null, 400, 'aksi tak dikenal');
});

test('aksi tersedia (tombol) sesuai peran & status', function () use ($kasir, $dapur, $kurirA) {
    $p = pelanggan('081300000060', 'Joko');
    $id = pesan($p);
    $o = antar_get($id);
    eq(antar_aksi_tersedia($o, $kasir), ['terima', 'tolak'], 'tombol kasir saat menunggu (COD)');
    $q = antar_get(pesan($p, 'transfer'));
    eq(antar_aksi_tersedia($q, $kasir), ['tolak', 'lunas'], 'transfer belum lunas: kasir hanya bisa tolak / tandai lunas');
    aksi((int)$q['id'], 'lunas', $kasir);
    eq(antar_aksi_tersedia(antar_get((int)$q['id']), $kasir), ['terima', 'tolak'], 'transfer lunas: bisa diterima');
    eq(antar_aksi_tersedia($o, $dapur), [], 'dapur belum punya tombol saat menunggu');
    eq(antar_aksi_tersedia($o, $p), ['batal'], 'pelanggan COD hanya bisa batal');
    eq(antar_aksi_tersedia($o, $kurirA), [], 'kurir tidak punya tombol untuk pesanan orang lain');
});


test('zona meja: izin peran & tersimpan di database', function () {
    check(dn_role_can('admin', ['type' => 'ZONE_UPSERT']) && dn_role_can('manajer', ['type' => 'ZONE_MOVE']), 'admin/manajer boleh kelola zona');
    foreach (['kasir', 'dapur', 'pelayan', 'host', 'kurir'] as $r) check(!dn_role_can($r, ['type' => 'ZONE_UPSERT']) && !dn_role_can($r, ['type' => 'ZONE_DELETE']), "$r tidak boleh kelola zona");
    $r = dn_dispatch(['type' => 'ZONE_UPSERT', 'name' => 'Rooftop', 'icon' => '🌇']);
    check($r['ok'], 'tambah zona lewat dispatch: ' . ($r['error'] ?? ''));
    $s = dn_load_state()[0];
    check(in_array('Rooftop', array_column($s['zones'], 'name'), true), 'zona tersimpan dan dimuat ulang');
    $r = dn_dispatch(['type' => 'ZONE_UPSERT', 'old' => 'Teras', 'name' => 'Teras Samping', 'icon' => '☂️']);
    check($r['ok'], 'ganti nama zona');
    $s = dn_load_state()[0];
    check(count(array_filter($s['tables'], fn($t) => $t['zone'] === 'Teras Samping')) === 3, 'meja Teras ikut pindah ke "Teras Samping" di database');
    check(!in_array('Teras', array_column($s['zones'], 'name'), true), 'nama lama hilang');
});


test('live tracking: akses, jejak GPS, jarak & perkiraan tiba, radius antar', function () use ($kasir, $dapur, $kurirA, $kurirB) {
    setting_set('antar.resto_lat', '-7.9000000', 'antar');
    setting_set('antar.resto_lng', '110.3000000', 'antar');
    $p = pelanggan('081300000070', 'Lia');
    $q = pelanggan('081300000071', 'Mira');
    $al = alamat_simpan($p['id'], ['penerima' => 'Lia', 'telepon' => '081300000070', 'alamat' => 'Jl. Kenanga No. 7, Bantul', 'lat' => '-7.9200000', 'lng' => '110.3000000']);
    check($al['ok'], 'alamat dengan titik peta');
    $id = (int)antar_buat($p['id'], ['items' => [['menu' => 'm1', 'qty' => 1]], 'id_alamat' => $al['id'], 'metode' => 'cod'])['id'];
    $o = antar_get($id);
    $l = antar_lacak($o);
    check(!$l['aktif'] && !$l['titik'] && $l['terakhir'] === null, 'sebelum diambil: tidak ada data lokasi');
    eq($l['tujuan'], ['lat' => -7.92, 'lng' => 110.3], 'tujuan = titik alamat');
    eq($l['resto'], ['lat' => -7.9, 'lng' => 110.3], 'lokasi restoran dari pengaturan');
    aksi($id, 'terima', $kasir); aksi($id, 'tugaskan', $kasir, ['id_kurir' => $kurirA['id']]); aksi($id, 'masak', $dapur); aksi($id, 'siap', $dapur);
    aksi($id, 'ambil', $kurirA); aksi($id, 'berangkat', $kurirA);
    antar_simpan_lokasi($id, $kurirA, -7.9000, 110.3000, 10);
    db_exec('UPDATE kurir_lokasi SET waktu = NOW() - INTERVAL 60 SECOND WHERE id_pesanan = ?', [$id]);
    antar_simpan_lokasi($id, $kurirA, -7.9100, 110.3000, 10); // ±1,1 km dalam 60 detik
    $l = antar_lacak(antar_get($id));
    check($l['aktif'] && count($l['titik']) === 2, 'dua titik jejak kurir');
    check(abs($l['jarak_m'] - 1112) < 15, 'jarak kurir → tujuan ±1,1 km (dapat ' . $l['jarak_m'] . ')');
    check($l['eta_menit'] >= 1 && $l['eta_menit'] <= 10, 'perkiraan tiba masuk akal (dapat ' . $l['eta_menit'] . ' menit)');
    $l2 = antar_lacak(antar_get($id), $l['titik'][0]['id']);
    eq(count($l2['titik']), 1, 'hanya titik baru setelah id tertentu');
    $o = antar_get($id);
    check(antar_boleh_lihat($o, $p) && antar_boleh_lihat($o, $kasir) && antar_boleh_lihat($o, $kurirA), 'pemilik, staf, kurir bertugas boleh melacak');
    check(!antar_boleh_lihat($o, $q) && !antar_boleh_lihat($o, $kurirB), 'pelanggan lain & kurir lain tidak boleh melacak');
    aksi($id, 'terkirim', $kurirA, ['uang_diterima' => true]);
    $l = antar_lacak(antar_get($id));
    check(!$l['aktif'] && !$l['titik'] && $l['terakhir'] === null, 'setelah sampai: lokasi kurir tidak dibuka lagi');

    setting_set('antar.radius_km', '1', 'antar');
    $r = antar_buat($p['id'], ['items' => [['menu' => 'm1', 'qty' => 1]], 'id_alamat' => $al['id'], 'metode' => 'cod']);
    check(!$r['ok'] && str_contains($r['error'], 'di luar area antar'), 'alamat 2,2 km ditolak saat radius 1 km');
    setting_set('antar.radius_km', '5', 'antar');
    check(antar_buat($p['id'], ['items' => [['menu' => 'm1', 'qty' => 1]], 'id_alamat' => $al['id'], 'metode' => 'cod'])['ok'], 'diterima saat radius 5 km');
    check(antar_buat($p['id'], ['items' => [['menu' => 'm1', 'qty' => 1]], 'id_alamat' => $p['alamat'], 'metode' => 'cod'])['ok'], 'alamat tanpa titik peta tidak dicek radius');
    setting_set('antar.radius_km', '0', 'antar');
});

echo "\n$pass lulus, $fail gagal\n";
exit($fail ? 1 : 0);
