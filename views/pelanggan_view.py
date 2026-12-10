import streamlit as st
from datetime import date, datetime
from sqlalchemy.orm import joinedload
from database.db import get_session
from database.kode_generator import buat_kode
from controllers.auth_controller import muat_data_session
from models import Pelanggan, Pesawat, JadwalPenerbangan, PemesananTiket, ambil_kelas


def kursi_tersedia(pesawat, kelas):
    kapasitas = pesawat.kapasitas_bisnis if kelas == "Bisnis" else pesawat.kapasitas_ekonomi
    pola = "ABCD" if kelas == "Bisnis" else "ABCDEF"
    prefix = "B" if kelas == "Bisnis" else "E"
    daftar = []
    for nomor in range(1, kapasitas + 1):
        baris = (nomor - 1) // len(pola) + 1
        kolom = pola[(nomor - 1) % len(pola)]
        daftar.append(f"{prefix}{baris:02d}{kolom}")
    return daftar


def kursi_dipesan(db, kode_jadwal, tanggal, kelas):
    pesanan = db.query(PemesananTiket).filter_by(kode_jadwal=kode_jadwal, tanggal_keberangkatan=tanggal, kelas_kabin=kelas).all()
    return {kursi for p in pesanan if p.status != "Dibatalkan" for kursi in (p.daftar_kursi or [])}


def buka_pemesanan(kode_jadwal, tanggal):
    st.session_state.kode_jadwal_dipilih = kode_jadwal
    st.session_state.tanggal_dipilih = tanggal
    st.session_state.menu_pelanggan = "Pemesanan Tiket"


def muat_pemesanan():
    db = get_session()
    try:
        return db.query(PemesananTiket).options(joinedload(PemesananTiket.pelanggan), joinedload(PemesananTiket.jadwal).joinedload(JadwalPenerbangan.pesawat), joinedload(PemesananTiket.jadwal).joinedload(JadwalPenerbangan.rute)).all()
    finally: db.close()


