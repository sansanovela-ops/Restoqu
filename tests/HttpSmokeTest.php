<?php
/**
 * Uji ujung-ke-ujung lewat HTTP terhadap server yang sedang berjalan (lokal/staging, JANGAN produksi).
 * Prasyarat: aplikasi dipasang dengan `php install/install.php --demo --admin-password=PASSWORD`.
 *
 *   RQ_BASE_URL=http://127.0.0.1:8080 RQ_DEMO_PASSWORD=PASSWORD php tests/HttpSmokeTest.php
 */
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
$BASE = rtrim(getenv('RQ_BASE_URL') ?: 'http://127.0.0.1:8080', '/');
$DEMO_PW = getenv('RQ_DEMO_PASSWORD') ?: '';
if ($DEMO_PW === '') { fwrite(STDERR, "Set RQ_DEMO_PASSWORD (password admin/akun demo saat instalasi).\n"); exit(2); }

$pass = 0; $fail = 0;
function check(bool $c, string $m): void { global $pass, $fail; if ($c) { $pass++; } else { $fail++; echo "  GAGAL: $m\n"; } }
function step(string $m): void { echo "• $m\n"; }

final class Klien
{
    private string $jar;
    public int $code = 0;
    public string $body = '';
    public string $location = '';
    public function __construct(private string $base) { $this->jar = tempnam(sys_get_temp_dir(), 'rqjar'); }
    public function req(string $method, string $path, $data = null, array $headers = []): self
    {
        $ch = curl_init($this->base . '/' . ltrim($path, '/'));
        curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_HEADER => true, CURLOPT_COOKIEJAR => $this->jar, CURLOPT_COOKIEFILE => $this->jar,
            CURLOPT_CUSTOMREQUEST => $method, CURLOPT_FOLLOWLOCATION => false, CURLOPT_HTTPHEADER => $headers, CURLOPT_TIMEOUT => 20]);
        if ($data !== null) curl_setopt($ch, CURLOPT_POSTFIELDS, is_array($data) ? http_build_query($data) : $data);
        $raw = (string)curl_exec($ch);
        $this->code = (int)curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        $hs = (int)curl_getinfo($ch, CURLINFO_HEADER_SIZE);
        $head = substr($raw, 0, $hs);
        $this->body = substr($raw, $hs);
        $this->location = preg_match('/^Location:\s*(.+)$/mi', $head, $m) ? trim($m[1]) : '';
        return $this;
    }
    public function get(string $p): self { return $this->req('GET', $p); }
    public function post(string $p, array $d): self { return $this->req('POST', $p, $d); }
    public function json(string $p, array $d, ?string $csrf): self
    {
        return $this->req('POST', $p, json_encode($d), array_filter(['Content-Type: application/json', 'Accept: application/json', $csrf ? "X-CSRF-Token: $csrf" : null]));
    }
    public function csrf(): string
    {
        if (preg_match('/name="csrf_token" value="([a-f0-9]+)"/', $this->body, $m)) return $m[1];
        if (preg_match('/name="csrf-token" content="([a-f0-9]+)"/', $this->body, $m)) return $m[1];
        return '';
    }
    public function data(): array { return json_decode($this->body, true) ?: []; }
    /** GET halaman berform lalu POST dengan token CSRF dari halaman itu. */
    public function submit(string $page, array $d, ?string $to = null): self { $t = $this->get($page)->csrf(); return $this->post($to ?? $page, $d + ['csrf_token' => $t]); }
}

function login_staf(string $user, string $pw, string $newPw): Klien
{
    global $BASE;
    $k = new Klien($BASE);
    $k->submit('auth/login.php', ['username' => $user, 'password' => $pw]);
    if (str_contains($k->location, 'ganti_password')) {
        $k->submit('pages/ganti_password.php', ['lama' => $pw, 'baru' => $newPw, 'ulang' => $newPw]);
    }
    return $k;
}
function login_staf2(string $user, string $pw): Klien
{
    global $BASE;
    $k = new Klien($BASE);
    $k->submit('auth/login.php', ['username' => $user, 'password' => $pw]);
    return $k;
}

