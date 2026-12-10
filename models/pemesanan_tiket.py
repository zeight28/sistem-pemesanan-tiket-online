from sqlalchemy import Column, String, Integer, Float, ForeignKey, JSON
from sqlalchemy.orm import relationship
from database.db import Base

class PemesananTiket(Base):
    __tablename__ = "pemesanan"
    kode_pemesanan = Column(String(20), primary_key=True)
    tanggal_pesan = Column(String(30), nullable=False)
    tanggal_keberangkatan = Column(String(10), nullable=False)
    kelas_kabin = Column(String(20), nullable=False)
    daftar_kursi = Column(JSON, nullable=False, default=list)
    jumlah_penumpang = Column(Integer, nullable=False)
    total_harga = Column(Float, nullable=False)
    metode_pembayaran = Column(String(30), nullable=True)
    status = Column(String(30), nullable=False, default="Dipesan")
    kode_pelanggan = Column(String(20), ForeignKey("pelanggan.kode_pelanggan", ondelete="RESTRICT"), nullable=False)
    kode_jadwal = Column(String(20), ForeignKey("jadwal_penerbangan.kode_jadwal", ondelete="SET NULL"), nullable=True)
    # Snapshot penerbangan menjaga riwayat tiket saat jadwal dihapus admin.
    snapshot_asal = Column(String(150), nullable=False)
    snapshot_tujuan = Column(String(150), nullable=False)
    snapshot_bandara_asal = Column(String(150), nullable=False)
    snapshot_bandara_tujuan = Column(String(150), nullable=False)
    snapshot_waktu_berangkat = Column(String(5), nullable=False)
    snapshot_waktu_tiba = Column(String(5), nullable=False)
    snapshot_pesawat = Column(String(100), nullable=False)
    snapshot_maskapai = Column(String(100), nullable=False)
    pelanggan = relationship("Pelanggan", back_populates="pemesanan")
    jadwal = relationship("JadwalPenerbangan", back_populates="pemesanan")

    def __init__(self, kode_pemesanan, tanggal_pesan, tanggal_keberangkatan, kelas_kabin, daftar_kursi,
                 jumlah_penumpang, total_harga, pelanggan, jadwal):
        self.kode_pemesanan, self.tanggal_pesan = kode_pemesanan, tanggal_pesan
        self.tanggal_keberangkatan, self.kelas_kabin = tanggal_keberangkatan, kelas_kabin
        self.daftar_kursi, self.jumlah_penumpang = daftar_kursi, jumlah_penumpang
        self.total_harga, self.pelanggan, self.jadwal = total_harga, pelanggan, jadwal
        self.snapshot_asal = jadwal.rute.kota_asal
        self.snapshot_tujuan = jadwal.rute.kota_tujuan
        self.snapshot_bandara_asal = jadwal.rute.bandara_asal
        self.snapshot_bandara_tujuan = jadwal.rute.bandara_tujuan
        self.snapshot_waktu_berangkat = jadwal.waktu_berangkat
        self.snapshot_waktu_tiba = jadwal.waktu_tiba
        self.snapshot_pesawat = jadwal.pesawat.nama_pesawat
        self.snapshot_maskapai = jadwal.pesawat.maskapai
        self.status = "Dipesan"

    def pilih_kursi(self, nomor):
        if self.daftar_kursi is None:
            self.daftar_kursi = []
        if nomor not in self.daftar_kursi:
            self.daftar_kursi.append(nomor)

    def hitung_total(self):
        return self.total_harga

    def batalkan(self):
        self.status = "Dibatalkan"

    def bayar(self, metode):
        self.metode_pembayaran = metode
        self.status = "Dibayar"

    def cetak_tiket(self):
        return f"{self.kode_pemesanan} | {self.tanggal_keberangkatan} | {self.daftar_kursi} | Rp{self.total_harga:,.0f}"
