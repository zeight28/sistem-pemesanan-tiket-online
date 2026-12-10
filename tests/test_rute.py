import unittest
from models.rute import Rute


class TestRute(unittest.TestCase):
    def test_rute_valid(self):
        rute = Rute("RTE-0001", "Jakarta", "Soekarno-Hatta (CGK)", "Bali", "I Gusti Ngurah Rai (DPS)", 980, 1200000, 2400000)
        self.assertTrue(rute.validasi_rute())

    def test_kota_asal_tujuan_sama(self):
        rute = Rute("RTE-0001", "Jakarta", "CGK", "jakarta", "HLP", 20, 500000, 1000000)
        self.assertFalse(rute.validasi_rute())

    def test_harga_kelas_terpisah(self):
        rute = Rute("RTE-0001", "Jakarta", "CGK", "Bali", "DPS", 980, 1200000, 2400000)
        self.assertEqual(rute.harga_ekonomi, 1200000)
        self.assertEqual(rute.harga_bisnis, 2400000)


if __name__ == "__main__":
    unittest.main()