$uniq = substr((string)time(), -6);
$telA = '0857' . $uniq . '11';
$telB = '0857' . $uniq . '22';

step('Pengunjung: beranda, menu antar, checkout butuh login');
$g = new Klien($BASE);
check($g->get('index.php')->code === 200, 'index.php 200');
check($g->get('pelanggan/index.php')->code === 200 && str_contains($g->body, 'Nasi Goreng'), 'menu antar tampil tanpa login');
check($g->get('pelanggan/checkout.php')->code === 302 && str_contains($g->location, 'pelanggan/masuk.php'), 'checkout mengarah ke masuk');
check($g->get('pages/antar.php')->code === 302 && str_contains($g->location, 'auth/login.php'), 'layar staf butuh login staf');
check($g->get('api/antar.php?op=rev')->code === 401, 'API rev butuh login');
check($g->get('includes/antar.php')->code !== 200 || $g->body === '', 'file include tidak menampilkan isi');

step('Pelanggan A daftar, isi keranjang, tambah alamat, pesan COD');
$a = new Klien($BASE);
$a->submit('pelanggan/daftar.php', ['nama' => 'Uji A', 'telepon' => $telA, 'email' => '', 'password' => 'Rahasia123', 'password2' => 'Rahasia123']);
check($a->code === 302 && str_contains($a->location, 'pelanggan/index.php'), 'daftar berhasil (' . $a->code . ' ' . $a->location . ')');
$csrf = $a->get('pelanggan/index.php')->csrf();
check($a->json('api/antar.php?op=keranjang', ['menu' => 'm1', 'delta' => 2], null)->code === 419, 'keranjang tanpa CSRF ditolak');
$a->json('api/antar.php?op=keranjang', ['menu' => 'm1', 'delta' => 2], $csrf);
check($a->code === 200 && ($a->data()['qty'] ?? 0) === 2, 'keranjang: 2 item');
$a->json('api/antar.php?op=keranjang', ['menu' => 'm16', 'delta' => 1], $csrf);
check(($a->data()['qty'] ?? 0) === 3, 'keranjang: 3 item');
$a->submit('pelanggan/checkout.php', ['op' => 'alamat', 'label' => 'Rumah', 'penerima' => 'Uji A', 'telepon' => $telA, 'alamat' => 'Jl. Uji Coba No. 5, RT 03/RW 04, Bantul']);
check($a->code === 302, 'alamat disimpan');
$a->get('pelanggan/checkout.php');
preg_match('/name="id_alamat" value="(\d+)"/', $a->body, $m);
$alamatA = (int)($m[1] ?? 0);
check($alamatA > 0, 'alamat muncul di checkout');
preg_match('/name="idem" value="([a-f0-9]+)"/', $a->body, $m);
$a->post('pelanggan/checkout.php', ['op' => 'pesan', 'id_alamat' => $alamatA, 'metode' => 'cod', 'catatan' => 'Pedas', 'idem' => $m[1] ?? '', 'csrf_token' => $a->csrf()]);
check($a->code === 302 && preg_match('/pesanan\.php\?id=(\d+)/', $a->location, $mm) === 1, 'pesanan dibuat');
$orderId = (int)($mm[1] ?? 0);
check($a->get("pelanggan/pesanan.php?id=$orderId")->code === 200 && str_contains($a->body, 'Menunggu konfirmasi'), 'pelanggan melihat statusnya');
check(($a->get("api/antar.php?op=status&id=$orderId")->data()['pesanan']['status'] ?? '') === 'menunggu', 'API status pemilik');

