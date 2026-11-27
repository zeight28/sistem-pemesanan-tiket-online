# 🚌 Sistem Informasi Pemesanan Tiket Bus Online
 
Tugas Besar **Analisis dan Desain Perangkat Lunak (ADPL)** – Program Studi Informatika
 
Sistem informasi untuk memesan tiket **bus antarkota** secara online: mulai dari pencarian perjalanan, pemilihan kursi, pengisian data penumpang, simulasi pembayaran, hingga penerbitan e-tiket.
 
---
 
## 👥 Anggota Kelompok
 
| No | Nama | NIM | Tanggung Jawab | FR |
|----|------|-----|----------------|----|
| 1 | Mohammad Amartana Nibras | 60225147 | Registrasi, login, dan logout | FR-01, FR-02 |
| 2 | Abhirama Randhu Pattra | 60225129 | Pencarian perjalanan dan pemilihan kursi | FR-03, FR-04, FR-05 |
| 3 | Bagus Widagdo | 60225119 | Data penumpang, pemesanan, dan pembayaran | FR-06, FR-07, FR-08 |
| 4 | Zaki Rahul Fawas | 60225135 | E-tiket, riwayat pemesanan, dan pengelolaan admin | FR-09, FR-10, FR-11, FR-12 |
 
> Pembagian anggota 3 dan 4 disesuaikan dari pembagian awal (3 anggota). Ubah bila kelompok sepakat berbeda.
 
---
 
## 📌 Latar Belakang
 
Pemesanan tiket bus secara konvensional menyulitkan calon penumpang: informasi jadwal dan harga tersebar, ketersediaan kursi tidak pasti, data penumpang dicatat manual sehingga rawan salah, dan bukti pemesanan sulit diakses kembali. Sistem ini mengintegrasikan seluruh proses tersebut dalam satu aplikasi.
 
**Permasalahan utama**
 
1. Informasi jadwal bus sulit diperoleh dengan cepat.
2. Harga dan ketersediaan kursi sulit diketahui langsung.
3. Pemilihan kursi berpotensi menimbulkan pemesanan ganda.
4. Pencatatan data penumpang manual rawan kesalahan.
5. Pemesanan dan pembayaran belum terintegrasi.
6. Bukti pemesanan sulit diperoleh kembali.
7. Admin membutuhkan pengelolaan data bus, rute, jadwal, dan harga yang terstruktur.
> Analisis awal didasarkan pada studi dokumen dan skenario proses, bukan wawancara langsung.
 
---
 
## 🎭 Aktor
 
| Aktor | Peran |
|-------|-------|
| **Pelanggan** | Registrasi, login, mencari perjalanan, memilih kursi, mengisi data penumpang, memesan, membayar (simulasi), melihat e-tiket dan riwayat |
| **Admin** | Login, mengelola data bus, rute, jadwal, dan harga tiket, serta memantau pemesanan dan transaksi |
 
---
 
## ✅ Kebutuhan Fungsional
 
| Kode | Kebutuhan | Aktor |
|------|-----------|-------|
| FR-01 | Registrasi akun pelanggan | Pelanggan |
| FR-02 | Login dan logout (pelanggan dan admin) | Pelanggan, Admin |
| FR-03 | Pencarian perjalanan berdasarkan kota asal, kota tujuan, dan tanggal | Pelanggan |
| FR-04 | Menampilkan daftar perjalanan beserta jadwal, harga, dan ketersediaan kursi | Pelanggan |
| FR-05 | Memilih kursi yang masih tersedia | Pelanggan |
| FR-06 | Mengisi dan menyimpan data penumpang | Pelanggan |
| FR-07 | Membuat pesanan dan menghitung total pembayaran | Pelanggan |
| FR-08 | Simulasi pembayaran dan melihat status pembayaran | Pelanggan |
| FR-09 | Penerbitan e-tiket setelah pembayaran berhasil | Sistem |
| FR-10 | Melihat riwayat pemesanan dan detail e-tiket | Pelanggan |
| FR-11 | Mengelola data bus, rute, dan jadwal | Admin |
| FR-12 | Melihat daftar pemesanan dan status transaksi | Admin |
 
## 🛡️ Kebutuhan Non-Fungsional
 
