# Panduan Pemakaian RESTOQU per Peran

Alamat contoh di panduan ini memakai `https://resto.domainanda.com`. Ganti dengan domain Anda.

Layar staf dan pelanggan **memperbarui diri otomatis** setiap beberapa detik. Tidak perlu menekan tombol muat ulang.

## Alur pesan antar dalam satu gambar

```
Pelanggan pesan ──► Kasir: Terima ──► Dapur: Mulai masak ──► Dapur: Siap diambil
   (Menunggu)        (Diterima)         (Sedang dimasak)        (Siap diambil kurir)
                         │
                         └─ Kasir: Tugaskan kurir (boleh sejak Diterima)
                                                              │
Kurir: Ambil di restoran ──► Kurir: Berangkat antar ──► Kurir: Sudah sampai ──► Pelanggan: Pesanan diterima
     (Diambil kurir)            (Dalam perjalanan)        (Sudah sampai)            (Selesai)
```

- **Tunai (COD)**: kurir menagih saat serah terima dan mencentang "uang sudah diterima". Pesanan otomatis tercatat lunas.
- **Transfer rekening**: pelanggan mentransfer ke rekening restoran lalu **wajib mengunggah foto bukti transfer** di aplikasi pelanggan. Kasir mencocokkan dengan mutasi, lalu **Tandai lunas** (atau **Tolak bukti transfer** dengan alasan). Pesanan baru bisa diterima setelah lunas.
- **Tolak/Batal**: staf wajib menulis alasan, dan alasan itu terlihat oleh pelanggan.

---

## 1. Pelanggan (pesan antar)

Buka `https://resto.domainanda.com/pelanggan/`.

**Daftar (sekali saja)**
1. Ketuk **Daftar**. Isi nama, nomor HP (contoh `081234567890`), email (boleh kosong), dan password (minimal 8 karakter, huruf + angka).
2. Setelah daftar, Anda langsung masuk.

**Memesan**
1. Di **Menu**, ketuk **+ Tambah** pada makanan yang diinginkan. Pakai **−** untuk mengurangi.
2. Ketuk bar bawah **🛒 … Lanjut pesan**.
3. Pertama kali: buka **+ Tambah alamat baru**, isi penerima, nomor HP, alamat lengkap, dan patokan. **Ketuk peta / geser pin** ke rumah Anda (atau tekan **📍 Pakai lokasi saya**) agar kurir dan peta pelacakan tahu tujuan yang tepat.
4. Pilih alamat, pilih pembayaran (**Bayar di tempat (tunai)** atau **Transfer rekening**), tulis catatan bila perlu, lalu ketuk **Pesan sekarang**.

**Melacak pesanan (live tracking)**
- Halaman pesanan menunjukkan tahap saat ini dan nama kurir.
- Saat kurir dalam perjalanan, muncul **peta live** di dalam aplikasi: posisi kurir 🛵 bergerak, jejak rute yang sudah dilalui, rumah tujuan 🏠, restoran 🍽️, **jarak tersisa**, dan **perkiraan tiba**. Ketuk **Ikuti kurir** untuk memusatkan peta. Tidak perlu membuka Google Maps.
- Transfer: halaman pesanan menampilkan rekening tujuan (ketuk **Salin** untuk menyalin nomor) dan total. Setelah transfer, ketuk **Unggah foto bukti transfer** dan pilih foto/tangkapan layar struk. Bila bukti ditolak, alasannya tampil di sini dan Anda bisa mengunggah ulang.
- Setelah makanan diterima, ketuk **✅ Pesanan sudah saya terima**.
- Anda bisa **membatalkan** sendiri selama status masih *Menunggu konfirmasi* dan belum dibayar. Setelah itu, hubungi restoran.

**Akun**: ubah nama, kelola alamat (jadikan utama/hapus), dan ganti password. Lupa password? Hubungi restoran untuk di-reset.

## 2. Kasir

Masuk di `/auth/login.php`. Menu atas: **Layar Dine-In** (Kasir, Monitor) dan **Pesan Antar → Pesanan Antar**.

**Pesanan antar** (`/pages/antar.php`). Kartu berbingkai kuning adalah pesanan baru.
1. Periksa isi pesanan dan alamat. Ketuk nomor HP untuk menelepon pelanggan.
2. **Terima pesanan**, atau tulis alasan lalu **Tolak** (contoh: "di luar area antar").
3. Transfer: buka foto **bukti transfer** (ketuk gambarnya), cocokkan nominal dengan mutasi rekening, lalu ketuk **Tandai lunas** dan **Terima pesanan**. Bila tidak cocok, tulis alasan lalu **Tolak bukti transfer**; pelanggan diminta mengunggah ulang.
4. **Tugaskan kurir**: pilih kurir (terlihat status *siap/off* dan jumlah tugasnya), lalu ketuk **Tugaskan**. Kurir bisa diganti sampai pesanan diambil.
5. Kalau dapur tidak memakai layar sendiri, kasir juga bisa menekan **Mulai masak** dan **Siap diambil**.
6. **Batalkan** (dengan alasan) bisa dilakukan selama pesanan belum diambil kurir.

