from sqlalchemy import Column, String, Float
from sqlalchemy.orm import relationship
from database.db import Base


class Rute(Base):
    __tablename__ = "rute"

    kode_rute = Column(String(20), primary_key=True)
    kota_asal = Column(String(100), nullable=False)
    bandara_asal = Column(String(150), nullable=False)
    kota_tujuan = Column(String(100), nullable=False)
    bandara_tujuan = Column(String(150), nullable=False)
    jarak_km = Column(Float, nullable=False)
    # Kolom lama dipertahankan untuk kompatibilitas database lama.
    # Harga yang digunakan aplikasi adalah harga_ekonomi dan harga_bisnis.
    harga_penerbangan = Column(Float, nullable=False, default=0)
    harga_ekonomi = Column(Float, nullable=False, default=750000)
    harga_bisnis = Column(Float, nullable=False, default=1500000)
    jadwal = relationship("JadwalPenerbangan", back_populates="rute")

    def __init__(self, kode_rute, kota_asal, bandara_asal, kota_tujuan,
                 bandara_tujuan, jarak_km, harga_ekonomi, harga_bisnis):
        self.kode_rute = kode_rute
        self.kota_asal = kota_asal
        self.bandara_asal = bandara_asal
        self.kota_tujuan = kota_tujuan
        self.bandara_tujuan = bandara_tujuan
        self.jarak_km = jarak_km
        self.harga_ekonomi = float(harga_ekonomi)
        self.harga_bisnis = float(harga_bisnis)
        self.harga_penerbangan = float(harga_ekonomi)  # kompatibilitas kolom lama

    def validasi_rute(self):
        return bool(
            self.kota_asal.strip()
            and self.kota_tujuan.strip()
            and self.kota_asal.strip().lower() != self.kota_tujuan.strip().lower()
            and self.jarak_km > 0
            and self.harga_ekonomi > 0
            and self.harga_bisnis > 0
        )

    def get_info(self):
        return (
            f"{self.kode_rute}: {self.kota_asal} ({self.bandara_asal}) → "
            f"{self.kota_tujuan} ({self.bandara_tujuan}) | "
            f"{self.jarak_km:g} km | Ekonomi Rp{self.harga_ekonomi:,.0f} | "
            f"Bisnis Rp{self.harga_bisnis:,.0f}"
        )