step('Pelanggan B tidak bisa melihat atau mengubah pesanan A');
$b = new Klien($BASE);
$b->submit('pelanggan/daftar.php', ['nama' => 'Uji B', 'telepon' => $telB, 'password' => 'Rahasia123', 'password2' => 'Rahasia123']);
check($b->get("pelanggan/pesanan.php?id=$orderId")->code === 404, 'detail pesanan A → 404 untuk B');
check($b->get("api/antar.php?op=status&id=$orderId")->code === 404, 'API status pesanan A → 404 untuk B');
$b->submit('pelanggan/pesanan.php', ['id' => $orderId, 'aksi' => 'batal'], "pelanggan/pesanan.php?id=$orderId");
check(($a->get("api/antar.php?op=status&id=$orderId")->data()['pesanan']['status'] ?? '') === 'menunggu', 'B gagal membatalkan pesanan A');
check($b->get('pages/antar.php')->code === 302, 'pelanggan tidak bisa membuka layar staf');

step('Kasir menerima pesanan');
$kasir = login_staf('kasir1', $DEMO_PW, 'KasirBaru123');
check($kasir->get('pages/antar.php')->code === 200 && str_contains($kasir->body, 'Pedas'), 'kasir melihat pesanan & catatan');
$kasir->submit('pages/antar.php', ['id' => $orderId, 'aksi' => 'terima', 'f' => 'aktif']);
check(($a->get("api/antar.php?op=status&id=$orderId")->data()['pesanan']['status'] ?? '') === 'diterima', 'status diterima');

step('Dapur memasak; dapur tidak bisa menugaskan kurir');
$dapur = login_staf('dapur1', $DEMO_PW, 'DapurBaru123');
$kurirId = null;
$dapur->submit('pages/antar.php', ['id' => $orderId, 'aksi' => 'masak', 'f' => 'aktif']);
$dapur->submit('pages/antar.php', ['id' => $orderId, 'aksi' => 'siap', 'f' => 'aktif']);
check(($a->get("api/antar.php?op=status&id=$orderId")->data()['pesanan']['status'] ?? '') === 'siap', 'status siap');
$kasir->get('pages/antar.php');
preg_match('/<option value="(U[0-9a-z]+)"[^>]*>Kurir Demo/', $kasir->body, $km);
$kurirId = $km[1] ?? '';
check($kurirId !== '', 'kurir demo ada di pilihan kasir');
$dapur->submit('pages/antar.php', ['id' => $orderId, 'aksi' => 'tugaskan', 'id_kurir' => $kurirId, 'f' => 'aktif']);
check(($a->get("api/antar.php?op=status&id=$orderId")->data()['pesanan']['kurir'] ?? null) === null, 'dapur gagal menugaskan kurir');

