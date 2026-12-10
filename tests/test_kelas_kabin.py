import unittest
from types import SimpleNamespace
from models.kelas_kabin import KelasEkonomi, KelasBisnis, ambil_kelas

class TestKelasKabin(unittest.TestCase):
    def test_harga_mengikuti_harga_rute(self):
        rute = SimpleNamespace(harga_ekonomi=1200000, harga_bisnis=2400000)
        self.assertEqual(KelasEkonomi().hitung_harga(rute), 1200000)
        self.assertEqual(KelasBisnis().hitung_harga(rute), 2400000)

    def test_fasilitas(self):
        self.assertIn("Kursi standar", KelasEkonomi().get_fasilitas())
        self.assertIn("Prioritas boarding", KelasBisnis().get_fasilitas())

    def test_ambil_kelas(self):
        self.assertIsInstance(ambil_kelas("Ekonomi"), KelasEkonomi)
        self.assertIsInstance(ambil_kelas("Bisnis"), KelasBisnis)

if __name__ == "__main__":
    unittest.main()
