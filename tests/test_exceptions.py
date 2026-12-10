import unittest
from exceptions.exceptions import KursiPenuhError, PelangganTidakTerdaftarError

class TestExceptions(unittest.TestCase):
    def test_exceptions_dapat_dibuat(self):
        self.assertIsInstance(KursiPenuhError("penuh"), Exception)
        self.assertIsInstance(PelangganTidakTerdaftarError("tidak terdaftar"), Exception)

if __name__ == "__main__":
    unittest.main()
