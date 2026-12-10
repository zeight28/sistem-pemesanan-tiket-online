from sqlalchemy import Column, String
from sqlalchemy.orm import relationship
from database.db import Base

class Pelanggan(Base):
    __tablename__ = "pelanggan"
    kode_pelanggan = Column(String(20), primary_key=True)
    nama = Column(String(100), nullable=False)
    email = Column(String(120), unique=True, nullable=False)
    no_hp = Column(String(20), nullable=False)
    password = Column(String(255), nullable=False)
    pemesanan = relationship("PemesananTiket", back_populates="pelanggan")

    def __init__(self, kode_pelanggan, nama, email, no_hp, password):
        self.kode_pelanggan = kode_pelanggan
        self.nama, self.email, self.no_hp, self.password = nama, email, no_hp, password

    @property
    def nama_lengkap(self):
        return self.nama

    @nama_lengkap.setter
    def nama_lengkap(self, nilai):
        self.nama = nilai.strip()

    def get_info(self):
        return f"Kode Pelanggan: {self.kode_pelanggan}\nNama: {self.nama}\nEmail: {self.email}\nNo. HP: {self.no_hp}"
