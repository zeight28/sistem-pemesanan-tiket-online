"use strict";

/* ===== Exceptions ===== */
class KursiPenuhError extends Error {
  constructor(pesan) { super(pesan); this.name = "KursiPenuhError"; }
}
class PelangganTidakTerdaftarError extends Error {
  constructor(pesan) { super(pesan); this.name = "PelangganTidakTerdaftarError"; }
}

/* ===== Basis entitas ===== */
const PK = {
  pelanggan: "kode_pelanggan",
  pesawat: "kode_pesawat",
  rute: "kode_rute",
  jadwal: "kode_jadwal",
  pemesanan: "kode_pemesanan",
};

class Entitas {
  static dari(obj) { return Object.assign(Object.create(this.prototype), obj); }
  data() { return JSON.parse(JSON.stringify(this)); }
}

/* ===== Pelanggan ===== */
class Pelanggan extends Entitas {
  constructor(kode_pelanggan, nama, email, no_hp, password) {
    super();
    this.kode_pelanggan = kode_pelanggan;
    this.nama = nama;
    this.email = email;
    this.no_hp = no_hp;
    this.password = password;
  }
  get nama_lengkap() { return this.nama; }
  set nama_lengkap(nilai) { this.nama = String(nilai).trim(); }
  get_info() {
    return `Kode Pelanggan: ${this.kode_pelanggan}\nNama: ${this.nama}\nEmail: ${this.email}\nNo. HP: ${this.no_hp}`;
  }
}

/* ===== Pesawat ===== */
class Pesawat extends Entitas {
  constructor(kode_pesawat, nama_pesawat, maskapai, kapasitas_ekonomi, kapasitas_bisnis) {
    super();
    this.kode_pesawat = kode_pesawat;
    this.nama_pesawat = nama_pesawat;
    this.maskapai = maskapai;
    this.kapasitas_ekonomi = kapasitas_ekonomi;
    this.kapasitas_bisnis = kapasitas_bisnis;
  }
  get kapasitas_total() { return this.kapasitas_ekonomi + this.kapasitas_bisnis; }
  get_info() {
    return `Kode Pesawat: ${this.kode_pesawat}\nPesawat: ${this.nama_pesawat}\nMaskapai: ${this.maskapai}\n` +
      `Kapasitas Ekonomi: ${this.kapasitas_ekonomi}\nKapasitas Bisnis: ${this.kapasitas_bisnis}\n` +
      `Total Kapasitas: ${this.kapasitas_total} kursi`;
  }
}

/* ===== Kelas kabin (abstraksi + turunan) ===== */
class KelasKabin {
  constructor() {
    if (new.target === KelasKabin) throw new TypeError("KelasKabin adalah kelas abstrak.");
  }
  get_fasilitas() { throw new Error("Belum diimplementasikan."); }
  hitung_harga(rute) { throw new Error("Belum diimplementasikan."); }
}

class KelasEkonomi extends KelasKabin {
  get nama() { return "Ekonomi"; }
  get_fasilitas() { return ["Bagasi kabin", "Kursi standar", "Layanan kabin"]; }
  hitung_harga(rute) { return rute.harga_ekonomi; }
}

class KelasBisnis extends KelasKabin {
  get nama() { return "Bisnis"; }
  get_fasilitas() { return ["Kursi lebih lega", "Prioritas boarding", "Bagasi tambahan", "Layanan premium"]; }
  hitung_harga(rute) { return rute.harga_bisnis; }
}

function ambil_kelas(nama) {
  return nama === "Bisnis" ? new KelasBisnis() : new KelasEkonomi();
}

/* ===== Rute ===== */
class Rute extends Entitas {
  constructor(kode_rute, kota_asal, bandara_asal, kota_tujuan, bandara_tujuan, jarak_km, harga_ekonomi, harga_bisnis) {
    super();
    this.kode_rute = kode_rute;
    this.kota_asal = kota_asal;
    this.bandara_asal = bandara_asal;
    this.kota_tujuan = kota_tujuan;
    this.bandara_tujuan = bandara_tujuan;
    this.jarak_km = Number(jarak_km);
    this.harga_ekonomi = Number(harga_ekonomi);
    this.harga_bisnis = Number(harga_bisnis);
  }
  validasi_rute() {
    const asal = this.kota_asal.trim();
    const tujuan = this.kota_tujuan.trim();
    return Boolean(asal && tujuan && asal.toLowerCase() !== tujuan.toLowerCase() &&
      this.jarak_km > 0 && this.harga_ekonomi > 0 && this.harga_bisnis > 0);
  }
  get_info() {
    return `${this.kode_rute}: ${this.kota_asal} (${this.bandara_asal}) → ${this.kota_tujuan} (${this.bandara_tujuan}) | ` +
      `${this.jarak_km} km | Ekonomi ${rupiah(this.harga_ekonomi)} | Bisnis ${rupiah(this.harga_bisnis)}`;
  }
}

