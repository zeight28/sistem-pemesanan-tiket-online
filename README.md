# Sistem Pemesanan Tiket Pesawat

Aplikasi pemesanan tiket pesawat berbasis Python dan Streamlit. Struktur proyek mengikuti pola MVC dan gaya implementasi proyek Sistem Manajemen Transportasi Umum Bus yang menjadi acuan.

## Teknologi
- Python
- Streamlit
- SQLAlchemy
- SQLite (`pesawat.db`)

## Menjalankan aplikasi
1. Buat virtual environment: `python -m venv venv`
2. Aktifkan virtual environment.
3. Instal dependensi: `pip install -r requirements.txt`
4. Jalankan: `streamlit run app.py`

Database SQLite dan tabel dibuat otomatis saat aplikasi pertama kali dijalankan.

## Akun Admin
- Username: `admin`
- Password: `admin123`

## Struktur Folder
```text
app.py
controllers/
  auth_controller.py
database/
  db.py
  kode_generator.py
models/
  pelanggan.py
  pesawat.py
  kelas_kabin.py
  rute.py
  jadwal.py
  pemesanan_tiket.py
views/
  auth_view.py
  admin_view.py
  pelanggan_view.py
exceptions/
  exceptions.py
requirements.txt
```

## Fitur
- Login Admin dan Pelanggan serta registrasi pelanggan.
- Admin mengelola pesawat, rute, dan jadwal penerbangan.
- Setiap rute memiliki harga tiket Ekonomi dan Bisnis yang diatur secara terpisah; tidak menggunakan pengali otomatis.
- Pelanggan mencari penerbangan berdasarkan kota/bandara asal, tujuan, dan tanggal.
- Pemilihan kelas kabin dan kursi.
- Pemesanan, pembayaran simulasi, pembatalan pesanan yang belum dibayar, dan e-tiket.
- Kursi yang dipesan dibedakan berdasarkan jadwal, tanggal keberangkatan, dan kelas kabin.
- Kode setiap entitas dibuat otomatis.

## Catatan
Pembayaran merupakan simulasi untuk keperluan tugas, bukan integrasi payment gateway. Jadwal yang dikelola admin merupakan pola waktu penerbangan; tanggal aktual dipilih pelanggan ketika melakukan pencarian dan pemesanan.
