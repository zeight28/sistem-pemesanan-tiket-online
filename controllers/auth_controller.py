import hashlib, hmac, secrets
import streamlit as st
from sqlalchemy import or_, func
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import joinedload
from database.db import get_session
from database.kode_generator import buat_kode
from models.pelanggan import Pelanggan
from models.pesawat import Pesawat
from models.rute import Rute
from models.jadwal import JadwalPenerbangan
from models.pemesanan_tiket import PemesananTiket

ADMIN = {"username": "admin", "password": "admin123"}

def hash_password(password, salt=None):
    salt = salt or secrets.token_hex(16)
    hasil = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 310000).hex()
    return f"{salt}${hasil}"

def verifikasi_password(password, tersimpan):
    if "$" not in tersimpan:  # kompatibilitas jika ada data lama tanpa hash
        return hmac.compare_digest(password, tersimpan)
    salt, hasil = tersimpan.split("$", 1)
    kandidat = hashlib.pbkdf2_hmac("sha256", password.encode(), salt.encode(), 310000).hex()
    return hmac.compare_digest(kandidat, hasil)

def muat_data_session():
    db = get_session()
    try:
        st.session_state.pelanggan = db.query(Pelanggan).all()
        st.session_state.pesawat = db.query(Pesawat).all()
        st.session_state.rute = db.query(Rute).all()
        st.session_state.jadwal = db.query(JadwalPenerbangan).options(joinedload(JadwalPenerbangan.pesawat), joinedload(JadwalPenerbangan.rute)).all()
        st.session_state.pemesanan = db.query(PemesananTiket).options(joinedload(PemesananTiket.pelanggan), joinedload(PemesananTiket.jadwal).joinedload(JadwalPenerbangan.pesawat), joinedload(PemesananTiket.jadwal).joinedload(JadwalPenerbangan.rute)).all()
    finally:
        db.close()

def inisialisasi_session():
    nilai_awal = {"login": False, "role": None, "pelanggan": [], "pesawat": [], "rute": [], "jadwal": [], "pemesanan": []}
    for key, nilai in nilai_awal.items():
        if key not in st.session_state:
            st.session_state[key] = nilai
    muat_data_session()

def login(nama_email, password):
    identitas = nama_email.strip()
    if not identitas or not password:
        return False
    if identitas.lower() == ADMIN["username"] and hmac.compare_digest(password, ADMIN["password"]):
        st.session_state.login, st.session_state.role = True, "Admin"
        return True
    db = get_session()
    try:
        akun = db.query(Pelanggan).filter(or_(func.lower(Pelanggan.nama) == identitas.lower(), func.lower(Pelanggan.email) == identitas.lower())).first()
        if akun and verifikasi_password(password, akun.password):
            st.session_state.login, st.session_state.role = True, "Pelanggan"
            st.session_state.kode_pelanggan = akun.kode_pelanggan
            return True
        return False
    finally:
        db.close()

def registrasi(nama, email, no_hp, password):
    nama, email, no_hp = nama.strip(), email.strip().lower(), no_hp.strip()
    if not all([nama, email, no_hp, password]):
        return False, "Semua data harus diisi."
    if "@" not in email or "." not in email.split("@")[-1]:
        return False, "Format email tidak valid."
    if not no_hp.isdigit() or not 10 <= len(no_hp) <= 15:
        return False, "Nomor HP harus terdiri dari 10–15 digit angka."
    db = get_session()
    try:
        if db.query(Pelanggan).filter(func.lower(Pelanggan.email) == email).first():
            return False, "Email sudah terdaftar."
        kode = buat_kode(db, Pelanggan, Pelanggan.kode_pelanggan, "PLG-")
        akun = Pelanggan(kode, nama, email, no_hp, hash_password(password))
        db.add(akun); db.commit()
        muat_data_session()
        return True, f"Registrasi berhasil. Kode pelanggan: {kode}"
    except IntegrityError:
        db.rollback(); return False, "Email sudah terdaftar."
    finally:
        db.close()

def logout():
    for key in ["kode_pelanggan"]:
        st.session_state.pop(key, None)
    st.session_state.login, st.session_state.role = False, None
    st.rerun()
