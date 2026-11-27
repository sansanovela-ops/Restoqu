<?php
/**
 * RESTOQU Dine-In — inti logika (port PHP dari src/shared/core.js).
 * Semua perubahan data lewat dn_apply($state, $action): aturan SOP terpusat, murni (tanpa database), dan bisa diuji.
 * State berbentuk array yang persis sama dengan JSON yang dibaca aplikasi di browser.
 */

const DN_STAGE_RANK = ['ordered', 'paid', 'cooking', 'ready', 'served'];
const DN_PAY_METHODS = ['cash' => 'Tunai', 'qris' => 'QRIS', 'card' => 'Kartu Debit/Kredit', 'ewallet' => 'E-Wallet'];
const DN_PUBLIC_ACTIONS = ['ORDER_CREATE', 'GUEST_ADD'];
const DN_NEXT = ['ordered' => 'cooking', 'cooking' => 'ready', 'ready' => 'served', 'served' => 'done'];
const DN_PREV = ['cooking' => 'ordered', 'ready' => 'cooking', 'served' => 'ready'];

function dn_default_settings(): array
{
    return [
        'name' => 'RESTOQU',
        'tax' => 10,          // PB1 restoran (%)
        'service' => 5,       // service charge (%)
        'rounding' => 100,    // pembulatan total (Rp), 0 = tanpa pembulatan
        'payFirst' => true,   // true: bayar di depan, dapur baru masak setelah lunas
        'targetMin' => 15,    // target waktu saji (menit)
        'demoQris' => true,   // tombol simulasi QRIS di layar pelanggan (matikan di produksi)
        'baseUrl' => '',      // alamat dasar untuk QR meja
        'tzOffsetMin' => 420, // WIB
    ];
}

function dn_now_ms(): int
{
    return (int)floor(microtime(true) * 1000);
}

function dn_uid(string $p = 'x'): string
{
    return $p . base_convert((string)dn_now_ms(), 10, 36) . substr(base_convert(bin2hex(random_bytes(4)), 16, 36), 0, 5);
}

function dn_pad3($n): string
{
    return str_pad((string)$n, 3, '0', STR_PAD_LEFT);
}

function dn_clean($x, int $max): string
{
    $s = preg_replace('/[\x00-\x1f]/u', ' ', (string)($x ?? '')) ?? '';
    return mb_substr(trim($s), 0, $max);
}

function dn_is_int($n): bool
{
    return is_int($n) || (is_float($n) && is_finite($n) && floor($n) == $n);
}

/** Pembulatan ala JavaScript Math.round. */
function dn_round($x): int
{
    return (int)floor($x + 0.5);
}

function dn_day_key(int $ts, int $tz = 420): string
{
    return gmdate('Y-m-d', intdiv($ts + $tz * 60000, 1000));
}

function dn_spell_no(string $no): string
{
    $chars = preg_split('//u', str_replace('-', ' ', $no), -1, PREG_SPLIT_NO_EMPTY);
    return trim(preg_replace('/\s+/', ' ', implode(' ', $chars)));
}

// ───────────── Tagihan ─────────────
function dn_discount_value(int $subtotal, $d): int
{
    if (!is_array($d) || empty($d['value'])) {
        return 0;
    }
    $v = (float)$d['value'];
    if (!($v > 0)) {
        return 0;
    }
    if (($d['type'] ?? '') === 'pct') {
        return min($subtotal, dn_round($subtotal * min($v, 100) / 100));
    }
    return min($subtotal, dn_round($v));
}

/** Hitung tagihan satu/beberapa pesanan (satu meja). Diskon dibagi proporsional. */
function dn_bill_orders(array $orders, $discount, int $rounding = 0): array
{
    $subtotal = array_sum(array_map(fn($o) => $o['subtotal'], $orders));
    $dTotal = dn_discount_value($subtotal, $discount);
    $allocated = 0;
    $service = 0;
    $tax = 0;
    $last = count($orders) - 1;
    foreach (array_values($orders) as $i => $o) {
        $share = $i === $last ? $dTotal - $allocated : dn_round(($dTotal * $o['subtotal']) / ($subtotal ?: 1));
        $allocated += $share;
        $net = $o['subtotal'] - $share;
        $sv = dn_round(($net * $o['rates']['service']) / 100);
        $tx = dn_round((($net + $sv) * $o['rates']['tax']) / 100);
        $service += $sv;
        $tax += $tx;
    }
    $raw = $subtotal - $dTotal + $service + $tax;
    $total = $rounding > 0 ? dn_round($raw / $rounding) * $rounding : $raw;
    return ['subtotal' => $subtotal, 'discount' => $dTotal, 'service' => $service, 'tax' => $tax, 'rounding' => $total - $raw, 'total' => $total];
}

// ───────────── Selektor ─────────────
function dn_is_active(array $o): bool
{
    return $o['status'] !== 'done' && $o['status'] !== 'cancelled';
}

function dn_stage_of(array $o): string
{
    if ($o['status'] === 'ordered') {
        return $o['paid'] ? 'paid' : 'ordered';
    }
    return $o['status'];
}

function dn_find_table(array $s, $id): ?array
{
    foreach ($s['tables'] as $t) {
        if ($t['id'] === $id) {
            return $t;
        }
    }
    return null;
}