step('Kasir menugaskan kurir; kurir mengantar');
$kasir->submit('pages/antar.php', ['id' => $orderId, 'aksi' => 'tugaskan', 'id_kurir' => $kurirId, 'f' => 'aktif']);
check(($a->get("api/antar.php?op=status&id=$orderId")->data()['pesanan']['kurir'] ?? '') === 'Kurir Demo', 'kurir ditugaskan');
$kurir = login_staf('kurir1', $DEMO_PW, 'KurirBaru123');
check($kurir->get('index.php')->code === 302 && str_contains($kurir->location, 'pages/kurir.php'), 'kurir diarahkan ke layar tugas');
check($kurir->get('pages/antar.php')->code === 302, 'kurir tidak bisa membuka layar restoran');
$st = $kurir->get('api/state.php')->data();
check(($st['staff'] ?? null) === false, 'kurir tidak menerima data pribadi dine-in');
check($kurir->get('pages/kurir.php')->code === 200 && str_contains($kurir->body, 'Uji A') && str_contains($kurir->body, 'TAGIH TUNAI'), 'kurir melihat tugas & tagihan tunai');
$kurir->submit('pages/kurir.php', ['id' => $orderId, 'aksi' => 'ambil']);
$kurir->submit('pages/kurir.php', ['id' => $orderId, 'aksi' => 'berangkat']);
$ck = $kurir->get('pages/kurir.php')->csrf();
check($kurir->json('api/antar.php?op=lokasi', ['id' => $orderId, 'lat' => -7.95, 'lng' => 110.33, 'akurasi' => 10], $ck)->code === 200, 'kurir kirim GPS');
check(($a->get("api/antar.php?op=status&id=$orderId")->data()['pesanan']['lokasi_kurir']['lat'] ?? null) == -7.95, 'pelanggan melihat lokasi kurir');
$kc = $kasir->get('pages/ganti_password.php')->csrf(); $kasir->json('api/antar.php?op=lokasi', ['id' => $orderId, 'lat' => 1, 'lng' => 1], $kc); check($kasir->code === 403, 'kasir tidak bisa kirim lokasi kurir (kode ' . $kasir->code . ' ' . $kasir->body . ')');
$lk = $a->get("api/antar.php?op=lacak&id=$orderId")->data();
check(($lk['aktif'] ?? false) === true && ($lk['terakhir']['lat'] ?? null) == -7.95 && count($lk['titik'] ?? []) === 1, 'live tracking pelanggan: posisi & jejak kurir');
check($b->get("api/antar.php?op=lacak&id=$orderId")->code === 404, 'pelanggan lain tidak bisa melacak');
check(count($kasir->get('api/antar.php?op=lacak_semua')->data()['pengantaran'] ?? []) >= 1, 'kasir melihat semua pengantaran aktif');
check($a->get('api/antar.php?op=lacak_semua')->code === 403, 'pelanggan tidak bisa melihat semua kurir');
check($kurir->get('api/antar.php?op=lacak_semua')->code === 403, 'kurir tidak bisa melihat kurir lain');
check($kasir->get('pages/lacak.php')->code === 200 && str_contains($kasir->body, 'assets/peta.js'), 'halaman live tracking staf (peta lokal)');
check(!str_contains($a->get("pelanggan/pesanan.php?id=$orderId")->body, 'google.com/maps') && str_contains($a->body, 'id="peta"'), 'halaman pelanggan memakai peta sendiri, bukan Google Maps');
check(!str_contains($kurir->get('pages/kurir.php')->body, 'google.com/maps') && str_contains($kurir->body, 'assets/peta.js'), 'layar kurir memakai peta sendiri');
$kurir->submit('pages/kurir.php', ['id' => $orderId, 'aksi' => 'terkirim']);
check(($a->get("api/antar.php?op=status&id=$orderId")->data()['pesanan']['status'] ?? '') === 'diantar', 'terkirim tanpa centang uang tunai ditolak');
$kurir->submit('pages/kurir.php', ['id' => $orderId, 'aksi' => 'terkirim', 'uang_diterima' => '1']);
$s = $a->get("api/antar.php?op=status&id=$orderId")->data()['pesanan'] ?? [];
check(($s['status'] ?? '') === 'terkirim' && ($s['status_bayar'] ?? '') === 'lunas', 'terkirim & lunas');

step('Pelanggan mengonfirmasi, admin melihat laporan');
$a->submit("pelanggan/pesanan.php?id=$orderId", ['id' => $orderId, 'aksi' => 'selesai'], 'pelanggan/pesanan.php');
check(($a->get("api/antar.php?op=status&id=$orderId")->data()['pesanan']['status'] ?? '') === 'selesai', 'pesanan selesai');
$admin = login_staf2('admin', getenv('RQ_ADMIN_PASSWORD') ?: $DEMO_PW);
if (str_contains($admin->location, 'ganti_password')) {
    $admin->submit('pages/ganti_password.php', ['lama' => $DEMO_PW, 'baru' => 'AdminBaru123', 'ulang' => 'AdminBaru123']);
}
check($admin->get('pages/laporan.php')->code === 200 && str_contains($admin->body, 'Pesan Antar'), 'laporan memuat pesan antar');
check($admin->get('pages/pelanggan.php')->code === 200 && str_contains($admin->body, 'Uji A'), 'admin melihat data pelanggan');
check($admin->get('pages/pembaruan.php')->code === 200 && str_contains($admin->body, 'sudah terbaru'), 'skema terbaru');
check($kasir->get('pages/pelanggan.php')->code === 302, 'kasir tidak bisa membuka data pelanggan');
check($dapur->get('pages/pengaturan_antar.php')->code === 302, 'dapur tidak bisa membuka pengaturan antar');