/* ===== Jadwal penerbangan ===== */
class JadwalPenerbangan extends Entitas {
  constructor(kode_jadwal, pesawat, rute, waktu_berangkat, waktu_tiba) {
    super();
    this.kode_jadwal = kode_jadwal;
    this.kode_pesawat = pesawat.kode_pesawat;
    this.kode_rute = rute.kode_rute;
    this.waktu_berangkat = waktu_berangkat;
    this.waktu_tiba = waktu_tiba;
    Object.defineProperty(this, "_cache", { value: { pesawat, rute }, enumerable: false, writable: true });
  }
  get pesawat() { return (this._cache && this._cache.pesawat) || Repo.cari("pesawat", this.kode_pesawat); }
  get rute() { return (this._cache && this._cache.rute) || Repo.cari("rute", this.kode_rute); }
  validasi_jadwal() {
    return Boolean(this.kode_jadwal && this.kode_pesawat && this.kode_rute &&
      this.waktu_berangkat && this.waktu_tiba && this.waktu_tiba > this.waktu_berangkat);
  }
  get_info() {
    return `Kode Jadwal: ${this.kode_jadwal}\nRute: ${this.rute.kota_asal} → ${this.rute.kota_tujuan}\n` +
      `Keberangkatan: ${this.waktu_berangkat}\nKedatangan: ${this.waktu_tiba}\nPesawat: ${this.pesawat.nama_pesawat}`;
  }
}

/* ===== Pemesanan tiket ===== */
class PemesananTiket extends Entitas {
  constructor(kode_pemesanan, tanggal_pesan, tanggal_keberangkatan, kelas_kabin, daftar_kursi,
              jumlah_penumpang, total_harga, pelanggan, jadwal) {
    super();
    this.kode_pemesanan = kode_pemesanan;
    this.tanggal_pesan = tanggal_pesan;
    this.tanggal_keberangkatan = tanggal_keberangkatan;
    this.kelas_kabin = kelas_kabin;
    this.daftar_kursi = [...daftar_kursi];
    this.jumlah_penumpang = jumlah_penumpang;
    this.total_harga = total_harga;
    this.metode_pembayaran = null;
    this.status = "Dipesan";
    this.kode_pelanggan = pelanggan.kode_pelanggan;
    this.kode_jadwal = jadwal.kode_jadwal;
    // Snapshot menjaga riwayat tiket saat jadwal dihapus admin.
    this.snapshot_asal = jadwal.rute.kota_asal;
    this.snapshot_tujuan = jadwal.rute.kota_tujuan;
    this.snapshot_bandara_asal = jadwal.rute.bandara_asal;
    this.snapshot_bandara_tujuan = jadwal.rute.bandara_tujuan;
    this.snapshot_waktu_berangkat = jadwal.waktu_berangkat;
    this.snapshot_waktu_tiba = jadwal.waktu_tiba;
    this.snapshot_pesawat = jadwal.pesawat.nama_pesawat;
    this.snapshot_maskapai = jadwal.pesawat.maskapai;
  }
  get pelanggan() { return Repo.cari("pelanggan", this.kode_pelanggan); }
  get jadwal() { return this.kode_jadwal ? Repo.cari("jadwal", this.kode_jadwal) : null; }
  /** Info penerbangan: dari jadwal aktif, atau dari snapshot jika jadwal sudah dihapus. */
  get penerbangan() {
    const j = this.jadwal;
    if (j) {
      return {
        asal: j.rute.kota_asal, tujuan: j.rute.kota_tujuan,
        bandara_asal: j.rute.bandara_asal, bandara_tujuan: j.rute.bandara_tujuan,
        waktu_berangkat: j.waktu_berangkat, waktu_tiba: j.waktu_tiba,
        pesawat: j.pesawat.nama_pesawat, maskapai: j.pesawat.maskapai,
      };
    }
    return {
      asal: this.snapshot_asal, tujuan: this.snapshot_tujuan,
      bandara_asal: this.snapshot_bandara_asal, bandara_tujuan: this.snapshot_bandara_tujuan,
      waktu_berangkat: this.snapshot_waktu_berangkat, waktu_tiba: this.snapshot_waktu_tiba,
      pesawat: this.snapshot_pesawat, maskapai: this.snapshot_maskapai,
    };
  }
  pilih_kursi(nomor) { if (!this.daftar_kursi.includes(nomor)) this.daftar_kursi.push(nomor); }
  hitung_total() { return this.total_harga; }
  batalkan() { this.status = "Dibatalkan"; }
  bayar(metode) { this.metode_pembayaran = metode; this.status = "Dibayar"; }
  cetak_tiket() {
    return `${this.kode_pemesanan} | ${this.tanggal_keberangkatan} | ${this.daftar_kursi.join(", ")} | ${rupiah(this.total_harga)}`;
  }
}