/** Status satu meja berdasarkan pesanan aktif (tahap paling awal). */
function dn_table_status(array $s, array $table): string
{
    $orders = array_filter($s['orders'], fn($o) => $o['tableId'] === $table['id'] && dn_is_active($o));
    if ($orders) {
        $min = null;
        foreach ($orders as $o) {
            $st = dn_stage_of($o);
            if ($min === null || array_search($st, DN_STAGE_RANK, true) < array_search($min, DN_STAGE_RANK, true)) {
                $min = $st;
            }
        }
        return $min;
    }
    if (!empty($table['dirty'])) {
        return 'dirty';
    }
    return !empty($table['hold']) ? 'seated' : 'free';
}

// ───────────── Data awal ─────────────
function dn_menu_seed(): array
{
    return [
        ['Nasi Goreng Spesial', 'Makanan Utama', 28000, '🍛', 'Telur, ayam suwir, kerupuk', 8],
        ['Mie Goreng Jawa', 'Makanan Utama', 26000, '🍜', 'Bumbu manis gurih khas Jawa', 8],
        ['Ayam Goreng Kremes', 'Makanan Utama', 32000, '🍗', 'Dengan nasi, lalapan, sambal', 12],
        ['Rendang Sapi', 'Makanan Utama', 42000, '🥩', 'Masak 4 jam, bumbu Padang', 6],
        ['Nasi Putih', 'Makanan Utama', 6000, '🍚', '', 2],
        ['Ayam Bakar Madu', 'Sate & Bakar', 34000, '🍖', 'Bumbu bacem, dibakar arang', 14],
        ['Sate Ayam (10 tusuk)', 'Sate & Bakar', 30000, '🍢', 'Bumbu kacang, lontong', 12],
        ['Ikan Nila Bakar', 'Sate & Bakar', 38000, '🐟', 'Sambal dabu-dabu', 15],
        ['Soto Ayam', 'Sup & Sayur', 24000, '🍲', 'Kuah kuning, soun, telur', 7],
        ['Sop Buntut', 'Sup & Sayur', 52000, '🍖', 'Kuah bening, wortel, kentang', 10],
        ['Gado-gado', 'Sup & Sayur', 22000, '🥗', 'Sayur rebus, bumbu kacang', 6],
        ['Cap Cay Kuah', 'Sup & Sayur', 27000, '🥬', 'Sayur segar, bakso, udang', 9],
        ['Kentang Goreng', 'Camilan', 18000, '🍟', 'Saus sambal & mayones', 6],
        ['Pisang Goreng Keju', 'Camilan', 17000, '🍌', 'Keju, susu kental manis', 6],
        ['Tahu Crispy', 'Camilan', 15000, '🥟', 'Cabai garam', 6],
        ['Es Teh Manis', 'Minuman', 7000, '🧋', '', 2],
        ['Es Jeruk Peras', 'Minuman', 12000, '🥤', 'Jeruk segar', 3],
        ['Kopi Susu Gula Aren', 'Minuman', 20000, '☕', '', 4],
        ['Jus Alpukat', 'Minuman', 18000, '🥑', 'Dengan susu coklat', 4],
        ['Air Mineral', 'Minuman', 5000, '💧', '', 1],
        ['Es Campur', 'Dessert', 20000, '🍧', 'Kolang-kaling, alpukat, sirup', 5],
        ['Pudding Coklat', 'Dessert', 16000, '🍮', 'Saus vanila', 3],
    ];
}

function dn_tables_seed(): array
{
    return [
        // no, zona, kursi, bentuk, x, z, rot
        ['1', 'Indoor', 2, 'round', -9, -2.5, 0],
        ['2', 'Indoor', 2, 'round', -9, 1, 0],
        ['3', 'Indoor', 4, 'square', -5.5, -3, 0],
        ['4', 'Indoor', 4, 'square', -5.5, 1, 0],
        ['5', 'Indoor', 4, 'square', -5.5, 4.8, 0],
        ['6', 'Indoor', 4, 'square', -1.5, -3, 0],
        ['7', 'Indoor', 6, 'long', -1.5, 1.2, 0],
        ['8', 'Indoor', 4, 'square', -1.5, 4.8, 0],
        ['9', 'Teras', 4, 'round', 8, -3, 0],
        ['10', 'Teras', 4, 'round', 8, 0.5, 0],
        ['11', 'Teras', 6, 'long', 8, 4.2, 0],
        ['12', 'Indoor', 2, 'round', -9, 4.8, 0],
    ];
}

/** Zona/kategori tempat meja bawaan. Admin bisa menambah, mengganti nama, mengurutkan, dan menghapus. */
function dn_default_zones(): array
{
    return [
        ['name' => 'Indoor', 'icon' => '🏠'],
        ['name' => 'Outdoor', 'icon' => '🌳'],
        ['name' => 'Teras', 'icon' => '☂️'],
        ['name' => 'Halaman Depan', 'icon' => '🌿'],
        ['name' => 'VIP', 'icon' => '⭐'],
    ];
}

/** Rapikan daftar zona: unik, maksimal 30, dan setiap zona yang dipakai meja selalu ada. */
function dn_normalize_zones(array $zones, array $tables): array
{
    $out = [];
    $seen = [];
    foreach ($zones as $z) {
        $name = is_array($z) ? dn_clean($z['name'] ?? '', 20) : dn_clean($z, 20);
        if ($name === '' || isset($seen[mb_strtolower($name)])) continue;
        $seen[mb_strtolower($name)] = true;
        $out[] = ['name' => $name, 'icon' => is_array($z) ? (dn_clean($z['icon'] ?? '', 4) ?: '📍') : '📍'];
    }
    foreach ($tables as $t) {
        $name = (string)($t['zone'] ?? '');
        if ($name !== '' && !isset($seen[mb_strtolower($name)])) {
            $seen[mb_strtolower($name)] = true;
            $out[] = ['name' => $name, 'icon' => '📍'];
        }
    }
    return $out ?: dn_default_zones();
}

