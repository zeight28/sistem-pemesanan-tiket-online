def buat_kode(db, model, kolom, prefix):
    """Membuat kode otomatis dengan nomor urut global untuk satu entitas."""
    kode_lama = db.query(kolom).filter(kolom.like(f"{prefix}%")).all()
    nomor_terakhir = 0
    for (kode,) in kode_lama:
        bagian = str(kode)[len(prefix):]
        if bagian.isdigit():
            nomor_terakhir = max(nomor_terakhir, int(bagian))
    return f"{prefix}{nomor_terakhir + 1:04d}"