step('Printer & zona meja');
check($kasir->get('pages/printer.php')->code === 200 && str_contains($kasir->body, 'assets/printer.js'), 'kasir membuka pengaturan printer');
check($kurir->get('pages/printer.php')->code === 302, 'kurir tidak membuka pengaturan printer');
$admin->submit('pages/printer.php', ['footer' => 'Sampai jumpa']);
check(str_contains($admin->get('index.php')->body, 'Sampai jumpa'), 'catatan kaki struk diteruskan ke layar kasir');
$kasir->submit('pages/printer.php', ['footer' => 'DIRETAS']);
check(!str_contains($admin->get('index.php')->body, 'DIRETAS'), 'kasir tidak bisa mengubah catatan kaki struk');

step('Branding');
$brand = ['nama' => 'Resto Uji Branding', 'tagline' => 'Slogan uji', 'alamat' => 'Jl. Uji No. 1', 'telepon' => '0274-123', 'whatsapp' => '081234567890',
    'email' => 'halo@uji.id', 'instagram' => '@resto.uji', 'website' => '', 'jam_buka' => '10.00 - 22.00', 'warna' => 'biru'];
check($kasir->get('pages/branding.php')->code === 302, 'kasir tidak bisa membuka branding');
$admin->submit('pages/branding.php', ['email' => 'bukan-email'] + $brand);
check($admin->code === 200 && str_contains($admin->body, 'Format email tidak valid'), 'email branding divalidasi');
$admin->submit('pages/branding.php', $brand);
check($admin->code === 302, 'branding disimpan');
check(str_contains($admin->get('index.php')->body, 'Jl. Uji No. 1') && str_contains($admin->body, 'Resto Uji Branding'), 'nama & alamat branding dipakai kop struk/layar kasir');
$pg = $g->get('pelanggan/index.php')->body;
check(str_contains($pg, 'Resto Uji Branding') && str_contains($pg, 'Slogan uji') && str_contains($pg, 'wa.me/6281234567890') && str_contains($pg, 'instagram.com/resto.uji'), 'branding tampil di halaman pelanggan');
check(str_contains($pg, '--b-500:59 130 246'), 'warna tema biru diterapkan');
$admin->submit('pages/branding.php', ['nama' => 'RESTOQU', 'warna' => 'oranye'] + array_fill_keys(['tagline', 'alamat', 'telepon', 'whatsapp', 'email', 'instagram', 'website', 'jam_buka'], ''));

preg_match('/"csrf":"([a-f0-9]+)"/', $admin->get('index.php')->body, $cm);
$admin->req('POST', 'api/dispatch.php', json_encode(['action' => ['type' => 'ZONE_UPSERT', 'name' => 'Rooftop Uji', 'icon' => '🌇']]), ['Content-Type: application/json', 'X-CSRF-Token: ' . ($cm[1] ?? '')]);
check(($admin->data()['ok'] ?? false) === true, 'admin menambah zona lewat API (' . $admin->code . ')');
check(in_array('Rooftop Uji', array_column($g->get('api/state.php')->data()['state']['zones'] ?? [], 'name'), true), 'zona baru tampil untuk tamu (self order)');
preg_match('/"csrf":"([a-f0-9]+)"/', $kasir->get('index.php')->body, $cm2);
$kasir->req('POST', 'api/dispatch.php', json_encode(['action' => ['type' => 'ZONE_DELETE', 'name' => 'Rooftop Uji']]), ['Content-Type: application/json', 'X-CSRF-Token: ' . ($cm2[1] ?? '')]);
check(($kasir->data()['ok'] ?? true) === false, 'kasir tidak bisa menghapus zona');

step('Keluar');
$a->get('pelanggan/keluar.php');
check($a->get('pelanggan/pesanan.php')->code === 302, 'setelah keluar, pesanan butuh login lagi');

echo "\n$pass lulus, $fail gagal\n";
exit($fail ? 1 : 0);
