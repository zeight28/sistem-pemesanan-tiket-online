"use strict";
// Jalankan: node tests/models.test.js   (butuh Node 18+)
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

// Muat db.js, models.js, ui.js dalam satu konteks (seperti <script> di browser).
const konteks = vm.createContext({ console, JSON, Intl, Set, Map, Date });
const muat = (f) => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
vm.runInContext([muat("db.js"), muat("models.js"), muat("ui.js"),
  "this.X={DB,Repo,Pesawat,Rute,JadwalPenerbangan,PemesananTiket,Pelanggan,KelasKabin,KelasEkonomi,KelasBisnis,ambil_kelas,daftarKursi,kursiDipesan,KursiPenuhError,PelangganTidakTerdaftarError,esc,h,tanggalLokal};"].join("\n"), konteks);
const X = konteks.X;

const tes = [];
const test = (nama, fn) => tes.push([nama, fn]);

test("exceptions dapat dibuat", () => {
  // Objek dibuat di konteks vm, jadi periksa lewat name/message (bukan instanceof Error global).
  const a = new X.KursiPenuhError("penuh");
  const b = new X.PelangganTidakTerdaftarError("tidak terdaftar");
  assert.strictEqual(a.name, "KursiPenuhError"); assert.strictEqual(a.message, "penuh");
  assert.strictEqual(b.name, "PelangganTidakTerdaftarError"); assert.ok(b instanceof X.PelangganTidakTerdaftarError);
});

test("harga kelas mengikuti harga rute", () => {
  const rute = { harga_ekonomi: 1200000, harga_bisnis: 2400000 };
  assert.strictEqual(new X.KelasEkonomi().hitung_harga(rute), 1200000);
  assert.strictEqual(new X.KelasBisnis().hitung_harga(rute), 2400000);
});

test("fasilitas kelas", () => {
  assert.ok(new X.KelasEkonomi().get_fasilitas().includes("Kursi standar"));
  assert.ok(new X.KelasBisnis().get_fasilitas().includes("Prioritas boarding"));
});

test("ambil_kelas & KelasKabin abstrak", () => {
  assert.ok(X.ambil_kelas("Ekonomi") instanceof X.KelasEkonomi);
  assert.ok(X.ambil_kelas("Bisnis") instanceof X.KelasBisnis);
  assert.throws(() => new X.KelasKabin(), { name: "TypeError" });
});

test("kapasitas total pesawat", () => {
  assert.strictEqual(new X.Pesawat("PSW-0001", "Boeing 737-800", "Contoh Air", 120, 12).kapasitas_total, 132);
});

test("rute valid", () => {
  assert.ok(new X.Rute("RTE-0001", "Jakarta", "CGK", "Bali", "DPS", 980, 1200000, 2400000).validasi_rute());
});

test("rute dengan kota asal = tujuan tidak valid", () => {
  assert.ok(!new X.Rute("RTE-0001", "Jakarta", "CGK", "jakarta", "HLP", 20, 500000, 1000000).validasi_rute());
});

test("harga kelas pada rute terpisah", () => {
  const r = new X.Rute("RTE-0001", "Jakarta", "CGK", "Bali", "DPS", 980, 1200000, 2400000);
  assert.strictEqual(r.harga_ekonomi, 1200000);
  assert.strictEqual(r.harga_bisnis, 2400000);
});

test("kode otomatis berurutan", () => {
  X.DB.reset();
  assert.strictEqual(X.Repo.kode("pesawat", "PSW-"), "PSW-0001");
  X.Repo.tambah("pesawat", new X.Pesawat("PSW-0001", "A", "B", 6, 4));
  assert.strictEqual(X.Repo.kode("pesawat", "PSW-"), "PSW-0002");
});

test("kursi: pola, jumlah, dan kursi terisi", () => {
  X.DB.reset();
  const p = new X.Pesawat("PSW-0001", "A", "B", 7, 4);
  const r = new X.Rute("RTE-0001", "Jakarta", "CGK", "Bali", "DPS", 980, 1000, 2000);
  const j = new X.JadwalPenerbangan("JDW-0001", p, r, "08:00", "10:00");
  X.Repo.tambah("pesawat", p); X.Repo.tambah("rute", r); X.Repo.tambah("jadwal", j);
  const eko = X.daftarKursi(p, "Ekonomi");
  assert.strictEqual(eko.length, 7);
  assert.strictEqual(eko[0], "E01A"); assert.strictEqual(eko[6], "E02A");
  assert.deepStrictEqual(Array.from(X.daftarKursi(p, "Bisnis")), ["B01A", "B01B", "B01C", "B01D"]);

  const pel = new X.Pelanggan("PLG-0001", "Budi", "b@x.id", "081234567890", "hash");
  X.Repo.tambah("pelanggan", pel);
  const psn = new X.PemesananTiket("PSN-0001", "2030-01-01 10:00:00", "2030-01-02", "Ekonomi", ["E01A", "E01B"], 2, 2000, pel, j);
  X.Repo.tambah("pemesanan", psn);
  assert.deepStrictEqual(Array.from(X.kursiDipesan("JDW-0001", "2030-01-02", "Ekonomi")).sort(), ["E01A", "E01B"]);
  assert.strictEqual(X.kursiDipesan("JDW-0001", "2030-01-03", "Ekonomi").size, 0); // tanggal lain
  assert.strictEqual(X.kursiDipesan("JDW-0001", "2030-01-02", "Bisnis").size, 0);  // kelas lain

  const dibayar = X.Repo.cari("pemesanan", "PSN-0001");
  dibayar.bayar("QRIS"); X.Repo.perbarui("pemesanan", dibayar);
  assert.strictEqual(X.Repo.cari("pemesanan", "PSN-0001").status, "Dibayar");

  const batal = X.Repo.cari("pemesanan", "PSN-0001");
  batal.batalkan(); X.Repo.perbarui("pemesanan", batal);
  assert.strictEqual(X.kursiDipesan("JDW-0001", "2030-01-02", "Ekonomi").size, 0); // kursi kembali tersedia
});

test("snapshot menjaga riwayat setelah jadwal dihapus", () => {
  const p = X.Repo.cari("pemesanan", "PSN-0001");
  p.kode_jadwal = null; X.Repo.perbarui("pemesanan", p); X.Repo.hapus("jadwal", "JDW-0001");
  const f = X.Repo.cari("pemesanan", "PSN-0001").penerbangan;
  assert.strictEqual(f.asal, "Jakarta"); assert.strictEqual(f.maskapai, "B");
});

test("template h`` meng-escape input (anti-XSS)", () => {
  const hasil = X.h`<p>${'<img src=x onerror=alert(1)>'}</p>`.teks;
  assert.ok(!hasil.includes("<img"));
  assert.ok(hasil.includes("&lt;img"));
});

let gagal = 0;
for (const [nama, fn] of tes) {
  try { fn(); console.log("  ok   " + nama); }
  catch (e) { gagal++; console.log("  GAGAL " + nama + "\n       " + e.message); }
}
console.log(`\n${tes.length - gagal}/${tes.length} tes lulus`);
process.exit(gagal ? 1 : 0);