| Kode | Aspek | Kebutuhan |
|------|-------|-----------|
| NFR-01 | Keamanan | Kata sandi di-hash pada implementasi nyata; akses admin dibatasi hak akses |
| NFR-02 | Kinerja | Pencarian dan daftar perjalanan merespons dalam waktu wajar |
| NFR-03 | Kemudahan penggunaan | Antarmuka berbahasa Indonesia dengan navigasi konsisten |
| NFR-04 | Keandalan data | Kursi yang sudah dipesan tidak ditawarkan kembali pada jadwal yang sama |
| NFR-05 | Kompatibilitas | Responsif di komputer dan ponsel |
| NFR-06 | Ketersediaan | Dapat diakses selama layanan pemesanan beroperasi |
 
---
 
## 🚧 Batasan Sistem
 
- Fokus pada tiket bus antarkota dengan dua aktor: Pelanggan dan Admin.
- Pelanggan wajib memiliki akun untuk memesan.
- Pembayaran hanya **simulasi** (tanpa payment gateway).
- E-tiket diterbitkan setelah pembayaran simulasi dikonfirmasi.
- Dibuat sebagai prototype untuk demonstrasi tugas besar.
---
 
## 📐 Pemodelan UML
 
File diagram (draw.io): `diagram/Diagram_ADPL_Pemesanan_Tiket_Online_Rapi_1.drawio` (versi rapi) dan `diagram/Diagram_ADPL_Pemesanan_Tiket_Online_1.drawio`. Keduanya berisi tab **Use Case Diagram** dan **Class Diagram**.
 
### Use Case Diagram
 
| Aktor | Use Case |
|-------|----------|
| **Pelanggan** | Registrasi Akun, Login, Logout, Cari Perjalanan, Lihat Jadwal dan Harga, Pilih Kursi, Isi Data Penumpang, Buat Pesanan, Simulasi Pembayaran, Lihat Status Pembayaran, Lihat E-Tiket, Lihat Riwayat Pemesanan |
| **Admin** | Login, Kelola Data Bus, Kelola Data Rute, Kelola Jadwal dan Harga, Lihat Pemesanan dan Transaksi |
 
**Deskripsi Use Case**
 
| Kode | Use Case | Aktor | Deskripsi | FR | PJ |
|------|----------|-------|-----------|----|----|
| UC-01 | Registrasi Akun | Pelanggan | Pelanggan membuat akun dengan nama, email, dan kata sandi; email harus unik. | FR-01 | Nibras |
| UC-02 | Login | Pelanggan, Admin | Pengguna masuk dengan email dan kata sandi; sistem menampilkan halaman sesuai role. | FR-02 | Nibras |
| UC-03 | Logout | Pelanggan, Admin | Pengguna keluar dan sesi dihapus. | FR-02 | Nibras |
| UC-04 | Cari Perjalanan | Pelanggan | Mencari bus berdasarkan kota asal, kota tujuan, dan tanggal keberangkatan. | FR-03 | Abhirama |
| UC-05 | Lihat Jadwal dan Harga | Pelanggan | Melihat daftar bus, jam berangkat, estimasi tiba, harga, dan sisa kursi. | FR-04 | Abhirama |
| UC-06 | Pilih Kursi | Pelanggan | Memilih kursi yang tersedia pada denah; kursi terisi tidak dapat dipilih. | FR-05 | Abhirama |
| UC-07 | Isi Data Penumpang | Pelanggan | Mengisi nama dan kontak penumpang untuk setiap kursi terpilih. | FR-06 | Bagus |
| UC-08 | Buat Pesanan | Pelanggan | Sistem membuat pesanan dan menghitung total biaya. | FR-07 | Bagus |
| UC-09 | Simulasi Pembayaran | Pelanggan | Pelanggan melakukan pembayaran simulasi dan sistem memperbarui statusnya. | FR-08 | Bagus |
| UC-10 | Lihat Status Pembayaran | Pelanggan | Melihat apakah pembayaran berhasil atau gagal. | FR-08 | Bagus |
| UC-11 | Lihat E-Tiket | Pelanggan | Menampilkan e-tiket (kode booking, kode tiket, rute, jadwal, kursi) setelah pembayaran berhasil. | FR-09 | Zaki |
| UC-12 | Lihat Riwayat Pemesanan | Pelanggan | Melihat daftar pemesanan sebelumnya beserta detailnya. | FR-10 | Zaki |
| UC-13 | Kelola Data Bus | Admin | Menambah, mengubah, dan menghapus data bus. | FR-11 | Zaki |
| UC-14 | Kelola Data Rute | Admin | Mengatur kota asal dan kota tujuan. | FR-11 | Zaki |
| UC-15 | Kelola Jadwal dan Harga | Admin | Mengatur jadwal keberangkatan dan harga tiket. | FR-11 | Zaki |
| UC-16 | Lihat Pemesanan dan Transaksi | Admin | Memantau daftar pemesanan dan status pembayaran. | FR-12 | Zaki |
 
