# Panduan Integrasi Payment Gateway: Midtrans atau Xendit

Panduan ini menjelaskan cara menyambungkan **pembayaran online pesan antar** RESTOQU ke **Midtrans (Snap)** atau **Xendit (Invoice)**. Setelah terpasang, pelanggan yang memilih bayar online menekan **Bayar sekarang**, membayar dengan QRIS, e-wallet, virtual account, atau kartu di halaman gateway, lalu pesanan **otomatis tercatat lunas**. Kasir tidak perlu lagi mengecek mutasi dan menekan "Tandai lunas".

> **Catatan versi terbaru (Desember 2026): bawaan pesan antar = COD + transfer rekening.**
> Tanpa gateway, pelanggan pesan antar hanya bisa memilih **Bayar di tempat (COD)** atau **Transfer rekening**. Untuk transfer, pelanggan wajib mengunggah foto bukti di aplikasi pelanggan, lalu kasir menekan **Tandai lunas** atau **Tolak bukti transfer** (lihat PANDUAN-PENGGUNA). Pilihan QRIS dan tombol simulasinya sudah dihapus dari pesan antar.
>
> Panduan ini **opsional**, untuk Anda yang ingin menambah pembayaran online otomatis. Karena itu ada tiga penyesuaian:
> 1. Migrasi `005` sudah dipakai fitur bukti transfer, jadi migrasi gateway di panduan ini bernomor **`006_pembayaran_gateway`**.
> 2. Kode di bawah memakai kunci metode `qris` untuk "bayar online". Tambahkan kembali kunci itu di `includes/antar.php`:
>    `const ANTAR_METODE = ['cod' => 'Bayar di tempat (tunai)', 'transfer' => 'Transfer rekening', 'qris' => 'Bayar online (QRIS/e-wallet/VA)'];`
>    Aturan lain tidak perlu diubah: pesanan non-COD tetap baru bisa diterima setelah lunas, dan unggah bukti hanya berlaku untuk metode `transfer`.
> 3. Langkah 7 (mematikan simulasi QRIS) hanya relevan untuk layar tamu **dine-in**; pesan antar tidak lagi punya tombol simulasi.

Pilih **salah satu** gateway. Kode di panduan ini mendukung keduanya; Anda tinggal memilih lewat satu baris di `config/local.php`.

> **Sudah diuji.** Kode di panduan ini sudah dijalankan pada salinan RESTOQU: tanda tangan Midtrans dan token Xendit yang salah ditolak (401), notifikasi ganda tidak menggandakan pencatatan, jumlah bayar yang tidak cocok tidak membuat pesanan lunas, dan tombol bayar menampilkan pesan yang jelas bila gateway tidak bisa dihubungi. Uji ke server sandbox Midtrans/Xendit yang sesungguhnya tetap harus Anda lakukan di langkah 8, karena server pengujian kami tidak terhubung ke internet.

**Daftar isi**

