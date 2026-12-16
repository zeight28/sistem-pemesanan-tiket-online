"use strict";

/**
 * Lapisan penyimpanan (pengganti SQLite + SQLAlchemy).
 * Data disimpan sebagai JSON di localStorage browser.
 * Jika localStorage tidak tersedia, data disimpan di memori selama halaman terbuka.
 */
const DB = (() => {
  const KEY = "sistem_tiket_pesawat_v1";
  const TABEL = ["pelanggan", "pesawat", "rute", "jadwal", "pemesanan"];
  let memori = null;
  let data = null;

  const kosong = () => Object.fromEntries(TABEL.map((t) => [t, []]));

  function bacaMentah() {
    try { return localStorage.getItem(KEY); } catch (e) { return memori; }
  }

  function tulisMentah(teks) {
    memori = teks;
    try { localStorage.setItem(KEY, teks); } catch (e) { /* tetap di memori */ }
  }

  function muat() {
    let obj = null;
    try { obj = JSON.parse(bacaMentah()); } catch (e) { obj = null; }
    data = Object.assign(kosong(), obj && typeof obj === "object" ? obj : {});
    TABEL.forEach((t) => { if (!Array.isArray(data[t])) data[t] = []; });
  }

  function simpan() {
    tulisMentah(JSON.stringify(data));
  }

  function pastikan() {
    if (!data) muat();
  }

  return {
    muat,
    semua(tabel) {
      pastikan();
      return data[tabel].map((o) => ({ ...o }));
    },
    tambah(tabel, obj) {
      pastikan();
      data[tabel].push(obj);
      simpan();
    },
    ganti(tabel, kolom, kode, obj) {
      pastikan();
      const i = data[tabel].findIndex((o) => o[kolom] === kode);
      if (i < 0) return false;
      data[tabel][i] = obj;
      simpan();
      return true;
    },
    hapus(tabel, kolom, kode) {
      pastikan();
      const sebelum = data[tabel].length;
      data[tabel] = data[tabel].filter((o) => o[kolom] !== kode);
      simpan();
      return data[tabel].length < sebelum;
    },
    /** Kode otomatis berurutan, misalnya PSW-0001. */
    buatKode(tabel, kolom, prefix) {
      pastikan();
      let terakhir = 0;
      for (const o of data[tabel]) {
        const kode = String(o[kolom] || "");
        if (!kode.startsWith(prefix)) continue;
        const bagian = kode.slice(prefix.length);
        if (/^\d+$/.test(bagian)) terakhir = Math.max(terakhir, parseInt(bagian, 10));
      }
      return prefix + String(terakhir + 1).padStart(4, "0");
    },
    reset() {
      data = kosong();
      simpan();
    },
  };
})();
