from abc import ABC, abstractmethod


class KelasKabin(ABC):
    """Abstraksi kelas kabin dengan perhitungan harga tiap kelas."""

    nama = ""

    @abstractmethod
    def get_fasilitas(self):
        raise NotImplementedError

    @abstractmethod
    def hitung_harga(self, rute):
        raise NotImplementedError


class KelasEkonomi(KelasKabin):
    nama = "Ekonomi"
    def get_fasilitas(self):
        return ["Bagasi kabin", "Kursi standar", "Layanan kabin"]

    def hitung_harga(self, rute):
        return rute.harga_ekonomi


class KelasBisnis(KelasKabin):
    nama = "Bisnis"
    def get_fasilitas(self):
        return ["Kursi lebih lega", "Prioritas boarding", "Bagasi tambahan", "Layanan premium"]

    def hitung_harga(self, rute):
        return rute.harga_bisnis


def ambil_kelas(nama):
    return KelasBisnis() if nama == "Bisnis" else KelasEkonomi()