Filter **Selesai/Batal** dan **Semua** menampilkan riwayat 3 hari terakhir. Tombol **🖨️ Cetak** di tiap kartu mencetak tiket dapur + label alamat; tombol **🗺️ Live tracking** membuka peta semua kurir yang sedang mengantar.

**Dine-in (layar Kasir)**: pilih tagihan meja/bawa pulang, pilih metode (Tunai, QRIS, Kartu, E-Wallet), isi uang diterima, lalu simpan dan cetak struk. **Ringkasan Shift** ada di layar yang sama.

## 3. Dapur

- **Pesanan antar**: buka **Pesan Antar → Pesanan Antar**. Pada pesanan yang sudah *Diterima*, ketuk **Mulai masak**. Setelah selesai dikemas, ketuk **Siap diambil**. Dapur tidak bisa menerima, menolak, atau menugaskan kurir.
- **Dine-in (layar Dapur/KDS)**: tiket masuk otomatis. Tandai *Diproses*, lalu *Siap*. Menu yang habis bisa ditandai **Habis** agar tidak bisa dipesan (berlaku juga untuk pesan antar).

## 4. Kurir

1. Masuk di `/auth/login.php` dengan akun kurir. Anda langsung masuk ke **Tugas Saya**.
2. Tombol hijau **● Siap menerima tugas** memberi tahu kasir bahwa Anda bisa ditugaskan. Ketuk untuk beralih ke *off*.
3. Tugas baru muncul otomatis. Setiap kartu menampilkan alamat, patokan, **📞 telepon pelanggan**, **🗺️ Buka rute** (Google Maps), daftar makanan, dan label **TAGIH TUNAI Rp …** bila bayar di tempat.
4. Saat dapur menandai siap: **Ambil di restoran** → **Berangkat antar**.
5. Ketuk **🗺️ Peta & jarak** untuk melihat posisi Anda dan rumah tujuan di peta, lengkap dengan jarak lurusnya.
6. Ketuk **Aktifkan lokasi** dan izinkan akses lokasi di HP. Pelanggan bisa melihat posisi Anda. Lokasi hanya dikirim selama halaman ini terbuka.
7. Setelah serah terima:
   - Tunai: centang **Uang Rp … sudah diterima**, lalu ketuk **Sudah sampai**.
   - Transfer (sudah lunas): langsung ketuk **Sudah sampai**.
8. Di **Profil kurir** (bawah halaman), isi kendaraan, plat, dan nomor HP yang dilihat pelanggan.

Kurir hanya melihat pesanan yang ditugaskan kepadanya, tidak pernah pesanan kurir lain.

## 5. Pelayan dan Host (dine-in)

- **Host / Antrian**: **Tambah Antrian** (nama, jumlah orang), **Panggil** nomor (muncul di TV `/#/tv`), lalu dudukkan tamu ke meja kosong. Bisa juga **Lewati** atau **Batalkan**.
- **Pelayan**: lihat pesanan *Siap Diantar*, antar ke meja, tandai tersaji. Setelah tamu pergi, tandai meja **perlu dibersihkan** lalu **bersih**.
- **Monitor Meja 3D**: warna meja menunjukkan status: kosong → tamu duduk → sudah order → sudah bayar → diproses → siap diantar → tersaji → perlu dibersihkan.

Tamu di meja memesan sendiri dengan memindai QR meja (tanpa login).

## 6. Manajer

