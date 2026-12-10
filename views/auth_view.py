import streamlit as st
from controllers.auth_controller import login, registrasi

def tampilkan_auth():
    st.title("✈️ Sistem Pemesanan Tiket Pesawat")
    st.caption("Temukan penerbangan dan pesan tiket dengan mudah.")
    tab1, tab2 = st.tabs(["Login", "Registrasi"])
    with tab1:
        st.subheader("Login")
        identitas = st.text_input("Nama / Email")
        password = st.text_input("Password", type="password", key="login_password")
        if st.button("Masuk", use_container_width=True):
            if login(identitas, password):
                st.rerun()
            else:
                st.error("Nama/email atau password salah.")
    with tab2:
        st.subheader("Registrasi Pelanggan")
        with st.form("form_registrasi"):
            nama = st.text_input("Nama Lengkap")
            email = st.text_input("Email")
            no_hp = st.text_input("Nomor HP")
            password_baru = st.text_input("Password", type="password")
            konfirmasi = st.text_input("Konfirmasi Password", type="password")
            daftar = st.form_submit_button("Daftar", use_container_width=True)
        if daftar:
            if password_baru != konfirmasi:
                st.error("Konfirmasi password tidak sama.")
            else:
                berhasil, pesan = registrasi(nama, email, no_hp, password_baru)
                (st.success if berhasil else st.error)(pesan)