1. [Cara kerja](#1-cara-kerja)
2. [Midtrans atau Xendit?](#2-midtrans-atau-xendit)
3. [Persiapan](#3-persiapan)
4. [Langkah 1 — Isi kunci API di config/local.php](#langkah-1--isi-kunci-api-di-configlocalphp)
5. [Langkah 2 — Tambah tabel pembayaran (migrasi 006)](#langkah-2--tambah-tabel-pembayaran-migrasi-006)
6. [Langkah 3 — Buat includes/payment.php](#langkah-3--buat-includespaymentphp)
7. [Langkah 4 — Buat penerima notifikasi (webhook)](#langkah-4--buat-penerima-notifikasi-webhook)
8. [Langkah 5 — Tombol "Bayar sekarang" untuk pelanggan](#langkah-5--tombol-bayar-sekarang-untuk-pelanggan)
9. [Langkah 6 — Atur dashboard gateway](#langkah-6--atur-dashboard-gateway)
10. [Langkah 7 — Matikan simulasi QRIS](#langkah-7--matikan-simulasi-qris)
11. [Langkah 8 — Uji di sandbox](#langkah-8--uji-di-sandbox)
12. [Langkah 9 — Pindah ke produksi (go-live)](#langkah-9--pindah-ke-produksi-go-live)
13. [Keamanan](#keamanan)
14. [Masalah umum](#masalah-umum)
15. [Bagaimana dengan pembayaran dine-in?](#bagaimana-dengan-pembayaran-dine-in)
16. [Sumber resmi](#sumber-resmi)

---

## 1. Cara kerja

```mermaid
sequenceDiagram
  autonumber
  actor P as Pelanggan
  participant R as RESTOQU
  participant G as Midtrans / Xendit
  actor K as Kasir

  P->>R: Checkout, pilih "QRIS / bayar online"
  R-->>P: Pesanan A-012 · Menunggu konfirmasi
  P->>R: Tekan "Bayar sekarang"
  R->>G: Buat tagihan (jumlah = total pesanan, dihitung server)
  G-->>R: URL halaman bayar
  R-->>P: Arahkan ke halaman bayar gateway
  P->>G: Bayar (QRIS / e-wallet / VA / kartu)
  G->>R: Notifikasi server-ke-server (webhook)
  R->>R: Verifikasi tanda tangan/token, cek ulang status ke gateway, cocokkan jumlah
  R->>R: Pesanan ditandai LUNAS + riwayat + audit log
  G-->>P: Kembali ke halaman pesanan RESTOQU
  R-->>K: Pesanan lunas muncul, tombol "Terima pesanan" aktif
```

Prinsip penting:

- **Status lunas hanya dari webhook yang terverifikasi.** Halaman "kembali ke situs" setelah membayar bisa dipalsukan, jadi tidak dipakai untuk menandai lunas.
- **Jumlah tagihan dihitung server** dari total pesanan (subtotal + pajak + ongkir ± pembulatan). Notifikasi yang jumlahnya berbeda **tidak** membuat pesanan lunas.
- **Aman diulang.** Gateway bisa mengirim notifikasi lebih dari sekali; pesanan tetap tercatat lunas satu kali.
- Aturan lama tetap berlaku: kasir baru bisa menekan **Terima pesanan** untuk pesanan QRIS setelah lunas.

---

## 2. Midtrans atau Xendit?

| | Midtrans (Snap) | Xendit (Invoice) |
|---|---|---|
| Halaman bayar | Snap: halaman/pop-up bayar Midtrans | Checkout page Xendit |
| Metode umum | QRIS, GoPay, ShopeePay, VA bank, kartu, gerai retail, paylater | QRIS, OVO, DANA, ShopeePay, LinkAja, VA bank, kartu, gerai retail |
| Verifikasi webhook | Tanda tangan **SHA512** (`signature_key`) | Token tetap di header **`x-callback-token`** |
| Mode uji | Sandbox (kunci `SB-Mid-…`) + simulator | Test mode (kunci `xnd_development_…`) + tombol simulasi |
| Endpoint di RESTOQU | `api/pay_midtrans.php` | `api/pay_xendit.php` |

Biaya transaksi dan syarat aktivasi berubah dari waktu ke waktu, jadi cek halaman harga masing-masing gateway sebelum memilih. Keduanya mensyaratkan verifikasi usaha (KYC) sebelum bisa menerima uang sungguhan.

---

## 3. Persiapan

| Kebutuhan | Keterangan |
|---|---|
| Akun gateway | Daftar di [dashboard.midtrans.com](https://dashboard.midtrans.com) **atau** [dashboard.xendit.co](https://dashboard.xendit.co). Mode uji bisa dipakai sebelum verifikasi usaha selesai. |
| Domain HTTPS publik | Gateway harus bisa menghubungi server Anda. Xendit menolak URL `localhost` dan URL dengan nomor port. Untuk uji dari komputer sendiri, pakai tunnel seperti ngrok atau Cloudflare Tunnel. |
| PHP | Ekstensi **`curl`** aktif (cek: `php -m | grep curl`). Di aaPanel: App Store → PHP → Setting → Install extensions. |
| Backup | Backup database dan folder aplikasi sebelum mengubah kode. |
| Uji dulu | Kerjakan semua langkah di server uji/staging dengan kunci sandbox. Pindah ke kunci produksi hanya di langkah 9. |

File yang akan dibuat atau diubah:

```
config/local.php            ← tambah kunci API (tidak ikut git)
database/migrations.php     ← tambah migrasi 006_pembayaran_gateway
includes/payment.php        ← BARU: buat tagihan & tandai lunas
api/pay_midtrans.php        ← BARU: webhook Midtrans
api/pay_xendit.php          ← BARU: webhook Xendit
pelanggan/pesanan.php       ← tambah tombol "Bayar sekarang"
```

---

## Langkah 1 — Isi kunci API di config/local.php

Tambahkan baris berikut di **akhir** `config/local.php`. Jangan hapus isi yang sudah ada.

**Midtrans** — kunci ada di Dashboard Midtrans → pilih lingkungan **Sandbox** → **Settings → Access Keys**:

```php
define('PAYMENT_GATEWAY', 'midtrans');
define('MIDTRANS_SERVER_KEY', 'SB-Mid-server-xxxxxxxxxxxxxxxx');  // RAHASIA, hanya di server
define('MIDTRANS_CLIENT_KEY', 'SB-Mid-client-xxxxxxxxxxxxxxxx');  // opsional (hanya untuk Snap pop-up)
define('MIDTRANS_PRODUCTION', false);                             // true hanya saat go-live
```

**Xendit** — kunci ada di Dashboard Xendit (mode **Test**) → **Settings → Developers → API Keys**. Buat Secret Key dengan izin **Write** untuk produk *Money-In*. Token webhook ada di **Settings → Developers → Webhooks → View Webhook Verification Token**:

```php
define('PAYMENT_GATEWAY', 'xendit');
define('XENDIT_SECRET_KEY', 'xnd_development_xxxxxxxxxxxxxxxx');   // RAHASIA
define('XENDIT_CALLBACK_TOKEN', 'token-verifikasi-webhook-dari-dashboard');
```

Pengaturan opsional (boleh tidak diisi):

```php
define('PAYMENT_EXPIRY_MENIT', 30);   // batas waktu bayar, bawaan 30 menit
define('PAYMENT_CEK_STATUS', true);   // cek ulang status ke API gateway (biarkan true)
```

> `config/local.php` sudah dikecualikan dari git. **Jangan pernah** menaruh Server Key atau Secret Key di file lain, di JavaScript, atau di repositori.

---

## Langkah 2 — Tambah tabel pembayaran (migrasi 006)

Buka `database/migrations.php`. Tambahkan blok berikut **tepat sebelum** baris `];` paling akhir (setelah migrasi `004_foto_menu`):

```php
    '006_pembayaran_gateway' => function (array &$log) {
        mg_create('CREATE TABLE IF NOT EXISTS pembayaran_gateway (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            id_antar BIGINT UNSIGNED NOT NULL,
            gateway VARCHAR(20) NOT NULL,
            ref VARCHAR(50) NOT NULL,
            jumlah INT NOT NULL,
            status VARCHAR(20) NOT NULL DEFAULT "pending",
            gateway_id VARCHAR(100) NULL,
            url VARCHAR(500) NULL,
            dibuat_at DATETIME NOT NULL,
            diubah_at DATETIME NOT NULL,
            UNIQUE KEY uq_ref (ref),
            KEY idx_antar (id_antar)
        ) {ENGINE}');
        $log[] = '  + tabel pembayaran_gateway';
    },
```

Tabel ini mencatat setiap tagihan: pesanan mana, gateway, nomor referensi unik, jumlah, status (`pending`, `lunas`, `expire`, `selisih`, …), dan URL bayar.

Jalankan migrasi: login admin → **Administrasi → Pembaruan Database** (banner kuning akan muncul), atau lewat terminal:

```bash
php install/install.php
```

Hasilnya harus menampilkan `→ 006_pembayaran_gateway` dan `+ tabel pembayaran_gateway`.

---

## Langkah 3 — Buat includes/payment.php

Buat file baru `includes/payment.php` dengan isi berikut. File ini tidak memerlukan library tambahan (tanpa Composer); cukup ekstensi `curl`.

```php
<?php
/**
 * Integrasi payment gateway untuk pesan antar: Midtrans (Snap) atau Xendit (Invoice).
 * Aktif bila PAYMENT_GATEWAY diisi 'midtrans' atau 'xendit' di config/local.php.
 *
 * Alur: pelanggan menekan "Bayar sekarang" → server membuat tagihan di gateway → pelanggan diarahkan ke halaman bayar
 * → gateway mengirim notifikasi ke api/pay_midtrans.php / api/pay_xendit.php → pesanan ditandai LUNAS.
 * Status lunas HANYA ditentukan oleh notifikasi server-ke-server yang terverifikasi, bukan oleh redirect browser.
 */
require_once __DIR__ . '/antar.php';

defined('PAYMENT_GATEWAY') || define('PAYMENT_GATEWAY', '');
defined('MIDTRANS_SERVER_KEY') || define('MIDTRANS_SERVER_KEY', '');
defined('MIDTRANS_CLIENT_KEY') || define('MIDTRANS_CLIENT_KEY', '');
defined('MIDTRANS_PRODUCTION') || define('MIDTRANS_PRODUCTION', false);
defined('XENDIT_SECRET_KEY') || define('XENDIT_SECRET_KEY', '');
defined('XENDIT_CALLBACK_TOKEN') || define('XENDIT_CALLBACK_TOKEN', '');
// Cek ulang status ke API gateway setiap menerima notifikasi (disarankan tetap true di produksi).
defined('PAYMENT_CEK_STATUS') || define('PAYMENT_CEK_STATUS', true);
// Batas waktu bayar (menit).
defined('PAYMENT_EXPIRY_MENIT') || define('PAYMENT_EXPIRY_MENIT', 30);

/** Nama gateway aktif ('midtrans' / 'xendit') atau '' bila tidak aktif atau kunci belum diisi. */
function pg_aktif(): string
{
    if (PAYMENT_GATEWAY === 'midtrans' && MIDTRANS_SERVER_KEY !== '') return 'midtrans';
    if (PAYMENT_GATEWAY === 'xendit' && XENDIT_SECRET_KEY !== '' && XENDIT_CALLBACK_TOKEN !== '') return 'xendit';
    return '';
}

/** Permintaan HTTP JSON ke API gateway. Mengembalikan [kode HTTP, array respons|null]. */
function pg_http(string $method, string $url, string $basicUser, ?array $body = null): array
{
    $ch = curl_init($url);
    $headers = ['Accept: application/json', 'Content-Type: application/json', 'Authorization: Basic ' . base64_encode($basicUser . ':')];
    curl_setopt_array($ch, [
        CURLOPT_CUSTOMREQUEST => $method,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_CONNECTTIMEOUT => 10,
        CURLOPT_TIMEOUT => 20,
    ]);
    if ($body !== null) {
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
    }
    $raw = curl_exec($ch);
    $code = (int)curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
    if ($raw === false) {
        error_log('[payment] ' . $method . ' ' . $url . ' gagal: ' . curl_error($ch));
    }
    curl_close($ch);
    $json = is_string($raw) ? json_decode($raw, true) : null;
    return [$code, is_array($json) ? $json : null];
}

function pg_midtrans_host(string $jenis): string
{
    // $jenis: 'app' (Snap) atau 'api' (Status API)
    return 'https://' . $jenis . (MIDTRANS_PRODUCTION ? '' : '.sandbox') . '.midtrans.com';
}

/**
 * Buat (atau pakai ulang) tagihan untuk pesanan antar. Mengembalikan ['ok'=>true,'url'=>...] atau ['ok'=>false,'error'=>...].
 * Syarat: pesanan milik pelanggan ini, metode 'qris' (bayar online), status menunggu, belum lunas.
 */
function pg_buat_tagihan(int $idAntar, array $pelanggan): array
{
    $gw = pg_aktif();
    if ($gw === '') return ['ok' => false, 'error' => 'Pembayaran online belum diaktifkan.'];
    $o = antar_get($idAntar);
    if (!$o || (int)$o['id_pelanggan'] !== (int)$pelanggan['id']) return ['ok' => false, 'error' => 'Pesanan tidak ditemukan.'];
    if ($o['metode_bayar'] !== 'qris' || $o['status_bayar'] === 'lunas' || $o['status'] !== 'menunggu') {
        return ['ok' => false, 'error' => 'Pesanan ini tidak bisa dibayar online.'];
    }
    $total = (int)$o['total'];

    // Pakai ulang tagihan yang masih berlaku agar tidak membuat transaksi ganda.
    $lama = db_one("SELECT * FROM pembayaran_gateway WHERE id_antar = ? AND gateway = ? AND status = 'pending' AND jumlah = ?
                    AND dibuat_at > (NOW() - INTERVAL ? MINUTE) ORDER BY id DESC LIMIT 1", [$idAntar, $gw, $total, PAYMENT_EXPIRY_MENIT - 2]);
    if ($lama && $lama['url']) return ['ok' => true, 'url' => $lama['url']];

    $ref = 'RQ-' . $o['id'] . '-' . date('ymdHis') . '-' . bin2hex(random_bytes(2)); // unik, ≤ 50 karakter
    $nama = brand()['nama'];
    $kembali = url('pelanggan/pesanan.php?id=' . (int)$o['id']);
    $telepon = (string)$pelanggan['telepon'];

    if ($gw === 'midtrans') {
        $body = [
            'transaction_details' => ['order_id' => $ref, 'gross_amount' => $total],
            // Satu baris ringkasan agar jumlah item selalu sama dengan gross_amount (pajak/ongkir/pembulatan sudah termasuk).
            'item_details' => [['id' => $o['no'], 'price' => $total, 'quantity' => 1, 'name' => mb_substr('Pesanan ' . $o['no'] . ' ' . $nama, 0, 50)]],
            'customer_details' => array_filter(['first_name' => mb_substr($pelanggan['nama'], 0, 50), 'phone' => $telepon, 'email' => $pelanggan['email'] ?: null]),
            'callbacks' => ['finish' => $kembali],
            'expiry' => ['unit' => 'minutes', 'duration' => PAYMENT_EXPIRY_MENIT],
            // Opsional: batasi metode, mis. hanya QRIS & e-wallet:
            // 'enabled_payments' => ['other_qris', 'gopay', 'shopeepay'],
        ];
        [$code, $res] = pg_http('POST', pg_midtrans_host('app') . '/snap/v1/transactions', MIDTRANS_SERVER_KEY, $body);
        if ($code !== 201 || empty($res['redirect_url'])) {
            error_log('[payment] midtrans ' . $code . ' ' . json_encode($res));
            return ['ok' => false, 'error' => 'Gagal membuat tagihan Midtrans. Coba lagi beberapa saat.'];
        }
        $gwId = (string)($res['token'] ?? '');
        $payUrl = (string)$res['redirect_url'];
    } else {
        $hp = preg_match('/^0\d+$/', $telepon) ? '+62' . substr($telepon, 1) : $telepon;
        $body = [
            'external_id' => $ref,
            'amount' => $total,
            'currency' => 'IDR',
            'description' => 'Pesanan ' . $o['no'] . ' - ' . $nama,
            'invoice_duration' => PAYMENT_EXPIRY_MENIT * 60,
            'customer' => array_filter(['given_names' => mb_substr($pelanggan['nama'], 0, 50), 'mobile_number' => $hp, 'email' => $pelanggan['email'] ?: null]),
            'success_redirect_url' => $kembali,
            'failure_redirect_url' => $kembali,
            // Opsional: 'payment_methods' => ['QRIS', 'OVO', 'DANA', 'SHOPEEPAY'],
        ];
        [$code, $res] = pg_http('POST', 'https://api.xendit.co/v2/invoices', XENDIT_SECRET_KEY, $body);
        if ($code !== 200 || empty($res['invoice_url'])) {
            error_log('[payment] xendit ' . $code . ' ' . json_encode($res));
            return ['ok' => false, 'error' => 'Gagal membuat tagihan Xendit. Coba lagi beberapa saat.'];
        }
        $gwId = (string)($res['id'] ?? '');
        $payUrl = (string)$res['invoice_url'];
    }
    $now = date('Y-m-d H:i:s');
    db_exec('INSERT INTO pembayaran_gateway (id_antar, gateway, ref, jumlah, status, gateway_id, url, dibuat_at, diubah_at) VALUES (?,?,?,?,?,?,?,?,?)',
        [$idAntar, $gw, $ref, $total, 'pending', $gwId, $payUrl, $now, $now]);
    return ['ok' => true, 'url' => $payUrl];
}

/**
 * Tandai lunas dari notifikasi gateway yang SUDAH diverifikasi. Idempoten (notifikasi ganda aman).
 * Mengembalikan 'lunas', 'sudah', 'abaikan' (ref tidak dikenal), atau 'selisih' (jumlah tidak cocok).
 */
function pg_tandai_lunas(string $gw, string $ref, int $dibayar, string $gwId = ''): string
{
    return db_tx(function () use ($gw, $ref, $dibayar, $gwId) {
        $p = db_one('SELECT * FROM pembayaran_gateway WHERE ref = ? AND gateway = ? FOR UPDATE', [$ref, $gw]);
        if (!$p) return 'abaikan';
        $o = db_one('SELECT * FROM antar_pesanan WHERE id = ? FOR UPDATE', [$p['id_antar']]);
        if (!$o) return 'abaikan';
        $now = date('Y-m-d H:i:s');
        if ($dibayar !== (int)$p['jumlah'] || $dibayar !== (int)$o['total']) {
            db_exec("UPDATE pembayaran_gateway SET status = 'selisih', diubah_at = ? WHERE id = ?", [$now, $p['id']]);
            audit_log('payment:selisih', 'antar_pesanan', $o['id'], "$gw $ref dibayar $dibayar, tagihan {$p['jumlah']}, total {$o['total']}");
            return 'selisih';
        }
        db_exec("UPDATE pembayaran_gateway SET status = 'lunas', gateway_id = COALESCE(NULLIF(?, ''), gateway_id), diubah_at = ? WHERE id = ?", [$gwId, $now, $p['id']]);
        if ($o['status_bayar'] === 'lunas') return 'sudah';
        db_exec("UPDATE antar_pesanan SET status_bayar = 'lunas', dibayar_at = ?, diubah_at = ? WHERE id = ?", [$now, $now, $o['id']]);
        db_exec('INSERT INTO antar_log (id_pesanan, dari, ke, oleh, catatan, waktu) VALUES (?,?,?,?,?,?)',
            [$o['id'], $o['status'], $o['status'], ucfirst($gw), 'Lunas via ' . ucfirst($gw) . ' (' . $ref . ')', $now]);
        audit_log('payment:lunas', 'antar_pesanan', $o['id'], "$gw $ref");
        antar_bump_rev();
        return 'lunas';
    });
}

/** Catat tagihan gagal/kedaluwarsa (pesanan tidak dibatalkan otomatis; pelanggan bisa membuat tagihan baru). */
function pg_tandai_status(string $gw, string $ref, string $status): void
{
    db_exec("UPDATE pembayaran_gateway SET status = ?, diubah_at = NOW() WHERE ref = ? AND gateway = ? AND status = 'pending'", [$status, $ref, $gw]);
}
```

Penjelasan singkat:

- **`pg_aktif()`** mengembalikan `midtrans`/`xendit` hanya jika kuncinya lengkap. Jika kosong, fitur bayar online tidak tampil.
- **`pg_buat_tagihan()`** hanya mau membuat tagihan untuk pesanan milik pelanggan itu sendiri, bermetode `qris`, berstatus *Menunggu konfirmasi*, dan belum lunas. Tagihan yang masih berlaku dipakai ulang agar pelanggan yang menekan tombol dua kali tidak mendapat dua transaksi.
  - **Midtrans:** `POST https://app.sandbox.midtrans.com/snap/v1/transactions` (produksi: `app.midtrans.com`). Total dikirim sebagai satu baris item agar jumlah item selalu sama dengan `gross_amount`; Midtrans menolak permintaan yang jumlah itemnya berbeda.
  - **Xendit:** `POST https://api.xendit.co/v2/invoices`. Mode test atau live ditentukan oleh jenis Secret Key, bukan oleh URL.
- **`pg_tandai_lunas()`** menandai lunas di dalam transaksi database, mencocokkan jumlah dengan tagihan **dan** total pesanan, mencatat riwayat pesanan ("Lunas via Midtrans/Xendit") dan audit log, lalu membuat layar kasir dan pelanggan memuat ulang otomatis.

---

## Langkah 4 — Buat penerima notifikasi (webhook)

Buat **salah satu** file sesuai gateway yang dipakai (atau keduanya; file yang tidak aktif otomatis menjawab 404).

### 4a. Midtrans — `api/pay_midtrans.php`

```php
<?php
/**
 * POST api/pay_midtrans.php — Payment Notification URL Midtrans.
 * Isi di Dashboard Midtrans: Settings → Configuration → Payment Notification URL
 *   https://resto.domainanda.com/api/pay_midtrans.php
 */
require_once dirname(__DIR__) . '/includes/dine_api.php';
require_once dirname(__DIR__) . '/includes/payment.php';
session_write_close();

if (pg_aktif() !== 'midtrans') api_out(['ok' => false], 404);
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') api_out(['ok' => false], 405);
if (throttled('pg:midtrans:' . client_ip(), 300, 60)) api_out(['ok' => false], 429);

$n = api_json_body();
$orderId = (string)($n['order_id'] ?? '');
$statusCode = (string)($n['status_code'] ?? '');
$gross = (string)($n['gross_amount'] ?? '');
$sig = (string)($n['signature_key'] ?? '');

// 1. Verifikasi tanda tangan: SHA512(order_id + status_code + gross_amount + ServerKey)
$hitung = hash('sha512', $orderId . $statusCode . $gross . MIDTRANS_SERVER_KEY);
if ($orderId === '' || $sig === '' || !hash_equals($hitung, $sig)) {
    audit_log('payment:tanda_tangan_salah', 'pembayaran_gateway', $orderId, client_ip());
    api_out(['ok' => false, 'error' => 'signature'], 401);
}

// 2. (Disarankan) cek ulang status langsung ke Midtrans — data notifikasi tidak dipercaya mentah-mentah.
if (PAYMENT_CEK_STATUS) {
    [$code, $s] = pg_http('GET', pg_midtrans_host('api') . '/v2/' . rawurlencode($orderId) . '/status', MIDTRANS_SERVER_KEY);
    if ($code !== 200 || !$s || ($s['order_id'] ?? '') !== $orderId) {
        api_out(['ok' => false, 'error' => 'status_api'], 503); // Midtrans akan mengirim ulang
    }
    $n = $s;
}

$status = (string)($n['transaction_status'] ?? '');
$fraud = (string)($n['fraud_status'] ?? 'accept');
$jumlah = (int)round((float)($n['gross_amount'] ?? 0));

if ($status === 'settlement' || ($status === 'capture' && $fraud === 'accept')) {
    $hasil = pg_tandai_lunas('midtrans', $orderId, $jumlah, (string)($n['transaction_id'] ?? ''));
} elseif (in_array($status, ['expire', 'cancel', 'deny', 'failure'], true)) {
    pg_tandai_status('midtrans', $orderId, $status);
    $hasil = $status;
} else {
    $hasil = 'menunggu'; // pending / authorize / challenge
}
api_out(['ok' => true, 'hasil' => $hasil]); // selalu 200 agar Midtrans tidak mengulang notifikasi yang sudah diproses
```

Yang dilakukan:

1. **Verifikasi tanda tangan** sesuai dokumentasi Midtrans: `SHA512(order_id + status_code + gross_amount + ServerKey)` dibandingkan dengan `signature_key`. Nilai `gross_amount` dipakai persis seperti yang dikirim (mis. `"71600.00"`).
2. **Cek ulang status** ke `GET https://api.sandbox.midtrans.com/v2/{order_id}/status` (produksi: `api.midtrans.com`). Jika Status API tidak bisa dihubungi, endpoint menjawab 503 dan Midtrans akan mengirim ulang notifikasi.
3. **Lunas** bila `transaction_status` = `settlement`, atau `capture` dengan `fraud_status` = `accept` (kartu). Status `pending` diabaikan; `expire`, `cancel`, `deny`, `failure` hanya dicatat pada tagihan (pesanan tidak dibatalkan otomatis, pelanggan bisa membuat tagihan baru).

### 4b. Xendit — `api/pay_xendit.php`

```php
<?php
/**
 * POST api/pay_xendit.php — Callback "Invoices paid" Xendit.
 * Isi di Dashboard Xendit: Settings → Webhooks → Invoices → Invoices paid
 *   https://resto.domainanda.com/api/pay_xendit.php
 */
require_once dirname(__DIR__) . '/includes/dine_api.php';
require_once dirname(__DIR__) . '/includes/payment.php';
session_write_close();

if (pg_aktif() !== 'xendit') api_out(['ok' => false], 404);
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') api_out(['ok' => false], 405);
if (throttled('pg:xendit:' . client_ip(), 300, 60)) api_out(['ok' => false], 429);

// 1. Verifikasi token: header x-callback-token harus sama dengan Webhook Verification Token di dashboard.
$token = (string)($_SERVER['HTTP_X_CALLBACK_TOKEN'] ?? '');
if ($token === '' || !hash_equals(XENDIT_CALLBACK_TOKEN, $token)) {
    audit_log('payment:token_salah', 'pembayaran_gateway', '', client_ip());
    api_out(['ok' => false, 'error' => 'token'], 401);
}

$c = api_json_body();
$ref = (string)($c['external_id'] ?? '');
$invId = (string)($c['id'] ?? '');
if ($ref === '' || $invId === '') api_out(['ok' => true, 'hasil' => 'abaikan']); // mis. tes webhook dari dashboard

// 2. (Disarankan) ambil ulang invoice langsung dari Xendit.
if (PAYMENT_CEK_STATUS) {
    [$code, $inv] = pg_http('GET', 'https://api.xendit.co/v2/invoices/' . rawurlencode($invId), XENDIT_SECRET_KEY);
    if ($code !== 200 || !$inv || ($inv['external_id'] ?? '') !== $ref) {
        api_out(['ok' => false, 'error' => 'status_api'], 503);
    }
    $c = $inv;
}

$status = strtoupper((string)($c['status'] ?? ''));
if (in_array($status, ['PAID', 'SETTLED'], true)) {
    $jumlah = (int)round((float)($c['paid_amount'] ?? $c['amount'] ?? 0));
    $hasil = pg_tandai_lunas('xendit', $ref, $jumlah, $invId);
} elseif ($status === 'EXPIRED') {
    pg_tandai_status('xendit', $ref, 'expire');
    $hasil = 'expire';
} else {
    $hasil = 'menunggu';
}
api_out(['ok' => true, 'hasil' => $hasil]);
```

Yang dilakukan:

1. **Verifikasi token:** header `x-callback-token` harus sama persis dengan Webhook Verification Token di dashboard. Xendit tidak menandatangani isi notifikasi invoice, jadi token ini wajib dijaga kerahasiaannya.
2. **Cek ulang invoice** ke `GET https://api.xendit.co/v2/invoices/{id}`.
3. **Lunas** bila status `PAID` atau `SETTLED`, dengan jumlah `paid_amount`. Status `EXPIRED` dicatat pada tagihan.

Kedua endpoint menjawab **HTTP 200** untuk notifikasi yang sudah diproses (termasuk referensi yang tidak dikenal, misalnya notifikasi uji dari dashboard), supaya gateway tidak terus mengulang.

> **Akses folder `api/`.** Folder `api/` memang harus bisa diakses publik, dan aturan Nginx di PANDUAN-AAPANEL tidak memblokirnya. Pastikan tidak ada aturan firewall/WAF yang memblokir permintaan POST dari server gateway.

---

## Langkah 5 — Tombol "Bayar sekarang" untuk pelanggan

Ubah `pelanggan/pesanan.php` di tiga tempat.

**a. Muat modul pembayaran.** Di bagian atas, tepat di bawah baris `require_once ... ui_pelanggan.php`:

```php
require_once dirname(__DIR__) . '/includes/payment.php';
```

**b. Tangani tombol.** Di dalam blok `if (validate_csrf_token()) {`, tepat di bawah baris `$aksi = (string)($_POST['aksi'] ?? '');`:

```php
        if ($aksi === 'bayar_online') {
            $r = pg_buat_tagihan($id, $p);
            if ($r['ok']) {
                redirect($r['url']); // ke halaman bayar Midtrans / Xendit
            }
            set_flash_message('error', $r['error']);
            redirect('pelanggan/pesanan.php?id=' . $id);
        }
```

**c. Tampilkan tombol.** Cari baris:

```php
      <?php if (array_intersect(['selesai', 'batal'], $aksi)): ?>
```

ganti menjadi:

```php
      <?php if (array_intersect(['selesai', 'batal'], $aksi) || (pg_aktif() && $o['metode_bayar'] === 'qris' && $o['status_bayar'] !== 'lunas' && $o['status'] === 'menunggu')): ?>
```

lalu tepat **di bawah** baris `<div class="mt-4 flex flex-wrap gap-2">` berikutnya, tambahkan:

```php
        <?php if (pg_aktif() && $o['metode_bayar'] === 'qris' && $o['status_bayar'] !== 'lunas' && $o['status'] === 'menunggu'): ?>
          <form method="post"><?php csrf_input(); ?><input type="hidden" name="id" value="<?= $id ?>"><input type="hidden" name="aksi" value="bayar_online"><button class="btn btn-o">💳 Bayar sekarang · <?= e(rupiah($o['total'])) ?></button></form>
        <?php endif; ?>
```

Setelah membayar, gateway mengembalikan pelanggan ke halaman pesanan yang sama. Halaman itu memuat ulang sendiri setiap beberapa detik, jadi status **Lunas** muncul begitu webhook diterima.

**Opsional — ganti label metode bayar.** Di `includes/antar.php`, label `'qris' => 'QRIS'` pada `ANTAR_METODE` bisa diganti menjadi `'qris' => 'Bayar online (QRIS/e-wallet/VA)'` agar pelanggan tahu pilihan metodenya lebih banyak.

---

## Langkah 6 — Atur dashboard gateway

### Midtrans

1. Pastikan lingkungan di kiri atas dashboard adalah **Sandbox** (untuk uji).
2. **Settings → Configuration → Payment Notification URL**:
   ```
   https://resto.domainanda.com/api/pay_midtrans.php
   ```
3. Finish/Unfinish/Error Redirect URL boleh dikosongkan, karena RESTOQU sudah mengirim URL kembali (`callbacks.finish`) setiap membuat tagihan.
4. **Settings → Snap Preference**: aktifkan metode bayar yang diinginkan (QRIS, GoPay, ShopeePay, VA, dll.).
5. Simpan.

### Xendit

1. Pastikan dashboard dalam mode **Test**.
2. **Settings → Developers → Webhooks**. Pada produk **Invoices**, isi **Invoices paid**:
   ```
   https://resto.domainanda.com/api/pay_xendit.php
   ```
   Klik **Test and save**. Endpoint akan menjawab 200 (notifikasi uji tidak mengubah pesanan apa pun).
3. Salin **Webhook Verification Token** ke `XENDIT_CALLBACK_TOKEN` di `config/local.php` bila belum.
4. Aktifkan metode bayar yang diinginkan di pengaturan metode pembayaran pada dashboard Xendit.

---

## Langkah 7 — Matikan simulasi QRIS

Login admin → **Layar Dine-In → Menu, Meja & Pengaturan** → tab pengaturan → hilangkan centang **Aktifkan tombol "simulasi pembayaran QRIS" di layar tamu** → simpan. Tanpa langkah ini, pelanggan masih melihat tombol "Bayar QRIS (simulasi demo)" di samping tombol bayar sungguhan.

---

## Langkah 8 — Uji di sandbox

### 8a. Uji alur lengkap

1. Login sebagai pelanggan, pesan menu, pilih **QRIS** di checkout, lalu **Pesan sekarang**.
2. Di halaman pesanan, tekan **💳 Bayar sekarang**. Anda diarahkan ke halaman bayar gateway.
3. Selesaikan pembayaran uji:
   - **Midtrans:** pilih QRIS/GoPay. Di desktop akan tampil gambar QR; buka **QRIS Simulator** Midtrans (tautannya ada di halaman *Testing Payment on Sandbox* di dokumentasi Midtrans), tempel URL gambar QR, lalu bayar. Untuk VA, pakai simulator VA dari halaman yang sama.
   - **Xendit:** pilih metode apa saja, lalu klik tautan simulasi pada banner merah mode test di halaman checkout.
4. Kembali ke halaman pesanan. Dalam beberapa detik status berubah menjadi **Lunas**, dan riwayat status menampilkan "Lunas via Midtrans/Xendit (RQ-…)".
5. Login sebagai kasir → **Pesanan Antar**: pesanan tampil *QRIS · Lunas* dan tombol **Terima pesanan** sudah aktif.

### 8b. Uji webhook manual (tanpa membayar)

Berguna untuk memastikan server bisa menerima dan memverifikasi notifikasi. Untuk uji ini, sementara set `define('PAYMENT_CEK_STATUS', false);` karena transaksi palsu tidak ada di server gateway, **lalu kembalikan ke `true` setelah selesai**.

Ambil nomor referensi tagihan dari database:

```sql
SELECT ref, jumlah, status FROM pembayaran_gateway ORDER BY id DESC LIMIT 5;
```

**Midtrans** (ganti `REF`, `JUMLAH`, dan Server Key):

```bash
REF='RQ-12-261128074500-ab12'; JUMLAH='71600.00'; SK='SB-Mid-server-xxxx'
SIG=$(printf '%s' "${REF}200${JUMLAH}${SK}" | sha512sum | cut -d' ' -f1)
curl -i -X POST https://resto.domainanda.com/api/pay_midtrans.php \
  -H 'Content-Type: application/json' \
  -d "{\"order_id\":\"$REF\",\"status_code\":\"200\",\"gross_amount\":\"$JUMLAH\",\"transaction_status\":\"settlement\",\"fraud_status\":\"accept\",\"transaction_id\":\"uji-1\",\"signature_key\":\"$SIG\"}"
```

**Xendit:**

```bash
curl -i -X POST https://resto.domainanda.com/api/pay_xendit.php \
  -H 'Content-Type: application/json' -H 'x-callback-token: TOKEN-DARI-DASHBOARD' \
  -d '{"id":"inv-uji-1","external_id":"RQ-12-261128074500-ab12","status":"PAID","amount":71600,"paid_amount":71600}'
```

Jawaban yang diharapkan:

| Uji | Jawaban |
|---|---|
| Tanda tangan / token benar, jumlah cocok | `200 {"ok":true,"hasil":"lunas"}` |
| Kirim ulang notifikasi yang sama | `200 {"ok":true,"hasil":"sudah"}` (tidak dicatat dua kali) |
| Tanda tangan / token salah | `401 {"ok":false,"error":"signature"}` / `"token"` |
| Jumlah tidak cocok | `200 {"ok":true,"hasil":"selisih"}` (pesanan **tidak** lunas, tercatat di audit log) |
| Referensi tidak dikenal | `200 {"ok":true,"hasil":"abaikan"}` |
| Endpoint gateway yang tidak aktif | `404` |

---

## Langkah 9 — Pindah ke produksi (go-live)

Lakukan setelah akun gateway terverifikasi dan semua uji di langkah 8 lulus. **Jangan ubah server produksi tanpa backup.**

1. Backup database dan `config/local.php`.
2. Ganti kunci di `config/local.php`:
   - **Midtrans:** pindah dashboard ke **Production** → Settings → Access Keys → salin Server Key produksi (tanpa awalan `SB-`), lalu set `define('MIDTRANS_PRODUCTION', true);`.
   - **Xendit:** pindah dashboard ke **Live** → buat Secret Key live (`xnd_production_…`) dan salin Webhook Verification Token live (token test dan live berbeda).
3. Pastikan `PAYMENT_CEK_STATUS` bernilai `true` (atau barisnya dihapus, karena bawaannya `true`).
4. Isi ulang **Payment Notification URL** (Midtrans Production) atau **Invoices paid** (Xendit Live). Pengaturan sandbox/test tidak ikut terbawa.
5. Pastikan simulasi QRIS mati (langkah 7).
6. Lakukan satu transaksi sungguhan dengan nominal kecil, cek status lunas di RESTOQU, lalu cek dana masuk di dashboard gateway.

---

## Keamanan

- Server Key / Secret Key / Callback Token **hanya** di `config/local.php`. Jika pernah bocor (terkirim di chat, ter-commit ke git), segera buat kunci baru di dashboard dan nonaktifkan yang lama.
- Webhook Midtrans diverifikasi dengan `hash_equals` (tahan serangan waktu); webhook Xendit memakai perbandingan token yang sama amannya.
- Status lunas selalu dicek ulang ke API gateway (`PAYMENT_CEK_STATUS`) dan jumlahnya dicocokkan dengan total pesanan di database.
- Setiap pelunasan, selisih jumlah, dan notifikasi palsu tercatat di **Administrasi → Audit Log** (`payment:lunas`, `payment:selisih`, `payment:tanda_tangan_salah`, `payment:token_salah`).
- Pembatasan laju: maksimal 300 notifikasi per menit per IP pada setiap endpoint.
- Pengembalian dana (refund) dilakukan dari dashboard gateway. Setelah itu, batalkan pesanan di RESTOQU dengan alasan "Dana dikembalikan".

---

## Masalah umum

| Gejala | Penyebab dan solusi |
|---|---|
| Tombol "Bayar sekarang" tidak muncul | `PAYMENT_GATEWAY` kosong/salah ketik, kunci belum diisi (`pg_aktif()` kosong), pesanan bukan metode QRIS, sudah lunas, atau statusnya bukan *Menunggu konfirmasi*. |
| "Gagal membuat tagihan Midtrans/Xendit" | Server tidak bisa menghubungi gateway (firewall keluar, DNS), ekstensi `curl` belum aktif, atau kunci salah. Detailnya ada di log error PHP dengan awalan `[payment]`. Midtrans menjawab 401 bila Server Key salah atau tertukar antara sandbox dan produksi. |
| Sudah bayar tetapi tidak lunas | Webhook tidak sampai. Cek URL notifikasi di dashboard (harus HTTPS, tanpa port), log akses server untuk `api/pay_*.php`, dan riwayat pengiriman webhook di dashboard gateway. |
| Webhook dijawab 401 | Midtrans: Server Key di `config/local.php` beda dengan lingkungan dashboard (sandbox vs produksi). Xendit: token test dipakai di mode live, atau sebaliknya. |
| Webhook dijawab 503 | Server tidak bisa memanggil Status API gateway. Periksa koneksi keluar server. Gateway akan mencoba mengirim ulang. |
| Audit log berisi `payment:selisih` | Jumlah yang dibayar berbeda dengan tagihan (misalnya pesanan diubah setelah tagihan dibuat). Pesanan tidak ditandai lunas; cek transaksi di dashboard dan selesaikan manual dengan **Tandai lunas** bila memang benar. |
| Tagihan kedaluwarsa | Pelanggan cukup menekan **Bayar sekarang** lagi untuk membuat tagihan baru. Batas waktu diatur dengan `PAYMENT_EXPIRY_MENIT`. |
| Webhook uji dari dashboard dijawab "abaikan" | Normal: notifikasi uji memakai nomor referensi yang tidak ada di RESTOQU. |

---

## Bagaimana dengan pembayaran dine-in?

Panduan ini mencakup **pesan antar**. Untuk dine-in (QRIS di meja/kasir), RESTOQU sudah menyediakan kerangka `api/webhook_payment.php` yang menerima notifikasi dengan header `X-Webhook-Secret` dan mencocokkan jumlah dengan tagihan (`expectedTotal`). Untuk menyambungkannya ke Midtrans/Xendit, gunakan pola yang sama seperti panduan ini: buat tagihan dari kasir, lalu ganti pengecekan `X-Webhook-Secret` dengan verifikasi tanda tangan Midtrans atau token Xendit seperti di langkah 4.

---

## Sumber resmi

- Midtrans — [Snap Integration Guide](https://docs.midtrans.com/docs/snap-snap-integration-guide), [Handle Notifications](https://docs.midtrans.com/reference/handle-notifications), [Get Transaction Status](https://docs.midtrans.com/reference/get-transaction-status), [Request Body (JSON Parameter)](https://docs.midtrans.com/reference/request-body-json-parameter), [Testing Payment on Sandbox](https://docs.midtrans.com/docs/testing-payment-on-sandbox)
- Xendit — [Create a Checkout Page via API](https://docs.xendit.co/create-a-checkout-page-via-api), [Invoice API (xendit-php)](https://github.com/xendit/xendit-php/blob/master/docs/InvoiceApi.md), [Invoice Callback](https://github.com/xendit/xendit-php/blob/master/docs/Invoice/InvoiceCallback.md), [Cara memvalidasi webhook](https://help.xendit.co/hc/en-us/articles/360038072991-How-to-validate-if-the-webhook-is-sent-from-Xendit), [Mengatur URL webhook](https://help.xendit.co/hc/en-us/articles/360038048871-Where-can-I-set-Callback-URL-)

Dokumentasi gateway dapat berubah. Bila ada perbedaan, ikuti dokumentasi resmi terbaru.