/** Cari indeks zona (tidak peka huruf besar/kecil). */
function dn_zone_idx(array $zones, string $name): int
{
    foreach ($zones as $i => $z) {
        if (mb_strtolower($z['name']) === mb_strtolower($name)) return $i;
    }
    return -1;
}

function dn_empty_state(): array
{
    $menu = [];
    foreach (dn_menu_seed() as $i => [$name, $cat, $price, $emoji, $desc, $prep]) {
        $menu[] = ['id' => 'm' . ($i + 1), 'name' => $name, 'cat' => $cat, 'price' => $price, 'emoji' => $emoji, 'desc' => $desc, 'prep' => $prep, 'avail' => true];
    }
    $tables = [];
    foreach (dn_tables_seed() as [$no, $zone, $seats, $shape, $x, $z, $rot]) {
        $tables[] = ['id' => 'T' . $no, 'no' => $no, 'zone' => $zone, 'seats' => $seats, 'shape' => $shape, 'x' => $x, 'z' => $z, 'rot' => $rot, 'hold' => null, 'dirty' => false];
    }
    return [
        'v' => 1, 'rev' => 0,
        'settings' => dn_default_settings(),
        'cats' => ['Makanan Utama', 'Sate & Bakar', 'Sup & Sayur', 'Camilan', 'Minuman', 'Dessert'],
        'zones' => dn_default_zones(),
        'menu' => $menu, 'tables' => $tables,
        'orders' => [], 'payments' => [], 'guests' => [], 'calls' => [],
        'counters' => ['day' => '', 'dine' => 0, 'take' => 0, 'guest' => 0, 'call' => 0],
    ];
}

/** Data demo dibuat dengan menjalankan aksi sungguhan pada timestamp lampau, sehingga seluruh aturan SOP ikut teruji. */
function dn_demo_state(?int $now = null): array
{
    $now ??= dn_now_ms();
    $s = dn_empty_state();
    $min = 60000;
    $run = function (array $a) use (&$s) {
        $r = dn_apply($s, $a);
        if (!$r['ok']) {
            throw new RuntimeException('demo: ' . $a['type'] . ' ' . $r['error']);
        }
        $s = $r['state'];
    };
    $it = fn($m, $qty = 1, $note = '') => ['menuId' => $m, 'qty' => $qty, 'note' => $note];
    $order = fn($id, $type, $tableId, $items, $ago, $customer = '', $pax = null) => $run([
        'type' => 'ORDER_CREATE', 'id' => $id, 'orderType' => $type, 'tableId' => $tableId, 'items' => $items,
        'customer' => $customer, 'pax' => $pax, 'ts' => $now - $ago * $min,
    ]);
    $pay = fn($id, $ids, $method, $ago) => $run(['type' => 'ORDER_PAY', 'id' => $id, 'ids' => $ids, 'method' => $method, 'received' => 1000000, 'ts' => $now - $ago * $min]);
    $st = fn($id, $to, $ago) => $run(['type' => 'ORDER_STATUS', 'id' => $id, 'to' => $to, 'ts' => $now - $ago * $min]);

    // Meja 3: sudah tersaji
    $order('o1', 'dine', 'T3', [$it('m1', 2), $it('m16', 2), $it('m3')], 24, '', 3);
    $pay('p1', ['o1'], 'qris', 23); $st('o1', 'cooking', 22); $st('o1', 'ready', 10); $st('o1', 'served', 7);
    // Meja 4: sedang diproses
    $order('o2', 'dine', 'T4', [$it('m9', 2), $it('m6', 1, 'Tidak pedas'), $it('m17', 2)], 9, '', 3);
    $pay('p2', ['o2'], 'cash', 8); $st('o2', 'cooking', 6);
    // Meja 5: sudah bayar, antre dapur
    $order('o3', 'dine', 'T5', [$it('m4', 1), $it('m5', 1), $it('m18', 1)], 3, '', 2);
    $pay('p3', ['o3'], 'qris', 2);
    // Meja 6: sudah order, belum bayar
    $order('o4', 'dine', 'T6', [$it('m11', 1), $it('m12', 1), $it('m16', 2)], 1, '', 2);
    // Meja 7: siap diantar
    $order('o5', 'dine', 'T7', [$it('m7', 3), $it('m2', 2), $it('m19', 3), $it('m21', 1)], 16, '', 5);
    $pay('p5', ['o5'], 'card', 15); $st('o5', 'cooking', 14); $st('o5', 'ready', 1);
    // Meja 8: perlu dibersihkan
    $order('o6', 'dine', 'T8', [$it('m1', 1), $it('m16', 1)], 50, '', 1);
    $pay('p6', ['o6'], 'cash', 49); $st('o6', 'cooking', 48); $st('o6', 'ready', 42); $st('o6', 'served', 40); $st('o6', 'done', 4);
    // Bawa pulang
    $order('o7', 'take', null, [$it('m3', 2), $it('m5', 2)], 7, 'Bu Sari');
    $pay('p7', ['o7'], 'qris', 6); $st('o7', 'cooking', 5);
    $order('o8', 'take', null, [$it('m13', 2), $it('m17', 2)], 13, 'Dimas');
    $pay('p8', ['o8'], 'ewallet', 12); $st('o8', 'cooking', 11); $st('o8', 'ready', 2);
    // Antrian tamu
    $run(['type' => 'GUEST_ADD', 'id' => 'g0', 'name' => 'Andi', 'pax' => 2, 'ts' => $now - 20 * $min]);
    $run(['type' => 'GUEST_ADD', 'id' => 'g1', 'name' => 'Pak Hendra', 'pax' => 4, 'ts' => $now - 12 * $min]);
    $run(['type' => 'GUEST_ADD', 'id' => 'g2', 'name' => 'Keluarga Wulan', 'pax' => 6, 'ts' => $now - 8 * $min]);
    $run(['type' => 'GUEST_ADD', 'id' => 'g3', 'name' => 'Rina', 'pax' => 2, 'ts' => $now - 4 * $min]);
    $run(['type' => 'GUEST_SEAT', 'id' => 'g0', 'tableId' => 'T1', 'ts' => $now - 2 * $min]);
    $run(['type' => 'GUEST_CALL', 'id' => 'g1', 'ts' => $now - 1 * $min]);
    return $s;
}

