from sqlalchemy import Column, String, ForeignKey, Time
from sqlalchemy.orm import relationship
from database.db import Base

class JadwalPenerbangan(Base):
    __tablename__ = "jadwal_penerbangan"
    kode_jadwal = Column(String(20), primary_key=True)
    kode_pesawat = Column(String(20), ForeignKey("pesawat.kode_pesawat", ondelete="RESTRICT"), nullable=False)
    kode_rute = Column(String(20), ForeignKey("rute.kode_rute", ondelete="RESTRICT"), nullable=False)
    waktu_berangkat = Column(String(5), nullable=False)
    waktu_tiba = Column(String(5), nullable=False)
    pesawat = relationship("Pesawat", back_populates="jadwal")
    rute = relationship("Rute", back_populates="jadwal")
    pemesanan = relationship("PemesananTiket", back_populates="jadwal")

    def __init__(self, kode_jadwal, pesawat, rute, waktu_berangkat, waktu_tiba):
        self.kode_jadwal = kode_jadwal
        self.pesawat, self.rute = pesawat, rute
        self.waktu_berangkat, self.waktu_tiba = waktu_berangkat, waktu_tiba

    def validasi_jadwal(self):
        return bool(self.kode_jadwal and self.pesawat and self.rute and self.waktu_berangkat and self.waktu_tiba
                    and self.waktu_tiba > self.waktu_berangkat)

    def get_info(self):
        return (f"Kode Jadwal: {self.kode_jadwal}\nRute: {self.rute.kota_asal} → {self.rute.kota_tujuan}\n"
                f"Keberangkatan: {self.waktu_berangkat}\nKedatangan: {self.waktu_tiba}\nPesawat: {self.pesawat.nama_pesawat}")
