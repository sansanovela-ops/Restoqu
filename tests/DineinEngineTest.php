<?php
/** Uji logika inti Dine-In (tanpa database). Jalankan: php tests/DineinEngineTest.php */
if (PHP_SAPI !== "cli") { http_response_code(404); exit; }
require_once dirname(__DIR__) . '/includes/dine_core.php';

$T0 = gmmktime(5, 0, 0, 11, 27, 2026) * 1000; // 12:00 WIB
$pass = 0;
$fail = 0;
function check(bool $cond, string $msg): void
{
    global $pass, $fail;
    if ($cond) { $pass++; } else { $fail++; echo "  GAGAL: $msg\n"; }
}
function eq($a, $b, string $msg): void
{
    check($a === $b, $msg . ' (dapat ' . json_encode($a, JSON_UNESCAPED_UNICODE) . ', seharusnya ' . json_encode($b, JSON_UNESCAPED_UNICODE) . ')');
}
function ok(array $s, array $a): array
{
    global $T0;
    $r = dn_apply($s, $a + ['ts' => $T0]);
    check($r['ok'], $a['type'] . ': ' . ($r['error'] ?? ''));
    return $r['ok'] ? $r['state'] : $s;
}
function bad(array $s, array $a, ?string $re = null): array
{
    global $T0;
    $r = dn_apply($s, $a + ['ts' => $T0]);
    check(!$r['ok'], $a['type'] . ' seharusnya ditolak');
    if ($re && !$r['ok']) check((bool)preg_match($re, $r['error']), "pesan '{$r['error']}' tidak cocok $re");
    return $r;
}
function tinfo(array $s, string $id): string { return dn_table_status($s, dn_find_table($s, $id)); }
function create(array $s, string $id, array $extra = []): array
{
    return ok($s, $extra + ['type' => 'ORDER_CREATE', 'id' => $id, 'orderType' => 'dine', 'tableId' => 'T3', 'items' => [['menuId' => 'm1', 'qty' => 2], ['menuId' => 'm16', 'qty' => 1]]]);
}
function test(string $name, callable $fn): void
{
    echo "• $name\n";
    try { $fn(); } catch (Throwable $e) { global $fail; $fail++; echo "  ERROR: " . $e->getMessage() . "\n"; }
}

test('harga dihitung server dari menu, bukan dari klien', function () {
    $s = create(dn_empty_state(), 'a', ['items' => [['menuId' => 'm1', 'qty' => 2, 'price' => 1]]]);
    eq($s['orders'][0]['items'][0]['price'], 28000, 'harga item');
    eq($s['orders'][0]['subtotal'], 56000, 'subtotal');
});

test('alur lengkap meja: kosong → order → bayar → proses → siap → tersaji → kotor → kosong', function () {
    $s = dn_empty_state();
    eq(tinfo($s, 'T3'), 'free', 'awal');
    $s = create($s, 'a'); eq(tinfo($s, 'T3'), 'ordered', 'ordered');
    $s = ok($s, ['type' => 'ORDER_PAY', 'id' => 'p', 'ids' => ['a'], 'method' => 'qris']); eq(tinfo($s, 'T3'), 'paid', 'paid');
    foreach (['cooking', 'ready', 'served'] as $to) { $s = ok($s, ['type' => 'ORDER_STATUS', 'id' => 'a', 'to' => $to]); eq(tinfo($s, 'T3'), $to, $to); }
    $s = ok($s, ['type' => 'ORDER_STATUS', 'id' => 'a', 'to' => 'done']); eq(tinfo($s, 'T3'), 'dirty', 'dirty');
    $s = ok($s, ['type' => 'TABLE_CLEAN', 'tableId' => 'T3']); eq(tinfo($s, 'T3'), 'free', 'free lagi');
});

