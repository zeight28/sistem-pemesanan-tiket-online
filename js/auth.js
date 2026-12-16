"use strict";

const ADMIN = { username: "admin", password: "admin123" };
const ITERASI = 310000;

/* ===== Sesi (hilang saat tab ditutup) ===== */
const Sesi = {
  KEY: "sesi_tiket_pesawat",
  cadangan: null,
  baca() {
    try { return JSON.parse(sessionStorage.getItem(this.KEY)); } catch (e) { return this.cadangan; }
  },
  tulis(obj) {
    this.cadangan = obj;
    try {
      if (obj) sessionStorage.setItem(this.KEY, JSON.stringify(obj));
      else sessionStorage.removeItem(this.KEY);
    } catch (e) { /* pakai cadangan memori */ }
  },
};

/* ===== Hash kata sandi: PBKDF2-SHA256 (Web Crypto) ===== */
const heks = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");

function samaAman(a, b) {
  if (a.length !== b.length) return false;
  let selisih = 0;
  for (let i = 0; i < a.length; i++) selisih |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return selisih === 0;
}

async function turunkan(password, salt) {
  if (!(window.crypto && crypto.subtle)) {
    throw new Error("Browser tidak mendukung Web Crypto. Buka aplikasi lewat https atau localhost.");
  }
  const enc = new TextEncoder();
  const kunci = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: ITERASI }, kunci, 256);
  return heks(bits);
}

async function hashPassword(password, salt) {
  salt = salt || heks(crypto.getRandomValues(new Uint8Array(16)));
  return `${salt}$${await turunkan(password, salt)}`;
}

async function verifikasiPassword(password, tersimpan) {
  const [salt, hasil] = tersimpan.split(/\$(.*)/s);
  return samaAman(await turunkan(password, salt), hasil || "");
}

/* ===== Login / registrasi / logout ===== */
async function login(identitas, password) {
  identitas = identitas.trim();
  if (!identitas || !password) return false;
  if (identitas.toLowerCase() === ADMIN.username && samaAman(password, ADMIN.password)) {
    Sesi.tulis({ role: "Admin" });
    return true;
  }
  const q = identitas.toLowerCase();
  const akun = Repo.semua("pelanggan").find((p) => p.nama.toLowerCase() === q || p.email.toLowerCase() === q);
  if (akun && await verifikasiPassword(password, akun.password)) {
    Sesi.tulis({ role: "Pelanggan", kode_pelanggan: akun.kode_pelanggan });
    return true;
  }
  return false;
}

async function registrasi(nama, email, no_hp, password) {
  nama = nama.trim(); email = email.trim().toLowerCase(); no_hp = no_hp.trim();
  if (!nama || !email || !no_hp || !password) return { ok: false, pesan: "Semua data harus diisi." };
  const domain = email.split("@").pop();
  if (!email.includes("@") || !domain.includes(".")) return { ok: false, pesan: "Format email tidak valid." };
  if (!/^\d{10,15}$/.test(no_hp)) return { ok: false, pesan: "Nomor HP harus terdiri dari 10–15 digit angka." };
  if (Repo.semua("pelanggan").some((p) => p.email.toLowerCase() === email)) {
    return { ok: false, pesan: "Email sudah terdaftar." };
  }
  const kode = Repo.kode("pelanggan", "PLG-");
  Repo.tambah("pelanggan", new Pelanggan(kode, nama, email, no_hp, await hashPassword(password)));
  return { ok: true, pesan: `Registrasi berhasil. Kode pelanggan: ${kode}. Silakan login.` };
}

function logout() {
  Sesi.tulis(null);
}
