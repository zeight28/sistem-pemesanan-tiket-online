# ✈️ Sistem Pemesanan Tiket Pesawat

Aplikasi web untuk simulasi pemesanan tiket pesawat yang dibuat menggunakan **HTML, CSS, dan JavaScript murni (Vanilla JavaScript)**. Aplikasi menyediakan dua jenis pengguna, yaitu **Pelanggan** dan **Admin**.

🌐 **Demo aplikasi:** https://zeight28.github.io/sistem-pemesanan-tiket-online/  
📦 **Repository:** https://github.com/zeight28/sistem-pemesanan-tiket-online

---

## 📖 Tentang Proyek

Proyek ini dibuat untuk menerapkan konsep **Pemrograman Berorientasi Objek (PBO)** dalam sebuah aplikasi pemesanan tiket pesawat berbasis web. Sistem menggabungkan proses pengelolaan data penerbangan oleh Admin dengan proses pencarian dan pemesanan tiket oleh Pelanggan.

Fitur utama aplikasi meliputi:
- Registrasi dan login Pelanggan.
- Pencarian penerbangan berdasarkan kota asal, kota tujuan, dan tanggal keberangkatan.
- Pemilihan kelas kabin Ekonomi atau Bisnis.
- Pemilihan kursi berdasarkan ketersediaan.
- Pembuatan pemesanan dan perhitungan total harga.
- Simulasi pembayaran dan penerbitan e-tiket.
- Pengelolaan data penerbangan melalui dashboard Admin.

## 👥 Anggota Kelompok

| No. | Nama | NIM |
|---|---|---|
| 1 | Mohammad Amartana Nibras | 60225147 |
| 2 | Abhirama Randhu Pattra | 60225129 |
| 3 | Bagus Widagdo | 60225119 |
| 4 | Zaki Rahul Fawas | 60225135 |

## 🎭 Aktor dan Hak Akses

| Aktor | Hak akses |
|---|---|
| **Pelanggan** | Registrasi, login, mencari penerbangan, memilih jadwal dan kursi, membuat pemesanan, melakukan pembayaran simulasi, melihat e-tiket, melihat riwayat, dan membatalkan pemesanan. |
| **Admin** | Login, melihat ringkasan data, mengelola pesawat, mengelola rute dan harga, mengelola jadwal penerbangan, melihat data pelanggan, serta memantau pemesanan. |

## ⚙️ Fitur Aplikasi

### Pelanggan
1. **Registrasi akun** menggunakan nama, email, nomor HP, dan kata sandi.
2. **Login** menggunakan nama atau email dan kata sandi.
3. **Pencarian penerbangan** berdasarkan kota asal, kota tujuan, dan tanggal keberangkatan.
4. **Informasi penerbangan** yang menampilkan rute, bandara, maskapai, pesawat, waktu, dan harga.
5. **Pemilihan kelas kabin**, yaitu Ekonomi dan Bisnis.
6. **Pemilihan kursi interaktif** sesuai kapasitas pesawat dan ketersediaan kursi.
7. **Pemesanan tiket** dengan perhitungan total harga berdasarkan kelas dan jumlah kursi.
8. **Pembayaran simulasi** menggunakan metode pembayaran yang tersedia di aplikasi.
9. **E-tiket** yang ditampilkan setelah pembayaran berhasil.
10. **Riwayat pemesanan** untuk melihat detail, status, dan melakukan pembatalan.

### Admin
1. Dashboard ringkasan jumlah pesawat, rute, jadwal, dan pemesanan.
2. Menambah dan menghapus data pesawat.
3. Menambah dan menghapus data rute beserta harga kelas Ekonomi dan Bisnis.
4. Menambah dan menghapus jadwal penerbangan.
5. Melihat data pelanggan yang telah terdaftar.
6. Melihat dan memantau seluruh data pemesanan.

## 🧩 Kebutuhan Sistem

### Kebutuhan Fungsional

| Kode | Kebutuhan |
|---|---|
| FR-01 | Sistem menyediakan registrasi akun Pelanggan. |
| FR-02 | Sistem menyediakan login dan logout pengguna. |
| FR-03 | Pelanggan dapat mencari penerbangan berdasarkan asal, tujuan, dan tanggal. |
| FR-04 | Sistem menampilkan informasi penerbangan dan harga tiket. |
| FR-05 | Pelanggan dapat memilih kelas kabin Ekonomi atau Bisnis. |
| FR-06 | Pelanggan dapat melihat dan memilih kursi yang tersedia. |
| FR-07 | Sistem membuat pemesanan dan menghitung total harga. |
| FR-08 | Pelanggan dapat melakukan simulasi pembayaran. |
| FR-09 | Sistem menampilkan e-tiket setelah pembayaran berhasil. |
| FR-10 | Pelanggan dapat melihat riwayat dan membatalkan pemesanan. |
| FR-11 | Admin dapat menambah dan menghapus data pesawat. |
| FR-12 | Admin dapat menambah dan menghapus data rute serta harga tiket. |
| FR-13 | Admin dapat menambah dan menghapus jadwal penerbangan. |
| FR-14 | Admin dapat melihat data pelanggan dan pemesanan. |