test('mode bayar di depan: dapur tidak boleh masak sebelum lunas', function () {
    $s = create(dn_empty_state(), 'a');
    bad($s, ['type' => 'ORDER_STATUS', 'id' => 'a', 'to' => 'cooking'], '/belum dibayar/i');
    $s = ok($s, ['type' => 'SETTINGS_SET', 'patch' => ['payFirst' => false]]);
    $s = ok($s, ['type' => 'ORDER_STATUS', 'id' => 'a', 'to' => 'cooking']);
    eq($s['orders'][0]['status'], 'cooking', 'status');
});

test('tamu tidak boleh pergi sebelum membayar', function () {
    $s = ok(dn_empty_state(), ['type' => 'SETTINGS_SET', 'patch' => ['payFirst' => false]]);
    $s = create($s, 'a');
    foreach (['cooking', 'ready', 'served'] as $to) $s = ok($s, ['type' => 'ORDER_STATUS', 'id' => 'a', 'to' => $to]);
    bad($s, ['type' => 'ORDER_STATUS', 'id' => 'a', 'to' => 'done'], '/belum dibayar/i');
    $s = ok($s, ['type' => 'ORDER_PAY', 'ids' => ['a'], 'method' => 'cash', 'received' => 500000]);
    $s = ok($s, ['type' => 'ORDER_STATUS', 'id' => 'a', 'to' => 'done']);
    eq(tinfo($s, 'T3'), 'dirty', 'meja kotor');
});

test('status tidak bisa melompat atau mundur sembarangan', function () {
    $s = create(dn_empty_state(), 'a');
    $s = ok($s, ['type' => 'ORDER_PAY', 'ids' => ['a'], 'method' => 'qris']);
    bad($s, ['type' => 'ORDER_STATUS', 'id' => 'a', 'to' => 'ready']);
    bad($s, ['type' => 'ORDER_STATUS', 'id' => 'a', 'to' => 'served']);
    $s = ok($s, ['type' => 'ORDER_STATUS', 'id' => 'a', 'to' => 'cooking']);
    $s = ok($s, ['type' => 'ORDER_REWIND', 'id' => 'a']);
    eq($s['orders'][0]['status'], 'ordered', 'kembali ke ordered');
    bad($s, ['type' => 'ORDER_REWIND', 'id' => 'a']);
});

test('menu habis, jumlah tidak valid, meja kotor ditolak', function () {
    $s = ok(dn_empty_state(), ['type' => 'MENU_AVAIL', 'id' => 'm1', 'avail' => false]);
    $o = ['type' => 'ORDER_CREATE', 'id' => 'x', 'orderType' => 'dine', 'tableId' => 'T3'];
    bad($s, $o + ['items' => [['menuId' => 'm1', 'qty' => 1]]], '/habis/');
    bad($s, $o + ['items' => [['menuId' => 'm2', 'qty' => 0]]], '/Jumlah/');
    bad($s, $o + ['items' => [['menuId' => 'm2', 'qty' => 1.5]]]);
    bad($s, ['tableId' => 'T99'] + $o + ['items' => [['menuId' => 'm2', 'qty' => 1]]], '/Meja/');
    bad($s, $o + ['items' => []], '/kosong/');
    $s['tables'][2]['dirty'] = true;
    bad($s, $o + ['items' => [['menuId' => 'm2', 'qty' => 1]]], '/dibersihkan/');
});

test('idempoten: kirim ulang pesanan/pembayaran dengan id sama tidak menggandakan', function () use ($T0) {
    $s = create(dn_empty_state(), 'a');
    $again = dn_apply($s, ['type' => 'ORDER_CREATE', 'ts' => $T0, 'id' => 'a', 'orderType' => 'dine', 'tableId' => 'T3', 'items' => [['menuId' => 'm1', 'qty' => 1]]]);
    check($again['ok'] && !empty($again['noop']), 'noop');
    eq(count($again['state']['orders']), 1, 'jumlah pesanan');
    $s = ok($s, ['type' => 'ORDER_PAY', 'id' => 'p1', 'ids' => ['a'], 'method' => 'qris', 'ref' => 'GW-1']);
    $dup = dn_apply($s, ['type' => 'ORDER_PAY', 'ts' => $T0, 'id' => 'p2', 'ids' => ['a'], 'method' => 'qris', 'ref' => 'GW-1']);
    check($dup['ok'] && !empty($dup['noop']), 'bayar noop');
    eq(count($dup['state']['payments']), 1, 'jumlah pembayaran');
    bad($s, ['type' => 'ORDER_PAY', 'id' => 'p3', 'ids' => ['a'], 'method' => 'qris', 'ref' => 'GW-2'], '/sudah dibayar/');
});