// ───────────── Reducer ─────────────
function dn_push_call(array &$s, string $kind, string $text, string $spoken, string $ref, int $ts): void
{
    $s['counters']['call']++;
    $s['calls'][] = ['id' => 'c' . $s['counters']['call'], 'kind' => $kind, 'text' => $text, 'spoken' => $spoken, 'ref' => $ref, 'ts' => $ts];
    if (count($s['calls']) > 30) {
        $s['calls'] = array_values(array_slice($s['calls'], -30));
    }
}

function dn_roll_day(array &$s, int $ts): void
{
    $d = dn_day_key($ts, (int)$s['settings']['tzOffsetMin']);
    if ($s['counters']['day'] !== $d) {
        $s['counters']['day'] = $d;
        $s['counters']['dine'] = 0;
        $s['counters']['take'] = 0;
        $s['counters']['guest'] = 0;
    }
}

function dn_err(string $m): array
{
    return ['error' => $m];
}

function dn_idx(array $list, $id): int
{
    foreach ($list as $i => $x) {
        if (($x['id'] ?? null) === $id) {
            return $i;
        }
    }
    return -1;
}

function dn_table_busy(array $s, array $t): bool
{
    foreach ($s['orders'] as $o) {
        if ($o['tableId'] === $t['id'] && dn_is_active($o)) {
            return true;
        }
    }
    return !empty($t['hold']) || !empty($t['dirty']);
}