### Kebutuhan Non-Fungsional

- **Keamanan:** kata sandi Pelanggan diproses menggunakan hash PBKDF2-SHA256 dan tampilan menggunakan mekanisme escape untuk mengurangi risiko XSS.
- **Kemudahan penggunaan:** antarmuka menggunakan bahasa Indonesia dan navigasi berdasarkan peran pengguna.
- **Kompatibilitas:** aplikasi dapat dijalankan melalui browser modern.
- **Ketersediaan:** aplikasi dapat dipublikasikan sebagai situs statis melalui GitHub Pages.

## 🏗️ Konsep PBO dan Model Sistem

Aplikasi menggunakan class JavaScript untuk merepresentasikan entitas dan proses bisnis.

| Class | Tanggung Jawab |
|---|---|
| `Pelanggan` | Menyimpan identitas dan informasi akun Pelanggan. |
| `Pesawat` | Menyimpan informasi pesawat, maskapai, dan kapasitas kursi. |
| `KelasKabin` | Menjadi kelas dasar abstrak untuk kelas kabin. |
| `KelasEkonomi` | Mendefinisikan fasilitas dan harga kelas Ekonomi. |
| `KelasBisnis` | Mendefinisikan fasilitas dan harga kelas Bisnis. |
| `Rute` | Menyimpan kota, bandara, jarak, dan harga setiap kelas. |
| `JadwalPenerbangan` | Menghubungkan pesawat dengan rute serta waktu penerbangan. |
| `PemesananTiket` | Menyimpan detail pemesanan, kursi, harga, pembayaran, dan status tiket. |

### Penerapan konsep PBO
- **Encapsulation:** data dan perilaku dikelompokkan ke dalam class.
- **Inheritance:** `KelasEkonomi` dan `KelasBisnis` merupakan turunan dari `KelasKabin`.
- **Abstraction:** `KelasKabin` menjadi kelas dasar abstrak yang mendefinisikan perilaku kelas kabin.
- **Polymorphism:** implementasi `get_fasilitas()` dan `hitung_harga()` berbeda pada masing-masing kelas kabin.

### Relasi Antarclass
- Satu pesawat dapat digunakan oleh beberapa jadwal penerbangan.
- Satu rute dapat digunakan oleh beberapa jadwal penerbangan.
- Satu Pelanggan dapat memiliki beberapa pemesanan tiket.
- Satu jadwal penerbangan dapat memiliki beberapa pemesanan tiket.
- `KelasEkonomi` dan `KelasBisnis` mewarisi `KelasKabin`.

## 🗂️ Pembagian Tugas dan Diagram UML

Setiap anggota kelompok mengerjakan bagian proses sistem yang berbeda. Diagram UML yang disusun mencakup **Activity Diagram** dan **Sequence Diagram** untuk masing-masing anggota.

| Anggota | Bagian yang dikerjakan | Diagram |
|---|---|---|
| **Mohammad Amartana Nibras** | Login dan autentikasi pengguna | Activity dan Sequence Diagram |
| **Abhirama Randhu Pattra** | Manajemen pesawat, rute, dan jadwal oleh Admin | Activity dan Sequence Diagram |
| **Bagus Widagdo** | Pencarian penerbangan dan pemesanan tiket | Activity dan Sequence Diagram |
| **Zaki Rahul Fawas** | Pembayaran, penerbitan e-tiket, dan riwayat pemesanan | Activity dan Sequence Diagram |

## 🗂️ Struktur Repository

```text
sistem-pemesanan-tiket-online/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── db.js
│   ├── models.js
│   ├── ui.js
│   ├── auth.js
│   ├── app.js
│   ├── view-auth.js
│   ├── view-admin.js
│   └── view-pelanggan.js
├── tests/
│   └── models.test.js
└── README.md
```

### Penjelasan folder dan file

- `index.html`: halaman utama dan pemanggil seluruh file JavaScript.
- `css/style.css`: pengaturan tampilan dan layout aplikasi.
- `js/db.js`: penyimpanan data menggunakan localStorage.
- `js/models.js`: definisi class, relasi objek, repository, dan logika model.
- `js/ui.js`: helper untuk membangun tampilan dan memformat data.
- `js/auth.js`: proses registrasi, login, logout, hash kata sandi, dan sesi.
- `js/app.js`: pengaturan alur aplikasi, navigasi, dan event.
- `js/view-auth.js`: tampilan autentikasi.
- `js/view-admin.js`: tampilan dan fitur Admin.
- `js/view-pelanggan.js`: tampilan dan fitur Pelanggan.
- `tests/models.test.js`: pengujian unit untuk model dan logika aplikasi.

