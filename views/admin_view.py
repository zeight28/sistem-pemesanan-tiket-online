import streamlit as st
from sqlalchemy.exc import IntegrityError
from database.db import get_session
from database.kode_generator import buat_kode
from controllers.auth_controller import muat_data_session
from models import Pesawat, Rute, JadwalPenerbangan, Pelanggan, PemesananTiket


def simpan_perubahan(db, pesan):
    try:
        db.commit(); muat_data_session(); st.success(pesan); st.rerun()
    except IntegrityError:
        db.rollback(); st.error("Data tidak dapat disimpan karena kode atau relasi sudah digunakan.")
    except Exception as e:
        db.rollback(); st.error(f"Terjadi kesalahan: {e}")


def tampilkan_admin():
    st.sidebar.title("✈️ Menu Admin")
    st.sidebar.write("Login sebagai: **Admin**")
    menu = st.sidebar.radio("Navigasi Admin", ["Beranda Admin", "Data Pesawat", "Data Rute", "Kelola Jadwal", "Data Pelanggan", "Pemesanan"])
    if menu == "Beranda Admin":
        st.title("Dashboard Admin")
        st.write("Selamat datang di halaman pengelolaan penerbangan.")
        st.divider(); st.subheader("Ringkasan Data")
        c1, c2, c3, c4 = st.columns(4)
        c1.metric("Total Pesawat", len(st.session_state.pesawat))
        c2.metric("Total Rute", len(st.session_state.rute))
        c3.metric("Total Jadwal", len(st.session_state.jadwal))
        c4.metric("Total Pemesanan", len(st.session_state.pemesanan))
        st.info("Gunakan menu di sebelah kiri untuk mengelola data pesawat, rute, jadwal, pelanggan, dan pemesanan.")

    elif menu == "Data Pesawat":
        st.title("Manajemen Data Pesawat")
        st.write("Kelola armada pesawat yang digunakan dalam penerbangan.")
        st.divider(); st.subheader("Tambah Pesawat")
        with st.form("form_tambah_pesawat"):
            nama = st.text_input("Nama / Tipe Pesawat", placeholder="Contoh: Boeing 737-800")
            maskapai = st.text_input("Maskapai", placeholder="Contoh: Garuda Indonesia")
            c1, c2 = st.columns(2)
            ekonomi = c1.number_input("Kapasitas Kursi Ekonomi", min_value=1, value=120, step=1)
            bisnis = c2.number_input("Kapasitas Kursi Bisnis", min_value=0, value=12, step=1)
            simpan = st.form_submit_button("Simpan Pesawat", use_container_width=True)
        if simpan:
            if not nama.strip() or not maskapai.strip(): st.warning("Nama pesawat dan maskapai harus diisi.")
            else:
                db = get_session()
                try:
                    kode = buat_kode(db, Pesawat, Pesawat.kode_pesawat, "PSW-")
                    db.add(Pesawat(kode, nama.strip(), maskapai.strip(), int(ekonomi), int(bisnis)))
                    simpan_perubahan(db, f"Pesawat berhasil ditambahkan dengan kode {kode}.")
                finally: db.close()
        st.divider(); st.subheader("Daftar Pesawat")
        if not st.session_state.pesawat: st.info("Belum ada data pesawat.")
        for pesawat in st.session_state.pesawat:
            with st.expander(f"{pesawat.kode_pesawat} | {pesawat.maskapai} {pesawat.nama_pesawat}"):
                st.text(pesawat.get_info())
                if st.button("Hapus Pesawat", key=f"hapus_psw_{pesawat.kode_pesawat}"):
                    db = get_session()
                    try:
                        objek = db.get(Pesawat, pesawat.kode_pesawat)
                        if objek and objek.jadwal:
                            st.error("Pesawat tidak dapat dihapus karena masih digunakan dalam jadwal.")
                        elif objek:
                            db.delete(objek); simpan_perubahan(db, "Pesawat berhasil dihapus.")
                    finally: db.close()

    elif menu == "Data Rute":
        st.title("Manajemen Data Rute")
        st.write("Kelola kota, bandara, jarak, serta harga tiket kelas Ekonomi dan Bisnis untuk setiap rute.")
        st.divider(); st.subheader("Tambah Rute")
        with st.form("form_tambah_rute"):
            c1, c2 = st.columns(2)
            asal = c1.text_input("Kota Asal")
            bandara_asal = c1.text_input("Bandara Asal", placeholder="Nama bandara dan kode IATA")
            tujuan = c2.text_input("Kota Tujuan")
            bandara_tujuan = c2.text_input("Bandara Tujuan", placeholder="Nama bandara dan kode IATA")
            jarak = st.number_input("Jarak Penerbangan (KM)", min_value=1.0, value=500.0, step=10.0)
            harga_ekonomi = c1.number_input("Harga Ekonomi (Rp)", min_value=1, value=750000, step=10000)
            harga_bisnis = c2.number_input("Harga Bisnis (Rp)", min_value=1, value=1500000, step=10000)
            simpan = st.form_submit_button("Simpan Rute", use_container_width=True)
        if simpan:
            rute_baru = Rute("TEMP", asal.strip(), bandara_asal.strip(), tujuan.strip(), bandara_tujuan.strip(), jarak, float(harga_ekonomi), float(harga_bisnis))
            if not all([asal.strip(), bandara_asal.strip(), tujuan.strip(), bandara_tujuan.strip()]) or not rute_baru.validasi_rute():
                st.error("Lengkapi data rute. Kota asal dan tujuan tidak boleh sama.")
            else:
                db = get_session()
                try:
                    kode = buat_kode(db, Rute, Rute.kode_rute, "RTE-")
                    db.add(Rute(kode, asal.strip(), bandara_asal.strip(), tujuan.strip(), bandara_tujuan.strip(), jarak, float(harga_ekonomi), float(harga_bisnis)))
                    simpan_perubahan(db, f"Rute berhasil ditambahkan dengan kode {kode}.")
                finally: db.close()
        st.divider(); st.subheader("Daftar Rute")
        if not st.session_state.rute: st.info("Belum ada data rute.")
        for rute in st.session_state.rute:
            with st.expander(rute.get_info()):
                if st.button("Hapus Rute", key=f"hapus_rte_{rute.kode_rute}"):
                    db = get_session()
                    try:
                        objek = db.get(Rute, rute.kode_rute)
                        if objek and objek.jadwal: st.error("Rute tidak dapat dihapus karena masih digunakan dalam jadwal.")
                        elif objek: db.delete(objek); simpan_perubahan(db, "Rute berhasil dihapus.")
                    finally: db.close()

    elif menu == "Kelola Jadwal":
        st.title("Manajemen Jadwal Penerbangan")
        st.write("Jadwal berisi pesawat, rute, dan waktu tetap. Tanggal keberangkatan dipilih pelanggan saat mencari tiket.")
        st.divider(); st.subheader("Tambah Jadwal")
        if not st.session_state.pesawat or not st.session_state.rute:
            st.warning("Tambahkan data pesawat dan rute terlebih dahulu.")
        else:
            with st.form("form_tambah_jadwal"):
                pesawat = st.selectbox("Pilih Pesawat", st.session_state.pesawat, format_func=lambda p: f"{p.kode_pesawat} | {p.maskapai} {p.nama_pesawat}")
                rute = st.selectbox("Pilih Rute", st.session_state.rute, format_func=lambda r: f"{r.kode_rute} | {r.kota_asal} → {r.kota_tujuan}")
                c1, c2 = st.columns(2)
                berangkat = c1.time_input("Waktu Keberangkatan")
                tiba = c2.time_input("Waktu Kedatangan")
                simpan = st.form_submit_button("Simpan Jadwal", use_container_width=True)
            if simpan:
                if tiba <= berangkat: st.error("Waktu kedatangan harus setelah waktu keberangkatan. Untuk penerbangan lintas tengah malam, gunakan waktu tiba yang lebih besar atau sesuaikan jadwal.")
                else:
                    db = get_session()
                    try:
                        kode = buat_kode(db, JadwalPenerbangan, JadwalPenerbangan.kode_jadwal, "JDW-")
                        jadwal = JadwalPenerbangan(kode, db.get(Pesawat, pesawat.kode_pesawat), db.get(Rute, rute.kode_rute), berangkat.strftime("%H:%M"), tiba.strftime("%H:%M"))
                        db.add(jadwal); simpan_perubahan(db, f"Jadwal berhasil ditambahkan dengan kode {kode}.")
                    finally: db.close()
        st.divider(); st.subheader("Daftar Jadwal Penerbangan")
        if not st.session_state.jadwal: st.info("Belum ada jadwal penerbangan.")
        for jadwal in st.session_state.jadwal:
            with st.expander(f"{jadwal.kode_jadwal} | {jadwal.rute.kota_asal} → {jadwal.rute.kota_tujuan} | {jadwal.waktu_berangkat}"):
                st.text(jadwal.get_info())
                st.write(f"**Bandara:** {jadwal.rute.bandara_asal} → {jadwal.rute.bandara_tujuan}")
                if st.button("Hapus Jadwal", key=f"hapus_jdw_{jadwal.kode_jadwal}"):
                    db = get_session()
                    try:
                        objek = db.get(JadwalPenerbangan, jadwal.kode_jadwal)
                        if objek and any(p.status != "Dibatalkan" for p in objek.pemesanan):
                            st.error("Jadwal tidak dapat dihapus karena masih memiliki pemesanan aktif. Batalkan seluruh pemesanan terkait terlebih dahulu.")
                        elif objek:
                            # Riwayat pesanan yang sudah dibatalkan tetap tersimpan melalui snapshot penerbangan.
                            db.delete(objek); simpan_perubahan(db, "Jadwal berhasil dihapus. Riwayat pemesanan yang dibatalkan tetap tersimpan.")
                    finally: db.close()

    elif menu == "Data Pelanggan":
        st.title("Data Pelanggan")
        if not st.session_state.pelanggan: st.info("Belum ada data pelanggan.")
        for pelanggan in st.session_state.pelanggan:
            with st.expander(f"{pelanggan.kode_pelanggan} | {pelanggan.nama}"):
                st.text(pelanggan.get_info())

    elif menu == "Pemesanan":
        st.title("Data Pemesanan Tiket")
        st.write("Daftar seluruh transaksi pemesanan pelanggan.")
        if not st.session_state.pemesanan: st.info("Belum ada pemesanan tiket.")
        for p in reversed(st.session_state.pemesanan):
            with st.expander(f"{p.kode_pemesanan} | {p.status}"):
                st.write(f"**Pelanggan:** {p.pelanggan.nama} ({p.pelanggan.email})")
                if p.jadwal:
                    asal, tujuan = p.jadwal.rute.kota_asal, p.jadwal.rute.kota_tujuan
                    waktu = p.jadwal.waktu_berangkat
                else:
                    asal, tujuan = p.snapshot_asal, p.snapshot_tujuan
                    waktu = p.snapshot_waktu_berangkat
                st.write(f"**Penerbangan:** {asal} → {tujuan}")
                st.write(f"**Tanggal:** {p.tanggal_keberangkatan} | **Waktu:** {waktu}")
                st.write(f"**Kelas:** {p.kelas_kabin} | **Kursi:** {', '.join(p.daftar_kursi)}")
                st.write(f"**Total:** Rp{p.total_harga:,.0f} | **Pembayaran:** {p.metode_pembayaran or '-'}")
