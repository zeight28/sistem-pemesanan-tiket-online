# Sistem Pemesanan Tiket Online

**Tugas Besar – Analisis dan Desain Perangkat Lunak**

## Anggota Kelompok

| No | Nama | NIM | Fitur Tanggung Jawab |
|----|------|-----|----------------------|
| 1 | Mohammad Amartana Nibras | 60225147 | Registrasi dan Login Pengguna |
| 2 | Abhirama Randhu Pattra | 60225129 | Pengelolaan Event dan Tiket (Admin) |
| 3 | Bagus Widagdo | 60225119 | Pemesanan dan Pembayaran Tiket |
| 4 | Zaki Rahul Fawas | 60225135 | Laporan Penjualan Tiket |

> Pembagian fitur di atas dapat disesuaikan. Aturan utamanya: fitur pada Activity Diagram dan Sequence Diagram setiap anggota harus sama dengan fitur yang ia implementasikan.

## Daftar Isi

1. [Analisis Kebutuhan Sistem](#1-analisis-kebutuhan-sistem)
2. [Pemodelan Sistem Menggunakan UML](#2-pemodelan-sistem-menggunakan-uml)
   - [Use Case Diagram](#a-use-case-diagram)
   - [Class Diagram](#b-class-diagram)
   - [Activity Diagram](#c-activity-diagram)
   - [Sequence Diagram](#d-sequence-diagram)
3. [Pembagian Tugas](#3-pembagian-tugas)
4. [Struktur Repository](#4-struktur-repository)

---

## 1. Analisis Kebutuhan Sistem

### 1.1 Latar Belakang dan Identifikasi Masalah

Saat ini, proses pemesanan tiket bus secara konvensional masih dapat menyulitkan calon penumpang. Pengguna terkadang harus datang langsung ke terminal atau loket untuk memperoleh informasi mengenai jadwal keberangkatan, harga tiket, dan ketersediaan kursi.

Selain itu, proses pemesanan yang dilakukan secara manual dapat menimbulkan beberapa kendala, seperti keterbatasan informasi, kesalahan pencatatan data penumpang, serta kesulitan dalam memperoleh bukti pemesanan.

Berdasarkan kondisi tersebut, diperlukan sistem informasi pemesanan tiket online yang dapat mengintegrasikan proses pencarian perjalanan, pemilihan kursi, pemesanan, pembayaran, hingga penerbitan e-tiket dalam satu aplikasi. Hal ini menimbulkan beberapa masalah:

- Calon pembeli harus datang langsung ke lokasi sehingga memakan waktu dan biaya.
- Ketersediaan tiket sulit diketahui secara real-time, sehingga berisiko terjadi pemesanan ganda atau tiket habis tanpa informasi.
- Pencatatan transaksi secara manual rentan salah hitung dan kehilangan data.
- Pengelola kesulitan membuat rekap dan laporan penjualan.
- Proses pembayaran dan bukti pembelian tidak terdokumentasi dengan baik.

Berdasarkan masalah tersebut, dibutuhkan sebuah sistem pemesanan tiket online yang memungkinkan pelanggan melihat pencarian perjalanan, pemilihan kursi, pemesanan, pembayaran, hingga penerbitan e-tiket dalam satu aplikasi.

### 1.2 Tujuan Pengembangan Sistem

1. Memudahkan pelanggan mencari, memesan, dan membayar tiket kapan saja dan di mana saja.
2. Menyediakan informasi ketersediaan tiket secara real-time.
3. Mengurangi kesalahan pencatatan transaksi dengan pengelolaan data terpusat.
4. Membantu admin mengelola event, kategori tiket, dan stok tiket.
5. Menyediakan laporan penjualan yang akurat untuk pengambilan keputusan.

### 1.3 Identifikasi Pengguna / Aktor

| Aktor | Deskripsi |
|-------|-----------|
| Pelanggan | Pengguna yang mencari event, memesan tiket, membayar, dan melihat riwayat pesanan. |
| Admin | Pengelola sistem yang mengelola event, tiket, dan melihat laporan penjualan. |
| Sistem Pembayaran (aktor eksternal) | Layanan pihak ketiga (payment gateway) yang memverifikasi pembayaran. |

### 1.4 Teknik Pengumpulan Kebutuhan

| Teknik | Pelaksanaan |
|--------|-------------|
| Studi dokumen | Mempelajari alur sistem tiket yang sudah ada (misalnya situs pemesanan tiket populer) beserta dokumentasinya. |
| Observasi | Mengamati alur pemesanan tiket pada aplikasi/situs sejenis untuk mengidentifikasi fitur utama. |
| Wawancara | Wawancara singkat dengan calon pengguna (teman/mahasiswa yang pernah membeli tiket online) dan, jika memungkinkan, penyelenggara acara. |

> Catatan untuk kelompok: sesuaikan bagian ini dengan teknik yang benar-benar kalian lakukan, lalu tambahkan hasilnya (misalnya daftar pertanyaan wawancara dan ringkasan jawaban).

### 1.5 Kebutuhan Fungsional (Functional Requirements)

| Kode | Kebutuhan | Aktor |
|------|-----------|-------|
| FR-01 | Sistem menyediakan fitur registrasi akun pelanggan. | Pelanggan |
| FR-02 | Sistem menyediakan fitur login dan logout pengguna. | Pelanggan, Admin |
| FR-03 | Pelanggan dapat melihat daftar event dan mencari event berdasarkan nama, kategori, atau tanggal. | Pelanggan |
| FR-04 | Pelanggan dapat melihat detail event beserta kategori tiket, harga, dan ketersediaan. | Pelanggan |
| FR-05 | Pelanggan dapat memesan tiket dengan memilih kategori dan jumlah tiket. | Pelanggan |
| FR-06 | Sistem memvalidasi ketersediaan tiket sebelum pesanan dibuat. | Sistem |
| FR-07 | Pelanggan dapat melakukan pembayaran pesanan melalui metode pembayaran yang tersedia. | Pelanggan, Sistem Pembayaran |
| FR-08 | Sistem menerbitkan e-tiket (kode tiket/QR) setelah pembayaran berhasil. | Sistem |
| FR-09 | Pelanggan dapat melihat riwayat pesanan dan status pembayaran. | Pelanggan |
| FR-10 | Pelanggan dapat membatalkan pesanan yang belum dibayar. | Pelanggan |
| FR-11 | Admin dapat mengelola data event (tambah, ubah, hapus, lihat). | Admin |
| FR-12 | Admin dapat mengelola kategori tiket, harga, dan kuota tiket pada setiap event. | Admin |
| FR-13 | Sistem dapat menghasilkan laporan penjualan berdasarkan periode dan event. | Admin |
| FR-14 | Admin dapat mengekspor laporan penjualan (misalnya PDF atau Excel). | Admin |

### 1.6 Kebutuhan Non-Fungsional (Non-Functional Requirements)

| Kode | Aspek | Kebutuhan |
|------|-------|-----------|
| NFR-01 | Keamanan | Kata sandi disimpan dalam bentuk terenkripsi (hash) dan seluruh komunikasi menggunakan HTTPS. |
| NFR-02 | Keamanan | Hak akses dibatasi berdasarkan peran (Pelanggan dan Admin). |
| NFR-03 | Kinerja | Halaman utama dan pencarian event dimuat maksimal 3 detik pada kondisi normal. |
| NFR-04 | Kinerja | Sistem mampu menangani minimal 100 pengguna aktif secara bersamaan. |
| NFR-05 | Kemudahan penggunaan | Antarmuka sederhana, responsif, dan dapat digunakan di perangkat desktop maupun seluler. |
| NFR-06 | Ketersediaan | Sistem tersedia minimal 99% waktu operasional. |
| NFR-07 | Integritas data | Stok tiket tidak boleh terjual melebihi kuota, meskipun terjadi pemesanan bersamaan. |
| NFR-08 | Keandalan | Data transaksi dicadangkan (backup) secara berkala. |

---

## 2. Pemodelan Sistem Menggunakan UML

> Diagram di bawah ditulis dalam sintaks **Mermaid** sebagai draf agar langsung tampil di GitHub/GitLab. Untuk laporan akhir, gambar ulang dengan tools UML (draw.io, StarUML, atau Visual Paradigm), lalu simpan hasilnya di folder `docs/diagram/`.

### a. Use Case Diagram

Satu diagram untuk seluruh sistem.

```mermaid
flowchart LR
    Pelanggan((Pelanggan))
    Admin((Admin))
    Bayar((Sistem Pembayaran))

    subgraph Sistem["Sistem Pemesanan Tiket Online"]
        UC01([UC-01 Registrasi])
        UC02([UC-02 Login])
        UC03([UC-03 Cari Event])
        UC04([UC-04 Lihat Detail Event])
        UC05([UC-05 Pesan Tiket])
        UC06([UC-06 Validasi Ketersediaan])
        UC07([UC-07 Pembayaran])
        UC08([UC-08 Terbitkan E-Tiket])
        UC09([UC-09 Lihat Riwayat Pesanan])
        UC10([UC-10 Batalkan Pesanan])
        UC11([UC-11 Kelola Event])
        UC12([UC-12 Kelola Kategori dan Kuota Tiket])
        UC13([UC-13 Lihat Laporan Penjualan])
        UC14([UC-14 Ekspor Laporan])
    end

    Pelanggan --- UC01
    Pelanggan --- UC02
    Pelanggan --- UC03
    Pelanggan --- UC04
    Pelanggan --- UC05
    Pelanggan --- UC07
    Pelanggan --- UC09
    Pelanggan --- UC10
    Admin --- UC02
    Admin --- UC11
    Admin --- UC12
    Admin --- UC13
    Bayar --- UC07

    UC05 -. "«include»" .-> UC06
    UC05 -. "«include»" .-> UC02
    UC07 -. "«include»" .-> UC08
    UC10 -. "«extend»" .-> UC09
    UC14 -. "«extend»" .-> UC13
    UC03 -. "«include»" .-> UC04
```

**Deskripsi Use Case**

| ID | Nama | Aktor | Deskripsi | Prasyarat | Hasil |
|----|------|-------|-----------|-----------|-------|
| UC-01 | Registrasi | Pelanggan | Pelanggan membuat akun baru dengan mengisi nama, email, dan kata sandi. | Belum memiliki akun | Akun baru tersimpan |
| UC-02 | Login | Pelanggan, Admin | Pengguna masuk ke sistem dengan email dan kata sandi. | Akun sudah terdaftar | Pengguna masuk sesuai perannya |
| UC-03 | Cari Event | Pelanggan | Pelanggan mencari event berdasarkan nama, kategori, atau tanggal. | - | Daftar event ditampilkan |
| UC-04 | Lihat Detail Event | Pelanggan | Menampilkan informasi lengkap event, kategori tiket, harga, dan sisa kuota. | Event tersedia | Detail event tampil |
| UC-05 | Pesan Tiket | Pelanggan | Pelanggan memilih kategori dan jumlah tiket lalu membuat pesanan. | Sudah login | Pesanan berstatus "Menunggu Pembayaran" |
| UC-06 | Validasi Ketersediaan | Sistem | Sistem memeriksa kuota tiket sebelum pesanan dibuat. | Pesanan diajukan | Pesanan valid atau ditolak |
| UC-07 | Pembayaran | Pelanggan, Sistem Pembayaran | Pelanggan membayar pesanan dan sistem memverifikasi pembayaran. | Pesanan menunggu pembayaran | Status pesanan menjadi "Lunas" |
| UC-08 | Terbitkan E-Tiket | Sistem | Sistem membuat kode tiket/QR setelah pembayaran berhasil. | Pembayaran berhasil | E-tiket tersedia |
| UC-09 | Lihat Riwayat Pesanan | Pelanggan | Menampilkan daftar pesanan beserta statusnya. | Sudah login | Riwayat tampil |
| UC-10 | Batalkan Pesanan | Pelanggan | Pelanggan membatalkan pesanan yang belum dibayar. | Pesanan belum dibayar | Pesanan batal, kuota dikembalikan |
| UC-11 | Kelola Event | Admin | Admin menambah, mengubah, menghapus, dan melihat data event. | Login sebagai admin | Data event diperbarui |
| UC-12 | Kelola Kategori dan Kuota Tiket | Admin | Admin mengatur kategori tiket, harga, dan kuota. | Event sudah ada | Data tiket diperbarui |
| UC-13 | Lihat Laporan Penjualan | Admin | Admin melihat rekap penjualan berdasarkan periode dan event. | Login sebagai admin | Laporan tampil |
| UC-14 | Ekspor Laporan | Admin | Admin mengunduh laporan dalam format PDF/Excel. | Laporan sudah ditampilkan | File laporan terunduh |

### b. Class Diagram

Satu diagram untuk seluruh sistem (10 class).

```mermaid
classDiagram
    class User {
        <<abstract>>
        -idUser : int
        -nama : String
        -email : String
        -password : String
        +login() boolean
        +logout() void
    }
    class Pelanggan {
        -noTelepon : String
        +registrasi() boolean
        +cariEvent(keyword : String) void
        +buatPesanan() Pesanan
        +lihatRiwayat() void
    }
    class Admin {
        -levelAkses : String
        +kelolaEvent() void
        +kelolaTiket() void
        +lihatLaporan() Laporan
    }
    class Event {
        -idEvent : int
        -namaEvent : String
        -lokasi : String
        -tanggal : Date
        -deskripsi : String
        +tambahEvent() void
        +ubahEvent() void
        +hapusEvent() void
        +getDetail() String
    }
    class KategoriTiket {
        -idKategori : int
        -namaKategori : String
        -harga : double
        -kuota : int
        +cekKetersediaan(jumlah : int) boolean
        +kurangiKuota(jumlah : int) void
        +kembalikanKuota(jumlah : int) void
    }
    class Pesanan {
        -idPesanan : int
        -tanggalPesan : Date
        -status : String
        -totalHarga : double
        +hitungTotal() double
        +ubahStatus(status : String) void
        +batalkan() void
    }
    class DetailPesanan {
        -jumlah : int
        -subtotal : double
        +hitungSubtotal() double
    }
    class Pembayaran {
        -idPembayaran : int
        -metode : String
        -jumlahBayar : double
        -statusBayar : String
        -waktuBayar : DateTime
        +prosesPembayaran() boolean
        +verifikasi() boolean
    }
    class Tiket {
        -kodeTiket : String
        -statusTiket : String
        +generateKode() String
        +kirimEtiket() void
    }
    class Laporan {
        -idLaporan : int
        -periodeAwal : Date
        -periodeAkhir : Date
        -totalPenjualan : double
        +generate() void
        +ekspor(format : String) void
    }

    User <|-- Pelanggan
    User <|-- Admin
    Pelanggan "1" --> "0..*" Pesanan : membuat
    Admin "1" --> "0..*" Event : mengelola
    Event "1" *-- "1..*" KategoriTiket : memiliki
    Pesanan "1" *-- "1..*" DetailPesanan : terdiri dari
    DetailPesanan "0..*" --> "1" KategoriTiket : merujuk
    Pesanan "1" -- "0..1" Pembayaran : dibayar dengan
    Pesanan "1" o-- "1..*" Tiket : menghasilkan
    Admin "1" ..> "0..*" Laporan : membuat
    Laporan ..> Pesanan : merangkum
```

### c. Activity Diagram

Setiap anggota membuat minimal 1 diagram untuk fitur masing-masing. Berikut draf awalnya.

#### Anggota 1 – Login Pengguna (Mohammad Amartana Nibras)

```mermaid
flowchart TD
    Start((Mulai)) --> A1
    subgraph Pengguna
        A1[Buka halaman login] --> A2[Masukkan email dan kata sandi]
        A2 --> A3[Tekan tombol Login]
    end
    subgraph Sistem
        A3 --> S1[Validasi input tidak kosong]
        S1 --> D1{Input lengkap?}
        D1 -- Tidak --> S2[Tampilkan pesan data wajib diisi]
        S2 --> A2
        D1 -- Ya --> S3[Cek kredensial di database]
        S3 --> D2{Kredensial valid?}
        D2 -- Tidak --> S4[Tampilkan pesan email atau kata sandi salah]
        S4 --> A2
        D2 -- Ya --> D3{Peran pengguna?}
        D3 -- Pelanggan --> S5[Arahkan ke halaman beranda pelanggan]
        D3 -- Admin --> S6[Arahkan ke dashboard admin]
    end
    S5 --> M1{ }
    S6 --> M1
    M1 --> End(((Selesai)))
```

**Penjelasan alur:** Pengguna membuka halaman login dan memasukkan email serta kata sandi. Sistem memeriksa kelengkapan input. Jika kosong, sistem menampilkan pesan kesalahan dan pengguna mengisi ulang. Jika lengkap, sistem mencocokkan kredensial dengan database. Bila tidak cocok, sistem menampilkan pesan gagal; bila cocok, sistem memeriksa peran lalu mengarahkan pengguna ke beranda pelanggan atau dashboard admin.

#### Anggota 2 – Pengelolaan Event dan Tiket (Abhirama Randhu Pattra)

```mermaid
flowchart TD
    Start((Mulai)) --> A1
    subgraph Admin
        A1[Buka menu Kelola Event] --> A2{Pilih aksi}
        A2 -- Tambah --> A3[Isi form event dan kategori tiket]
        A2 -- Ubah --> A4[Pilih event lalu edit data]
        A2 -- Hapus --> A5[Pilih event lalu konfirmasi hapus]
    end
    subgraph Sistem
        A3 --> S1[Validasi data event]
        A4 --> S1
        S1 --> D1{Data valid?}
        D1 -- Tidak --> S2[Tampilkan pesan kesalahan]
        S2 --> A2
        D1 -- Ya --> S3[Simpan perubahan ke database]
        A5 --> D2{Event sudah memiliki pesanan?}
        D2 -- Ya --> S4[Tolak penghapusan dan tampilkan peringatan]
        S4 --> A2
        D2 -- Tidak --> S5[Hapus event dari database]
        S3 --> S6[Tampilkan notifikasi berhasil]
        S5 --> S6
    end
    S6 --> End(((Selesai)))
```

**Penjelasan alur:** Admin membuka menu Kelola Event dan memilih aksi tambah, ubah, atau hapus. Untuk tambah/ubah, sistem memvalidasi data lalu menyimpannya jika valid. Untuk hapus, sistem memeriksa apakah event sudah memiliki pesanan; jika ya, penghapusan ditolak, jika tidak, event dihapus. Sistem menampilkan notifikasi hasil proses.

#### Anggota 3 – Pemesanan dan Pembayaran Tiket (Bagus Widagdo)

```mermaid
flowchart TD
    Start((Mulai)) --> A1
    subgraph Pelanggan
        A1[Pilih event] --> A2[Pilih kategori dan jumlah tiket]
        A2 --> A3[Tekan tombol Pesan]
        P1[Pilih metode pembayaran] --> P2[Lakukan pembayaran]
    end
    subgraph Sistem
        A3 --> S1[Cek ketersediaan kuota]
        S1 --> D1{Kuota cukup?}
        D1 -- Tidak --> S2[Tampilkan pesan tiket tidak tersedia]
        S2 --> A2
        D1 -- Ya --> S3[Buat pesanan status Menunggu Pembayaran]
        S3 --> P1
        P2 --> S4[Verifikasi pembayaran ke payment gateway]
        S4 --> D2{Pembayaran berhasil?}
        D2 -- Tidak --> S5[Ubah status Gagal dan kembalikan kuota]
        D2 -- Ya --> S6[Ubah status Lunas dan terbitkan e-tiket]
    end
    S5 --> M1{ }
    S6 --> M1
    M1 --> End(((Selesai)))
```

**Penjelasan alur:** Pelanggan memilih event, kategori, dan jumlah tiket. Sistem memeriksa kuota; jika tidak cukup, pelanggan diminta memilih ulang. Jika cukup, pesanan dibuat dan pelanggan memilih metode pembayaran. Sistem memverifikasi pembayaran melalui payment gateway. Jika berhasil, e-tiket diterbitkan; jika gagal, status diubah menjadi gagal dan kuota dikembalikan.

#### Anggota 4 – Laporan Penjualan (Zaki Rahul Fawas)

```mermaid
flowchart TD
    Start((Mulai)) --> A1
    subgraph Admin
        A1[Buka menu Laporan Penjualan] --> A2[Pilih periode dan event]
        A2 --> A3[Tekan tombol Tampilkan]
        A6{Ekspor laporan?}
    end
    subgraph Sistem
        A3 --> S1[Validasi periode]
        S1 --> D1{Periode valid?}
        D1 -- Tidak --> S2[Tampilkan pesan periode tidak valid]
        S2 --> A2
        D1 -- Ya --> S3[Ambil data pesanan lunas dari database]
        S3 --> D2{Data ditemukan?}
        D2 -- Tidak --> S4[Tampilkan pesan data kosong]
        D2 -- Ya --> S5[Hitung total penjualan dan tampilkan laporan]
        S5 --> A6
        A6 -- Ya --> S6[Buat file PDF atau Excel]
        A6 -- Tidak --> M1{ }
        S6 --> M1
        S4 --> M1
    end
    M1 --> End(((Selesai)))
```

**Penjelasan alur:** Admin memilih periode dan event lalu menampilkan laporan. Sistem memvalidasi periode, mengambil data pesanan berstatus lunas, menghitung total penjualan, dan menampilkannya. Jika admin memilih ekspor, sistem membuat file laporan untuk diunduh.

### d. Sequence Diagram

Setiap anggota membuat minimal 1 diagram untuk fitur masing-masing.

#### Anggota 1 – Login Pengguna

```mermaid
sequenceDiagram
    actor User as Pengguna
    participant UI as LoginPage
    participant Ctrl as AuthController
    participant DB as Database

    User->>UI: isiForm(email, password)
    activate UI
    UI->>Ctrl: login(email, password)
    activate Ctrl
    Ctrl->>DB: cariUser(email)
    activate DB
    DB-->>Ctrl: dataUser
    deactivate DB
    alt kredensial valid
        Ctrl->>Ctrl: verifikasiPassword()
        Ctrl-->>UI: loginBerhasil(peran)
        UI-->>User: arahkan ke beranda sesuai peran
    else kredensial tidak valid
        Ctrl-->>UI: loginGagal()
        UI-->>User: tampilkan pesan kesalahan
    end
    deactivate Ctrl
    deactivate UI
```

**Penjelasan interaksi:** Pengguna mengisi form pada LoginPage, yang meneruskan data ke AuthController. Controller meminta data pengguna ke database, memverifikasi kata sandi, lalu mengembalikan hasil berhasil atau gagal ke antarmuka.

#### Anggota 2 – Pengelolaan Event dan Tiket

```mermaid
sequenceDiagram
    actor Admin
    participant UI as KelolaEventPage
    participant Ctrl as EventController
    participant DB as Database

    Admin->>UI: isiFormEvent(data)
    activate UI
    UI->>Ctrl: tambahEvent(data)
    activate Ctrl
    Ctrl->>Ctrl: validasiData(data)
    alt data valid
        Ctrl->>DB: simpanEvent(data)
        activate DB
        DB-->>Ctrl: sukses
        deactivate DB
        opt ada kategori tiket
            Ctrl->>DB: simpanKategoriTiket(kategori)
            DB-->>Ctrl: sukses
        end
        Ctrl-->>UI: berhasil
        UI-->>Admin: tampilkan notifikasi berhasil
    else data tidak valid
        Ctrl-->>UI: error(pesan)
        UI-->>Admin: tampilkan pesan kesalahan
    end
    deactivate Ctrl
    deactivate UI
```

**Penjelasan interaksi:** Admin mengirim data event melalui halaman kelola event. EventController memvalidasi data; bila valid, event dan kategori tiketnya (jika ada) disimpan ke database, lalu notifikasi ditampilkan. Bila tidak valid, pesan kesalahan ditampilkan.

#### Anggota 3 – Pemesanan dan Pembayaran Tiket

```mermaid
sequenceDiagram
    actor Pelanggan
    participant UI as PemesananPage
    participant Ctrl as PesananController
    participant DB as Database
    participant PG as PaymentGateway

    Pelanggan->>UI: pilihTiket(kategori, jumlah)
    activate UI
    UI->>Ctrl: buatPesanan(kategori, jumlah)
    activate Ctrl
    Ctrl->>DB: cekKuota(kategori)
    DB-->>Ctrl: sisaKuota
    alt kuota cukup
        Ctrl->>DB: simpanPesanan(status=Menunggu)
        DB-->>Ctrl: idPesanan
        Ctrl-->>UI: tampilkan halaman pembayaran
        Pelanggan->>UI: pilihMetodeBayar()
        UI->>Ctrl: prosesPembayaran(idPesanan, metode)
        Ctrl->>PG: requestPembayaran(total)
        activate PG
        PG-->>Ctrl: hasilPembayaran
        deactivate PG
        alt pembayaran berhasil
            Ctrl->>DB: ubahStatus(Lunas)
            Ctrl->>DB: simpanTiket(kodeTiket)
            Ctrl-->>UI: tampilkan e-tiket
        else pembayaran gagal
            Ctrl->>DB: ubahStatus(Gagal), kembalikanKuota()
            Ctrl-->>UI: tampilkan pesan gagal
        end
    else kuota habis
        Ctrl-->>UI: tiket tidak tersedia
    end
    UI-->>Pelanggan: tampilkan hasil
    deactivate Ctrl
    deactivate UI
```

**Penjelasan interaksi:** Pelanggan memilih tiket, lalu controller memeriksa kuota ke database. Jika cukup, pesanan dibuat dan pembayaran diproses lewat payment gateway. Hasil pembayaran menentukan apakah status menjadi lunas (e-tiket terbit) atau gagal (kuota dikembalikan).

#### Anggota 4 – Laporan Penjualan

```mermaid
sequenceDiagram
    actor Admin
    participant UI as LaporanPage
    participant Ctrl as LaporanController
    participant DB as Database

    Admin->>UI: pilihPeriode(awal, akhir, event)
    activate UI
    UI->>Ctrl: generateLaporan(awal, akhir, event)
    activate Ctrl
    Ctrl->>Ctrl: validasiPeriode()
    alt periode valid
        Ctrl->>DB: ambilPesananLunas(awal, akhir, event)
        activate DB
        DB-->>Ctrl: daftarPesanan
        deactivate DB
        Ctrl->>Ctrl: hitungTotalPenjualan()
        Ctrl-->>UI: dataLaporan
        UI-->>Admin: tampilkan laporan
        opt admin memilih ekspor
            Admin->>UI: ekspor(format)
            UI->>Ctrl: eksporLaporan(format)
            Ctrl-->>UI: fileLaporan
            UI-->>Admin: unduh file
        end
    else periode tidak valid
        Ctrl-->>UI: error(pesan)
        UI-->>Admin: tampilkan pesan kesalahan
    end
    deactivate Ctrl
    deactivate UI
```

**Penjelasan interaksi:** Admin memilih periode dan event pada LaporanPage. LaporanController memvalidasi periode, mengambil pesanan lunas dari database, menghitung total, lalu menampilkan laporan. Jika diminta, laporan diekspor ke file.

---

## 3. Pembagian Tugas

| Anggota | Fitur | Activity Diagram | Sequence Diagram |
|---------|-------|:----------------:|:----------------:|
| Mohammad Amartana Nibras | Registrasi dan Login Pengguna | 1 | 1 |
| Abhirama Randhu Pattra | Pengelolaan Event dan Tiket | 1 | 1 |
| Bagus Widagdo | Pemesanan dan Pembayaran Tiket | 1 | 1 |
| Zaki Rahul Fawas | Laporan Penjualan Tiket | 1 | 1 |

Diagram gabungan (Use Case dan Class Diagram) dikerjakan bersama oleh seluruh anggota.

## 4. Struktur Repository

```
.
├── README.md
├── docs/
│   ├── analisis-kebutuhan.md
│   └── diagram/
│       ├── use-case.png
│       ├── class-diagram.png
│       ├── activity-login.png
│       ├── activity-event.png
│       ├── activity-pemesanan.png
│       ├── activity-laporan.png
│       ├── sequence-login.png
│       ├── sequence-event.png
│       ├── sequence-pemesanan.png
│       └── sequence-laporan.png
└── src/            (implementasi, jika ada)
```