## 🛠️ Teknologi

- **HTML5** — struktur halaman web.
- **CSS3** — desain antarmuka dan tampilan responsif.
- **JavaScript (Vanilla)** — logika aplikasi dan penerapan PBO.
- **localStorage** — penyimpanan data pada browser.
- **sessionStorage** — penyimpanan sesi login pada tab browser.
- **Web Crypto API** — pemrosesan hash kata sandi menggunakan PBKDF2-SHA256.
- **Node.js** — menjalankan pengujian unit.
- **Git dan GitHub** — version control dan penyimpanan repository.
- **GitHub Pages** — hosting aplikasi web statis.

## ▶️ Cara Menjalankan Aplikasi

### 1. Clone repository

```bash
git clone https://github.com/zeight28/sistem-pemesanan-tiket-online.git
cd sistem-pemesanan-tiket-online
```

### 2. Jalankan aplikasi

Disarankan menggunakan server lokal agar fitur Web Crypto API berjalan melalui localhost.

Dengan Python:

```bash
python -m http.server 8000
```

Kemudian buka alamat berikut di browser:

```text
http://localhost:8000
```

Aplikasi juga dapat dibuka melalui GitHub Pages:
https://zeight28.github.io/sistem-pemesanan-tiket-online/

### 3. Jalankan pengujian

Pastikan Node.js telah terpasang, kemudian jalankan:

```bash
node tests/models.test.js
```

## 🔑 Akun Demo

**Admin**
- Username: `admin`
- Password: `admin123`

**Pelanggan**
- Buat akun melalui menu registrasi pada halaman login.

Setelah masuk sebagai Admin, gunakan tombol **Muat data contoh** pada dashboard untuk menambahkan data pesawat, rute, dan jadwal demo.

> **Catatan keamanan:** kredensial Admin di atas merupakan akun demo pada implementasi saat ini. Aplikasi ini masih berupa prototype sisi-klien; jangan gunakan kredensial atau penyimpanan ini untuk layanan produksi.

## 💾 Penyimpanan Data dan Batasan

- Data aplikasi saat ini disimpan di `localStorage` browser, bukan database server.
- Data hanya tersedia pada browser dan perangkat tempat data dibuat. Data tidak otomatis tersinkronisasi antarperangkat atau antar pengguna.
- Menghapus data situs/browser dapat menghapus data aplikasi.
- Akun Admin demo saat ini disediakan di kode aplikasi dan tidak melalui registrasi Pelanggan.
- Pembayaran hanya simulasi dan tidak terhubung ke bank, dompet digital, atau payment gateway.
- Jadwal Admin menyimpan pesawat, rute, serta waktu keberangkatan dan kedatangan. Tanggal perjalanan dipilih Pelanggan ketika mencari penerbangan.
- Harga Ekonomi dan Bisnis diatur secara terpisah pada masing-masing rute.
- Ketersediaan kursi dibedakan berdasarkan jadwal, tanggal keberangkatan, dan kelas kabin.
- Informasi penerbangan disimpan sebagai snapshot pada pemesanan agar riwayat tetap dapat ditampilkan ketika jadwal terkait dihapus.

## 🌐 Deployment ke GitHub Pages

1. Buka repository GitHub.
2. Masuk ke **Settings → Pages**.
3. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
4. Pilih branch `main` dan folder `/ (root)`.
5. Simpan pengaturan dan tunggu proses deployment selesai.
6. Aplikasi dapat diakses melalui:
   https://zeight28.github.io/sistem-pemesanan-tiket-online/

## 📌 Status Fitur

| Fitur | Status |
|---|---|
| Registrasi dan login Pelanggan | Selesai |
| Login Admin demo | Selesai |
| Dashboard Admin | Selesai |
| Manajemen pesawat | Selesai |
| Manajemen rute dan harga | Selesai |
| Manajemen jadwal penerbangan | Selesai |
| Pencarian penerbangan | Selesai |
| Pemilihan kelas dan kursi | Selesai |
| Pemesanan tiket | Selesai |
| Simulasi pembayaran | Selesai |
| E-tiket dan riwayat pemesanan | Selesai |
| Pembatalan pemesanan | Selesai |
| Pengujian unit model | Tersedia |

---

**Sistem Pemesanan Tiket Pesawat** — proyek kelompok mata kuliah Pemrograman Berorientasi Objek.
