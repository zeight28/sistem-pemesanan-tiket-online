import unittest
from models.pesawat import Pesawat


class TestPesawat(unittest.TestCase):
    def setUp(self):
        self.pesawat = Pesawat("PSW-0001", "Boeing 737-800", "Contoh Air", 120, 12)

    def test_kapasitas_total(self):
        self.assertEqual(self.pesawat.kapasitas_total, 132)


if __name__ == "__main__":
    unittest.main()