### Class Diagram
 
11 class: `User`, `Pelanggan`, `Admin`, `Bus`, `Rute`, `Jadwal`, `Kursi`, `Penumpang`, `Pemesanan`, `Pembayaran`, `Tiket`. `Pelanggan` dan `Admin` adalah turunan `User`; `Penumpang` dan `Kursi` ditambahkan untuk memodelkan data penumpang dan pemilihan kursi.
 
```mermaid
classDiagram
    User <|-- Pelanggan
    User <|-- Admin
    Bus "1" --> "0..*" Jadwal
    Rute "1" --> "0..*" Jadwal
    Pelanggan "1" --> "0..*" Pemesanan
    Jadwal "1" --> "0..*" Pemesanan
    Jadwal "1" --> "1..*" Kursi
    Pemesanan "1" --> "1..*" Penumpang
    Pemesanan "1" --> "0..1" Pembayaran
    Pemesanan "1" --> "0..1" Tiket
    Kursi "1" --> "0..1" Tiket
 
    class User {
        +int idUser
        +string nama
        +string email
        +string passwordHash
        +string role
        +login()
        +logout()
    }
    class Pelanggan {
        +int idPelanggan
        +registrasi()
        +cariPerjalanan()
        +pilihKursi()
        +buatPemesanan()
        +lihatRiwayat()
    }
    class Admin {
        +int idAdmin
        +kelolaBus()
        +kelolaRute()
        +kelolaJadwal()
        +pantauPemesanan()
    }
    class Bus {
        +int idBus
        +string namaBus
        +string nomorKendaraan
        +string kelas
        +int kapasitas
    }
    class Rute {
        +int idRute
        +string kotaAsal
        +string kotaTujuan
    }
    class Jadwal {
        +int idJadwal
        +date tanggalBerangkat
        +time jamBerangkat
        +time estimasiTiba
        +decimal harga
        +cekKetersediaanKursi()
    }
    class Kursi {
        +int idKursi
        +string nomorKursi
        +string status
        +cekStatus()
        +ubahStatus()
    }
    class Pemesanan {
        +int idPemesanan
        +datetime tanggalPemesanan
        +decimal totalBiaya
        +string statusPemesanan
        +buatPesanan()
        +hitungTotal()
        +batalkan()
    }
    class Penumpang {
        +int idPenumpang
        +string nama
        +string kontak
        +perbaruiData()
    }
    class Pembayaran {
        +int idPembayaran
        +string metode
        +decimal jumlah
        +datetime tanggalPembayaran
        +string statusPembayaran
        +prosesSimulasi()
        +perbaruiStatus()
    }
    class Tiket {
        +int idTiket
        +string kodeBooking
        +string kodeTiket
        +string nomorKursi
        +string statusTiket
        +terbitkan()
        +tampilkan()
    }
```
 
### Activity Diagram Setiap Anggota
 
#### Anggota 1 – Registrasi, Login, dan Logout (Mohammad Amartana Nibras)
 
