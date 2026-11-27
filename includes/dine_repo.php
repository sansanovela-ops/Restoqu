<?php
/**
 * Penyimpanan state Dine-In di MySQL.
 *
 * - Reducer (dine_core.php) bekerja pada array state; di sini state dimuat dari tabel, diubah, lalu hanya baris
 *   yang berubah yang ditulis kembali (diff berbasis hash) dalam satu transaksi.
 * - Seluruh dispatch diserialkan dengan kunci baris dine_meta('rev') sehingga dua kasir tidak saling menimpa.
 * - Pesanan selesai yang lebih lama dari DINE_HISTORY_DAYS tetap tersimpan di database (untuk Laporan) tetapi
 *   tidak dikirim ke layar.
 */
require_once __DIR__ . '/dine_core.php';

function dn_json($v): string
{
    return json_encode($v, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
}

function dn_meta_get(string $k, $default = null)
{
    $v = db_val('SELECT nilai FROM dine_meta WHERE kunci = ?', [$k]);
    return $v === null ? $default : $v;
}

function dn_meta_set(string $k, string $v): void
{
    db_exec('INSERT INTO dine_meta (kunci, nilai) VALUES (?, ?) ON DUPLICATE KEY UPDATE nilai = VALUES(nilai)', [$k, $v]);
}

/** Nomor versi data saat ini (murah; dipakai polling). */
function dn_rev(): int
{
    return (int)dn_meta_get('rev', 0);
}

function dn_ms_to_dt(int $ms): string
{
    return date('Y-m-d H:i:s', intdiv($ms, 1000));
}

/** true bila database sudah berisi data awal (meja/menu). */
function dn_is_seeded(): bool
{
    return db_table_exists('dine_meta') && dn_meta_get('rev') !== null;
}

/** Muat state dari database. Mengembalikan [state, hashes] untuk dipakai dn_save_state. */
function dn_load_state(?int $now = null): array
{
    $now ??= dn_now_ms();
    $cut = $now - DINE_HISTORY_DAYS * 86400000;
    $h = ['orders' => [], 'payments' => [], 'guests' => [], 'calls' => [], 'tables' => [], 'menu' => []];

    $s = ['v' => 1, 'rev' => (int)dn_meta_get('rev', 0)];

    // pengaturan
    $settings = dn_default_settings();
    foreach (db_all("SELECT kunci, nilai FROM pengaturan WHERE kelompok = 'dine'") as $r) {
        $k = substr($r['kunci'], 5); // buang awalan "dine."
        if (array_key_exists($k, $settings)) {
            $settings[$k] = json_decode($r['nilai'], true);
        }
    }
    $s['settings'] = $settings;
    $s['cats'] = json_decode((string)dn_meta_get('cats', '[]'), true) ?: [];
    $zonesRaw = json_decode((string)dn_meta_get('zones', '[]'), true);

    $s['menu'] = [];
    foreach (db_all('SELECT * FROM dine_menu ORDER BY urut, id') as $r) {
        $m = ['id' => $r['id'], 'name' => $r['nama'], 'cat' => $r['kategori'], 'price' => (int)$r['harga'], 'emoji' => $r['emoji'], 'desc' => $r['deskripsi'], 'prep' => (int)$r['prep'], 'avail' => (bool)$r['tersedia']];
        $s['menu'][] = $m;
        $h['menu'][$m['id']] = md5(dn_json($m));
    }
    $s['tables'] = [];
    foreach (db_all('SELECT * FROM dine_meja ORDER BY urut, id') as $r) {
        $num = fn($v) => floor((float)$v) == (float)$v ? (int)$v : (float)$v;
        $t = ['id' => $r['id'], 'no' => $r['no'], 'zone' => $r['zona'], 'seats' => (int)$r['kursi'], 'shape' => $r['bentuk'],
            'x' => $num($r['pos_x']), 'z' => $num($r['pos_z']), 'rot' => $num($r['rot']),
            'hold' => $r['hold'] !== null && $r['hold'] !== '' ? json_decode($r['hold'], true) : null, 'dirty' => (bool)$r['kotor']];
        $s['tables'][] = $t;
        $h['tables'][$t['id']] = md5(dn_json($t));
    }
    // Zona: data lama (sebelum fitur zona) diturunkan dari meja yang ada + zona bawaan.
    $s['zones'] = dn_normalize_zones(is_array($zonesRaw) && $zonesRaw ? $zonesRaw : array_merge(dn_default_zones()), $s['tables']);

    $s['orders'] = [];
    $payIds = [];
    foreach (db_all("SELECT data FROM dine_pesanan WHERE status NOT IN ('done','cancelled') OR dibuat_ms >= ? ORDER BY dibuat_ms, id", [$cut]) as $r) {
        $o = json_decode($r['data'], true);
        $s['orders'][] = $o;
        $h['orders'][$o['id']] = [md5(dn_json($o)), md5(dn_json($o['items']))];
        if (!empty($o['payId'])) $payIds[$o['payId']] = true;
    }
    $s['payments'] = [];
    $rows = db_all('SELECT id, data FROM dine_bayar WHERE waktu_ms >= ? ORDER BY waktu_ms, id', [$cut]);
    $have = array_column($rows, 'id');
    $missing = array_values(array_diff(array_keys($payIds), $have));
    if ($missing) {
        $ph = implode(',', array_fill(0, count($missing), '?'));
        $rows = array_merge($rows, db_all("SELECT id, data FROM dine_bayar WHERE id IN ($ph)", $missing));
    }
    foreach ($rows as $r) {
        $p = json_decode($r['data'], true);
        $s['payments'][] = $p;
        $h['payments'][$p['id']] = md5(dn_json($p));
    }
    usort($s['payments'], fn($a, $b) => $a['ts'] <=> $b['ts']);

    $s['guests'] = [];
    foreach (db_all('SELECT data FROM dine_antrian WHERE dibuat_ms >= ? ORDER BY dibuat_ms, id', [$cut]) as $r) {
        $g = json_decode($r['data'], true);
        $s['guests'][] = $g;
        $h['guests'][$g['id']] = md5(dn_json($g));
    }
    $s['calls'] = [];
    foreach (array_reverse(db_all('SELECT seq, data FROM dine_panggilan ORDER BY seq DESC LIMIT 30')) as $r) {
        $c = json_decode($r['data'], true);
        $s['calls'][] = $c;
        $h['calls'][$c['id']] = md5(dn_json($c));
    }
    $s['counters'] = json_decode((string)dn_meta_get('counters', ''), true) ?: ['day' => '', 'dine' => 0, 'take' => 0, 'guest' => 0, 'call' => 0];
    return [$s, $h];
}

/** Tulis perubahan state lama → baru. Bila $wipe, semua data lama dihapus dulu. */
function dn_save_state(array $new, array $hashes, bool $wipe = false): void
{
    if ($wipe) {
        foreach (['dine_pesanan_item', 'dine_pesanan', 'dine_bayar', 'dine_antrian', 'dine_panggilan', 'dine_meja', 'dine_menu'] as $t) {
            db()->query("DELETE FROM `$t`");
        }
        $hashes = ['orders' => [], 'payments' => [], 'guests' => [], 'calls' => [], 'tables' => [], 'menu' => []];
    }

    // pengaturan
    foreach ($new['settings'] as $k => $v) {
        db_exec("INSERT INTO pengaturan (kunci, nilai, kelompok) VALUES (?, ?, 'dine') ON DUPLICATE KEY UPDATE nilai = VALUES(nilai)", ['dine.' . $k, dn_json($v)]);
    }
    dn_meta_set('cats', dn_json(array_values($new['cats'])));
    dn_meta_set('zones', dn_json(array_values(dn_normalize_zones($new['zones'] ?? [], $new['tables']))));
    dn_meta_set('counters', dn_json($new['counters']));

    // helper diff: hapus yang hilang, tulis yang baru/berubah
    $sync = function (string $coll, string $table, array $list, callable $write) use ($hashes) {
        $old = $hashes[$coll] ?? [];
        $seen = [];
        foreach ($list as $i => $e) {
            $seen[$e['id']] = true;
        }
        foreach (array_diff_key($old, $seen) as $id => $_) {
            if ($coll === 'orders') db_exec('DELETE FROM dine_pesanan_item WHERE id_pesanan = ?', [$id]);
            db_exec("DELETE FROM `$table` WHERE id = ?", [$id]);
        }
        foreach ($list as $i => $e) {
            $hash = md5(dn_json($e));
            $prev = $old[$e['id']] ?? null;
            if ($coll === 'orders') {
                if ($prev === null || $prev[0] !== $hash) $write($e, $i, $prev === null || $prev[1] !== md5(dn_json($e['items'])));
            } elseif ($prev !== $hash) {
                $write($e, $i);
            }
        }
    };

    $sync('menu', 'dine_menu', $new['menu'], function ($m, $i) {
        db_exec('INSERT INTO dine_menu (id, nama, kategori, harga, emoji, deskripsi, prep, tersedia, urut) VALUES (?,?,?,?,?,?,?,?,?)
                 ON DUPLICATE KEY UPDATE nama=VALUES(nama), kategori=VALUES(kategori), harga=VALUES(harga), emoji=VALUES(emoji), deskripsi=VALUES(deskripsi), prep=VALUES(prep), tersedia=VALUES(tersedia), urut=VALUES(urut)',
            [$m['id'], $m['name'], $m['cat'], $m['price'], $m['emoji'], $m['desc'], $m['prep'], $m['avail'] ? 1 : 0, $i]);
    });
    $sync('tables', 'dine_meja', $new['tables'], function ($t, $i) {
        db_exec('INSERT INTO dine_meja (id, no, zona, kursi, bentuk, pos_x, pos_z, rot, kotor, hold, urut) VALUES (?,?,?,?,?,?,?,?,?,?,?)
                 ON DUPLICATE KEY UPDATE no=VALUES(no), zona=VALUES(zona), kursi=VALUES(kursi), bentuk=VALUES(bentuk), pos_x=VALUES(pos_x), pos_z=VALUES(pos_z), rot=VALUES(rot), kotor=VALUES(kotor), hold=VALUES(hold), urut=VALUES(urut)',
            [$t['id'], $t['no'], $t['zone'], $t['seats'], $t['shape'], $t['x'], $t['z'], $t['rot'], $t['dirty'] ? 1 : 0, $t['hold'] ? dn_json($t['hold']) : null, $i]);
    });
    $sync('orders', 'dine_pesanan', $new['orders'], function ($o, $i, $itemsChanged) {
        db_exec('INSERT INTO dine_pesanan (id, no, jenis, id_meja, pelanggan, status, lunas, id_bayar, subtotal, dibuat_ms, dibuat_at, data) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)
                 ON DUPLICATE KEY UPDATE status=VALUES(status), lunas=VALUES(lunas), id_bayar=VALUES(id_bayar), subtotal=VALUES(subtotal), pelanggan=VALUES(pelanggan), data=VALUES(data)',
            [$o['id'], $o['no'], $o['type'], $o['tableId'], $o['customer'], $o['status'], $o['paid'] ? 1 : 0, $o['payId'], $o['subtotal'], $o['ts']['created'], dn_ms_to_dt($o['ts']['created']), dn_json($o)]);
        if ($itemsChanged) {
            db_exec('DELETE FROM dine_pesanan_item WHERE id_pesanan = ?', [$o['id']]);
            foreach ($o['items'] as $it) {
                db_exec('INSERT INTO dine_pesanan_item (id_pesanan, id_menu, nama, harga, qty, catatan) VALUES (?,?,?,?,?,?)', [$o['id'], $it['menuId'], $it['name'], $it['price'], $it['qty'], $it['note']]);
            }
        }
    });
    $sync('payments', 'dine_bayar', $new['payments'], function ($p, $i) {
        db_exec('INSERT INTO dine_bayar (id, ref, metode, subtotal, diskon, service, pajak, pembulatan, total, oleh, waktu_ms, waktu_at, data) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)
                 ON DUPLICATE KEY UPDATE data=VALUES(data)',
            [$p['id'], $p['ref'], $p['method'], $p['subtotal'], $p['discount'], $p['service'], $p['tax'], $p['rounding'], $p['total'], $p['by'], $p['ts'], dn_ms_to_dt($p['ts']), dn_json($p)]);
    });
    $sync('guests', 'dine_antrian', $new['guests'], function ($g, $i) {
        db_exec('INSERT INTO dine_antrian (id, no, nama, pax, status, dibuat_ms, data) VALUES (?,?,?,?,?,?,?)
                 ON DUPLICATE KEY UPDATE status=VALUES(status), data=VALUES(data)',
            [$g['id'], $g['no'], $g['name'], $g['pax'], $g['status'], $g['ts']['created'], dn_json($g)]);
    });
    // panggilan: tabel dine_panggilan memakai nomor urut (seq) = angka pada id "cN"; tidak dihapus oleh reducer (hanya dipangkas tampilannya)
    foreach ($new['calls'] as $c) {
        if (!isset($hashes['calls'][$c['id']])) {
            db_exec('INSERT INTO dine_panggilan (seq, id, data, waktu_ms) VALUES (?,?,?,?) ON DUPLICATE KEY UPDATE data=VALUES(data)', [(int)substr($c['id'], 1), $c['id'], dn_json($c), $c['ts']]);
        }
    }
    db_exec('DELETE FROM dine_panggilan WHERE waktu_ms < ?', [dn_now_ms() - 7 * 86400000]);

    dn_meta_set('rev', (string)$new['rev']);
}

/**
 * Terapkan satu aksi secara atomik. Mengembalikan ['ok'=>bool, 'error'=>?, 'result'=>?, 'state'=>?, 'rev'=>int, 'noop'=>bool].
 * Waktu aksi (ts) SELALU diisi server.
 */
function dn_dispatch(array $action, ?callable $guard = null): array
{
    $action['ts'] = dn_now_ms();
    return db_tx(function () use ($action, $guard) {
        // kunci global: serialkan semua penulisan
        db()->query("INSERT IGNORE INTO dine_meta (kunci, nilai) VALUES ('rev', '0')");
        db_val("SELECT nilai FROM dine_meta WHERE kunci = 'rev' FOR UPDATE");
        [$state, $hashes] = dn_load_state($action['ts']);
        if ($guard) {
            $g = $guard($state, $action); // boleh mengubah aksi / menolak
            if (is_array($g) && isset($g['error'])) return ['ok' => false, 'error' => $g['error'], 'code' => $g['code'] ?? 403];
            if (is_array($g) && isset($g['action'])) $action = $g['action'];
        }
        $r = dn_apply($state, $action);
        if (!$r['ok']) return ['ok' => false, 'error' => $r['error'], 'code' => 400];
        if (!empty($r['noop'])) return ['ok' => true, 'noop' => true, 'state' => $state, 'rev' => $state['rev'], 'result' => null];
        dn_save_state($r['state'], $hashes, !empty($r['wipe']));
        return ['ok' => true, 'state' => $r['state'], 'rev' => $r['state']['rev'], 'result' => $r['result'] ?? null, 'action' => $action];
    });
}

/** Pasang data awal (kosong/demo) pada database baru. */
function dn_seed(string $mode = 'demo'): void
{
    $state = $mode === 'demo' ? dn_demo_state() : dn_empty_state();
    $state['rev'] = 1;
    db_tx(function () use ($state) {
        db()->query("INSERT IGNORE INTO dine_meta (kunci, nilai) VALUES ('rev', '0')");
        db_val("SELECT nilai FROM dine_meta WHERE kunci = 'rev' FOR UPDATE");
        dn_save_state($state, [], true);
    });
}

/**
 * Versi state untuk publik (tamu/TV/kios): tanpa data pribadi.
 * $mine = id pesanan milik pengunjung ini (dikirim browser), tampil lengkap.
 */
function dn_public_state(array $s, array $mine = []): array
{
    $mine = array_flip($mine);
    $orders = [];
    foreach ($s['orders'] as $o) {
        if (!isset($mine[$o['id']])) {
            $o['customer'] = '';
            $o['note'] = '';
            $o['items'] = array_map(fn($i) => ['note' => ''] + $i, $o['items']);
        }
        $orders[] = $o;
    }
    $tables = array_map(function ($t) {
        if (!empty($t['hold'])) $t['hold'] = ['guestId' => $t['hold']['guestId'] ?? '', 'pax' => $t['hold']['pax'] ?? null, 'ts' => $t['hold']['ts'] ?? 0, 'name' => ''];
        return $t;
    }, $s['tables']);
    $guests = array_map(function ($g) { $g['phone'] = ''; return $g; }, $s['guests']);
    $s['orders'] = $orders;
    $s['tables'] = $tables;
    $s['guests'] = $guests;
    $s['payments'] = [];
    return $s;
}
