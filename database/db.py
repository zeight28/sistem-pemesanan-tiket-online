from pathlib import Path
from sqlalchemy import URL, create_engine, event
from sqlalchemy.orm import declarative_base, sessionmaker

PROJECT_ROOT = Path(__file__).resolve().parent.parent
DATABASE_PATH = PROJECT_ROOT / "pesawat.db"
DATABASE_URL = URL.create(drivername="sqlite", database=str(DATABASE_PATH))
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})

@event.listens_for(engine, "connect")
def aktifkan_foreign_key(dbapi_connection, connection_record):
    cursor = dbapi_connection.cursor()
    cursor.execute("PRAGMA foreign_keys=ON")
    cursor.close()

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_session():
    return SessionLocal()

def migrasi_database_lama():
    """Menyesuaikan database versi sebelumnya tanpa menghapus data pengguna."""
    with engine.connect() as connection:
        tabel = connection.exec_driver_sql(
            "SELECT name FROM sqlite_master WHERE type='table'"
        ).scalars().all()

        if "pesawat" in tabel:
            kolom_pesawat = connection.exec_driver_sql(
                "PRAGMA table_info(pesawat)"
            ).all()
            nama_kolom = {kolom[1] for kolom in kolom_pesawat}

            # Versi lama menyimpan harga per KM di tabel pesawat.
            # Kolom tersebut dihilangkan karena harga sekarang berada di tabel rute.
            if "harga_dasar" in nama_kolom:
                connection.commit()
                connection.exec_driver_sql("PRAGMA foreign_keys=OFF")
                connection.commit()
                try:
                    connection.exec_driver_sql("BEGIN")
                    connection.exec_driver_sql(
                        "CREATE TABLE pesawat_baru ("
                        "kode_pesawat VARCHAR(20) PRIMARY KEY, "
                        "nama_pesawat VARCHAR(100) NOT NULL, "
                        "maskapai VARCHAR(100) NOT NULL, "
                        "kapasitas_ekonomi INTEGER NOT NULL, "
                        "kapasitas_bisnis INTEGER NOT NULL DEFAULT 0)"
                    )
                    connection.exec_driver_sql(
                        "INSERT INTO pesawat_baru "
                        "(kode_pesawat, nama_pesawat, maskapai, kapasitas_ekonomi, kapasitas_bisnis) "
                        "SELECT kode_pesawat, nama_pesawat, maskapai, kapasitas_ekonomi, kapasitas_bisnis "
                        "FROM pesawat"
                    )
                    connection.exec_driver_sql("DROP TABLE pesawat")
                    connection.exec_driver_sql("ALTER TABLE pesawat_baru RENAME TO pesawat")
                    connection.commit()
                except Exception:
                    connection.rollback()
                    raise
                finally:
                    connection.exec_driver_sql("PRAGMA foreign_keys=ON")
                    connection.commit()

        if "rute" in tabel:
            kolom_rute = connection.exec_driver_sql("PRAGMA table_info(rute)").all()
            nama_kolom = {kolom[1] for kolom in kolom_rute}
            if "harga_penerbangan" not in nama_kolom:
                connection.exec_driver_sql(
                    "ALTER TABLE rute ADD COLUMN harga_penerbangan FLOAT NOT NULL DEFAULT 750000"
                )
                connection.commit()
                kolom_rute = connection.exec_driver_sql("PRAGMA table_info(rute)").all()
                nama_kolom = {kolom[1] for kolom in kolom_rute}
            if "harga_ekonomi" not in nama_kolom:
                connection.exec_driver_sql(
                    "ALTER TABLE rute ADD COLUMN harga_ekonomi FLOAT NOT NULL DEFAULT 750000"
                )
                connection.commit()
                connection.exec_driver_sql(
                    "UPDATE rute SET harga_ekonomi = harga_penerbangan"
                )
                connection.commit()
            if "harga_bisnis" not in nama_kolom:
                connection.exec_driver_sql(
                    "ALTER TABLE rute ADD COLUMN harga_bisnis FLOAT NOT NULL DEFAULT 1500000"
                )
                connection.commit()
                # Harga Bisnis awal diberi nilai bawaan terpisah; admin dapat mengubahnya.


def create_tables():
    # Import model agar seluruh tabel terdaftar pada metadata.
    import models  # noqa: F401
    migrasi_database_lama()
    Base.metadata.create_all(bind=engine)
