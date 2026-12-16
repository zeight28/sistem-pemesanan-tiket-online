"use strict";

/* Registri penangan acara (diisi oleh file view-*.js) */
const Aksi = {};
const Form = {};
const Ubah = {};

const App = {
  menu: "beranda",
  tabAuth: "login",
  cari: { asal: "", tujuan: "", tanggal: "", aktif: false },
  booking: { kode: null, tanggal: "", kelas: "Ekonomi", kursi: [] },
};

function layout(sesi, pelanggan, isi) {
  const admin = sesi.role === "Admin";
  const menu = admin ? ViewAdmin.menu : ViewPelanggan.menu;
  return h`
    <div class="app">
      <aside class="sidebar">
        <div class="sidebar-atas">
          <div class="brand">✈️ ${admin ? "Menu Admin" : "Menu Pelanggan"}</div>
          <p class="muted kecil">Login sebagai: <strong>${admin ? "Admin" : pelanggan.nama}</strong></p>
        </div>
        <nav aria-label="Navigasi ${sesi.role}">
          ${menu.map(([id, label]) => h`<button type="button" class="nav-item" data-aksi="nav" data-menu="${id}" aria-current="${App.menu === id ? "page" : "false"}">${label}</button>`)}
        </nav>
        <button type="button" class="btn btn-garis btn-penuh keluar" data-aksi="logout">Logout</button>
      </aside>
      <main class="isi" id="isi">${isi}</main>
    </div>`;
}

function render(opsi = {}) {
  const akar = document.getElementById("app");
  const scrollY = window.scrollY;
  DB.muat();
  const sesi = Sesi.baca();
  let konten;

  if (!sesi) {
    konten = ViewAuth.render();
  } else if (sesi.role === "Admin") {
    konten = layout(sesi, null, ViewAdmin.render());
  } else {
    const pelanggan = Repo.cari("pelanggan", sesi.kode_pelanggan);
    if (!pelanggan) {
      konten = layout({ role: "Pelanggan" }, { nama: "-" },
        alertBox("error", "Data pelanggan tidak ditemukan. Silakan login kembali."));
    } else {
      konten = layout(sesi, pelanggan, ViewPelanggan.render(pelanggan));
    }
  }

  akar.innerHTML = konten.teks;
  document.title = sesi ? `${sesi.role} | Sistem Pemesanan Tiket Pesawat` : "Sistem Pemesanan Tiket Pesawat";
  if (opsi.pertahankanScroll) window.scrollTo(0, scrollY);
}

Aksi["nav"] = (el) => { App.menu = el.dataset.menu; render(); window.scrollTo(0, 0); };

Aksi["logout"] = () => {
  logout();
  App.menu = "beranda"; App.tabAuth = "login";
  App.cari = { asal: "", tujuan: "", tanggal: "", aktif: false };
  App.booking = { kode: null, tanggal: "", kelas: "Ekonomi", kursi: [] };
  render();
};

/* Delegasi acara */
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-aksi]");
  if (el && !el.disabled && Aksi[el.dataset.aksi]) Aksi[el.dataset.aksi](el);
});

document.addEventListener("submit", (e) => {
  const form = e.target.closest("form[data-form]");
  if (!form) return;
  e.preventDefault();
  if (Form[form.dataset.form]) Form[form.dataset.form](form);
});

document.addEventListener("change", (e) => {
  const el = e.target.closest("[data-ubah]");
  if (el && Ubah[el.dataset.ubah]) Ubah[el.dataset.ubah](el);
});

document.addEventListener("DOMContentLoaded", () => render());
