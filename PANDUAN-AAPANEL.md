# Tutorial Deploy RESTOQU ke aaPanel

RESTOQU adalah **situs PHP biasa** (sama seperti SIAKAD): cukup PHP + MySQL di aaPanel.
Tidak perlu Node.js, PM2, Composer, atau reverse proxy di server.

Isi satu aplikasi:
- **Pesan Antar**: pelanggan daftar, pesan dari rumah, bayar tunai/QRIS, lacak kurir.
- **Kurir**: daftar tugas, ambil pesanan, kirim lokasi GPS, terima uang tunai.
- **Dine-in**: antrian, self order lewat QR meja, kasir, dapur, pelayan, monitor meja 3D.
- **Admin**: pengguna, menu, laporan, audit log.

Ada dua jalur:
- **A. Pasang baru**: belum pernah memasang RESTOQU di server. Ikuti langkah 1 sampai 9.
- **B. Sudah memasang `dinein-php`**: lihat langkah 10.

> Saya (Claude) tidak menyentuh server Anda. Semua langkah di bawah Anda jalankan sendiri.

---

## 0. Yang perlu disiapkan

| Kebutuhan | Keterangan |
|---|---|
| VPS + aaPanel | Nginx (bawaan aaPanel) atau Apache/OpenLiteSpeed |
| PHP | **8.2 atau 8.3** (wajib minimal 8.2) dengan ekstensi `mysqli`, `mbstring`, `json`, dan **`gd`** (untuk logo & foto menu). Cek di App Store → PHP-82 → Setting → Install extensions |
| Database | MySQL 5.7+/8.0 atau MariaDB 10.4+ |
| Domain | Contoh `resto.domainanda.com`, A-record mengarah ke IP VPS |
| File | `restoqu-app.zip` (ada di folder `D:\CLAUDE\RESTOQU`) |

**HTTPS wajib.** Tanpa HTTPS, browser HP menolak memberi lokasi GPS kurir dan QR meja tidak aman dipakai.

---

## 1. Buat situs dan database

1. aaPanel → **Website** → **Add site**.
   - Domain: `resto.domainanda.com`
   - PHP version: **PHP-82** atau **PHP-83**
   - Database: pilih **MySQL**, charset **utf8mb4**. Catat nama database, username, dan password yang muncul.
2. Buka **Files** → `/www/wwwroot/resto.domainanda.com/`. Hapus file bawaan aaPanel: `index.html` dan `404.html`.

## 2. Unggah aplikasi

1. Di folder situs tadi, klik **Upload** → pilih `restoqu-app.zip`.
2. Klik kanan zip → **Unzip**. Pastikan hasilnya langsung berisi `index.php`, `pelanggan/`, `pages/`, `api/`, `assets/`, `config/`, … di folder situs. Kalau terbentuk subfolder `restoqu-app/`, pindahkan isinya satu tingkat ke atas.
3. Klik kanan folder situs → **Permission** → owner **www**, 755, centang *apply to subdirectories*. Folder `uploads/` (logo & foto menu) harus bisa ditulis oleh user **www**.
4. Hapus zip setelah diekstrak.

## 3. Hubungkan database

Di **Files**, salin `config/local.example.php` menjadi `config/local.php`, lalu edit isinya:

```php
<?php
define('DB_HOST', '127.0.0.1');
define('DB_USER', 'resto_user');        // dari langkah 1
define('DB_PASS', 'PASSWORD_DB_ANDA');
define('DB_NAME', 'resto_db');
define('FORCE_HTTPS', true);            // aktifkan setelah SSL di langkah 4
```

`config/local.php` berisi rahasia. Jangan dibagikan dan jangan ditimpa saat update.

## 4. Pasang SSL

Website → situs Anda → **SSL** → **Let's Encrypt** → centang domain → **Apply**. Lalu aktifkan **Force HTTPS**.

## 5. Jalankan installer

**Cara A — lewat browser**
1. Buka `https://resto.domainanda.com/install/index.php`.
2. Data awal: pilih **Menu & denah meja contoh** untuk restoran sungguhan. Pilih **Demo lengkap** hanya untuk mencoba (membuat akun contoh untuk semua peran; daftar akun ditampilkan sekali di layar setelah instalasi).
3. Isi password admin (minimal 8 karakter) atau kosongkan agar dibuatkan acak. **Catat** password yang tampil.
4. Klik **Pasang sekarang**.