```mermaid
flowchart TD
    S([Mulai])
    subgraph PEL["Pelanggan"]
        A1["Buka halaman registrasi"]
        A2["Isi nama, email, kata sandi"]
        A3["Klik Daftar"]
        L1["Buka halaman login"]
        L2["Isi email dan kata sandi"]
        L3["Klik Masuk"]
        LG1["Klik Logout"]
    end
    subgraph SIS["Sistem"]
        V1{"Data valid dan email belum terdaftar?"}
        V2["Simpan akun"]
        V3["Tampilkan pesan kesalahan"]
        K1{"Kredensial benar?"}
        K2["Buat sesi dan tentukan role"]
        K3["Tampilkan dashboard sesuai role"]
        K4["Tampilkan pesan login gagal"]
        LG2["Hapus sesi dan tampilkan halaman login"]
    end
    E([Selesai])
    S --> A1 --> A2 --> A3 --> V1
    V1 -->|Ya| V2 --> L1 --> L2 --> L3 --> K1
    V1 -->|Tidak| V3 --> A2
    K1 -->|Ya| K2 --> K3 --> LG1 --> LG2 --> E
    K1 -->|Tidak| K4 --> L2
```
 
#### Anggota 2 – Pencarian Perjalanan dan Pemilihan Kursi (Abhirama Randhu Pattra)
 
```mermaid
flowchart TD
    S([Mulai])
    subgraph PEL["Pelanggan"]
        A1["Isi kota asal, kota tujuan, tanggal"]
        A2["Klik Cari"]
        A3["Pilih perjalanan"]
        A4["Pilih kursi pada denah"]
        A5["Klik Lanjutkan"]
    end
    subgraph SIS["Sistem"]
        B1{"Input lengkap?"}
        B2["Tampilkan pesan input belum lengkap"]
        B3["Cari jadwal sesuai kriteria"]
        B4{"Perjalanan ditemukan?"}
        B5["Tampilkan pesan perjalanan tidak ditemukan"]
        B6["Tampilkan daftar bus, jadwal, harga, sisa kursi"]
        B7["Tampilkan denah kursi tersedia dan terisi"]
        B8{"Kursi masih tersedia?"}
        B9["Tampilkan pesan kursi sudah terisi"]
        B10["Tandai kursi terpilih dan lanjut ke data penumpang"]
    end
    E([Selesai])
    S --> A1 --> A2 --> B1
    B1 -->|Tidak| B2 --> A1
    B1 -->|Ya| B3 --> B4
    B4 -->|Tidak| B5 --> A1
    B4 -->|Ya| B6 --> A3 --> B7 --> A4 --> A5 --> B8
    B8 -->|Tidak| B9 --> A4
    B8 -->|Ya| B10 --> E
```
 
#### Anggota 3 – Data Penumpang, Pemesanan, dan Pembayaran (Bagus Widagdo)
 
```mermaid
flowchart TD
    S([Mulai])
    subgraph PEL["Pelanggan"]
        A1["Isi data penumpang"]
        A2["Klik Pesan"]
        A3["Periksa ringkasan dan total biaya"]
        A4["Klik Bayar (simulasi)"]
    end
    subgraph SIS["Sistem"]
        B1{"Data penumpang valid?"}
        B2["Tampilkan pesan kesalahan"]
        B3["Simpan penumpang, buat pesanan, hitung total"]
        B4["Tampilkan ringkasan pesanan"]
        B5["Proses pembayaran simulasi"]
        B6{"Pembayaran berhasil?"}
        B7["Simpan status Berhasil dan tampilkan konfirmasi"]
        B8["Simpan status Gagal dan tawarkan ulangi"]
    end
    E([Selesai])
    S --> A1 --> A2 --> B1
    B1 -->|Tidak| B2 --> A1
    B1 -->|Ya| B3 --> B4 --> A3 --> A4 --> B5 --> B6
    B6 -->|Ya| B7 --> E
    B6 -->|Tidak| B8 --> A4
```
 
#### Anggota 4 – E-Tiket dan Riwayat Pemesanan (Zaki Rahul Fawas)
 
```mermaid
flowchart TD
    S([Mulai: pembayaran berhasil])
    subgraph SIS["Sistem"]
        B1["Terbitkan e-tiket: kode booking dan kode tiket"]
        B2["Ubah status kursi menjadi terisi"]
        B3["Tampilkan e-tiket"]
        B4["Ambil daftar pemesanan pelanggan"]
        B5{"Ada pemesanan?"}
        B6["Tampilkan pesan belum ada pemesanan"]
        B7["Tampilkan daftar riwayat"]
        B8{"Pembayaran berhasil?"}
        B9["Tampilkan detail tanpa e-tiket"]
        B10["Tampilkan detail dan e-tiket"]
    end
    subgraph PEL["Pelanggan"]
        A1["Buka menu Riwayat Pemesanan"]
        A2["Pilih salah satu pemesanan"]
        A3["Lihat atau unduh e-tiket"]
    end
    E([Selesai])
    S --> B1 --> B2 --> B3 --> A1 --> B4 --> B5
    B5 -->|Tidak| B6 --> E
    B5 -->|Ya| B7 --> A2 --> B8
    B8 -->|Tidak| B9 --> E
    B8 -->|Ya| B10 --> A3 --> E
```
 