Semua yang bisa dilakukan kasir dan dapur, ditambah:
- **Pengaturan → Branding Restoran**: logo, nama restoran, slogan, alamat, telepon, WhatsApp, email, Instagram, situs web, jam buka, dan warna tema. Lihat pratinjaunya di kanan halaman, lalu tekan **Simpan branding**. Perubahan langsung tampil di halaman pelanggan, panel staf, layar dine-in, dan kop struk. Logo bisa dihapus kapan saja (huruf depan nama akan dipakai).
- **Pesan Antar → Foto Menu**: ketuk kartu menu lalu pilih foto; foto langsung tersimpan. Foto yang terang dengan makanan di tengah paling bagus. Tanpa foto, kartu menu memakai emoji.
- **Pengaturan → Antar & Kurir**: buka/tutup layanan, ongkir, minimal belanja, info area, **lokasi restoran di peta**, **radius antar**, server peta (opsional), dan data kendaraan kurir.
- **Pesan Antar → Live Tracking Kurir**: peta semua kurir yang sedang mengantar beserta tujuannya, diperbarui tiap 5 detik.
- **Pesan Antar → Data Pelanggan**: cari pelanggan, nonaktifkan akun bermasalah, **Reset password** (password baru tampil sekali, sampaikan langsung ke pelanggan).
- **Laporan → Laporan Penjualan**: dine-in & bawa pulang di bagian atas, **Pesan Antar** di bagian bawah (penjualan lunas, ongkir, metode bayar, status, dan kinerja kurir). Bisa ekspor CSV dan dicetak.
- Pesanan antar yang sudah *Sudah sampai* dapat diselesaikan manajer bila pelanggan lupa menekan konfirmasi.

## 7. Printer (semua staf yang mencetak)

Buka **Pengaturan → Printer Struk** (atau menu 🖨️ Printer di layar dine-in) di perangkat yang tersambung printer.
1. Pilih koneksi:
   - **Dialog cetak**: printer USB/LAN yang sudah terpasang driver di Windows/Mac/Linux.
   - **USB langsung**: tanpa dialog; Chrome/Edge di komputer atau Android dengan kabel OTG. Ketuk **Sambungkan USB** lalu pilih printer.
   - **Bluetooth (BLE)**: ketuk **Sambungkan Bluetooth** lalu pilih printer.
   - **RawBT**: untuk printer Bluetooth klasik di Android (pasang aplikasi RawBT).
2. Pilih lebar kertas **58 mm** atau **80 mm**, jumlah salinan, potong kertas otomatis.
3. Tekan **Tes cetak**. Pratinjau struk tampil di halaman.
4. Centang **cetak otomatis**: struk pembayaran, tiket dapur dine-in, pesanan antar yang diterima, dan tiket nomor antrian. Setiap tiket otomatis hanya dicetak sekali per perangkat.

Tombol **🖨️ Cetak Struk / Cetak Tiket** di layar Kasir, Dapur, Antrian, dan Pesanan Antar memakai printer yang dipilih di sini.

## 8. Admin

Semua yang bisa dilakukan manajer, ditambah:
- **Administrasi → Pengguna**: buat akun staf/kurir, ubah peran, nonaktifkan, dan reset password. Admin terakhir tidak bisa dinonaktifkan.
- **Administrasi → Audit Log**: jejak login, perubahan pengaturan, pembayaran, pembatalan, dan aksi pesan antar.
- **Administrasi → Pembaruan Database**: jalankan setelah mengunggah versi baru (banner kuning muncul bila perlu).
- **Layar Dine-In → Admin → Meja → Zona / Kategori Tempat**: tambah zona sendiri (Indoor, Outdoor, Halaman Depan, Rooftop, Lesehan, VIP, …) beserta ikonnya, ganti nama (meja ikut pindah), atur urutan dengan ↑ ↓, dan hapus zona yang sudah kosong. Saat menambah/mengubah meja, pilih zonanya. Tamu yang memindai QR melihat meja dikelompokkan per zona, dan Monitor Meja punya tombol sorot per zona.
- **Layar Dine-In → Menu, Meja & Pengaturan**: menu & harga (dipakai bersama pesan antar), denah meja, QR meja, pajak/service/pembulatan, dan **simulasi QRIS** (matikan di produksi).

## Pertanyaan yang sering muncul

**Pelanggan bilang tombol pesan tidak bisa ditekan.** Layanan antar sedang ditutup, belum ada alamat, atau menu di keranjang habis. Pesan penyebabnya tampil di halaman checkout.

**Peta tidak menampilkan jalan.** Perangkat sedang offline atau server tile diblokir; posisi kurir tetap tampil. Lihat PANDUAN-AAPANEL bagian Masalah umum.

**Kurir tidak bisa mengaktifkan lokasi.** Situs harus HTTPS dan izin lokasi browser harus *Izinkan*.

**Pesanan transfer tidak bisa diterima.** Pembayaran belum lunas. Cek bukti dan mutasi rekening, lalu **Tandai lunas**.

**Pilihan Transfer rekening tidak muncul di checkout.** Admin belum mengisi rekening di *Pengaturan Pesan Antar → Pembayaran pesan antar*.

**Salah tugaskan kurir.** Pilih kurir lain lalu **Ganti kurir**, selama pesanan belum diambil.