**Cara B — lewat Terminal aaPanel**
```bash
cd /www/wwwroot/resto.domainanda.com
php install/install.php --admin-password='GantiPasswordIni123'
# atau untuk percobaan: php install/install.php --demo --admin-password='GantiPasswordIni123'
```

**Setelah berhasil, hapus folder `install/`** dari server (Files → klik kanan → Delete).

## 6. Kunci folder sensitif (Nginx)

Untuk Apache/OpenLiteSpeed, file `.htaccess` sudah disertakan dan langkah ini bisa dilewati.

Untuk **Nginx** (bawaan aaPanel): Website → situs → **Conf** (Config file). Tambahkan baris berikut **di atas** baris `include enable-php-…conf;`, lalu **Save**:

```nginx
location ~ ^/(config|includes|database|tests|storage|src|node_modules|install)/ { return 404; }
location ~ /\.(?!well-known)  { return 404; }
location ~ ^/(README|PANDUAN|package|build|tailwind|composer).*$ { return 404; }
location ~ ^/docs/.*\.md$     { return 404; }
location ~ /_[^/]*\.php$      { return 404; }
# Folder unggahan (logo & foto menu): hanya gambar, skrip tidak boleh dijalankan
location ~* ^/uploads/.*\.(php|phtml|phar|pl|py|cgi|sh)$ { return 404; }
```

Cek dari browser, keduanya harus **404**:
- `https://resto.domainanda.com/config/koneksi.php`
- `https://resto.domainanda.com/includes/antar.php`
- `https://resto.domainanda.com/uploads/tes.php` (boleh juga 404 karena file tidak ada; yang penting tidak pernah dijalankan)

## 7. Login pertama dan pengaturan awal

1. Buka `https://resto.domainanda.com/auth/login.php`. Masuk sebagai `admin` dengan password dari langkah 5. Anda **wajib mengganti password** dulu.
2. **Pengaturan → Branding Restoran**: unggah **logo**, isi **nama restoran**, slogan, **alamat**, telepon, WhatsApp, email, Instagram, jam buka, lalu pilih **warna tema**. Pratinjau di sebelah kanan menunjukkan tampilan di HP pelanggan dan kop struk. Data ini langsung dipakai di semua halaman dan di kop struk.
3. **Administrasi → Pengguna**: buat satu akun per orang. Pilih peran sesuai tugasnya (lihat tabel di bawah). Untuk kurir pilih peran **Kurir**.
4. **Layar Dine-In → Menu, Meja & Pengaturan** (`/#/admin`):
   - Isi pajak PB1, service, dan pembulatan (nama restoran sudah diatur di Branding).
   - **Matikan "simulasi QRIS"** sebelum menerima pembayaran sungguhan.
   - Sesuaikan menu dan harga. Menu ini dipakai bersama oleh dine-in dan pesan antar.
   - Di QR Meja, isi alamat aplikasi (`https://resto.domainanda.com`), lalu cetak QR untuk tiap meja.
5. **Pesan Antar → Foto Menu**: unggah foto untuk tiap menu (JPG/PNG/WEBP, maks. 4 MB). Foto otomatis dipotong dan dikecilkan.
6. **Pengaturan → Antar & Kurir**:
   - Centang **Layanan pesan antar BUKA**.
   - Isi ongkir flat, minimal belanja, dan info area (contoh: "Melayani Kec. Kretek, maks. 5 km").
   - **Lokasi restoran**: ketuk peta atau geser pin ke lokasi restoran. Isi **radius antar** (km) bila ingin menolak alamat yang terlalu jauh.
   - Lengkapi kendaraan, plat, dan nomor HP tiap kurir.
   - Peta live tracking memakai Leaflet yang tersimpan di server Anda dengan latar OpenStreetMap, **tanpa Google Maps dan tanpa API key**. Untuk trafik besar, isi alamat server tile sendiri di bagian *Server peta*.
