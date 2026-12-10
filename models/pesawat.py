from sqlalchemy import Column, String, Integer
from sqlalchemy.orm import relationship
from database.db import Base


class Pesawat(Base):
    __tablename__ = "pesawat"

    kode_pesawat = Column(String(20), primary_key=True)
    nama_pesawat = Column(String(100), nullable=False)
    maskapai = Column(String(100), nullable=False)
    kapasitas_ekonomi = Column(Integer, nullable=False)
    kapasitas_bisnis = Column(Integer, nullable=False, default=0)
    jadwal = relationship("JadwalPenerbangan", back_populates="pesawat")

    def __init__(self, kode_pesawat, nama_pesawat, maskapai, kapasitas_ekonomi, kapasitas_bisnis):
        self.kode_pesawat = kode_pesawat
        self.nama_pesawat = nama_pesawat
        self.maskapai = maskapai
        self.kapasitas_ekonomi = kapasitas_ekonomi
        self.kapasitas_bisnis = kapasitas_bisnis

    @property
    def kapasitas_total(self):
        return self.kapasitas_ekonomi + self.kapasitas_bisnis

    def get_info(self):
        return (
            f"Kode Pesawat: {self.kode_pesawat}\n"
            f"Pesawat: {self.nama_pesawat}\n"
            f"Maskapai: {self.maskapai}\n"
            f"Kapasitas Ekonomi: {self.kapasitas_ekonomi}\n"
            f"Kapasitas Bisnis: {self.kapasitas_bisnis}\n"
            f"Total Kapasitas: {self.kapasitas_total} kursi"
        )
