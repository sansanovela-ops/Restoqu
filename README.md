<div align="center">

# 🍽️ RESTOQU

### Satu aplikasi untuk seluruh operasional restoran: pesan antar dengan live tracking, kurir, dine-in, kasir, dapur, dan monitor meja 3D.

![PHP](https://img.shields.io/badge/PHP-8.2%2B-777BB4?logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL%20%2F%20MariaDB-supported-4479A1?logo=mysql&logoColor=white)
![Tanpa Google Maps](https://img.shields.io/badge/Peta-Leaflet%20%2B%20OpenStreetMap-199900?logo=leaflet&logoColor=white)
![Printer](https://img.shields.io/badge/Printer-USB%20%7C%20Bluetooth-F97316)
![aaPanel](https://img.shields.io/badge/Deploy-aaPanel%20%2F%20hosting%20PHP-20a53a)
[![CI](https://github.com/sansanovela-ops/restoqu/actions/workflows/ci.yml/badge.svg)](https://github.com/sansanovela-ops/restoqu/actions/workflows/ci.yml)

**[🎯 Lihat fitur](#-fitur-utama)** · **[🖼️ Tampilan](#️-tampilan-aplikasi)** · **[🔄 Workflow](WORKFLOW.md)** · **[⚙️ Instalasi](#️-instalasi)** · **[🔑 Akun demo](#-ingin-mencoba-akun-demo)**

<img src="docs/screenshots/08-monitor-meja-3d.jpg" alt="Monitor meja 3D RESTOQU" width="900">

</div>

---

## 🔑 Ingin mencoba akun demo?

Akun demo **tidak dicantumkan** di repositori ini. Untuk mencoba semua peran (admin, kasir, dapur, kurir, pelanggan), hubungi:

<p align="center">
  <a href="https://wa.me/6289612700032?text=Halo%2C%20saya%20ingin%20mencoba%20akun%20demo%20RESTOQU."><img src="https://img.shields.io/badge/WhatsApp-0896--1270--0032-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="Hubungi WhatsApp 089612700032"></a>
</p>

---

## ✨ Kenapa RESTOQU?

| | |
|---|---|
| 🛵 **Pesan antar sendiri, tanpa komisi aplikasi** | Pelanggan memesan langsung ke restoran Anda, lalu melacak kurir secara **live** di peta, langsung di dalam aplikasi. |
| 🗺️ **Live tracking mandiri** | Peta Leaflet yang tersimpan di server Anda + OpenStreetMap. **Tanpa Google Maps, tanpa API key, tanpa biaya per peta.** |
| 🖨️ **Printer USB & Bluetooth** | Cetak struk, tiket dapur, dan label pesanan ke printer thermal 58/80 mm, termasuk cetak otomatis. |
| 🧊 **Monitor meja 3D** | Lihat status semua meja sekaligus, lengkap dengan karakter 3D tamu, pelayan, koki, dan kurir yang bergerak sesuai status. |
| 🪑 **Zona meja bebas diatur** | Indoor, Outdoor, Halaman Depan, Rooftop, Lesehan, VIP… buat sendiri lengkap dengan ikonnya. |
| 🎨 **Branding milik Anda** | Logo, nama, slogan, alamat, kontak, jam buka, dan **8 pilihan warna tema** — langsung berlaku di semua halaman dan kop struk. |
| 📱 **Nyaman di HP** | Navigasi bawah ala aplikasi, pencarian menu, kategori yang mengikuti gulir, foto menu, dan keranjang yang muncul dari bawah layar. |
| 🔐 **Aman per peran** | 8 peran dengan hak akses yang dijaga di server. Kurir hanya melihat tugasnya; pelanggan hanya pesanannya. |
| 🚀 **Mudah dipasang** | Situs PHP biasa: cukup PHP + MySQL. Jalan di aaPanel, cPanel, XAMPP, Laragon, atau VPS. Tidak butuh Node.js di server. |

---

## 🎯 Fitur Utama

### 🛵 Pesan Antar (Delivery)
- **Daftar & masuk pelanggan** dengan nomor HP atau email; nomor `+62…`, `62…`, `08…` dianggap sama.
- **Menu online ala aplikasi**: navigasi bawah (Menu · Pesanan · Akun), **pencarian**, chip kategori yang ikut bergeser saat digulir, kartu menu dengan **foto**, perkiraan waktu masak, dan label habis.
- **Keranjang cepat**: tombol `+` berubah menjadi `− jumlah +`, bilah keranjang mengambang, dan laci keranjang dari bawah layar. Keranjang tersimpan meski pelanggan belum login.
- **Banyak alamat** per pelanggan, lengkap dengan **pin lokasi di peta** (ketuk peta / geser pin / pakai GPS).
- **Checkout** dengan harga yang **selalu dihitung server**: subtotal, pajak, ongkir, dan pembulatan.
- **Pembayaran pesan antar**: tunai di tempat (COD) atau **transfer rekening** dengan **unggah foto bukti transfer** di aplikasi pelanggan; kasir memverifikasi (tandai lunas / tolak bukti). Rekening diatur di *Pengaturan Pesan Antar* (maks. 5).
- **Anti pesanan ganda**: menekan tombol pesan dua kali tidak membuat dua pesanan.
- **Radius antar**: alamat di luar jarak maksimum otomatis ditolak.
- **Alur status lengkap**: Menunggu → Diterima → Dimasak → Siap → Diambil kurir → Dalam perjalanan → Sampai → Selesai (atau Ditolak/Dibatalkan dengan alasan).
- **Halaman pesanan** dengan tahapan bergambar (Dikirim → Diterima → Dimasak → Siap → Diantar → Sampai), kartu kurir + tombol telepon, riwayat status, dan pembaruan otomatis.
- **Pesanan saya** dipisah antara *sedang berjalan* dan *riwayat*, lengkap dengan ringkasan item.

### 🗺️ Live Tracking Mandiri (tanpa Google Maps)
- **Pelanggan**: peta live posisi kurir 🛵 yang bergerak halus, jejak rute, rumah tujuan 🏠, restoran 🍽️, **jarak tersisa** dan **perkiraan tiba** dari kecepatan kurir.
- **Kurir**: peta di dalam aplikasi dengan posisi sendiri, tujuan, dan jarak, serta berbagi GPS yang tetap aktif setelah halaman dimuat ulang.
- **Restoran**: halaman **Live Tracking Kurir** menampilkan semua kurir yang sedang mengantar dalam satu peta.
- **Privasi**: lokasi kurir hanya terlihat oleh pemilik pesanan & staf, dan hanya selama pesanan diantar.
- Leaflet dibundel di server Anda; latar peta OpenStreetMap atau **server tile sendiri** (bisa diatur).

### 🚴 Kurir
- Hanya melihat **tugas yang ditugaskan kepadanya**.
- Tombol besar: **Ambil di restoran → Berangkat antar → Sudah sampai**.
- Label **TAGIH TUNAI** dan konfirmasi "uang sudah diterima" untuk COD.
- Status **siap / off** menerima tugas, profil kendaraan & plat, serta riwayat antar 2 hari.

### 🏪 Restoran (Kasir & Dapur)
- Layar **Pesanan Antar**: terima/tolak, mulai masak, siap, **tugaskan / ganti kurir**, lihat bukti transfer, tandai lunas / tolak bukti, batal dengan alasan.
- **Cetak** tiket dapur + label alamat, otomatis saat pesanan diterima.

### 🍽️ Dine-In
- **Self order lewat QR meja**: tamu memilih meja (dikelompokkan per zona), memesan, dan membayar dari HP.
- **Antrian tamu**: kios ambil nomor, layar TV panggilan dengan suara, saran meja sesuai jumlah tamu.
- **Kasir**: tagihan per meja, diskon, tunai/QRIS/kartu/e-wallet, kembalian, struk, ringkasan shift.
- **Dapur (KDS)**: tiket Masuk → Diproses → Siap, target waktu saji, stok menu habis/tersedia.
- **Pelayan**: antar pesanan siap, lepas meja, tandai meja dibersihkan.
- **Monitor meja 3D** (ada mode 2D): warna status, timer, sorot per status dan **per zona**.
- **Karakter 3D hidup** di monitor: tamu duduk sesuai jumlah orang (makan saat hidangan tersaji), pelayan mengantar ke meja *siap diantar* dan mencatat pesanan, koki di dapur, petugas membersihkan meja kotor, kasir, dan kurir yang mengambil pesanan antar. Figur diadaptasi dari [kantor-ai-hermes](https://github.com/bagusk99/kantor-ai-hermes) (MIT), lihat [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

### 🪑 Zona / Kategori Tempat Meja
- Buat zona sendiri: **Indoor, Outdoor, Teras, Halaman Depan, Rooftop, Lesehan, VIP**, dan seterusnya, dengan pilihan ikon.
- Ganti nama zona dan semua mejanya ikut pindah; atur urutan; zona yang masih dipakai meja tidak bisa dihapus.
- Dipakai di self order, denah admin, dan monitor meja.

### 🖨️ Printer Thermal USB & Bluetooth
- **4 mode koneksi**:
  - Dialog cetak sistem untuk printer USB/LAN yang sudah ber-driver
  - **USB langsung** (WebUSB, ESC/POS)
  - **Bluetooth BLE** (Web Bluetooth, ESC/POS)
  - **RawBT** untuk printer Bluetooth klasik di Android
- Kertas **58 mm / 80 mm**, jumlah salinan, potong kertas otomatis, tes cetak, dan pratinjau.
- **Cetak otomatis** (sekali per tiket per perangkat): struk pembayaran, tiket dapur, pesanan antar, dan tiket antrian.
- Kop struk (nama, alamat, telepon) mengikuti **Branding**; catatan kaki diatur di halaman printer.

### 🎨 Branding Restoran
- **Logo** (PNG/JPG/WEBP, otomatis dirapikan jadi persegi 512 px dan dibersihkan), **nama**, **slogan**, **alamat**, **telepon**, **WhatsApp**, **email**, **Instagram**, **situs web**, dan **jam buka**.
- **8 warna tema** (oranye, merah, merah muda, hijau, toska, biru, ungu, kuning kecokelatan) untuk tombol dan aksen di halaman pelanggan, panel staf, dan layar dine-in.
- **Pratinjau langsung** tampilan HP pelanggan dan kop struk sebelum disimpan.
- Logo dipakai di header, halaman login, favicon, dan layar dine-in. Kartu **Tentang restoran** dengan tombol WhatsApp/telepon/Instagram tampil di halaman pelanggan.

### 📷 Foto Menu
- Unggah atau ganti foto tiap menu dari satu halaman. Foto otomatis dipotong 4:3 dan dikecilkan agar cepat dimuat.
- File yang bukan gambar (misalnya skrip yang menyamar) ditolak.

### 👑 Admin & Manajer
- **Panel staf** dengan sidebar (desktop) dan menu laci (HP), dikelompokkan: Layar Dine-In · Pesan Antar · Pengaturan · Laporan · Administrasi.
- **Pengguna & peran**: admin, manajer, kasir, dapur, pelayan, host, kurir (+ pelanggan daftar sendiri).
- **Data pelanggan**: cari, nonaktifkan, reset password.
- **Pengaturan antar**: buka/tutup layanan, ongkir, minimal belanja, info area, lokasi restoran, radius, dan server peta.
- **Laporan penjualan** dine-in + pesan antar: metode bayar, menu terlaris, per jam, kinerja kurir, ekspor CSV.
- **Audit log** semua aksi penting, plus **pembaruan database** satu klik setelah update.

---

## 🖼️ Tampilan Aplikasi

> Tangkapan layar di bawah dibuat dari data contoh. Latar peta tampil sebagai pola kotak karena tangkapan dibuat tanpa koneksi internet; di server Anda, latar peta memakai OpenStreetMap.

### Pelanggan (HP)
| Menu pesan antar | Checkout | Live tracking kurir | Pesanan saya |
|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/02-menu-pesan-antar.jpg" width="200" alt="Menu pesan antar"> | <img src="docs/screenshots/03-checkout.jpg" width="200" alt="Checkout"> | <img src="docs/screenshots/04-lacak-pesanan-live.jpg" width="200" alt="Live tracking pesanan"> | <img src="docs/screenshots/19-pesanan-saya.jpg" width="200" alt="Pesanan saya"> |

### Branding
| Halaman Branding (logo, kontak, warna tema, pratinjau) |
|:---:|
| <img src="docs/screenshots/17-branding.jpg" width="900" alt="Halaman branding"> |

| Hasil: tema hijau + logo | Kartu kontak restoran |
|:---:|:---:|
| <img src="docs/screenshots/18a-tema-branding-menu.jpg" width="260" alt="Menu dengan branding"> | <img src="docs/screenshots/18b-tema-branding-kontak.jpg" width="260" alt="Kartu kontak restoran"> |

### Kurir & Restoran
| Tugas kurir + peta | Menu staf di HP | Pesanan antar (kasir) |
|:---:|:---:|:---:|
| <img src="docs/screenshots/05-kurir-tugas-peta.jpg" width="200" alt="Layar kurir"> | <img src="docs/screenshots/20-menu-staf-hp.jpg" width="200" alt="Menu staf di HP"> | <img src="docs/screenshots/06-kasir-pesanan-antar.jpg" width="480" alt="Layar pesanan antar"> |

**Live tracking semua kurir**
<img src="docs/screenshots/07-live-tracking-semua-kurir.jpg" alt="Live tracking semua kurir" width="900">

### Dine-In
| Beranda | Self order per zona |
|:---:|:---:|
| <img src="docs/screenshots/01-beranda.jpg" width="430" alt="Beranda"> | <img src="docs/screenshots/09-self-order-zona.jpg" width="430" alt="Pilih meja per zona"> |

| Kasir & payment | Dapur (KDS) |
|:---:|:---:|
| <img src="docs/screenshots/12-kasir-dine-in.jpg" width="430" alt="Kasir"> | <img src="docs/screenshots/13-dapur-kds.jpg" width="430" alt="Dapur"> |

| Layar antrian (TV) | Monitor meja 3D |
|:---:|:---:|
| <img src="docs/screenshots/14-layar-antrian-tv.jpg" width="430" alt="Layar TV antrian"> | <img src="docs/screenshots/08-monitor-meja-3d.jpg" width="430" alt="Monitor 3D"> |

### Admin
| Zona / kategori tempat meja | Pengaturan printer |
|:---:|:---:|
| <img src="docs/screenshots/10-admin-zona-meja.jpg" width="430" alt="Zona meja"> | <img src="docs/screenshots/11-pengaturan-printer.jpg" width="430" alt="Pengaturan printer"> |

| Laporan penjualan | Pengaturan antar & lokasi restoran |
|:---:|:---:|
| <img src="docs/screenshots/15-laporan.jpg" width="430" alt="Laporan"> | <img src="docs/screenshots/16-pengaturan-antar.jpg" width="430" alt="Pengaturan antar"> |

---

## ⚙️ Instalasi

**Kebutuhan:** PHP **8.2+** (ekstensi `mysqli`, `mbstring`, `json`, `gd` untuk logo & foto menu) dan MySQL 5.7+/8.0 atau MariaDB 10.4+. Folder `uploads/` harus bisa ditulis oleh PHP.

> **Tidak ada file `.sql` yang perlu diimpor.** Tabel database dibuat otomatis oleh installer (`install/`), dan installer yang sama dipakai untuk pembaruan.
>
> Node.js **tidak dibutuhkan** untuk menjalankan aplikasi. File `assets/` sudah jadi. Node hanya dipakai bila Anda mengubah tampilan (`src/`).

### 🪟 Windows (Laragon atau XAMPP)

1. Pasang **[Laragon](https://laragon.org/)** (disarankan) atau **XAMPP** dengan PHP 8.2+.
2. Salin folder proyek ke `C:\laragon\www\restoqu` (Laragon) atau `C:\xampp\htdocs\restoqu` (XAMPP), atau clone:
   ```powershell
   cd C:\laragon\www
   git clone https://github.com/sansanovela-ops/restoqu.git
   ```
3. Jalankan **Apache** dan **MySQL** dari panel Laragon/XAMPP.
4. Buat database `restoqu` lewat HeidiSQL/phpMyAdmin (charset `utf8mb4`).
5. Salin `config\local.example.php` menjadi `config\local.php`, lalu isi:
   ```php
   define('DB_HOST', '127.0.0.1');
   define('DB_USER', 'root');
   define('DB_PASS', '');            // XAMPP/Laragon bawaan: kosong
   define('DB_NAME', 'restoqu');
   define('APP_ENV', 'development');
   ```
6. Buka `http://localhost/restoqu/install/index.php`, pilih data awal, isi password admin, lalu klik **Pasang sekarang**.
7. Masuk di `http://localhost/restoqu/auth/login.php`. Pelanggan memakai `http://localhost/restoqu/pelanggan/`.

> Fitur yang butuh HTTPS (GPS kurir, printer USB/Bluetooth) tetap berfungsi di `localhost`. Untuk dicoba dari HP di jaringan yang sama, pasang SSL atau pakai server sungguhan.

### 🐧 Linux (Ubuntu/Debian)

```bash
sudo apt update
sudo apt install -y php php-mysql php-mbstring php-gd mariadb-server git
sudo systemctl enable --now mariadb

sudo mysql -e "CREATE DATABASE restoqu CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'restoqu'@'localhost' IDENTIFIED BY 'GantiPasswordIni';
GRANT ALL ON restoqu.* TO 'restoqu'@'localhost'; FLUSH PRIVILEGES;"

git clone https://github.com/sansanovela-ops/restoqu.git && cd restoqu
cp config/local.example.php config/local.php
nano config/local.php            # isi DB_USER=restoqu, DB_PASS, DB_NAME=restoqu

php install/install.php --admin-password='PasswordAdminKuat123'
php -S 0.0.0.0:8080              # coba di http://localhost:8080
```
Untuk produksi, pakai Nginx/Apache + PHP-FPM dengan root di folder proyek, aktifkan HTTPS, lalu hapus folder `install/`. Aturan Nginx ada di **[PANDUAN-AAPANEL.md](PANDUAN-AAPANEL.md)** langkah 6.

**Printer USB langsung di Linux:** beri izin perangkat untuk browser:
```bash
echo 'SUBSYSTEM=="usb", ATTRS{bInterfaceClass}=="07", MODE="0666"' | sudo tee /etc/udev/rules.d/99-printer-webusb.rules
sudo udevadm control --reload-rules   # lalu cabut-pasang kabel printer
```

### 🍎 macOS (Homebrew)

```bash
brew install php mariadb git
brew services start mariadb

mysql -u root -e "CREATE DATABASE restoqu CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'restoqu'@'localhost' IDENTIFIED BY 'GantiPasswordIni';
GRANT ALL ON restoqu.* TO 'restoqu'@'localhost'; FLUSH PRIVILEGES;"

git clone https://github.com/sansanovela-ops/restoqu.git && cd restoqu
cp config/local.example.php config/local.php
open -e config/local.php         # isi DB_USER, DB_PASS, DB_NAME

php install/install.php --admin-password='PasswordAdminKuat123'
php -S 127.0.0.1:8080            # buka http://127.0.0.1:8080
```
Alternatif tanpa terminal: **[MAMP](https://www.mamp.info/)**. Salin folder ke `htdocs`, lalu ikuti langkah 4–7 versi Windows.

### ☁️ Server / aaPanel / hosting PHP

Ikuti **[PANDUAN-AAPANEL.md](PANDUAN-AAPANEL.md)**: buat situs + database, unggah, isi `config/local.php`, pasang SSL, jalankan installer, kunci folder sensitif. Panduan yang sama berlaku untuk cPanel/VPS biasa.

### 🔄 Pembaruan versi
1. Backup database.
2. Timpa file baru, kecuali `config/local.php` dan folder `uploads/` (logo & foto menu).
3. Login admin → **Administrasi → Pembaruan Database** (atau `php install/install.php`).

Setelah terpasang, buka **Pengaturan → Branding Restoran** untuk memasang logo, nama, alamat, kontak, dan warna tema.

---

## 📘 Panduan Pemakaian

Alur kerja sistem (status pesanan, live tracking, dine-in, printer, branding, instalasi, CI, deploy) dijelaskan dengan diagram di **[WORKFLOW.md](WORKFLOW.md)**.

Menyambungkan pembayaran online otomatis (Midtrans Snap atau Xendit Invoice): **[PANDUAN-INTEGRASI-PAYMENT.md](PANDUAN-INTEGRASI-PAYMENT.md)**.

Cara pakai lengkap untuk setiap peran (pelanggan, kasir, dapur, kurir, pelayan, host, manajer, admin, dan pengaturan printer) ada di **[PANDUAN-PENGGUNA.md](PANDUAN-PENGGUNA.md)**.

| Peran | Halaman utama |
|---|---|
| Pelanggan | `/pelanggan/`: menu, checkout, pesanan saya + live tracking |
| Tamu dine-in | QR meja → `/#/order`, kios `/#/ambil-antrian`, TV `/#/tv` |
| Kasir | Kasir dine-in, Pesanan Antar, Live Tracking, Printer |
| Dapur | Dapur (KDS), Pesanan Antar (masak/siap), Printer |
| Kurir | Tugas Pengantaran (peta, GPS, COD) |
| Manajer / Admin | Semua layar + pengaturan, laporan, pengguna, audit |

---

## 🧱 Teknologi & Arsitektur

- **Backend:** PHP 8.2+ (mysqli, tanpa framework), sesi PHP, token CSRF, migrasi database berversi.
- **Database:** MySQL / MariaDB (utf8mb4).
- **Frontend:** layar dine-in berupa SPA ringan (esbuild, three.js untuk 3D); halaman PHP memakai Tailwind CSS + komponen **Flowbite** yang sudah dibangun (tanpa CDN). Warna tema memakai variabel CSS dari halaman Branding.
- **Peta:** Leaflet (dibundel lokal) + OpenStreetMap / server tile sendiri.
- **Printer:** ESC/POS via WebUSB & Web Bluetooth, RawBT (Android), atau dialog cetak sistem.
- **Pembaruan layar:** polling ringan 2–6 detik.

```
index.php            beranda + layar dine-in      pelanggan/   area pelanggan (menu, checkout, pesanan, akun)
auth/                login staf & kurir           pages/       antar, kurir, lacak, printer, pengaturan_antar,
api/                 state, dispatch, antar                    pelanggan, laporan, users, audit, pembaruan
includes/            logika bisnis & tampilan     assets/      hasil build (app, printer, peta, css)
database/            migrasi skema                src/         sumber tampilan (pengembang)
install/             installer & pembaruan        tests/       uji otomatis
uploads/             logo & foto menu (tidak ikut git, skrip diblokir)
docs/screenshots/    gambar README                .github/     CI GitHub Actions
```

## 🔒 Keamanan

- Password di-hash; login dikunci 15 menit setelah 5 kali gagal; sesi diperbarui saat login.
- CSRF di semua form & API; harga dan total selalu dihitung server.
- Akses dijaga di server: kurir hanya tugasnya, pelanggan hanya pesanannya (lainnya dijawab 404).
- Folder sensitif diblokir (`.htaccess` / aturan Nginx); `config/local.php` tidak ikut repositori.
- Unggahan logo & foto diperiksa isinya lalu diproses ulang dengan GD; folder `uploads/` melarang eksekusi skrip.
- Aksi penting tercatat di audit log.

## 🧪 Pengujian

```bash
php tests/DineinEngineTest.php                                   # aturan dine-in (tanpa database)
RQ_TEST_DB=restoqu_test RQ_TEST_USER=root RQ_TEST_PASS=... php tests/AntarTest.php   # pesan antar, tracking, zona, RBAC
RQ_BASE_URL=http://127.0.0.1:8080 RQ_DEMO_PASSWORD=... php tests/HttpSmokeTest.php  # ujung-ke-ujung lewat HTTP
node --test tests/printer.test.mjs                               # encoder printer ESC/POS
```
Uji database membuat ulang database berakhiran `_test`. Jangan arahkan ke database produksi.

Semua tes di atas juga berjalan otomatis di **GitHub Actions** setiap push dan pull request (`.github/workflows/ci.yml`), lengkap dengan MySQL 8.0 dan PHP 8.2/8.3.

## ⚠️ Batasan Saat Ini

- Transfer rekening pesan antar diverifikasi **manual oleh kasir** dari bukti transfer. Untuk pembayaran otomatis, ikuti **[PANDUAN-INTEGRASI-PAYMENT.md](PANDUAN-INTEGRASI-PAYMENT.md)** (Midtrans atau Xendit).
- Ongkir **flat** (belum berdasarkan jarak). Lokasi kurir terkirim selama layar kurir terbuka.
- Printer USB/Bluetooth dari web membutuhkan Chrome/Edge (Android, Windows, Mac, Linux); **Safari/iPhone** memakai mode dialog cetak.
- Reset password pelanggan dilakukan admin/manajer (belum lewat email/WA otomatis).

## 🛠️ Pengembangan

```bash
npm install
npm run build    # assets/app.js, app.css, printer.js, peta.js, peta.css, php.css, flowbite.min.js
```
Hasil build (`assets/`) ikut di-commit supaya server tidak perlu Node.js; CI memeriksa bahwa `assets/` sesuai dengan `src/`. Alur cabang, tes, dan rilis ada di **[WORKFLOW.md → Pengembangan & rilis](WORKFLOW.md#9-workflow-pengembangan--rilis)**.

---

<div align="center">

**Tertarik memakai RESTOQU untuk restoran Anda atau ingin mencoba demonya?**

<a href="https://wa.me/6289612700032?text=Halo%2C%20saya%20tertarik%20dengan%20RESTOQU."><img src="https://img.shields.io/badge/Chat%20WhatsApp-089612700032-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp"></a>

</div>