7. **Pengaturan → Printer Struk** (buka di setiap komputer/tablet/HP yang tersambung printer):
   - Pilih koneksi: *Dialog cetak* (printer USB/LAN yang sudah ada driver-nya), *USB langsung*, *Bluetooth (BLE)*, atau *RawBT* (Android, printer Bluetooth klasik).
   - Pilih lebar kertas 58/80 mm, tekan **Tes cetak**, lalu centang cetak otomatis yang diinginkan (struk, tiket dapur, pesanan antar, tiket antrian).
   - Kop struk (nama, alamat, telepon) otomatis dari Branding. Admin/manajer cukup mengisi catatan kaki.
8. **Layar Dine-In → Admin → Meja**: atur **zona/kategori tempat** (Indoor, Outdoor, Halaman Depan, Rooftop, VIP, dll.), lalu pilih zona di setiap meja.
9. Kalau memakai mode demo: hapus atau nonaktifkan akun demo di **Pengguna** dan **Data Pelanggan** sebelum restoran buka.

### Peran dan aksesnya

| Peran | Bisa membuka |
|---|---|
| Admin | Semua layar, pengguna, data pelanggan, pengaturan antar, laporan, audit log, pembaruan database |
| Manajer | Semua layar operasional, pesan antar, pengaturan antar, data pelanggan, laporan (tanpa kelola pengguna) |
| Kasir | Kasir dine-in, monitor meja, **pesanan antar** (terima/tolak, tugaskan kurir, tandai QRIS lunas, batal) |
| Dapur | Dapur (KDS) dine-in, **pesanan antar** (mulai masak, siap diambil) |
| Pelayan | Pelayan, monitor meja |
| Host | Antrian tamu, monitor meja |
| Kurir | Hanya **Tugas Pengantaran** miliknya sendiri |
| Pelanggan | Daftar sendiri di `/pelanggan/daftar.php`; hanya melihat pesanannya sendiri |

Semua batasan ini dijaga di server. Menyembunyikan tombol di layar hanya untuk kenyamanan.

## 8. Alamat yang dibagikan

| Untuk siapa | Alamat |
|---|---|
| Pelanggan pesan antar | `https://resto.domainanda.com/pelanggan/` (bagikan di WA/Instagram) |
| Tamu di meja (scan QR) | dari QR meja, `/#/order?meja=…` |
| Kios antrian / TV | `/#/ambil-antrian`, `/#/tv` |
| Staf dan kurir | `/auth/login.php` |

## 9. Rutin harian dan keamanan

- **Backup**: aaPanel → **Cron** → *Backup Database* harian, simpan ke penyimpanan lain.
- **PHP-FPM**: kalau ramai (lebih dari 20 perangkat), aaPanel → App Store → PHP → Setting → Performance → naikkan `max_children` ke 30 atau lebih.
- **Pelanggan lupa password**: Admin/Manajer → **Data Pelanggan** → *Reset password*. Sampaikan password baru langsung ke pelanggan.

Daftar periksa sebelum buka untuk umum:
- [ ] Password admin sudah diganti dan tiap staf punya akun sendiri
- [ ] Folder `install/` sudah dihapus; `/config/koneksi.php` memberi 404
- [ ] HTTPS dan Force HTTPS aktif
- [ ] Simulasi QRIS dimatikan
- [ ] Akun demo dihapus/nonaktif
- [ ] Lokasi restoran sudah dipasang di Pengaturan Antar
- [ ] Printer sudah dites di setiap perangkat kasir/dapur
- [ ] Backup database harian berjalan

---

## 10. Sudah memasang `dinein-php` sebelumnya

Database lama **tidak hilang**. Pembaruan hanya menambah tabel pesan antar.

1. **Backup database** dulu: aaPanel → Databases → Backup.
2. Unggah `restoqu-app.zip` ke folder situs dinein-php, lalu ekstrak dan timpa file lama. **Jangan timpa `config/local.php`**.
3. Jalankan pembaruan database dengan salah satu cara:
   - Login sebagai admin → **Administrasi → Pembaruan Database** → *Jalankan pembaruan sekarang*; atau
   - Terminal: `cd /www/wwwroot/situs-anda && php install/install.php`, lalu hapus folder `install/`.