### Sequence Diagram Setiap Anggota
 
#### Anggota 1 – Registrasi, Login, dan Logout
 
```mermaid
sequenceDiagram
    actor P as Pelanggan
    participant UI as Halaman Auth
    participant C as AuthController
    participant DB as Database
    P->>UI: Isi data registrasi
    UI->>+C: registrasi(nama, email, sandi)
    C->>+DB: cekEmail(email)
    DB-->>-C: hasil pengecekan
    alt data valid dan email belum terdaftar
        C->>+DB: simpanAkun(data, hash sandi)
        DB-->>-C: akun tersimpan
        C-->>UI: registrasi berhasil
    else data tidak valid atau email sudah ada
        C-->>UI: pesan kesalahan
    end
    deactivate C
    UI-->>P: Tampilkan hasil registrasi
    P->>UI: Isi email dan sandi
    UI->>+C: login(email, sandi)
    C->>+DB: cariUser(email)
    DB-->>-C: data user
    alt kredensial benar
        C->>C: verifikasiHash()
        C-->>UI: sesi dan role
        UI-->>P: Dashboard sesuai role
    else kredensial salah
        C-->>UI: login gagal
        UI-->>P: Pesan login gagal
    end
    deactivate C
    P->>UI: Klik Logout
    UI->>+C: logout()
    C-->>-UI: sesi dihapus
    UI-->>P: Halaman login
```
 
#### Anggota 2 – Pencarian Perjalanan dan Pemilihan Kursi
 
```mermaid
sequenceDiagram
    actor P as Pelanggan
    participant UI as Halaman Pencarian
    participant C as PerjalananController
    participant DB as Database
    P->>UI: Isi kota asal, tujuan, tanggal
    UI->>+C: cariPerjalanan(asal, tujuan, tanggal)
    C->>+DB: queryJadwal(kriteria)
    DB-->>-C: daftar jadwal
    alt perjalanan ditemukan
        C-->>UI: daftar bus, jadwal, harga, sisa kursi
        UI-->>P: Tampilkan daftar perjalanan
    else tidak ditemukan
        C-->>UI: perjalanan tidak ditemukan
        UI-->>P: Tampilkan pesan
    end
    deactivate C
    P->>UI: Pilih perjalanan
    UI->>+C: ambilDenahKursi(idJadwal)
    C->>+DB: queryKursi(idJadwal)
    DB-->>-C: status kursi
    C-->>-UI: denah kursi
    UI-->>P: Tampilkan denah kursi
    loop untuk setiap kursi yang dipilih
        P->>UI: Pilih kursi
        UI->>+C: pilihKursi(idKursi)
        C->>+DB: cekStatus(idKursi)
        DB-->>-C: status
        alt kursi tersedia
            C-->>UI: kursi terpilih
        else kursi sudah terisi
            C-->>UI: pesan kursi sudah terisi
        end
        deactivate C
    end
```
 
#### Anggota 3 – Data Penumpang, Pemesanan, dan Pembayaran
 
```mermaid
sequenceDiagram
    actor P as Pelanggan
    participant UI as Halaman Pemesanan
    participant C as PemesananController
    participant DB as Database
    P->>UI: Isi data penumpang
    UI->>+C: buatPemesanan(data, jadwal, kursi)
    alt data tidak valid
        C-->>UI: pesan kesalahan
        UI-->>P: Tampilkan kesalahan
    else data valid
        C->>+DB: simpanPenumpang dan pemesanan
        DB-->>-C: idPemesanan
        C->>C: hitungTotal()
        C-->>UI: ringkasan pesanan
        UI-->>P: Tampilkan ringkasan dan total
    end
    deactivate C
    P->>UI: Klik Bayar
    UI->>+C: prosesPembayaran(idPemesanan)
    C->>C: prosesSimulasi()
    alt pembayaran berhasil
        C->>+DB: simpanPembayaran(Berhasil)
        DB-->>-C: tersimpan
        C-->>UI: pembayaran berhasil
        UI-->>P: Konfirmasi pembayaran
    else pembayaran gagal
        C->>+DB: simpanPembayaran(Gagal)
        DB-->>-C: tersimpan
        C-->>UI: pembayaran gagal
        UI-->>P: Pesan gagal dan opsi ulangi
    end
    deactivate C
```
 
