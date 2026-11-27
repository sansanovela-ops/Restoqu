<?php
/**
 * Akses database (mysqli), pengaturan aplikasi, audit log, dan format umum.
 * Memerlukan PHP 8.2+ (memakai mysqli::execute_query).
 */

function db_connect()
{
    mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
    try {
        $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME, (int)DB_PORT, DB_SOCKET ?: null);
    } catch (mysqli_sql_exception $ex) {
        error_log('[dinein] Koneksi DB gagal: ' . $ex->getMessage());
        http_response_code(500);
        if (PHP_SAPI !== 'cli' && str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'json')) {
            header('Content-Type: application/json; charset=utf-8');
            exit(json_encode(['ok' => false, 'error' => 'Koneksi database gagal.']));
        }
        exit(APP_ENV === 'development'
            ? 'Koneksi database gagal: ' . htmlspecialchars($ex->getMessage())
            : 'Koneksi database gagal. Periksa config/local.php atau hubungi administrator.');
    }
    $conn->set_charset('utf8mb4');
    $conn->query("SET time_zone = '+07:00'");
    return $conn;
}

/** true bila database bisa dihubungi dan skema Dine-In sudah ada (tanpa menghentikan skrip bila gagal). */
function db_ready(): bool
{
    try {
        mysqli_report(MYSQLI_REPORT_OFF);
        $c = @new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME, (int)DB_PORT, DB_SOCKET ?: null);
        if ($c->connect_errno) return false;
        $r = $c->query("SHOW TABLES LIKE 'dine_meta'");
        $ok = $r && $r->num_rows > 0;
        $c->close();
        return $ok;
    } catch (Throwable $e) {
        return false;
    }
}

/** Koneksi bersama. */
function db(): mysqli
{
    static $conn = null;
    if ($conn === null) {
        $conn = db_connect();
    }
    return $conn;
}

function db_all(string $sql, array $params = []): array
{
    $res = db()->execute_query($sql, $params);
    return $res ? $res->fetch_all(MYSQLI_ASSOC) : [];
}

function db_one(string $sql, array $params = []): ?array
{
    $res = db()->execute_query($sql, $params);
    $row = $res ? $res->fetch_assoc() : null;
    return $row ?: null;
}

function db_val(string $sql, array $params = [])
{
    $row = db_one($sql, $params);
    return $row ? reset($row) : null;
}

/** Jalankan INSERT/UPDATE/DELETE; mengembalikan jumlah baris terpengaruh. */
function db_exec(string $sql, array $params = []): int
{
    db()->execute_query($sql, $params);
    return db()->affected_rows;
}

function db_insert_id(): int
{
    return (int)db()->insert_id;
}

/** Jalankan callback dalam transaksi; rollback + lempar ulang bila gagal. */
function db_tx(callable $fn)
{
    $c = db();
    $c->begin_transaction();
    try {
        $r = $fn($c);
        $c->commit();
        return $r;
    } catch (Throwable $t) {
        $c->rollback();
        throw $t;
    }
}

function db_table_exists(string $table): bool
{
    return (bool)db_val('SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = DATABASE() AND table_name = ?', [$table]);
}

/** ID string unik, mis. U251126142501a3. */
function new_id(string $prefix, int $rand = 3): string
{
    static $dipakai = [];
    for ($i = 0; $i < 50; $i++) {
        $id = $prefix . date('ymdHis') . ($rand > 0 ? substr(bin2hex(random_bytes(4)), 0, $rand) : '');
        if (!isset($dipakai[$id])) {
            return $dipakai[$id] = $id;
        }
    }
    return $id;
}

// ---------------------------------------------------------------------
// PENGATURAN (tabel pengaturan: kunci => nilai)
// ---------------------------------------------------------------------

function settings_cache(?array $replace = null): array
{
    static $cache = null;
    if ($replace !== null) {
        $cache = $replace;
    }
    if ($cache === null) {
        $cache = [];
        try {
            foreach (db_all('SELECT kunci, nilai FROM pengaturan') as $r) {
                $cache[$r['kunci']] = $r['nilai'];
            }
        } catch (Throwable $e) {
            // tabel belum ada (sebelum migrasi) -> pakai default
        }
    }
    return $cache;
}

function setting(string $key, $default = null)
{
    $c = settings_cache();
    return array_key_exists($key, $c) && $c[$key] !== null && $c[$key] !== '' ? $c[$key] : $default;
}

function setting_set(string $key, $value, ?string $group = null): void
{
    db_exec(
        'INSERT INTO pengaturan (kunci, nilai, kelompok) VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE nilai = VALUES(nilai)',
        [$key, (string)$value, $group ?? 'umum']
    );
    $c = settings_cache();
    $c[$key] = (string)$value;
    settings_cache($c);
}

// ---------------------------------------------------------------------
// AUDIT LOG
// ---------------------------------------------------------------------

function audit_log(string $aksi, string $tabel = '', $ref = '', $detail = ''): void
{
    try {
        db_exec(
            'INSERT INTO audit_log (id_user, username, aksi, tabel, ref, detail, ip) VALUES (?,?,?,?,?,?,?)',
            [
                $_SESSION['user_id'] ?? null,
                $_SESSION['username'] ?? null,
                $aksi,
                $tabel,
                mb_substr((string)$ref, 0, 80),
                mb_substr(is_array($detail) ? json_encode($detail, JSON_UNESCAPED_UNICODE) : (string)$detail, 0, 1000),
                function_exists('client_ip') ? client_ip() : ($_SERVER['REMOTE_ADDR'] ?? null),
            ]
        );
    } catch (Throwable $e) {
        error_log('[dinein] audit_log gagal: ' . $e->getMessage());
    }
}

// ---------------------------------------------------------------------
// FORMAT
// ---------------------------------------------------------------------

function rupiah($n, bool $prefix = true): string
{
    return ($prefix ? 'Rp ' : '') . number_format((float)$n, 0, ',', '.');
}

function valid_date($d): bool
{
    $dt = DateTime::createFromFormat('Y-m-d', (string)$d);
    return $dt && $dt->format('Y-m-d') === $d;
}