4. Perbarui aturan Nginx di langkah 6 (ada baris baru untuk `tailwind` dan file `_….php`).
5. Lanjutkan langkah 7 nomor 4 (pengaturan pesan antar) dan buat akun kurir.

## 11. Update versi berikutnya

1. Backup database.
2. Unggah file baru dan timpa, kecuali `config/local.php` dan folder `uploads/`.
3. Admin → **Pembaruan Database**. Banner kuning akan muncul otomatis bila diperlukan.

## 12. Masalah umum

| Gejala | Penyebab dan solusi |
|---|---|
| Logo/foto gagal diunggah: "Ekstensi PHP GD belum aktif" | Pasang ekstensi **gd** untuk versi PHP situs (App Store → PHP → Setting → Install extensions), lalu restart PHP. |
| Logo/foto gagal diunggah: "Folder … tidak bisa dibuat" | Owner folder `uploads/` bukan **www** atau tidak bisa ditulis. Atur Permission → owner www, 755. |
| Halaman putih / error 500 | Pastikan versi PHP situs 8.2/8.3. Lihat Website → situs → Log. Untuk sementara tambahkan `define('APP_ENV','development');` di `config/local.php` agar pesan error tampil, lalu hapus lagi. |
| "Koneksi database gagal" | Isi `config/local.php` salah, atau user database belum punya hak ke database itu. |
| Selalu diarahkan ke installer | Skema belum dipasang di database yang dituju. Ulangi langkah 5. |
| Login berhasil lalu kembali ke halaman login | HTTPS belum aktif atau `FORCE_HTTPS` tidak sesuai. Aktifkan SSL dan Force HTTPS. |
| "Sesi tidak valid" saat menekan tombol | Halaman terbuka terlalu lama atau Anda logout di tab lain. Muat ulang halaman. |
| Peta tampil kotak-kotak abu tanpa jalan | Server tidak bisa memuat tile OpenStreetMap (internet/firewall) atau tile diblokir. Pastikan perangkat online, atau isi server tile lain di Pengaturan Antar → Server peta. |
| Printer USB "dipakai driver sistem" (Windows) | Pakai mode *Dialog cetak*, atau ganti driver printer ke WinUSB dengan aplikasi Zadig untuk mode *USB langsung*. |
| Printer Bluetooth tidak muncul | Printer memakai Bluetooth klasik. Di Android pasang RawBT lalu pilih mode *RawBT*. iPhone belum mendukung printer Bluetooth/USB dari web. |
| Kurir: "Izin lokasi ditolak" | Situs belum HTTPS, atau izin lokasi untuk situs diblokir di browser HP. Buka pengaturan situs di Chrome → Lokasi → Izinkan. |
| Pelanggan tidak bisa pesan: "Layanan pesan antar sedang ditutup" | Centang *Layanan pesan antar BUKA* di Pengaturan Antar. |
| Kurir tidak muncul di pilihan "Tugaskan" | Akun kurir nonaktif atau perannya bukan Kurir (cek di Pengguna). |
| Terkunci setelah salah password | Terkunci 15 menit setelah 5 kali gagal. Tunggu, atau admin menghapus baris terkait di tabel `login_attempt`. |
| Semua pengunjung terkena batas permintaan bersamaan | Situs berada di belakang Cloudflare/proxy. Tambahkan `define('TRUST_PROXY', true);` di `config/local.php`. |

## 13. Untuk pengembang (opsional)

Hanya diperlukan bila mengubah tampilan atau kode, bukan untuk server.

```bash
npm install
npm run build                         # assets/app.js, app.css, printer.js, peta.js, peta.css, php.css
node --test tests/printer.test.mjs    # encoder printer ESC/POS
php tests/DineinEngineTest.php        # aturan bisnis dine-in (tanpa database)
RQ_TEST_DB=restoqu_test RQ_TEST_USER=root RQ_TEST_PASS=... php tests/AntarTest.php   # pesan antar (database uji, dibuat ulang otomatis)
php -S 127.0.0.1:8080                 # jalankan lokal, lalu:
RQ_BASE_URL=http://127.0.0.1:8080 RQ_DEMO_PASSWORD=... php tests/HttpSmokeTest.php  # uji ujung-ke-ujung (instalasi --demo)
```
Jangan jalankan tes terhadap database produksi.