test('hitung tagihan: diskon, service 5%, PB1 10% dari (net+service), pembulatan 100', function () {
    $s = create(dn_empty_state(), 'a');
    $o = $s['orders'][0];
    eq($o['subtotal'], 63000, 'subtotal');
    $b = dn_bill_orders([$o], null, 100);
    eq([$b['service'], $b['tax'], $b['total'], $b['rounding']], [3150, 6615, 72800, 35], 'tagihan');
    $d = dn_bill_orders([$o], ['type' => 'pct', 'value' => 10], 0);
    eq($d['discount'], 6300, 'diskon');
    eq($d['total'], 56700 + 2835 + 5954, 'total setelah diskon');
    eq(dn_bill_orders([$o], ['type' => 'amt', 'value' => 999999], 0)['total'], 0, 'diskon penuh');
});

test('bayar tunai: uang kurang ditolak, kembalian benar', function () {
    $s = create(dn_empty_state(), 'a');
    bad($s, ['type' => 'ORDER_PAY', 'ids' => ['a'], 'method' => 'cash', 'received' => 50000], '/kurang/');
    $s = ok($s, ['type' => 'ORDER_PAY', 'ids' => ['a'], 'method' => 'cash', 'received' => 100000]);
    eq($s['payments'][0]['total'], 72800, 'total');
    eq($s['payments'][0]['change'], 27200, 'kembalian');
});

test('verifikasi nominal: expectedTotal tidak cocok ditolak (untuk webhook)', function () {
    $s = create(dn_empty_state(), 'a');
    bad($s, ['type' => 'ORDER_PAY', 'ids' => ['a'], 'method' => 'qris', 'expectedTotal' => 1000], '/tidak sesuai/');
    ok($s, ['type' => 'ORDER_PAY', 'ids' => ['a'], 'method' => 'qris', 'expectedTotal' => 72800]);
});

test('gabung bayar satu meja; beda meja ditolak', function () {
    $s = create(dn_empty_state(), 'a');
    $s = create($s, 'b', ['items' => [['menuId' => 'm5', 'qty' => 1]]]);
    $s = create($s, 'c', ['tableId' => 'T4']);
    bad($s, ['type' => 'ORDER_PAY', 'ids' => ['a', 'c'], 'method' => 'qris'], '/meja yang sama/');
    $s = ok($s, ['type' => 'ORDER_PAY', 'ids' => ['a', 'b'], 'method' => 'qris']);
    check($s['orders'][0]['paid'] && $s['orders'][1]['paid'], 'keduanya lunas');
});

test('status meja = tahap paling awal', function () {
    $s = create(dn_empty_state(), 'a');
    $s = ok($s, ['type' => 'ORDER_PAY', 'ids' => ['a'], 'method' => 'qris']);
    foreach (['cooking', 'ready', 'served'] as $to) $s = ok($s, ['type' => 'ORDER_STATUS', 'id' => 'a', 'to' => $to]);
    $s = create($s, 'b', ['items' => [['menuId' => 'm5', 'qty' => 1]]]);
    eq(tinfo($s, 'T3'), 'ordered', 'masih ordered');
    $s = ok($s, ['type' => 'ORDER_PAY', 'ids' => ['b'], 'method' => 'qris']);
    $s = ok($s, ['type' => 'ORDER_STATUS', 'id' => 'b', 'to' => 'cooking']);
    $s = ok($s, ['type' => 'ORDER_STATUS', 'id' => 'b', 'to' => 'ready']);
    eq(tinfo($s, 'T3'), 'ready', 'ready');
    $s = ok($s, ['type' => 'ORDER_STATUS', 'id' => 'a', 'to' => 'done']);
    eq(dn_find_table($s, 'T3')['dirty'], false, 'tidak kotor selama pesanan lain aktif');
});

