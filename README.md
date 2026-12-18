# ✈️ Sistem Pemesanan Tiket Pesawat

Aplikasi pemesanan tiket **pesawat** berbasis **HTML, CSS, dan JavaScript** (tanpa backend dan tanpa framework). Sistem ini menyediakan registrasi dan login pelanggan, pencarian penerbangan, pemilihan kelas kabin dan kursi (peta kursi interaktif), pemesanan tiket, simulasi pembayaran, hingga penerbitan e-tiket. Admin dapat mengelola data pesawat, rute, jadwal penerbangan, pelanggan, dan pemesanan.

Data disimpan di **localStorage** browser, sehingga aplikasi cukup dibuka dari `index.html` atau dihosting sebagai situs statis [(misalnya GitHub Pages)](https://zeight28.github.io/sistem-pemesanan-tiket-online/).

---

## 📌 Latar Belakang

Pemesanan tiket pesawat membutuhkan informasi penerbangan, bandara, jadwal, harga, kelas kabin, dan ketersediaan kursi yang mudah diakses. Jika proses tersebut dilakukan secara terpisah atau manual, pelanggan dapat mengalami kesulitan saat mencari penerbangan dan melakukan pemesanan. Admin juga membutuhkan pengelolaan data penerbangan dan transaksi yang terstruktur.

Sistem ini dibuat sebagai aplikasi prototype untuk mengintegrasikan proses pencarian penerbangan hingga pemesanan tiket dalam satu aplikasi.

**Permasalahan yang ditangani**
1. Informasi rute dan jadwal penerbangan perlu disajikan secara terpusat.
2. Pelanggan membutuhkan informasi harga untuk kelas Ekonomi dan Bisnis.
3. Ketersediaan kursi perlu dibedakan berdasarkan jadwal, tanggal keberangkatan, dan kelas kabin.
4. Data pelanggan dan pemesanan perlu disimpan secara terstruktur.
5. Pelanggan membutuhkan riwayat pemesanan dan bukti tiket.
6. Admin membutuhkan fasilitas untuk mengelola pesawat, rute, jadwal, pelanggan, dan pemesanan.

---

## 🎭 Aktor

| Aktor | Peran |
|-------|-------|
| **Pelanggan** | Registrasi, login, mencari penerbangan, memilih kelas kabin dan kursi, membuat pemesanan, melakukan pembayaran simulasi, melihat e-tiket dan riwayat pemesanan |
| **Admin** | Login, mengelola data pesawat, rute, jadwal penerbangan, melihat data pelanggan, serta memantau pemesanan |

---

## ✅ Kebutuhan Fungsional

| Kode | Kebutuhan | Aktor |
|------|-----------|-------|
| FR-01 | Registrasi akun pelanggan dengan nama, email, nomor HP, dan kata sandi | Pelanggan |
| FR-02 | Login dan logout pelanggan maupun admin | Pelanggan, Admin |
| FR-03 | Pencarian penerbangan berdasarkan kota/bandara asal, kota/bandara tujuan, dan tanggal keberangkatan | Pelanggan |
| FR-04 | Menampilkan informasi penerbangan, maskapai, pesawat, waktu, rute, dan harga | Pelanggan |
| FR-05 | Memilih kelas kabin Ekonomi atau Bisnis | Pelanggan |
| FR-06 | Menampilkan dan memilih kursi yang tersedia | Pelanggan |
| FR-07 | Membuat pemesanan dan menghitung total harga tiket | Pelanggan |
| FR-08 | Melakukan simulasi pembayaran dan menyimpan metode serta status pembayaran | Pelanggan |
| FR-09 | Menampilkan e-tiket setelah pembayaran berhasil | Pelanggan |
| FR-10 | Melihat riwayat dan detail pemesanan serta membatalkan pemesanan | Pelanggan |
| FR-11 | Menambah dan menghapus data pesawat | Admin |
| FR-12 | Menambah dan menghapus data rute beserta harga kelas Ekonomi dan Bisnis | Admin |
| FR-13 | Menambah dan menghapus jadwal penerbangan | Admin |
| FR-14 | Melihat data pelanggan dan seluruh pemesanan | Admin |

## 🛡️ Kebutuhan Non-Fungsional

| Kode | Aspek | Kebutuhan |
|------|-------|-----------|
| NFR-01 | Keamanan | Kata sandi pelanggan disimpan dalam bentuk hash; akses fitur dibedakan berdasarkan peran |
| NFR-02 | Kinerja | Aplikasi menyediakan proses pencarian dan pemuatan data dalam waktu wajar |
| NFR-03 | Kemudahan penggunaan | Antarmuka menggunakan bahasa Indonesia dan navigasi berdasarkan peran pengguna |
| NFR-04 | Keandalan data | Kursi yang telah dipesan tidak ditampilkan sebagai kursi tersedia pada jadwal, tanggal, dan kelas yang sama |
| NFR-05 | Kompatibilitas | Aplikasi berbasis web dan dapat diakses melalui browser |
| NFR-06 | Ketersediaan | Aplikasi statis dapat dihosting di layanan hosting statis seperti GitHub Pages |

---

## 🚧 Batasan Sistem

- Sistem berfokus pada pemesanan tiket pesawat dengan dua aktor: Pelanggan dan Admin.
- Pelanggan harus memiliki akun untuk melakukan pemesanan.
- Admin menggunakan akun yang telah ditentukan di dalam aplikasi dan tidak melalui registrasi pelanggan.
- Pembayaran merupakan **simulasi**, bukan integrasi payment gateway.
- E-tiket ditampilkan setelah status pemesanan berubah menjadi Dibayar.
- Jadwal yang dikelola admin berisi pesawat, rute, dan waktu penerbangan. Tanggal keberangkatan dipilih pelanggan saat mencari atau memesan tiket.
- Harga Ekonomi dan Bisnis diatur secara terpisah pada setiap rute, bukan dihitung menggunakan pengali otomatis.
- Data disimpan di localStorage browser: data bersifat per-browser/per-perangkat, tidak dibagikan antarpengguna, dan hilang jika data situs browser dihapus. Karena tanpa server, aplikasi ini ditujukan sebagai prototype/demonstrasi, bukan sistem produksi.

---

## 🧩 Konsep Kelas dan Relasi

Aplikasi menerapkan pemrograman berorientasi objek (class JavaScript) dengan model utama berikut:

| Class | Tanggung Jawab |
|-------|----------------|
| `Pelanggan` | Menyimpan identitas, informasi kontak, dan kata sandi pelanggan |
| `Pesawat` | Menyimpan nama pesawat, maskapai, serta kapasitas kursi Ekonomi dan Bisnis |
| `KelasKabin` | Kelas abstrak untuk mendefinisikan fasilitas dan perhitungan harga kelas kabin |
| `KelasEkonomi` | Turunan `KelasKabin` untuk fasilitas dan harga kelas Ekonomi |
| `KelasBisnis` | Turunan `KelasKabin` untuk fasilitas dan harga kelas Bisnis |
| `Rute` | Menyimpan kota, bandara asal dan tujuan, jarak, serta harga tiap kelas |
| `JadwalPenerbangan` | Menghubungkan pesawat dengan rute dan menyimpan waktu keberangkatan serta kedatangan |
| `PemesananTiket` | Menyimpan data pemesanan, tanggal keberangkatan, kelas, kursi, total harga, metode pembayaran, dan status |

### Relasi Antarclass

- `KelasEkonomi` dan `KelasBisnis` mewarisi `KelasKabin`.
- Satu `Pesawat` dapat digunakan pada beberapa `JadwalPenerbangan`.
- Satu `Rute` dapat memiliki beberapa `JadwalPenerbangan`.
- Satu `Pelanggan` dapat memiliki beberapa `PemesananTiket`.
- Satu `JadwalPenerbangan` dapat memiliki beberapa `PemesananTiket`.

```mermaid
classDiagram
    KelasKabin <|-- KelasEkonomi
    KelasKabin <|-- KelasBisnis
    Pesawat "1" --> "0..*" JadwalPenerbangan
    Rute "1" --> "0..*" JadwalPenerbangan
    Pelanggan "1" --> "0..*" PemesananTiket
    JadwalPenerbangan "1" --> "0..*" PemesananTiket

    class Pelanggan {
        +kode_pelanggan
        +nama
        +email
        +no_hp
        +password
        +get_info()
    }
    class Pesawat {
        +kode_pesawat
        +nama_pesawat
        +maskapai
        +kapasitas_ekonomi
        +kapasitas_bisnis
        +kapasitas_total
        +get_info()
    }
    class KelasKabin {
        <<abstract>>
        +get_fasilitas()
        +hitung_harga(rute)
    }
    class KelasEkonomi {
        +get_fasilitas()
        +hitung_harga(rute)
    }
    class KelasBisnis {
        +get_fasilitas()
        +hitung_harga(rute)
    }
    class Rute {
        +kode_rute
        +kota_asal
        +bandara_asal
        +kota_tujuan
        +bandara_tujuan
        +jarak_km
        +harga_ekonomi
        +harga_bisnis
        +validasi_rute()
        +get_info()
    }
    class JadwalPenerbangan {
        +kode_jadwal
        +kode_pesawat
        +kode_rute
        +waktu_berangkat
        +waktu_tiba
        +validasi_jadwal()
        +get_info()
    }
    class PemesananTiket {
        +kode_pemesanan
        +tanggal_pesan
        +tanggal_keberangkatan
        +kelas_kabin
        +daftar_kursi
        +jumlah_penumpang
        +total_harga
        +metode_pembayaran
        +status
        +hitung_total()
        +batalkan()
        +bayar(metode)
        +cetak_tiket()
    }
```

---

## 🏗️ Arsitektur Aplikasi

Kode dipisahkan mengikuti pola **Model-View-Controller (MVC)** versi sederhana:

| Bagian | File | Fungsi |
|--------|------|--------|
| **Models** | `js/models.js` | Class `Pelanggan`, `Pesawat`, `KelasKabin` (+ turunan), `Rute`, `JadwalPenerbangan`, `PemesananTiket`, exception, dan `Repo` (akses data berbasis objek) |
| **Database** | `js/db.js` | Penyimpanan JSON di localStorage dan generator kode otomatis (`PSW-0001`, dst.) |
| **Controllers** | `js/auth.js`, `js/app.js` | Login, registrasi, logout, sesi, hash kata sandi, routing, dan penanganan event |
| **Views** | `js/view-auth.js`, `js/view-admin.js`, `js/view-pelanggan.js`, `js/ui.js`, `css/style.css` | Tampilan halaman autentikasi, admin, pelanggan, serta helper tampilan |

Seluruh teks dari pengguna di-escape otomatis oleh template `h` pada `js/ui.js` untuk mencegah XSS.

---

## 🗂️ Struktur Repositori

```text
.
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

---

## ⚙️ Teknologi yang Digunakan

- **HTML5** – struktur halaman.
- **CSS3** – tampilan responsif (mendukung mode gelap).
- **JavaScript (vanilla)** – logika aplikasi dan OOP berbasis class.
- **localStorage** – penyimpanan data di browser.
- **Web Crypto API** – hash kata sandi PBKDF2-SHA256.
- **Git dan GitHub** – pengelolaan versi dan repositori kode.

---

## ▶️ Cara Menjalankan Aplikasi

### 1. Clone repository

```bash
git clone https://github.com/zeight28/sistem-pemesanan-tiket-online.git
cd sistem-pemesanan-tiket-online
```

### 2. Buka aplikasi

Cara paling mudah: buka file `index.html` di browser.

Atau jalankan server lokal:

```bash
python -m http.server 8000
# lalu buka http://localhost:8000
```

### 3. (Opsional) Jalankan tes unit

```bash
node tests/models.test.js
```

---

## 🔐 Akun Demo

**Admin**
- Username: `admin`
- Password: `admin123`

**Pelanggan**
- Buat akun melalui tab Registrasi pada halaman login.

Setelah login sebagai admin, tombol **Muat data contoh** di dashboard mengisi pesawat, rute, dan jadwal untuk mencoba aplikasi.

> Akun admin di atas merupakan kredensial bawaan untuk demonstrasi. Karena seluruh kode berjalan di browser, kredensial ini terlihat di kode sumber dan tidak aman untuk produksi.

---

## 🌐 Deployment

Karena aplikasi statis, cukup aktifkan **GitHub Pages** pada repositori (Settings → Pages → Deploy from branch → `main` / root).

---

## 📋 Status Pengerjaan

| Komponen | Status |
|----------|:------:|
| Registrasi, login, dan logout | ✅ Tersedia |
| Pengelolaan data pesawat | ✅ Tersedia |
| Pengelolaan data rute dan harga Ekonomi/Bisnis | ✅ Tersedia |
| Pengelolaan jadwal penerbangan | ✅ Tersedia |
| Pencarian penerbangan | ✅ Tersedia |
| Pemilihan kelas kabin dan kursi | ✅ Tersedia |
| Pemesanan tiket | ✅ Tersedia |
| Simulasi pembayaran | ✅ Tersedia |
| E-tiket dan riwayat pemesanan | ✅ Tersedia |
| Dashboard dan pemantauan admin | ✅ Tersedia |

---

## 📝 Catatan Pengembangan

- Kode identitas pesawat, rute, jadwal, pelanggan, dan pemesanan dibuat otomatis oleh aplikasi.
- Harga tiket kelas Ekonomi dan Bisnis disimpan terpisah pada data rute.
- Ketersediaan kursi dihitung berdasarkan jadwal penerbangan, tanggal keberangkatan, dan kelas kabin.
- Pembayaran hanya simulasi dan tidak memproses transaksi keuangan sungguhan.
- Riwayat pemesanan menyimpan snapshot data penerbangan sehingga tetap terbaca walau jadwal dihapus admin.
