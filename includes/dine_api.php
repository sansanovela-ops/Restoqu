<?php
/** Pembantu endpoint JSON Dine-In: izin per peran, respons, pembatasan laju. */
require_once __DIR__ . '/functions.php';
require_once __DIR__ . '/dine_repo.php';

function api_out(array $data, int $code = 200): void
{
    if (!headers_sent()) {
        http_response_code($code);
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        header('X-Content-Type-Options: nosniff');
    }
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/** Baca isi JSON permintaan (maks 64 KB). */
function api_json_body(int $max = 65536): array
{
    $raw = file_get_contents('php://input', false, null, 0, $max + 1);
    if ($raw === false || strlen($raw) > $max) {
        api_out(['ok' => false, 'error' => 'Data terlalu besar.'], 413);
    }
    $j = json_decode($raw === '' ? '{}' : $raw, true);
    if (!is_array($j)) {
        api_out(['ok' => false, 'error' => 'Data tidak valid.'], 400);
    }
    return $j;
}

/** Apakah peran ini boleh menjalankan aksi tersebut? (server adalah satu-satunya penjaga) */
function dn_role_can(string $role, array $a): bool
{
    $t = $a['type'] ?? '';
    $to = $a['to'] ?? '';
    return match ($role) {
        'admin' => true,
        'manajer' => $t !== 'RESET',
        'kasir' => in_array($t, ['ORDER_CREATE', 'ORDER_PAY', 'ORDER_CANCEL', 'TABLE_CLEAN', 'TABLE_RELEASE', 'GUEST_ADD', 'GUEST_CALL', 'GUEST_SEAT', 'GUEST_SKIP', 'GUEST_CANCEL'], true)
            || ($t === 'ORDER_STATUS' && in_array($to, ['served', 'done'], true)),
        'dapur' => in_array($t, ['ORDER_REWIND', 'MENU_AVAIL'], true) || ($t === 'ORDER_STATUS' && in_array($to, ['cooking', 'ready'], true)),
        'pelayan' => in_array($t, ['ORDER_CREATE', 'TABLE_CLEAN', 'TABLE_RELEASE', 'GUEST_SEAT', 'GUEST_CALL'], true)
            || ($t === 'ORDER_STATUS' && in_array($to, ['served', 'done'], true)),
        'host' => in_array($t, ['ORDER_CREATE', 'TABLE_RELEASE', 'GUEST_ADD', 'GUEST_CALL', 'GUEST_SEAT', 'GUEST_SKIP', 'GUEST_CANCEL'], true),
        default => false,
    };
}

/** id pesanan milik pengunjung (dari parameter ?mine=a,b,c), dibatasi jumlah & panjangnya. */
function api_mine_ids(?string $csv): array
{
    $out = [];
    foreach (explode(',', (string)$csv) as $id) {
        $id = trim($id);
        if ($id !== '' && strlen($id) <= 40 && preg_match('/^[A-Za-z0-9_-]+$/', $id)) $out[] = $id;
        if (count($out) >= 20) break;
    }
    return $out;
}