#### Anggota 4 – E-Tiket dan Riwayat Pemesanan
 
```mermaid
sequenceDiagram
    actor P as Pelanggan
    participant UI as Halaman E-Tiket
    participant C as TiketController
    participant DB as Database
    UI->>+C: terbitkanTiket(idPemesanan)
    C->>+DB: simpanTiket(kodeBooking, kodeTiket)
    DB-->>-C: tiket tersimpan
    C->>+DB: ubahStatusKursi(terisi)
    DB-->>-C: ok
    C-->>-UI: data e-tiket
    UI-->>P: Tampilkan e-tiket
    P->>UI: Buka Riwayat Pemesanan
    UI->>+C: ambilRiwayat(idPelanggan)
    C->>+DB: queryPemesanan(idPelanggan)
    DB-->>-C: daftar pemesanan
    alt ada pemesanan
        C-->>UI: daftar riwayat
        UI-->>P: Tampilkan riwayat
        opt pembayaran berhasil
            P->>UI: Lihat atau unduh e-tiket
            UI-->>P: Tampilkan e-tiket
        end
    else belum ada pemesanan
        C-->>UI: daftar kosong
        UI-->>P: Belum ada pemesanan
    end
    deactivate C
```
 
> Pengelolaan admin (UC-13 sampai UC-16) tetap diimplementasikan Zaki sebagai fitur tambahan; diagram anggota 4 berfokus pada e-tiket dan riwayat.
 
---
 
## 🗂️ Struktur Repositori
 
```
.
├── README.md
├── docs/
│   ├── Laporan_Tugas_Besar_ADPL.pdf
│   └── slide_presentasi.pdf
├── diagram/
│   ├── Diagram_ADPL_Pemesanan_Tiket_Online_1.drawio
│   └── Diagram_ADPL_Pemesanan_Tiket_Online_Rapi_1.drawio
├── prototype/            # prototype / source code aplikasi
└── screenshot/           # bukti implementasi tiap anggota
```
 
## ▶️ Cara Menjalankan Prototype
 
```bash
# Isi sesuai teknologi yang dipakai (HTML/JS, Flutter, React, dll.)
```
 
Tautan prototype: _[isi tautan Figma / aplikasi]_
 
---
 
## 📋 Status Pengerjaan
 
| Komponen | Status |
|----------|:------:|
| Identifikasi permasalahan dan kebutuhan pengguna | ✅ Selesai |
| Analisis kebutuhan (BAB II) | ✅ Draft selesai |
| Use Case Diagram | ✅ Selesai |
| Class Diagram | ✅ Selesai |
| Deskripsi Use Case | ✅ Selesai |
| Activity Diagram (4 anggota) | ✅ Draft selesai (Mermaid) |
| Sequence Diagram (4 anggota) | ✅ Draft selesai (Mermaid) |
| Prototype aplikasi | ⬜ Belum |
| Implementasi FR per anggota | ⬜ Belum |
| Screenshot dokumentasi | ⬜ Belum |
| Laporan akhir (PDF) dan slide | ⬜ Belum |
 
---
 
## 📄 Ketentuan Tugas (Ringkas)
 
- Setiap anggota membuat minimal 1 Activity Diagram dan 1 Sequence Diagram.
- Setiap anggota mengimplementasikan minimal 1 kebutuhan fungsional dan mampu menjelaskannya saat presentasi.
- Prototype minimal 5 halaman dengan navigasi dan alur penggunaan dari awal sampai selesai.
- Luaran: laporan PDF, file diagram UML, prototype, source code, screenshot, dan slide presentasi.
 
