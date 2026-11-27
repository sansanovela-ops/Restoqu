<?php
/**
 * POST api/dispatch.php   body: {"action": {...}}
 * Satu pintu untuk semua perubahan data. Aturan SOP ada di includes/dine_core.php; izin peran di dine_role_can().
 *  - Tamu (tanpa login): hanya ORDER_CREATE, GUEST_ADD, dan (bila demoQris aktif) simulasi bayar QRIS untuk pesanannya sendiri.
 *  - Staf: sesuai peran. Wajib header X-CSRF-Token.
 */
require_once dirname(__DIR__) . '/includes/dine_api.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    api_out(['ok' => false, 'error' => 'Metode tidak diizinkan.'], 405);
}
$staff = isLoggedIn() && !empty(ROLE_ROUTES[current_role()]);
if ($staff) {
    if (!empty($_SESSION['must_change_password'])) {
        api_out(['ok' => false, 'error' => 'Ganti password terlebih dahulu.'], 403);
    }
    if (!validate_csrf_token()) {
        unset($_SESSION['flash_message']);
        api_out(['ok' => false, 'error' => 'Sesi tidak valid. Muat ulang halaman.'], 419);
    }
}
$role = $staff ? current_role() : '';
$username = $_SESSION['username'] ?? '';
session_write_close();

if (!dn_is_seeded()) {
    api_out(['ok' => false, 'error' => 'Database belum dipasang.'], 503);
}
$body = api_json_body();
$a = $body['action'] ?? null;
if (!is_array($a) || !isset($a['type']) || !is_string($a['type'])) {
    api_out(['ok' => false, 'error' => 'Aksi tidak valid'], 400);
}
unset($a['ts']); // waktu selalu dari server

if (!$staff && throttled('act:' . client_ip(), 40, 60)) {
    api_out(['ok' => false, 'error' => 'Terlalu banyak permintaan, coba sebentar lagi'], 429);
}

$guard = function (array $state, array $a) use ($staff, $role, $username) {
    if ($staff) {
        if (!dn_role_can($role, $a)) {
            return ['error' => 'Peran ' . (ROLES[$role] ?? $role) . ' tidak diizinkan melakukan aksi ini.', 'code' => 403];
        }
        if ($a['type'] === 'ORDER_PAY') $a['by'] = $username; // jangan percaya nama kasir dari klien
        return ['action' => $a];
    }
    if (in_array($a['type'], DN_PUBLIC_ACTIONS, true)) {
        return ['action' => $a];
    }
    // simulasi QRIS (mode demo): tamu boleh "membayar" SATU pesanannya sendiri via QRIS
    if ($a['type'] === 'ORDER_PAY' && !empty($a['demo']) && !empty($state['settings']['demoQris'])
        && isset($a['ids']) && is_array($a['ids']) && count($a['ids']) === 1 && ($a['method'] ?? '') === 'qris') {
        unset($a['discount'], $a['received'], $a['ref'], $a['expectedTotal']);
        $a['by'] = 'demo-qris';
        return ['action' => $a];
    }
    return ['error' => 'Perlu login staf', 'code' => 401];
};

$r = dn_dispatch($a, $guard);
if (!$r['ok']) {
    api_out(['ok' => false, 'error' => $r['error']], $r['code'] ?? 400);
}
if (!empty($r['action']) && $staff && in_array($r['action']['type'], ['RESET', 'SETTINGS_SET', 'MENU_UPSERT', 'MENU_DELETE', 'TABLE_UPSERT', 'TABLE_DELETE', 'ORDER_CANCEL', 'ORDER_PAY'], true)) {
    $detail = $r['action'];
    unset($detail['ts']);
    audit_log('dine:' . $r['action']['type'], 'dine', $r['action']['id'] ?? ($r['action']['tableId'] ?? ''), $r['action']['type'] === 'RESET' ? ['mode' => $r['action']['mode'] ?? ''] : $detail);
}
$state = $r['state'];
if (!$staff) {
    $mine = isset($a['id']) && is_string($a['id']) ? [$a['id']] : (isset($a['ids']) && is_array($a['ids']) ? array_map('strval', $a['ids']) : []);
    $state = dn_public_state($state, $mine);
}
api_out(['ok' => true, 'rev' => $r['rev'], 'now' => dn_now_ms(), 'result' => $r['result'], 'state' => $state]);