test('take-away: nomor T-, panggilan saat siap, serah-terima, wajib lunas', function () {
    $s = ok(dn_empty_state(), ['type' => 'ORDER_CREATE', 'id' => 't', 'orderType' => 'take', 'items' => [['menuId' => 'm3', 'qty' => 1]], 'customer' => 'Bu Sari']);
    eq($s['orders'][0]['no'], 'T-001', 'nomor');
    $s = ok($s, ['type' => 'ORDER_PAY', 'ids' => ['t'], 'method' => 'qris']);
    $s = ok($s, ['type' => 'ORDER_STATUS', 'id' => 't', 'to' => 'cooking']);
    $s = ok($s, ['type' => 'ORDER_STATUS', 'id' => 't', 'to' => 'ready']);
    eq(count($s['calls']), 1, 'panggilan');
    check((bool)preg_match('/T-001 atas nama Bu Sari sudah siap/', $s['calls'][0]['text']), 'teks panggilan');
    eq($s['calls'][0]['spoken'], 'Pesanan nomor T 0 0 1 atas nama Bu Sari sudah siap, silakan diambil', 'teks ucapan');
    $s = ok($s, ['type' => 'ORDER_STATUS', 'id' => 't', 'to' => 'served']);
    eq($s['orders'][0]['status'], 'done', 'selesai');
    $s2 = ok(dn_empty_state(), ['type' => 'SETTINGS_SET', 'patch' => ['payFirst' => false]]);
    $s2 = ok($s2, ['type' => 'ORDER_CREATE', 'id' => 't', 'orderType' => 'take', 'items' => [['menuId' => 'm3', 'qty' => 1]]]);
    foreach (['cooking', 'ready'] as $to) $s2 = ok($s2, ['type' => 'ORDER_STATUS', 'id' => 't', 'to' => $to]);
    bad($s2, ['type' => 'ORDER_STATUS', 'id' => 't', 'to' => 'served'], '/Bayar dulu/');
});

test('antrian tamu: nomor W-, panggil, dudukkan menahan meja', function () {
    $s = ok(dn_empty_state(), ['type' => 'GUEST_ADD', 'id' => 'g1', 'name' => 'Pak Hendra', 'pax' => 4]);
    $s = ok($s, ['type' => 'GUEST_ADD', 'id' => 'g2', 'name' => '', 'pax' => 2]);
    eq(array_column($s['guests'], 'no'), ['W-001', 'W-002'], 'nomor antrian');
    eq($s['guests'][1]['name'], 'Tamu', 'nama default');
    bad($s, ['type' => 'GUEST_ADD', 'id' => 'g3', 'name' => 'x', 'pax' => 0]);
    $s = ok($s, ['type' => 'GUEST_CALL', 'id' => 'g1', 'tableId' => 'T4']);
    check((bool)preg_match('/W-001.*Pak Hendra.*4 orang.*meja 4/', $s['calls'][0]['text']), 'teks panggilan tamu');
    $s = ok($s, ['type' => 'GUEST_SEAT', 'id' => 'g1', 'tableId' => 'T4']);
    eq(tinfo($s, 'T4'), 'seated', 'meja ditahan');
    bad($s, ['type' => 'GUEST_SEAT', 'id' => 'g2', 'tableId' => 'T4'], '/tidak kosong/');
    $s = ok($s, ['type' => 'ORDER_CREATE', 'id' => 'a', 'orderType' => 'dine', 'tableId' => 'T4', 'items' => [['menuId' => 'm1', 'qty' => 1]]]);
    eq(dn_find_table($s, 'T4')['hold'], null, 'tahan dilepas');
    eq($s['orders'][0]['pax'], 4, 'pax terbawa');
    $s = ok($s, ['type' => 'GUEST_SEAT', 'id' => 'g2', 'tableId' => 'T5']);
    $s = ok($s, ['type' => 'TABLE_RELEASE', 'tableId' => 'T5']);
    eq(tinfo($s, 'T5'), 'free', 'meja bebas');
    eq($s['guests'][1]['status'], 'cancelled', 'tamu batal');
});

