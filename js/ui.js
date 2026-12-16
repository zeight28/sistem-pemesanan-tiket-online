"use strict";

/* ===== Templating aman: semua nilai otomatis di-escape kecuali hasil h`...` ===== */
class Raw { constructor(teks) { this.teks = teks; } }

function esc(nilai) {
  return String(nilai).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderNilai(v) {
  if (v instanceof Raw) return v.teks;
  if (Array.isArray(v)) return v.map(renderNilai).join("");
  if (v === null || v === undefined || v === false) return "";
  return esc(v);
}

function h(strings, ...nilai) {
  let hasil = strings[0];
  nilai.forEach((v, i) => { hasil += renderNilai(v) + strings[i + 1]; });
  return new Raw(hasil);
}

/* ===== Format ===== */
function rupiah(angka) {
  return "Rp" + new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 }).format(Math.round(angka));
}

function dua(n) { return String(n).padStart(2, "0"); }

/** Tanggal lokal YYYY-MM-DD (bukan UTC). */
function tanggalLokal(d = new Date()) {
  return `${d.getFullYear()}-${dua(d.getMonth() + 1)}-${dua(d.getDate())}`;
}

function waktuSekarang(d = new Date()) {
  return `${tanggalLokal(d)} ${dua(d.getHours())}:${dua(d.getMinutes())}:${dua(d.getSeconds())}`;
}

function tanggalIndonesia(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("id-ID", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
}

/* ===== Notifikasi ===== */
function toast(teks, tipe = "ok") {
  const wadah = document.getElementById("toasts");
  if (!wadah) return;
  const el = document.createElement("div");
  el.className = `toast ${tipe}`;
  el.textContent = teks;
  wadah.appendChild(el);
  setTimeout(() => el.remove(), 4500);
}

/** Tampilkan pesan di dalam form tanpa merender ulang (isian tidak hilang). */
function pesanForm(form, tipe, teks) {
  const el = form.querySelector(".form-pesan");
  if (!el) return toast(teks, tipe === "error" ? "error" : "ok");
  el.className = `form-pesan alert ${tipe}`;
  el.textContent = teks;
}

function alertBox(tipe, isi) {
  return h`<div class="alert ${tipe}" role="${tipe === "error" ? "alert" : "status"}">${isi}</div>`;
}