function dn_handle(array &$s, array $a): array
{
    $ts = (int)($a['ts'] ?? dn_now_ms());
    switch ($a['type'] ?? '') {
        case 'ORDER_CREATE':
            if (empty($a['id']) || !is_string($a['id']) || strlen($a['id']) > 40) return dn_err('ID pesanan tidak valid');
            if (dn_idx($s['orders'], $a['id']) >= 0) return ['noop' => true];
            $type = $a['orderType'] ?? null;
            if ($type !== 'dine' && $type !== 'take') return dn_err('Jenis pesanan tidak valid');
            $table = null;
            if ($type === 'dine') {
                $table = dn_find_table($s, $a['tableId'] ?? null);
                if (!$table) return dn_err('Meja tidak ditemukan');
                if (!empty($table['dirty'])) return dn_err('Meja ' . $table['no'] . ' belum dibersihkan, pilih meja lain');
            }
            if (!isset($a['items']) || !is_array($a['items']) || !count($a['items']) || count($a['items']) > 60) return dn_err('Keranjang kosong');
            $items = [];
            foreach ($a['items'] as $raw) {
                $mi = is_array($raw) ? dn_idx($s['menu'], $raw['menuId'] ?? null) : -1;
                if ($mi < 0) return dn_err('Menu tidak ditemukan');
                $m = $s['menu'][$mi];
                if (empty($m['avail'])) return dn_err($m['name'] . ' sedang habis');
                $qty = $raw['qty'] ?? null;
                if (!dn_is_int($qty) || $qty < 1 || $qty > 99) return dn_err('Jumlah tidak valid');
                $items[] = ['menuId' => $m['id'], 'name' => $m['name'], 'emoji' => $m['emoji'], 'price' => $m['price'], 'qty' => (int)$qty, 'note' => dn_clean($raw['note'] ?? '', 120)];
            }
            dn_roll_day($s, $ts);
            $key = $type === 'dine' ? 'dine' : 'take';
            $n = ++$s['counters'][$key];
            $subtotal = array_sum(array_map(fn($i) => $i['price'] * $i['qty'], $items));
            $pax = null;
            if ($table) {
                $paxIn = $a['pax'] ?? null;
                $pax = !empty($table['hold']['pax']) ? $table['hold']['pax'] : (dn_is_int($paxIn) && $paxIn > 0 && $paxIn <= 30 ? (int)$paxIn : null);
            }
            $s['orders'][] = [
                'id' => $a['id'], 'no' => ($type === 'dine' ? 'D-' : 'T-') . dn_pad3($n), 'type' => $type, 'tableId' => $table ? $table['id'] : null,
                'customer' => dn_clean($a['customer'] ?? '', 40), 'note' => dn_clean($a['note'] ?? '', 200), 'pax' => $pax, 'items' => $items, 'subtotal' => $subtotal,
                'rates' => ['tax' => $s['settings']['tax'], 'service' => $s['settings']['service']],
                'status' => 'ordered', 'paid' => false, 'payId' => null, 'ts' => ['created' => $ts],
            ];
            if ($table) {
                $ti = dn_idx($s['tables'], $table['id']);
                $s['tables'][$ti]['hold'] = null;
            }
            return [];

        case 'ORDER_PAY':
            if (!empty($a['id']) && dn_idx($s['payments'], $a['id']) >= 0) return ['noop' => true];
            if (!empty($a['ref'])) {
                foreach ($s['payments'] as $p) {
                    if (($p['ref'] ?? '') === $a['ref']) return ['noop' => true];
                }
            }
            if (!isset($a['ids']) || !is_array($a['ids']) || !count($a['ids'])) return dn_err('Pilih pesanan yang dibayar');
            if (!isset(DN_PAY_METHODS[$a['method'] ?? ''])) return dn_err('Metode pembayaran tidak valid');
            $idxs = [];
            foreach ($a['ids'] as $id) {
                $i = is_string($id) ? dn_idx($s['orders'], $id) : -1;
                if ($i < 0) return dn_err('Pesanan tidak ditemukan');
                $idxs[] = $i;
            }
            foreach ($idxs as $i) { if ($s['orders'][$i]['paid']) return dn_err('Pesanan sudah dibayar'); }
            foreach ($idxs as $i) { if ($s['orders'][$i]['status'] === 'cancelled') return dn_err('Pesanan sudah dibatalkan'); }
            $orders = array_map(fn($i) => $s['orders'][$i], $idxs);
            if (count($orders) > 1) {
                foreach ($orders as $o) {
                    if ($o['tableId'] !== $orders[0]['tableId'] || $o['type'] !== 'dine') return dn_err('Pembayaran gabungan hanya untuk pesanan di meja yang sama');
                }
            }
            $disc = $a['discount'] ?? null;
            $bill = dn_bill_orders($orders, $disc, (int)$s['settings']['rounding']);
            $received = $bill['total'];
            $change = 0;
            if ($a['method'] === 'cash') {
                $rv = $a['received'] ?? null;
                if (!is_numeric($rv) || !((float)$rv >= $bill['total'])) return dn_err('Uang diterima kurang dari total tagihan');
                $received = (int)round((float)$rv);
                $change = $received - $bill['total'];
            }
            if (isset($a['expectedTotal']) && (int)$a['expectedTotal'] !== $bill['total']) return dn_err('Jumlah pembayaran tidak sesuai tagihan');
            $id = !empty($a['id']) && is_string($a['id']) ? $a['id'] : dn_uid('p');
            $spec = (is_array($disc) && !empty($disc['value'])) ? ['type' => (($disc['type'] ?? '') === 'pct') ? 'pct' : 'amt', 'value' => (float)$disc['value']] : null;
            if ($spec && floor($spec['value']) == $spec['value']) $spec['value'] = (int)$spec['value'];
            $s['payments'][] = [
                'id' => $id, 'ids' => array_values($a['ids']), 'method' => $a['method'], 'ref' => dn_clean($a['ref'] ?? '', 60)] + $bill + [
                'received' => $received, 'change' => $change, 'discountSpec' => $spec, 'by' => dn_clean($a['by'] ?? '', 30), 'ts' => $ts,
            ];
            foreach ($idxs as $i) {
                $s['orders'][$i]['paid'] = true;
                $s['orders'][$i]['payId'] = $id;
                $s['orders'][$i]['ts']['paid'] = $ts;
            }
            return ['result' => ['paymentId' => $id]];

        case 'ORDER_STATUS':
            $i = dn_idx($s['orders'], $a['id'] ?? null);
            if ($i < 0) return dn_err('Pesanan tidak ditemukan');
            $o = &$s['orders'][$i];
            $to = $a['to'] ?? null;
            if ((DN_NEXT[$o['status']] ?? null) !== $to) return dn_err('Perubahan status tidak valid');
            if ($to === 'cooking' && !($o['paid'] || !$s['settings']['payFirst'])) return dn_err('Pesanan belum dibayar');
            if ($to === 'done' && !$o['paid']) return dn_err('Pesanan belum dibayar — arahkan tamu ke kasir');
            if ($o['type'] === 'take' && $to === 'served' && !$o['paid']) return dn_err('Bayar dulu sebelum pesanan diserahkan');
            $o['status'] = $to;
            $o['ts'][$to] = $ts;
            if ($o['type'] === 'take') {
                if ($to === 'ready') {
                    $who = $o['customer'] ? ' atas nama ' . $o['customer'] : '';
                    dn_push_call($s, 'order', "Pesanan nomor {$o['no']}{$who} sudah siap, silakan diambil",
                        'Pesanan nomor ' . dn_spell_no($o['no']) . "{$who} sudah siap, silakan diambil", $o['id'], $ts);
                }
                if ($to === 'served') {
                    $o['status'] = 'done';
                    $o['ts']['done'] = $ts;
                }
            } elseif ($to === 'done') {
                $others = false;
                foreach ($s['orders'] as $x) {
                    if ($x['id'] !== $o['id'] && $x['tableId'] === $o['tableId'] && dn_is_active($x)) { $others = true; break; }
                }
                if (!$others) {
                    $ti = dn_idx($s['tables'], $o['tableId']);
                    if ($ti >= 0) $s['tables'][$ti]['dirty'] = true;
                }
            }
            return [];

        case 'ORDER_REWIND':
            $i = dn_idx($s['orders'], $a['id'] ?? null);
            if ($i < 0) return dn_err('Pesanan tidak ditemukan');
            $prev = DN_PREV[$s['orders'][$i]['status']] ?? null;
            if (!$prev) return dn_err('Status tidak bisa dikembalikan');
            unset($s['orders'][$i]['ts'][$s['orders'][$i]['status']]);
            $s['orders'][$i]['status'] = $prev;
            return [];

        case 'ORDER_CANCEL':
            $i = dn_idx($s['orders'], $a['id'] ?? null);
            if ($i < 0) return dn_err('Pesanan tidak ditemukan');
            if (!in_array($s['orders'][$i]['status'], ['ordered', 'cooking', 'ready'], true)) return dn_err('Pesanan tidak bisa dibatalkan pada tahap ini');
            $s['orders'][$i]['status'] = 'cancelled';
            $s['orders'][$i]['cancel'] = ['reason' => dn_clean($a['reason'] ?? '', 100) ?: 'Dibatalkan', 'ts' => $ts, 'refundDue' => $s['orders'][$i]['paid']];
            return [];

        case 'GUEST_ADD':
            if (empty($a['id']) || !is_string($a['id']) || strlen($a['id']) > 40) return dn_err('ID tidak valid');
            if (dn_idx($s['guests'], $a['id']) >= 0) return ['noop' => true];
            $pax = $a['pax'] ?? null;
            if (!dn_is_int($pax) || $pax < 1 || $pax > 30) return dn_err('Jumlah tamu 1–30 orang');
            dn_roll_day($s, $ts);
            $n = ++$s['counters']['guest'];
            $s['guests'][] = [
                'id' => $a['id'], 'no' => 'W-' . dn_pad3($n), 'name' => dn_clean($a['name'] ?? '', 40) ?: 'Tamu', 'pax' => (int)$pax, 'phone' => dn_clean($a['phone'] ?? '', 20),
                'status' => 'waiting', 'calls' => 0, 'tableId' => null, 'ts' => ['created' => $ts],
            ];
            return ['result' => ['no' => 'W-' . dn_pad3($n)]];

        case 'GUEST_CALL':
            $i = dn_idx($s['guests'], $a['id'] ?? null);
            if ($i < 0) return dn_err('Tamu tidak ditemukan');
            if (!in_array($s['guests'][$i]['status'], ['waiting', 'called', 'skipped'], true)) return dn_err('Tamu sudah tidak dalam antrian');
            $s['guests'][$i]['status'] = 'called';
            $s['guests'][$i]['calls']++;
            $s['guests'][$i]['ts']['called'] = $ts;
            $g = $s['guests'][$i];
            $t = !empty($a['tableId']) ? dn_find_table($s, $a['tableId']) : null;
            $dest = $t ? 'meja ' . $t['no'] : 'petugas penerima tamu';
            dn_push_call($s, 'guest', "Nomor antrian {$g['no']}, atas nama {$g['name']}, {$g['pax']} orang, silakan menuju {$dest}",
                'Nomor antrian ' . dn_spell_no($g['no']) . ", atas nama {$g['name']}, {$g['pax']} orang, silakan menuju {$dest}", $g['id'], $ts);
            return [];

        case 'GUEST_SEAT':
            $i = dn_idx($s['guests'], $a['id'] ?? null);
            if ($i < 0) return dn_err('Tamu tidak ditemukan');
            if (!in_array($s['guests'][$i]['status'], ['waiting', 'called', 'skipped'], true)) return dn_err('Tamu sudah tidak dalam antrian');
            $ti = dn_idx($s['tables'], $a['tableId'] ?? null);
            if ($ti < 0) return dn_err('Meja tidak ditemukan');
            if (dn_table_busy($s, $s['tables'][$ti])) return dn_err('Meja ' . $s['tables'][$ti]['no'] . ' sedang tidak kosong');
            $g = $s['guests'][$i];
            $s['tables'][$ti]['hold'] = ['guestId' => $g['id'], 'name' => $g['name'], 'pax' => $g['pax'], 'ts' => $ts];
            $s['guests'][$i]['status'] = 'seated';
            $s['guests'][$i]['tableId'] = $s['tables'][$ti]['id'];
            $s['guests'][$i]['ts']['seated'] = $ts;
            return [];

        case 'GUEST_SKIP':
            $i = dn_idx($s['guests'], $a['id'] ?? null);
            if ($i < 0 || !in_array($s['guests'][$i]['status'], ['waiting', 'called'], true)) return dn_err('Tamu tidak bisa dilewati');
            $s['guests'][$i]['status'] = 'skipped';
            return [];

        case 'GUEST_CANCEL':
            $i = dn_idx($s['guests'], $a['id'] ?? null);
            if ($i < 0 || !in_array($s['guests'][$i]['status'], ['waiting', 'called', 'skipped'], true)) return dn_err('Antrian tidak bisa dibatalkan');
            $s['guests'][$i]['status'] = 'cancelled';
            $s['guests'][$i]['ts']['cancelled'] = $ts;
            return [];

        case 'TABLE_RELEASE':
            $ti = dn_idx($s['tables'], $a['tableId'] ?? null);
            if ($ti < 0) return dn_err('Meja tidak ditemukan');
            if (!empty($s['tables'][$ti]['hold'])) {
                $gi = dn_idx($s['guests'], $s['tables'][$ti]['hold']['guestId'] ?? null);
                if ($gi >= 0 && $s['guests'][$gi]['status'] === 'seated') {
                    $s['guests'][$gi]['status'] = 'cancelled';
                    $s['guests'][$gi]['ts']['cancelled'] = $ts;
                }
            }
            $s['tables'][$ti]['hold'] = null;
            return [];

        case 'TABLE_CLEAN':
            $ti = dn_idx($s['tables'], $a['tableId'] ?? null);
            if ($ti < 0) return dn_err('Meja tidak ditemukan');
            $s['tables'][$ti]['dirty'] = false;
            return [];

        case 'TABLE_UPSERT':
            $x = is_array($a['table'] ?? null) ? $a['table'] : [];
            $no = dn_clean($x['no'] ?? '', 6);
            if ($no === '') return dn_err('Nomor meja wajib diisi');
            if (!in_array($x['shape'] ?? '', ['round', 'square', 'long'], true)) return dn_err('Bentuk meja tidak valid');
            $seats = $x['seats'] ?? null;
            if (!dn_is_int($seats) || $seats < 1 || $seats > 20) return dn_err('Jumlah kursi 1–20');
            $num = function ($v, $lo, $hi) {
                $f = is_numeric($v) ? (float)$v : 0.0;
                $r = max($lo, min($hi, $f));
                return floor($r) == $r ? (int)$r : $r;
            };
            $zoneName = dn_clean($x['zone'] ?? '', 20) ?: ($s['zones'][0]['name'] ?? 'Indoor');
            $s['zones'] = $s['zones'] ?? dn_default_zones();
            $zi = dn_zone_idx($s['zones'], $zoneName);
            if ($zi < 0) {
                if (count($s['zones']) >= 30) return dn_err('Maksimal 30 zona');
                $s['zones'][] = ['name' => $zoneName, 'icon' => '📍'];
            } else {
                $zoneName = $s['zones'][$zi]['name']; // pakai penulisan resmi
            }
            $rec = ['no' => $no, 'zone' => $zoneName, 'seats' => (int)$seats, 'shape' => $x['shape'],
                'x' => $num($x['x'] ?? 0, -11, 11), 'z' => $num($x['z'] ?? 0, -7, 7), 'rot' => $num($x['rot'] ?? 0, -360, 360)];
            $xid = $x['id'] ?? null;
            foreach ($s['tables'] as $t) {
                if ($t['no'] === $no && $t['id'] !== $xid) return dn_err('Nomor meja ' . $no . ' sudah dipakai');
            }
            $ti = $xid ? dn_idx($s['tables'], $xid) : -1;
            if ($ti >= 0) $s['tables'][$ti] = array_merge($s['tables'][$ti], $rec);
            else $s['tables'][] = ['id' => is_string($xid) && $xid !== '' ? dn_clean($xid, 30) : dn_uid('T')] + $rec + ['hold' => null, 'dirty' => false];
            return [];

        case 'ZONE_UPSERT':
            $s['zones'] = $s['zones'] ?? dn_default_zones();
            $name = dn_clean($a['name'] ?? '', 20);
            $icon = dn_clean($a['icon'] ?? '', 4) ?: '📍';
            $old = dn_clean($a['old'] ?? '', 20);
            if ($name === '') return dn_err('Nama zona wajib diisi');
            $dup = dn_zone_idx($s['zones'], $name);
            if ($old === '') {
                if ($dup >= 0) return dn_err('Zona "' . $name . '" sudah ada');
                if (count($s['zones']) >= 30) return dn_err('Maksimal 30 zona');
                $s['zones'][] = ['name' => $name, 'icon' => $icon];
                return [];
            }
            $oi = dn_zone_idx($s['zones'], $old);
            if ($oi < 0) return dn_err('Zona tidak ditemukan');
            if ($dup >= 0 && $dup !== $oi) return dn_err('Zona "' . $name . '" sudah ada');
            $oldName = $s['zones'][$oi]['name'];
            $s['zones'][$oi] = ['name' => $name, 'icon' => $icon];
            foreach ($s['tables'] as &$t) {
                if ($t['zone'] === $oldName) $t['zone'] = $name;
            }
            unset($t);
            return [];

        case 'ZONE_DELETE':
            $s['zones'] = $s['zones'] ?? dn_default_zones();
            $zi = dn_zone_idx($s['zones'], (string)($a['name'] ?? ''));
            if ($zi < 0) return dn_err('Zona tidak ditemukan');
            $nm = $s['zones'][$zi]['name'];
            $n = count(array_filter($s['tables'], fn($t) => $t['zone'] === $nm));
            if ($n > 0) return dn_err("Zona {$nm} masih dipakai {$n} meja. Pindahkan mejanya dulu.");
            if (count($s['zones']) <= 1) return dn_err('Minimal harus ada satu zona');
            array_splice($s['zones'], $zi, 1);
            return [];

        case 'ZONE_MOVE':
            $s['zones'] = $s['zones'] ?? dn_default_zones();
            $zi = dn_zone_idx($s['zones'], (string)($a['name'] ?? ''));
            $dir = (int)($a['dir'] ?? 0);
            if ($zi < 0) return dn_err('Zona tidak ditemukan');
            $to = $zi + ($dir < 0 ? -1 : 1);
            if ($dir === 0 || $to < 0 || $to >= count($s['zones'])) return ['noop' => true];
            [$s['zones'][$zi], $s['zones'][$to]] = [$s['zones'][$to], $s['zones'][$zi]];
            return [];

        case 'TABLE_DELETE':
            $ti = dn_idx($s['tables'], $a['id'] ?? null);
            if ($ti < 0) return dn_err('Meja tidak ditemukan');
            if (dn_table_busy($s, $s['tables'][$ti])) return dn_err('Meja masih dipakai');
            array_splice($s['tables'], $ti, 1);
            return [];

        case 'MENU_UPSERT':
            $x = is_array($a['item'] ?? null) ? $a['item'] : [];
            $name = dn_clean($x['name'] ?? '', 60);
            $price = $x['price'] ?? null;
            if ($name === '') return dn_err('Nama menu wajib diisi');
            if (!dn_is_int($price) || $price < 0 || $price > 10000000) return dn_err('Harga tidak valid');
            $cat = dn_clean($x['cat'] ?? '', 30) ?: 'Lainnya';
            $prep = is_numeric($x['prep'] ?? null) ? (float)$x['prep'] : 0;
            $rec = ['name' => $name, 'cat' => $cat, 'price' => (int)$price, 'emoji' => dn_clean($x['emoji'] ?? '', 4) ?: '🍽️', 'desc' => dn_clean($x['desc'] ?? '', 100),
                'prep' => (int)max(1, min(120, $prep ?: 5)), 'avail' => ($x['avail'] ?? true) !== false];
            $xid = $x['id'] ?? null;
            $mi = $xid ? dn_idx($s['menu'], $xid) : -1;
            if ($mi >= 0) $s['menu'][$mi] = array_merge($s['menu'][$mi], $rec);
            else $s['menu'][] = ['id' => is_string($xid) && $xid !== '' ? dn_clean($xid, 30) : dn_uid('m')] + $rec;
            if (!in_array($cat, $s['cats'], true)) $s['cats'][] = $cat;
            return [];

        case 'MENU_AVAIL':
            $mi = dn_idx($s['menu'], $a['id'] ?? null);
            if ($mi < 0) return dn_err('Menu tidak ditemukan');
            $s['menu'][$mi]['avail'] = !empty($a['avail']);
            return [];

        case 'MENU_DELETE':
            $s['menu'] = array_values(array_filter($s['menu'], fn($m) => $m['id'] !== ($a['id'] ?? null)));
            return [];

        case 'SETTINGS_SET':
            $p = is_array($a['patch'] ?? null) ? $a['patch'] : [];
            $out = [];
            foreach (['tax' => [0, 30], 'service' => [0, 30], 'targetMin' => [1, 120]] as $k => [$lo, $hi]) {
                if (array_key_exists($k, $p)) {
                    $v = $p[$k];
                    if (!is_numeric($v) || !((float)$v >= $lo && (float)$v <= $hi)) return dn_err("Nilai $k di luar batas");
                    $out[$k] = floor((float)$v) == (float)$v ? (int)$v : (float)$v;
                }
            }
            if (array_key_exists('name', $p)) $out['name'] = dn_clean($p['name'], 40) ?: 'RESTOQU';
            if (array_key_exists('rounding', $p)) {
                if (!in_array((int)$p['rounding'], [0, 100, 500, 1000], true)) return dn_err('Pembulatan tidak valid');
                $out['rounding'] = (int)$p['rounding'];
            }
            if (array_key_exists('payFirst', $p)) $out['payFirst'] = !empty($p['payFirst']);
            if (array_key_exists('demoQris', $p)) $out['demoQris'] = !empty($p['demoQris']);
            if (array_key_exists('baseUrl', $p)) $out['baseUrl'] = rtrim(dn_clean($p['baseUrl'], 200), '/');
            $s['settings'] = array_merge($s['settings'], $out);
            return [];

        case 'RESET':
            $fresh = ($a['mode'] ?? '') === 'demo' ? dn_demo_state($ts) : dn_empty_state();
            $keep = !empty($a['keepSettings']) ? $s['settings'] : null;
            $s = $fresh;
            if ($keep) $s['settings'] = array_merge($fresh['settings'], $keep);
            return ['wipe' => true];
    }
    return dn_err('Aksi tidak dikenal');
}