def tampilkan_pelanggan():
    st.sidebar.title("✈️ Menu Pelanggan")
    st.sidebar.write("Login sebagai: **Pelanggan**")
    menu = st.sidebar.radio("Navigasi Pelanggan", ["Beranda", "Cari Penerbangan", "Jadwal Penerbangan", "Pemesanan Tiket", "Riwayat Pemesanan"], key="menu_pelanggan")
    db = get_session()
    try:
        pelanggan = db.get(Pelanggan, st.session_state.get("kode_pelanggan"))
        if pelanggan is None:
            st.error("Data pelanggan tidak ditemukan. Silakan login kembali.")
            return
        nama_pelanggan = pelanggan.nama
    finally: db.close()

    if menu == "Beranda":
        st.title("Beranda Pelanggan")
        st.write(f"Selamat datang, {nama_pelanggan}!")
        st.info("Cari penerbangan berdasarkan kota/bandara asal, tujuan, dan tanggal keberangkatan.")
        c1, c2 = st.columns(2)
        c1.metric("Jadwal Tersedia", len(st.session_state.jadwal))
        c2.metric("Riwayat Pemesanan", sum(1 for p in st.session_state.pemesanan if p.kode_pelanggan == st.session_state.kode_pelanggan))

    elif menu == "Cari Penerbangan":
        st.title("Cari Penerbangan")
        st.write("Temukan penerbangan berdasarkan kota atau bandara dan tanggal keberangkatan.")
        with st.form("form_cari_penerbangan"):
            c1, c2 = st.columns(2)
            asal = c1.text_input("Kota / Bandara Asal", placeholder="Contoh: Jakarta")
            tujuan = c2.text_input("Kota / Bandara Tujuan", placeholder="Contoh: Bali")
            tanggal = st.date_input("Tanggal Keberangkatan", min_value=date.today(), value=date.today())
            cari = st.form_submit_button("Cari Penerbangan", use_container_width=True)
        if cari:
            st.session_state.cari_asal = asal.strip()
            st.session_state.cari_tujuan = tujuan.strip()
            st.session_state.cari_tanggal = tanggal.isoformat()
            st.session_state.hasil_cari_aktif = True
        if st.session_state.get("hasil_cari_aktif"):
            asal_q = st.session_state.get("cari_asal", "").lower()
            tujuan_q = st.session_state.get("cari_tujuan", "").lower()
            tanggal_q = st.session_state.get("cari_tanggal")
            hasil = []
            for j in st.session_state.jadwal:
                r = j.rute
                cocok_asal = not asal_q or asal_q in r.kota_asal.lower() or asal_q in r.bandara_asal.lower()
                cocok_tujuan = not tujuan_q or tujuan_q in r.kota_tujuan.lower() or tujuan_q in r.bandara_tujuan.lower()
                if cocok_asal and cocok_tujuan: hasil.append(j)
            if not hasil: st.warning("Penerbangan tidak ditemukan.")
            else:
                st.success(f"Ditemukan {len(hasil)} jadwal penerbangan untuk {tanggal_q}.")
                for j in hasil:
                    with st.container(border=True):
                        st.subheader(f"{j.rute.kota_asal} → {j.rute.kota_tujuan}")
                        a, b, c = st.columns(3)
                        a.write(f"**{j.waktu_berangkat}**\n\n{j.rute.bandara_asal}")
                        b.write(f"**{j.pesawat.maskapai}**\n\n{j.pesawat.nama_pesawat}")
                        c.write(f"**{j.waktu_tiba}**\n\n{j.rute.bandara_tujuan}")
                        st.caption(f"Kode jadwal: {j.kode_jadwal} | Jarak: {j.rute.jarak_km:,.0f} km")
                        x, y = st.columns(2)
                        x.write(f"Ekonomi mulai Rp{ambil_kelas('Ekonomi').hitung_harga(j.rute):,.0f}")
                        if j.pesawat.kapasitas_bisnis:
                            y.write(f"Bisnis mulai Rp{ambil_kelas('Bisnis').hitung_harga(j.rute):,.0f}")
                        st.button("🎫 Pilih Penerbangan", key=f"pilih_{j.kode_jadwal}_{tanggal_q}", use_container_width=True, on_click=buka_pemesanan, args=(j.kode_jadwal, tanggal_q))

    elif menu == "Jadwal Penerbangan":
        st.title("Jadwal Penerbangan")
        st.write("Daftar rute dan waktu penerbangan yang tersedia.")
        if not st.session_state.jadwal: st.info("Belum ada jadwal penerbangan.")
        for j in st.session_state.jadwal:
            with st.expander(f"{j.rute.kota_asal} → {j.rute.kota_tujuan} | {j.waktu_berangkat}"):
                st.write(f"**Kode Jadwal:** {j.kode_jadwal}")
                st.write(f"**Bandara:** {j.rute.bandara_asal} → {j.rute.bandara_tujuan}")
                st.write(f"**Maskapai / Pesawat:** {j.pesawat.maskapai} - {j.pesawat.nama_pesawat}")
                st.write(f"**Waktu:** {j.waktu_berangkat} - {j.waktu_tiba}")
                st.write(f"**Jarak:** {j.rute.jarak_km:,.0f} km")
                st.write(f"**Harga Ekonomi:** Rp{ambil_kelas('Ekonomi').hitung_harga(j.rute):,.0f}")
                if j.pesawat.kapasitas_bisnis:
                    st.write(f"**Harga Bisnis:** Rp{ambil_kelas('Bisnis').hitung_harga(j.rute):,.0f}")

    elif menu == "Pemesanan Tiket":
        st.title("Pemesanan Tiket")
        if not st.session_state.jadwal:
            st.info("Belum ada jadwal penerbangan yang dapat dipesan.")
            return
        daftar_jadwal = st.session_state.jadwal
        kode_awal = st.session_state.get("kode_jadwal_dipilih")
        indeks = next((i for i, j in enumerate(daftar_jadwal) if j.kode_jadwal == kode_awal), 0)
        j = st.selectbox("Pilih Jadwal Penerbangan", daftar_jadwal, index=indeks, format_func=lambda x: f"{x.kode_jadwal} | {x.rute.kota_asal} → {x.rute.kota_tujuan} | {x.waktu_berangkat}")
        tanggal_default = date.fromisoformat(st.session_state.get("tanggal_dipilih", date.today().isoformat()))
        tanggal = st.date_input("Tanggal Keberangkatan", min_value=date.today(), value=max(date.today(), tanggal_default), key="tanggal_booking")
        kelas = st.selectbox("Kelas Kabin", ["Ekonomi", "Bisnis"] if j.pesawat.kapasitas_bisnis > 0 else ["Ekonomi"])
        kelas_obj = ambil_kelas(kelas)
        st.divider(); st.subheader("Informasi Penerbangan")
        st.write(f"**Rute:** {j.rute.kota_asal} ({j.rute.bandara_asal}) → {j.rute.kota_tujuan} ({j.rute.bandara_tujuan})")
        st.write(f"**Maskapai:** {j.pesawat.maskapai} | **Pesawat:** {j.pesawat.nama_pesawat}")
        st.write(f"**Waktu:** {j.waktu_berangkat} - {j.waktu_tiba}")
        st.write(f"**Kelas:** {kelas} | **Fasilitas:** {', '.join(kelas_obj.get_fasilitas())}")
        db = get_session()
        try:
            terpakai = kursi_dipesan(db, j.kode_jadwal, tanggal.isoformat(), kelas)
        finally: db.close()
        semua_kursi = kursi_tersedia(j.pesawat, kelas)
        pilihan = [k for k in semua_kursi if k not in terpakai]
        if not pilihan:
            st.warning("Semua kursi pada kelas ini sudah dipesan untuk tanggal tersebut.")
            return
        kursi = st.multiselect("Pilih Kursi", pilihan, max_selections=len(pilihan), help="Kursi yang sudah dipesan tidak ditampilkan.")
        harga_satuan = kelas_obj.hitung_harga(j.rute)
        total = harga_satuan * len(kursi)
        st.divider(); st.subheader("Ringkasan Pemesanan")
        st.write(f"**Harga per tiket:** Rp{harga_satuan:,.0f}")
        st.write(f"**Kursi dipilih:** {', '.join(kursi) if kursi else '-'}")
        st.write(f"**Jumlah penumpang:** {len(kursi)}")
        st.write(f"**Total harga:** Rp{total:,.0f}")
        if st.button("Pesan Tiket", use_container_width=True, disabled=not kursi):
            db = get_session()
            try:
                terpakai_sekarang = kursi_dipesan(db, j.kode_jadwal, tanggal.isoformat(), kelas)
                if any(k in terpakai_sekarang for k in kursi):
                    st.error("Ada kursi yang baru saja dipesan pengguna lain. Silakan pilih ulang.")
                else:
                    kode = buat_kode(db, PemesananTiket, PemesananTiket.kode_pemesanan, "PSN-")
                    pelanggan_db = db.get(Pelanggan, st.session_state.kode_pelanggan)
                    jadwal_db = db.get(JadwalPenerbangan, j.kode_jadwal)
                    pesanan = PemesananTiket(kode, datetime.now().strftime("%Y-%m-%d %H:%M:%S"), tanggal.isoformat(), kelas, kursi, len(kursi), total, pelanggan_db, jadwal_db)
                    db.add(pesanan); db.commit()
                    muat_data_session(); st.success(f"Pemesanan berhasil. Kode pemesanan: {kode}"); st.rerun()
            except Exception as e:
                db.rollback(); st.error(f"Gagal membuat pemesanan: {e}")
            finally: db.close()

    elif menu == "Riwayat Pemesanan":
        st.title("Riwayat Pemesanan")
        riwayat = [p for p in st.session_state.pemesanan if p.kode_pelanggan == st.session_state.kode_pelanggan]
        if not riwayat: st.info("Kamu belum memiliki riwayat pemesanan.")
        for p in reversed(riwayat):
            j = p.jadwal
            if j:
                asal, tujuan = j.rute.kota_asal, j.rute.kota_tujuan
                bandara_asal, bandara_tujuan = j.rute.bandara_asal, j.rute.bandara_tujuan
                waktu_berangkat, waktu_tiba = j.waktu_berangkat, j.waktu_tiba
                nama_pesawat, maskapai = j.pesawat.nama_pesawat, j.pesawat.maskapai
            else:
                asal, tujuan = p.snapshot_asal, p.snapshot_tujuan
                bandara_asal, bandara_tujuan = p.snapshot_bandara_asal, p.snapshot_bandara_tujuan
                waktu_berangkat, waktu_tiba = p.snapshot_waktu_berangkat, p.snapshot_waktu_tiba
                nama_pesawat, maskapai = p.snapshot_pesawat, p.snapshot_maskapai
            with st.expander(f"{p.kode_pemesanan} | {p.tanggal_keberangkatan} | {p.status}"):
                st.write(f"**Tanggal pemesanan:** {p.tanggal_pesan}")
                st.write(f"**Penerbangan:** {asal} ({bandara_asal}) → {tujuan} ({bandara_tujuan})")
                st.write(f"**Waktu:** {waktu_berangkat} - {waktu_tiba} | **Maskapai:** {maskapai}")
                st.write(f"**Kelas:** {p.kelas_kabin} | **Kursi:** {', '.join(p.daftar_kursi)}")
                st.write(f"**Jumlah tiket:** {p.jumlah_penumpang} | **Total:** Rp{p.total_harga:,.0f}")
                if p.status in ["Dipesan", "Dibayar"]:
                    if p.status == "Dipesan":
                        metode = st.selectbox("Metode Pembayaran", ["Transfer Bank", "QRIS", "Virtual Account"], key=f"metode_{p.kode_pemesanan}")
                        if st.button("Bayar Sekarang", key=f"bayar_{p.kode_pemesanan}", use_container_width=True):
                            db = get_session()
                            try:
                                obj = db.get(PemesananTiket, p.kode_pemesanan)
                                if obj and obj.status == "Dipesan":
                                    obj.bayar(metode); db.commit(); muat_data_session(); st.success("Pembayaran berhasil!"); st.rerun()
                            except Exception as e: db.rollback(); st.error(f"Pembayaran gagal: {e}")
                            finally: db.close()
                    else:
                        st.success(f"Pembayaran LUNAS melalui {p.metode_pembayaran}.")
                        st.divider(); st.subheader("🎫 E-Tiket Pesawat")
                        with st.container(border=True):
                            st.markdown(f"## ✈️ {maskapai}")
                            st.caption("BOARDING PASS / E-TICKET")
                            st.divider()
                            a, b = st.columns(2)
                            a.markdown(f"### {asal.upper()}\n**{waktu_berangkat}**\n{bandara_asal}")
                            b.markdown(f"### {tujuan.upper()}\n**{waktu_tiba}**\n{bandara_tujuan}")
                            st.divider()
                            a, b, c = st.columns(3)
                            a.write(f"**PENUMPANG**\n{p.pelanggan.nama}")
                            b.write(f"**TANGGAL**\n{p.tanggal_keberangkatan}")
                            c.write(f"**KELAS**\n{p.kelas_kabin}")
                            a, b, c = st.columns(3)
                            a.write(f"**KODE BOOKING**\n{p.kode_pemesanan}")
                            b.write(f"**KURSI**\n{', '.join(p.daftar_kursi)}")
                            c.write(f"**PESAWAT**\n{nama_pesawat}")
                            st.divider(); st.write(f"**Total pembayaran: Rp{p.total_harga:,.0f}**")
                            st.success("STATUS: LUNAS")
                    if st.button("Batalkan Pemesanan", key=f"batal_{p.kode_pemesanan}", use_container_width=True):
                        db = get_session()
                        try:
                            obj = db.get(PemesananTiket, p.kode_pemesanan)
                            if obj and obj.status in ["Dipesan", "Dibayar"]:
                                obj.batalkan(); db.commit(); muat_data_session(); st.success("Pemesanan berhasil dibatalkan. Kursi kembali tersedia."); st.rerun()
                            else: st.warning("Pemesanan ini sudah dibatalkan.")
                        except Exception as e: db.rollback(); st.error(f"Pembatalan gagal: {e}")
                        finally: db.close()
                else:
                    st.error("Pemesanan ini telah dibatalkan. Kursi kembali tersedia untuk penerbangan dan tanggal tersebut.")
