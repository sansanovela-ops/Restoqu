# 🔄 Workflow Aplikasi RESTOQU

Dokumen ini menjelaskan **cara kerja RESTOQU dari ujung ke ujung**: siapa melakukan apa, status apa saja yang dilewati sebuah pesanan, bagaimana data bergerak di sistem, dan bagaimana aplikasi dikembangkan, diuji, dan dipasang di server.

Diagram ditulis dengan [Mermaid](https://mermaid.js.org/), jadi tampil langsung sebagai gambar di GitHub.

**Daftar isi**

1. [Gambaran sistem](#1-gambaran-sistem)
2. [Peran & hak akses](#2-peran--hak-akses)
3. [Workflow pesan antar](#3-workflow-pesan-antar)
4. [Workflow live tracking kurir](#4-workflow-live-tracking-kurir)
5. [Workflow dine-in](#5-workflow-dine-in)
6. [Workflow printer struk](#6-workflow-printer-struk)
7. [Workflow branding](#7-workflow-branding)
8. [Workflow instalasi & pembaruan database](#8-workflow-instalasi--pembaruan-database)
9. [Workflow pengembangan & rilis](#9-workflow-pengembangan--rilis)
10. [Workflow deploy ke server](#10-workflow-deploy-ke-server)

---

## 1. Gambaran sistem

RESTOQU adalah satu aplikasi PHP + MySQL. Semua layar (pelanggan, staf, kurir, layar dine-in) dilayani oleh server yang sama, sehingga cukup satu hosting.

```mermaid
flowchart LR
  subgraph Pengguna
    P[📱 Pelanggan<br/>HP / browser]
    T[🧑‍🍳 Staf<br/>kasir · dapur · pelayan · host]
    K[🛵 Kurir<br/>HP + GPS]
    A[👑 Admin / Manajer]
    TV[📺 Layar TV antrian<br/>& kiosk self-order]
  end

  subgraph Server["Server PHP 8.2+ (Apache / Nginx)"]
    PG["Halaman PHP<br/>pelanggan/ · pages/ · auth/"]
    SPA["Layar dine-in (SPA)<br/>index.php + assets/app.js"]
    API["API JSON<br/>api/antar.php · api/state.php · api/dispatch.php"]
    CORE["Logika inti<br/>includes/antar.php · dine_core.php · brand.php"]
  end

  DB[(MySQL / MariaDB)]
  UP[/uploads/<br/>logo & foto menu/]
  TILE[(Server tile peta<br/>OSM / milik sendiri)]
  PR[🖨️ Printer thermal<br/>USB · Bluetooth · driver]

  P --> PG
  P -- polling status & posisi --> API
  K --> PG
  K -- kirim GPS tiap ±15 dtk --> API
  T --> SPA
  T --> PG
  A --> PG
  TV --> SPA
  SPA <--> API
  PG --> CORE
  API --> CORE
  CORE <--> DB
  CORE --> UP
  P -. gambar peta .-> TILE
  K -. gambar peta .-> TILE
  T -- WebUSB / Web Bluetooth / dialog cetak --> PR
```

| Lapisan | Isi | Catatan |
|---|---|---|
| Halaman PHP | Pelanggan, pesan antar staf, kurir, branding, printer, laporan, pengguna | Dirender server, Tailwind + Flowbite |
| Layar dine-in | Monitor meja 3D, antrian, kasir, dapur, pelayan, admin menu/meja | SPA ringan, data dari `api/state.php` |
| API | Keranjang, status pesanan, lokasi kurir, dispatch dine-in | Semua POST wajib token CSRF |
| Logika inti | Mesin status, perhitungan harga, hak akses | Server adalah sumber kebenaran |
| Database | Tabel `antar_*`, `dine_*`, `pelanggan`, `user`, `pengaturan`, `audit_log` | Migrasi berversi |

---

## 2. Peran & hak akses

```mermaid
flowchart TB
  subgraph Staf["Akun staf (auth/login.php)"]
    AD[Admin] --- MN[Manajer]
    KS[Kasir]
    DP[Dapur]
    PL[Pelayan]
    HS[Host]
    KR[Kurir]
  end
  PE["Pelanggan<br/>(daftar sendiri di pelanggan/daftar.php)"]
```

| Peran | Layar utama | Bisa melakukan |
|---|---|---|
| **Admin** | Semua | Semua yang bisa manajer + kelola pengguna, audit log, pembaruan database |
| **Manajer** | Semua layar operasional | Menu, meja & zona, foto menu, **branding**, pengaturan antar & kurir, laporan, data pelanggan |
| **Kasir** | Kasir dine-in, pesanan antar | Terima/tolak pesanan antar, tugaskan kurir, terima pembayaran, cetak struk |
| **Dapur** | Layar dapur (KDS), pesanan antar | Mulai masak, tandai siap, cetak tiket dapur |
| **Pelayan** | Layar pelayan, monitor meja | Antar makanan ke meja, bersihkan meja |
| **Host** | Antrian, monitor meja | Daftarkan tamu, panggil antrian, dudukkan tamu |
| **Kurir** | Tugas pengantaran | Ambil pesanan, berangkat, bagikan lokasi, tandai terkirim |
| **Pelanggan** | Menu, checkout, pesanan saya, akun | Pesan, bayar, lacak kurir, batalkan sebelum diantar, konfirmasi diterima |

Aturan penting:

- Hak akses diperiksa **di server** pada setiap aksi (bukan hanya menyembunyikan tombol).
- Data yang tidak boleh dilihat dijawab **404**, bukan 403, supaya keberadaannya tidak bocor (misalnya pesanan milik pelanggan lain).
- Kurir hanya melihat pesanan yang **ditugaskan kepadanya**.

---

## 3. Workflow pesan antar

### 3.1 Alur lengkap

```mermaid
sequenceDiagram
  autonumber
  actor P as Pelanggan
  participant W as Web RESTOQU
  actor KS as Kasir
  actor DP as Dapur
  actor KR as Kurir

  P->>W: Buka menu, tambah item ke keranjang
  P->>W: Checkout (alamat + titik peta, metode bayar)
  W->>W: Hitung ulang harga di server, cek radius antar, kunci idempotensi
  W-->>P: Nomor pesanan A-001 · status "Menunggu konfirmasi"
  alt Transfer rekening
    P->>W: Transfer ke rekening restoran, unggah foto bukti
    W-->>KS: Bukti transfer masuk (status bayar "Cek bukti")
    KS->>W: Cocokkan mutasi → Tandai lunas (atau Tolak bukti + alasan)
  end
  W-->>KS: Pesanan baru muncul (layar otomatis memuat ulang)
  KS->>W: Terima pesanan (atau Tolak + alasan)
  KS->>W: Tugaskan kurir yang sedang "siap"
  W-->>DP: Tiket dapur (bisa dicetak otomatis)
  DP->>W: Mulai masak → Siap
  W-->>KR: Tugas baru di HP kurir
  KR->>W: Ambil pesanan → Berangkat (lokasi GPS aktif)
  W-->>P: Peta live posisi kurir + jarak + perkiraan tiba
  KR->>W: Terkirim (COD: centang "uang sudah diterima")
  P->>W: "Pesanan sudah saya terima"
  W-->>P: Status "Selesai"
```

### 3.2 Status pesanan antar

```mermaid
stateDiagram-v2
  [*] --> menunggu: pelanggan checkout
  menunggu --> diterima: terima (kasir)
  menunggu --> ditolak: tolak + alasan (kasir)
  diterima --> dimasak: masak (dapur/kasir)
  dimasak --> siap: siap (dapur/kasir)
  siap --> diambil: ambil (kurir yang ditugaskan)
  diambil --> diantar: berangkat (kurir)
  diantar --> terkirim: terkirim (kurir)
  terkirim --> selesai: konfirmasi (pelanggan/admin)
  menunggu --> batal: pelanggan (belum dibayar)
  diterima --> batal
  dimasak --> batal
  siap --> batal: staf + alasan
  ditolak --> [*]
  batal --> [*]
  selesai --> [*]
```

| Aksi | Dari status | Ke status | Siapa |
|---|---|---|---|
| `terima` | menunggu | diterima | admin, manajer, kasir (transfer: hanya bila sudah lunas) |
| `tolak` | menunggu | ditolak | admin, manajer, kasir |
| `masak` | diterima | dimasak | admin, manajer, kasir, dapur |
| `siap` | dimasak | siap | admin, manajer, kasir, dapur |
| `tugaskan` | diterima / dimasak / siap | (tetap) | admin, manajer, kasir |
| `lunas` | semua kecuali batal/ditolak (bukan COD) | (tetap) | admin, manajer, kasir |
| `tolak_bukti` | menunggu s/d terkirim, bukti berstatus menunggu | (tetap) | admin, manajer, kasir (wajib alasan) |
| `ambil` | siap | diambil | kurir yang ditugaskan |
| `berangkat` | diambil | diantar | kurir yang ditugaskan |
| `terkirim` | diantar | terkirim | kurir yang ditugaskan |
| `selesai` | terkirim | selesai | pelanggan pemilik, admin, manajer |
| `batal` | diterima s/d siap (staf, wajib alasan) · menunggu & belum dibayar (pelanggan) | batal | pelanggan pemilik, admin, manajer, kasir |

Aturan bisnis yang dijaga server:

- **Harga dihitung ulang di server**, harga dari browser diabaikan. Total = subtotal + pajak + ongkir ± pembulatan.
- **Minimal order** dan **radius antar** (km dari titik restoran) dicek saat checkout.
- **Kunci idempotensi** mencegah pesanan dobel bila tombol ditekan dua kali.
- **Batas laju**: maksimal 10 pesanan per pelanggan per 10 menit.
- **Metode bayar pesan antar hanya dua**: **COD** (bayar tunai di tempat) dan **transfer rekening**. Transfer hanya muncul di checkout bila admin sudah mengisi minimal satu rekening di *Pengaturan Pesan Antar*.
- **Transfer**: pelanggan wajib mengunggah foto bukti (JPG/PNG/WEBP, maks. 5 MB; disimpan di `storage/bukti`, di luar folder web, dan hanya bisa dibuka pemilik pesanan atau admin/manajer/kasir). Kasir menandai **lunas** atau **menolak bukti** dengan alasan; restoran baru bisa menerima pesanan setelah lunas.
- **COD**: kurir wajib mencentang "uang sudah diterima" sebelum bisa menandai terkirim; status bayar otomatis menjadi lunas.
- Setiap perubahan status dicatat di riwayat pesanan (`antar_log`) dan audit log.
- Nomor pesanan direset tiap hari: `A-001`, `A-002`, …

### 3.3 Pembaruan layar otomatis

```mermaid
flowchart LR
  X[Aksi apa pun pada pesanan antar] --> R[(dine_meta.antar_rev + 1)]
  R --> Q{Layar terbuka<br/>polling op=rev}
  Q -- angka berubah --> L[Muat ulang halaman]
  Q -- sama --> Q
```

Layar kasir, dapur, kurir, dan halaman pesanan pelanggan bertanya ke `api/antar.php?op=rev` setiap beberapa detik. Kalau angkanya berubah, halaman dimuat ulang sehingga semua pihak melihat status terbaru tanpa menekan tombol apa pun.

---

## 4. Workflow live tracking kurir

Pelacakan berjalan **mandiri tanpa Google Maps**. Peta memakai Leaflet yang dibundel di `assets/peta.js` dan server tile OpenStreetMap (bisa diganti server tile sendiri di Pengaturan Antar).

```mermaid
sequenceDiagram
  participant HP as HP Kurir
  participant API as api/antar.php
  participant DB as antar_lokasi
  participant PL as HP Pelanggan
  participant RS as Layar Restoran

  HP->>HP: Kurir menekan "Aktifkan lokasi" (izin GPS)
  loop selama status diambil / diantar
    HP->>API: POST op=lokasi {id, lat, lng, akurasi} (maks. tiap ±15 dtk)
    API->>API: Cek: kurir yang ditugaskan? status diambil/diantar? koordinat wajar? batas 30/menit
    API->>DB: Simpan titik
  end
  loop setiap 5 dtk
    PL->>API: GET op=lacak&id=…&setelah=…
    API-->>PL: Titik baru + jarak ke tujuan + perkiraan tiba
    RS->>API: GET op=lacak_semua
    API-->>RS: Semua kurir yang sedang mengantar
  end
```

- **Jarak** dihitung dengan rumus haversine dari posisi kurir ke titik alamat pelanggan.
- **Perkiraan tiba** = jarak × faktor jalan 1,3 ÷ kecepatan rata-rata kurir 5 menit terakhir.
- Lokasi **hanya dikirim** saat halaman kurir terbuka dan **hanya untuk pesanan yang sedang ia antar**. Setelah terkirim, posisi tidak lagi ditampilkan ke pelanggan.

---

## 5. Workflow dine-in

### 5.1 Alur tamu di restoran

```mermaid
flowchart TD
  A[Tamu datang] --> B{Ada meja kosong?}
  B -- ya --> D[Host mendudukkan tamu]
  B -- tidak --> C[Ambil nomor antrian<br/>kiosk / host]
  C --> C2[Layar TV memanggil nomor + suara]
  C2 --> D
  D --> E[Pesan: scan QR meja / self-order / pelayan]
  E --> F{Bayar dulu?<br/>pengaturan payFirst}
  F -- ya --> G[Kasir menerima pembayaran]
  F -- tidak --> H
  G --> H[Dapur: masak → siap]
  H --> I[Pelayan mengantar ke meja]
  I --> J{Sudah bayar?}
  J -- belum --> G2[Bayar di kasir]
  J -- sudah --> K
  G2 --> K[Tamu pulang → meja kotor]
  K --> L[Pelayan membersihkan → meja kosong]
```

### 5.2 Status pesanan & meja

```mermaid
stateDiagram-v2
  direction LR
  [*] --> ordered: pesanan dibuat
  ordered --> cooking: dapur mulai (wajib lunas bila payFirst)
  cooking --> ready: siap
  ready --> served: diantar ke meja / diambil
  served --> done: selesai (wajib lunas)
  done --> [*]
```

Warna meja di monitor 3D mengikuti status: `free` (kosong) → `seated` (ada tamu) → `ordered` → `paid` → `cooking` → `ready` → `served` → `dirty` (perlu dibersihkan) → kembali `free`.

### 5.3 Satu sumber kebenaran

Semua layar dine-in mengirim **aksi** (misalnya `ORDER_PAY`, `TABLE_CLEAN`, `ZONE_UPSERT`) ke `api/dispatch.php`. Server memvalidasi aksi dengan mesin status yang sama (`includes/dine_core.php`), menyimpannya, lalu menaikkan nomor revisi. Layar lain mengambil state terbaru dari `api/state.php`.

```mermaid
flowchart LR
  UI[Layar kasir/dapur/pelayan] -- aksi + CSRF --> DSP[api/dispatch.php]
  DSP --> PERM{dn_role_can<br/>peran boleh?}
  PERM -- tidak --> E[Ditolak]
  PERM -- ya --> APPLY[dn_apply<br/>validasi aturan]
  APPLY --> SAVE[(Simpan + rev+1<br/>dikunci baris)]
  SAVE --> ST[api/state.php]
  ST --> UI2[Semua layar diperbarui]
```

---

## 6. Workflow printer struk

```mermaid
flowchart TD
  S[Atur sekali per perangkat<br/>Pengaturan → Printer Struk] --> M{Jenis koneksi}
  M --> BR[Dialog cetak browser<br/>printer ber-driver]
  M --> USB[USB langsung<br/>WebUSB · ESC/POS]
  M --> BT[Bluetooth BLE<br/>Web Bluetooth · ESC/POS]
  M --> RAW[Bluetooth klasik<br/>aplikasi RawBT Android]
  E1[Kasir menerima pembayaran] --> STR[Struk pembayaran]
  E2[Dapur menerima pesanan] --> TK[Tiket dapur]
  E3[Tamu ambil antrian] --> NA[Tiket nomor antrian]
  E4[Pesanan antar diterima] --> LB[Tiket dapur + label alamat]
  STR & TK & NA & LB --> AUTO{Cetak otomatis<br/>aktif di perangkat ini?}
  AUTO -- ya --> P[Kirim ke printer]
  AUTO -- tidak --> BTN[Tombol 🖨️ Cetak manual]
  BTN --> P
```

- Kop struk (nama, alamat, telepon) diambil dari **Branding**; catatan kaki diatur di halaman printer.
- Lebar kertas 58 mm (32 karakter) atau 80 mm (48 karakter), jumlah salinan, dan potong otomatis disimpan per perangkat.
- Sistem mencatat dokumen yang sudah dicetak otomatis sehingga tidak tercetak dua kali saat halaman dimuat ulang.

---

## 7. Workflow branding

```mermaid
flowchart LR
  A[Admin/Manajer<br/>Pengaturan → Branding Restoran] --> F[Isi nama, slogan, alamat,<br/>telepon, WhatsApp, email,<br/>Instagram, situs, jam buka]
  A --> L[Unggah logo<br/>PNG/JPG/WEBP ≤ 2 MB]
  A --> W[Pilih warna tema<br/>8 pilihan]
  F & L & W --> PV[Pratinjau langsung<br/>HP pelanggan + kop struk]
  PV --> SV[Simpan]
  L --> GD[Diproses ulang dengan GD<br/>→ PNG persegi 512 px<br/>metadata & isi berbahaya dibuang]
  SV --> DB[(pengaturan: dine.name, brand.*)]
  GD --> UP[/uploads/brand/]
  DB & UP --> OUT1[Header & favicon semua halaman]
  DB & UP --> OUT2[Halaman pelanggan: hero, kartu kontak, tombol WhatsApp]
  DB --> OUT3[Kop struk printer]
  DB --> OUT4[Warna tombol & aksen<br/>staf, pelanggan, layar dine-in]
```

Validasi: nama wajib; email, nomor WhatsApp, Instagram, dan alamat situs diperiksa formatnya; file logo dicek isinya (bukan hanya ekstensinya), sehingga file PHP yang menyamar sebagai gambar ditolak. Folder `uploads/` diberi aturan yang melarang eksekusi skrip.

---

## 8. Workflow instalasi & pembaruan database

```mermaid
flowchart TD
  A[Unggah / clone kode] --> B[Salin config/local.example.php<br/>→ config/local.php, isi koneksi DB]
  B --> C{Cara pasang}
  C -- browser --> D[Buka /install/]
  C -- terminal --> E["php install/install.php --demo<br/>atau --kosong"]
  D & E --> F[Jalankan migrasi berversi<br/>001 → 002 → 003 → 004]
  F --> G[Buat akun admin<br/>+ data contoh bila --demo]
  G --> H[Login pertama → wajib ganti password]
  H --> I[Atur Branding, Antar & Kurir, Printer]

  U[Versi baru diunggah] --> V{Ada migrasi tertunda?}
  V -- ya --> W[Admin melihat pemberitahuan<br/>→ Pembaruan Database]
  W --> X[migrate_run: hanya migrasi baru,<br/>data lama tidak disentuh]
  V -- tidak --> Y[Langsung jalan]
```

| Migrasi | Isi |
|---|---|
| `001_dasar` | Pengguna, pengaturan, audit log, batas percobaan login |
| `002_dinein` | Menu, meja, pesanan, pembayaran, antrian dine-in |
| `003_pesan_antar` | Pelanggan, alamat, pesanan antar, kurir, lokasi GPS |
| `004_foto_menu` | Foto menu |

---

## 9. Workflow pengembangan & rilis

```mermaid
gitGraph
  commit id: "main stabil"
  branch fitur/nama-fitur
  checkout fitur/nama-fitur
  commit id: "kode + tes"
  commit id: "npm run build"
  checkout main
  merge fitur/nama-fitur id: "Pull Request + CI hijau"
  commit id: "tag v1.x.y" tag: "v1.x.y"
```

Langkah:

1. **Buat cabang** dari `main`: `git checkout -b fitur/nama-fitur`.
2. **Kerjakan** kode PHP di `includes/`, `pages/`, `pelanggan/`, `api/`; kode JS di `src/`.
3. **Build aset** bila mengubah `src/` atau kelas Tailwind: `npm install` (sekali) lalu `npm run build`. Hasil build (`assets/`) ikut di-commit agar server tidak perlu Node.js.
4. **Uji**:
   ```bash
   php tests/DineinEngineTest.php                                   # mesin dine-in (tanpa DB)
   RQ_TEST_DB=restoqu_test RQ_TEST_USER=root php tests/AntarTest.php # pesan antar (DB uji, nama wajib berakhiran _test)
   node --test tests/printer.test.mjs                               # encoder printer ESC/POS
   RQ_BASE_URL=http://127.0.0.1:8080 RQ_DEMO_PASSWORD=... php tests/HttpSmokeTest.php  # uji end-to-end lewat HTTP
   ```
5. **Buka Pull Request**. GitHub Actions (`.github/workflows/ci.yml`) otomatis menjalankan cek sintaks PHP, build aset, dan semua tes di atas dengan MySQL.
6. **Merge** setelah CI hijau, lalu beri tag versi (`v1.2.0`) untuk rilis.

Aturan yang dijaga:

- Jangan commit `config/local.php`, isi `storage/`, isi `uploads/`, atau file `.sql` (sudah diatur di `.gitignore`).
- Perubahan struktur database **selalu lewat migrasi baru** di `database/migrations.php`. Jangan ubah migrasi yang sudah dirilis.
- Setiap aksi yang mengubah data wajib memeriksa CSRF dan hak akses di server.

```mermaid
flowchart LR
  PR[Push / Pull Request] --> L[Lint PHP 8.2 & 8.3]
  PR --> J[npm ci + build<br/>cek assets/ tidak berubah]
  L --> T1[DineinEngineTest]
  J --> T2[printer.test.mjs]
  L --> T3[AntarTest + MySQL]
  T3 --> T4[Pasang demo → HttpSmokeTest]
  T1 & T2 & T4 --> OK{Semua hijau?}
  OK -- ya --> M[Siap di-merge]
  OK -- tidak --> F[Perbaiki dulu]
```

---

## 10. Workflow deploy ke server

```mermaid
flowchart TD
  A[Uji di lokal / staging] --> B{Disetujui untuk produksi?}
  B -- belum --> A
  B -- ya --> C[Backup database & folder uploads/]
  C --> D[Unggah kode baru<br/>git pull / upload zip]
  D --> E[Jangan timpa config/local.php & uploads/]
  E --> F[Login admin → Pembaruan Database bila diminta]
  F --> G[Cek cepat: login staf, menu pelanggan,<br/>buat pesanan uji, cetak tes]
  G --> H{Normal?}
  H -- ya --> I[Selesai]
  H -- tidak --> R[Pulihkan backup kode & database]
```

Panduan rinci aaPanel (Nginx/Apache, PHP 8.2, SSL, aturan keamanan folder `uploads/`) ada di **[PANDUAN-AAPANEL.md](PANDUAN-AAPANEL.md)**. Panduan pemakaian per peran ada di **[PANDUAN-PENGGUNA.md](PANDUAN-PENGGUNA.md)**.
