class KursiPenuhError(Exception):
    """Error ketika kursi pada penerbangan sudah tidak tersedia."""
    pass

class PelangganTidakTerdaftarError(Exception):
    """Error ketika pelanggan tidak terdaftar."""
    pass