/* ===== Repository (akses data berbasis objek) ===== */
const Repo = {
  kelas: { pelanggan: Pelanggan, pesawat: Pesawat, rute: Rute, jadwal: JadwalPenerbangan, pemesanan: PemesananTiket },
  semua(tabel) { return DB.semua(tabel).map((o) => this.kelas[tabel].dari(o)); },
  cari(tabel, kode) {
    const o = DB.semua(tabel).find((x) => x[PK[tabel]] === kode);
    return o ? this.kelas[tabel].dari(o) : null;
  },
  tambah(tabel, obj) { DB.tambah(tabel, obj.data()); },
  perbarui(tabel, obj) { return DB.ganti(tabel, PK[tabel], obj[PK[tabel]], obj.data()); },
  hapus(tabel, kode) { return DB.hapus(tabel, PK[tabel], kode); },
  kode(tabel, prefix) { return DB.buatKode(tabel, PK[tabel], prefix); },
};

/* ===== Kursi ===== */
function daftarKursi(pesawat, kelas) {
  const bisnis = kelas === "Bisnis";
  const kapasitas = bisnis ? pesawat.kapasitas_bisnis : pesawat.kapasitas_ekonomi;
  const pola = bisnis ? "ABCD" : "ABCDEF";
  const prefix = bisnis ? "B" : "E";
  const hasil = [];
  for (let n = 1; n <= kapasitas; n++) {
    const baris = Math.floor((n - 1) / pola.length) + 1;
    hasil.push(`${prefix}${String(baris).padStart(2, "0")}${pola[(n - 1) % pola.length]}`);
  }
  return hasil;
}

function kursiDipesan(kode_jadwal, tanggal, kelas) {
  const terpakai = new Set();
  for (const p of Repo.semua("pemesanan")) {
    if (p.kode_jadwal === kode_jadwal && p.tanggal_keberangkatan === tanggal &&
        p.kelas_kabin === kelas && p.status !== "Dibatalkan") {
      (p.daftar_kursi || []).forEach((k) => terpakai.add(k));
    }
  }
  return terpakai;
}

/* ===== Data contoh untuk demo ===== */
function muatDataContoh() {
  const tambahPesawat = (nama, maskapai, eko, bis) => {
    const p = new Pesawat(Repo.kode("pesawat", "PSW-"), nama, maskapai, eko, bis);
    Repo.tambah("pesawat", p); return p;
  };
  const tambahRute = (...arg) => {
    const r = new Rute(Repo.kode("rute", "RTE-"), ...arg);
    Repo.tambah("rute", r); return r;
  };
  const tambahJadwal = (p, r, b, t) => {
    Repo.tambah("jadwal", new JadwalPenerbangan(Repo.kode("jadwal", "JDW-"), p, r, b, t));
  };
  const a = tambahPesawat("Boeing 737-800", "Contoh Air", 120, 12);
  const b = tambahPesawat("Airbus A320", "Nusa Air", 150, 0);
  const jktDps = tambahRute("Jakarta", "Soekarno-Hatta (CGK)", "Bali", "I Gusti Ngurah Rai (DPS)", 980, 1200000, 2400000);
  const dpsJkt = tambahRute("Bali", "I Gusti Ngurah Rai (DPS)", "Jakarta", "Soekarno-Hatta (CGK)", 980, 1150000, 2300000);
  const jktSub = tambahRute("Jakarta", "Soekarno-Hatta (CGK)", "Surabaya", "Juanda (SUB)", 700, 900000, 1800000);
  const subJkt = tambahRute("Surabaya", "Juanda (SUB)", "Jakarta", "Soekarno-Hatta (CGK)", 700, 850000, 1700000);
  tambahJadwal(a, jktDps, "07:00", "09:50");
  tambahJadwal(b, jktDps, "13:30", "16:20");
  tambahJadwal(a, dpsJkt, "11:00", "12:50");
  tambahJadwal(b, jktSub, "08:15", "09:40");
  tambahJadwal(a, subJkt, "17:00", "18:25");
}