test('penomoran harian ulang dari 001 saat ganti hari', function () use ($T0) {
    $s = dn_empty_state();
    foreach (['a', 'b'] as $id) $s = ok($s, ['type' => 'ORDER_CREATE', 'id' => $id, 'orderType' => 'take', 'items' => [['menuId' => 'm5', 'qty' => 1]]]);
    eq(array_column($s['orders'], 'no'), ['T-001', 'T-002'], 'hari 1');
    $s = ok($s, ['type' => 'ORDER_CREATE', 'id' => 'c', 'orderType' => 'take', 'items' => [['menuId' => 'm5', 'qty' => 1]], 'ts' => $T0 + 86400000]);
    eq($s['orders'][2]['no'], 'T-001', 'hari 2');
});

test('batal: hanya sebelum tersaji; pesanan lunas ditandai perlu refund', function () {
    $s = create(dn_empty_state(), 'a');
    $s = ok($s, ['type' => 'ORDER_PAY', 'ids' => ['a'], 'method' => 'qris']);
    $s = ok($s, ['type' => 'ORDER_CANCEL', 'id' => 'a', 'reason' => 'Salah pesan']);
    eq($s['orders'][0]['status'], 'cancelled', 'status');
    eq($s['orders'][0]['cancel']['refundDue'], true, 'refund');
    eq(tinfo($s, 'T3'), 'free', 'meja bebas');
    $s2 = ok(create(dn_empty_state(), 'a'), ['type' => 'ORDER_PAY', 'ids' => ['a'], 'method' => 'qris']);
    foreach (['cooking', 'ready', 'served'] as $to) $s2 = ok($s2, ['type' => 'ORDER_STATUS', 'id' => 'a', 'to' => $to]);
    bad($s2, ['type' => 'ORDER_CANCEL', 'id' => 'a']);
});

test('admin: meja, menu, pengaturan tervalidasi', function () {
    $s = dn_empty_state();
    bad($s, ['type' => 'TABLE_UPSERT', 'table' => ['no' => '3', 'shape' => 'round', 'seats' => 2]], '/sudah dipakai/');
    $s = ok($s, ['type' => 'TABLE_UPSERT', 'table' => ['no' => '13', 'zone' => 'VIP', 'shape' => 'long', 'seats' => 8, 'x' => 99, 'z' => -99]]);
    $t = end($s['tables']);
    eq([$t['x'], $t['z']], [11, -7], 'dijepit ke ruangan');
    $s = create($s, 'a');
    bad($s, ['type' => 'TABLE_DELETE', 'id' => 'T3'], '/dipakai/');
    $s = ok($s, ['type' => 'TABLE_DELETE', 'id' => $t['id']]);
    bad($s, ['type' => 'MENU_UPSERT', 'item' => ['name' => '', 'price' => 1000]]);
    bad($s, ['type' => 'MENU_UPSERT', 'item' => ['name' => 'X', 'price' => -5]]);
    $s = ok($s, ['type' => 'MENU_UPSERT', 'item' => ['name' => 'Bakso', 'cat' => 'Baru', 'price' => 15000]]);
    check(in_array('Baru', $s['cats'], true), 'kategori baru');
    bad($s, ['type' => 'SETTINGS_SET', 'patch' => ['tax' => 500]]);
    bad($s, ['type' => 'SETTINGS_SET', 'patch' => ['rounding' => 77]]);
    check(!dn_apply($s, ['type' => 'NGAWUR'])['ok'], 'aksi tak dikenal');
});