/** Terapkan satu aksi. Mengembalikan ['ok'=>bool, 'state'=>..., 'result'=>..., 'noop'=>bool, 'error'=>..., 'wipe'=>bool]. */
function dn_apply(array $state, array $action): array
{
    $known = ['ORDER_CREATE', 'ORDER_PAY', 'ORDER_STATUS', 'ORDER_REWIND', 'ORDER_CANCEL', 'GUEST_ADD', 'GUEST_CALL', 'GUEST_SEAT', 'GUEST_SKIP', 'GUEST_CANCEL',
        'TABLE_RELEASE', 'TABLE_CLEAN', 'TABLE_UPSERT', 'TABLE_DELETE', 'ZONE_UPSERT', 'ZONE_DELETE', 'ZONE_MOVE', 'MENU_UPSERT', 'MENU_AVAIL', 'MENU_DELETE', 'SETTINGS_SET', 'RESET'];
    if (!in_array($action['type'] ?? null, $known, true)) {
        return ['ok' => false, 'error' => 'Aksi tidak dikenal'];
    }
    $s = $state; // array PHP disalin saat ditulis (copy-on-write)
    $out = dn_handle($s, $action);
    if (!empty($out['error'])) {
        return ['ok' => false, 'error' => $out['error']];
    }
    if (!empty($out['noop'])) {
        return ['ok' => true, 'state' => $state, 'noop' => true];
    }
    $s['rev'] = ($state['rev'] ?? 0) + 1;
    return ['ok' => true, 'state' => $s, 'result' => $out['result'] ?? null, 'wipe' => !empty($out['wipe'])];
}