test('data demo valid dan mencakup semua status meja', function () use ($T0) {
    $s = dn_demo_state($T0);
    $seen = array_unique(array_map(fn($t) => dn_table_status($s, $t), $s['tables']));
    foreach (['free', 'seated', 'ordered', 'paid', 'cooking', 'ready', 'served', 'dirty'] as $st) check(in_array($st, $seen, true), "demo tidak punya status $st");
    eq(count(array_filter($s['guests'], fn($g) => in_array($g['status'], ['waiting', 'called'], true))), 3, 'antrian aktif');
    check($s['rev'] > 20, 'rev');
});

test('RESET kosong/demo menandai wipe; array list tetap list (bukan objek JSON)', function () use ($T0) {
    $r = dn_apply(dn_demo_state($T0), ['type' => 'RESET', 'mode' => 'empty', 'ts' => $T0]);
    check($r['ok'] && $r['wipe'], 'wipe');
    eq(count($r['state']['orders']), 0, 'kosong');
    $s = create(dn_empty_state(), 'a');
    $s = ok($s, ['type' => 'MENU_DELETE', 'id' => 'm2']);
    check(str_starts_with(json_encode($s['menu']), '['), 'menu tetap array JSON');
    check(str_starts_with(json_encode($s['orders'][0]['items']), '['), 'item tetap array JSON');
});


test('zona meja: tambah, ganti nama (meja ikut), urutkan, hapus, validasi', function () {
    $s = dn_empty_state();
    eq(array_column($s['zones'], 'name'), ['Indoor', 'Outdoor', 'Teras', 'Halaman Depan', 'VIP'], 'zona bawaan');
    $s = ok($s, ['type' => 'ZONE_UPSERT', 'name' => 'Rooftop', 'icon' => '🌇']);
    bad($s, ['type' => 'ZONE_UPSERT', 'name' => 'rooftop'], '/sudah ada/');
    bad($s, ['type' => 'ZONE_UPSERT', 'name' => '  '], '/wajib/');
    $s = ok($s, ['type' => 'TABLE_UPSERT', 'table' => ['id' => 'TR1', 'no' => 'R1', 'zone' => 'rooftop', 'shape' => 'round', 'seats' => 2]]);
    eq(end($s['tables'])['zone'], 'Rooftop', 'penulisan zona mengikuti daftar resmi');
    $s = ok($s, ['type' => 'ZONE_UPSERT', 'old' => 'Rooftop', 'name' => 'Lantai Atas', 'icon' => '🌇']);
    eq(end($s['tables'])['zone'], 'Lantai Atas', 'ganti nama zona memindahkan mejanya');
    bad($s, ['type' => 'ZONE_UPSERT', 'old' => 'Lantai Atas', 'name' => 'Indoor'], '/sudah ada/');
    bad($s, ['type' => 'ZONE_DELETE', 'name' => 'Lantai Atas'], '/masih dipakai 1 meja/');
    bad($s, ['type' => 'ZONE_DELETE', 'name' => 'Tidak Ada'], '/tidak ditemukan/');
    $s = ok($s, ['type' => 'ZONE_DELETE', 'name' => 'VIP']);
    check(!in_array('VIP', array_column($s['zones'], 'name'), true), 'zona VIP terhapus');
    $s = ok($s, ['type' => 'ZONE_MOVE', 'name' => 'Halaman Depan', 'dir' => -1]);
    eq(array_column($s['zones'], 'name')[2], 'Halaman Depan', 'zona naik satu posisi');
    check(dn_apply($s, ['type' => 'ZONE_MOVE', 'name' => 'Indoor', 'dir' => -1])['noop'] ?? false, 'zona teratas tidak bisa naik (noop)');
    $s = ok($s, ['type' => 'TABLE_UPSERT', 'table' => ['no' => 'B1', 'zone' => 'Taman Belakang', 'shape' => 'round', 'seats' => 4]]);
    check(in_array('Taman Belakang', array_column($s['zones'], 'name'), true), 'zona baru dari form meja otomatis terdaftar');
    $z = dn_normalize_zones([], [['zone' => 'Lesehan']]);
    check(in_array('Lesehan', array_column($z, 'name'), true), 'data lama: zona dari meja dipertahankan');
});

echo "\n$pass lulus, $fail gagal\n";
exit($fail ? 1 : 0);
