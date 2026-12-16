"use strict";

const MENU_ADMIN = [
  ["beranda", "Beranda Admin"],
  ["pesawat", "Data Pesawat"],
  ["rute", "Data Rute"],
  ["jadwal", "Kelola Jadwal"],
  ["pelanggan", "Data Pelanggan"],
  ["pemesanan", "Pemesanan"],
];

const ViewAdmin = {
  menu: MENU_ADMIN,

  render() {
    switch (App.menu) {
      case "pesawat": return ViewAdmin.pesawat();
      case "rute": return ViewAdmin.rute();
      case "jadwal": return ViewAdmin.jadwal();
      case "pelanggan": return ViewAdmin.pelanggan();
      case "pemesanan": return ViewAdmin.pemesanan();
      default: return ViewAdmin.beranda();
    }
  },

  beranda() {
    const n = (t) => Repo.semua(t).length;
    const kosong = !n("pesawat") && !n("rute") && !n("jadwal");
    return h`
      <h1>Dashboard Admin</h1>
      <p class="muted">Selamat datang di halaman pengelolaan penerbangan.</p>
      <h2>Ringkasan Data</h2>
      <div class="metrik">
        <div class="kartu metrik-item"><span>Total Pesawat</span><strong>${n("pesawat")}</strong></div>
        <div class="kartu metrik-item"><span>Total Rute</span><strong>${n("rute")}</strong></div>
        <div class="kartu metrik-item"><span>Total Jadwal</span><strong>${n("jadwal")}</strong></div>
        <div class="kartu metrik-item"><span>Total Pemesanan</span><strong>${n("pemesanan")}</strong></div>
      </div>
      ${alertBox("info", "Gunakan menu di sebelah kiri untuk mengelola data pesawat, rute, jadwal, pelanggan, dan pemesanan.")}
      ${kosong ? h`<div class="kartu"><p>Data masih kosong. Muat contoh pesawat, rute, dan jadwal untuk mencoba aplikasi.</p>
        <button class="btn" data-aksi="contoh-data">Muat data contoh</button></div>` : ""}`;
  },

  /* ---------- Pesawat ---------- */
  pesawat() {
    const daftar = Repo.semua("pesawat");
    return h`
      <h1>Manajemen Data Pesawat</h1>
      <p class="muted">Kelola armada pesawat yang digunakan dalam penerbangan.</p>
      <section class="kartu">
        <h2>Tambah Pesawat</h2>
        <form data-form="tambah-pesawat" class="form" novalidate>
          <label>Nama / Tipe Pesawat <input name="nama" placeholder="Contoh: Boeing 737-800" required></label>
          <label>Maskapai <input name="maskapai" placeholder="Contoh: Garuda Indonesia" required></label>
          <div class="baris-2">
            <label>Kapasitas Kursi Ekonomi <input name="ekonomi" type="number" min="1" step="1" value="120" required></label>
            <label>Kapasitas Kursi Bisnis <input name="bisnis" type="number" min="0" step="1" value="12" required></label>
          </div>
          <div class="form-pesan" role="alert"></div>
          <button class="btn btn-utama" type="submit">Simpan Pesawat</button>
        </form>
      </section>
      <h2>Daftar Pesawat</h2>
      ${daftar.length ? h`<div class="tabel-wrap"><table>
        <thead><tr><th>Kode</th><th>Maskapai</th><th>Pesawat</th><th class="angka">Ekonomi</th><th class="angka">Bisnis</th><th class="angka">Total</th><th></th></tr></thead>
        <tbody>${daftar.map((p) => h`<tr>
          <td>${p.kode_pesawat}</td><td>${p.maskapai}</td><td>${p.nama_pesawat}</td>
          <td class="angka">${p.kapasitas_ekonomi}</td><td class="angka">${p.kapasitas_bisnis}</td><td class="angka">${p.kapasitas_total}</td>
          <td class="aksi"><button class="btn btn-bahaya btn-kecil" data-aksi="hapus-pesawat" data-kode="${p.kode_pesawat}">Hapus</button></td>
        </tr>`)}</tbody></table></div>` : alertBox("info", "Belum ada data pesawat.")}`;
  },

  /* ---------- Rute ---------- */
  rute() {
    const daftar = Repo.semua("rute");
    return h`
      <h1>Manajemen Data Rute</h1>
      <p class="muted">Kelola kota, bandara, jarak, serta harga tiket kelas Ekonomi dan Bisnis untuk setiap rute.</p>
      <section class="kartu">
        <h2>Tambah Rute</h2>
        <form data-form="tambah-rute" class="form" novalidate>
          <div class="baris-2">
            <label>Kota Asal <input name="asal" required></label>
            <label>Kota Tujuan <input name="tujuan" required></label>
            <label>Bandara Asal <input name="bandara_asal" placeholder="Nama bandara dan kode IATA" required></label>
            <label>Bandara Tujuan <input name="bandara_tujuan" placeholder="Nama bandara dan kode IATA" required></label>
          </div>
          <label>Jarak Penerbangan (KM) <input name="jarak" type="number" min="1" step="10" value="500" required></label>
          <div class="baris-2">
            <label>Harga Ekonomi (Rp) <input name="harga_ekonomi" type="number" min="1" step="10000" value="750000" required></label>
            <label>Harga Bisnis (Rp) <input name="harga_bisnis" type="number" min="1" step="10000" value="1500000" required></label>
          </div>
          <div class="form-pesan" role="alert"></div>
          <button class="btn btn-utama" type="submit">Simpan Rute</button>
        </form>
      </section>
      <h2>Daftar Rute</h2>
      ${daftar.length ? h`<div class="tabel-wrap"><table>
        <thead><tr><th>Kode</th><th>Asal</th><th>Tujuan</th><th class="angka">Jarak</th><th class="angka">Ekonomi</th><th class="angka">Bisnis</th><th></th></tr></thead>
        <tbody>${daftar.map((r) => h`<tr>
          <td>${r.kode_rute}</td>
          <td>${r.kota_asal}<br><small class="muted">${r.bandara_asal}</small></td>
          <td>${r.kota_tujuan}<br><small class="muted">${r.bandara_tujuan}</small></td>
          <td class="angka">${r.jarak_km} km</td><td class="angka">${rupiah(r.harga_ekonomi)}</td><td class="angka">${rupiah(r.harga_bisnis)}</td>
          <td class="aksi"><button class="btn btn-bahaya btn-kecil" data-aksi="hapus-rute" data-kode="${r.kode_rute}">Hapus</button></td>
        </tr>`)}</tbody></table></div>` : alertBox("info", "Belum ada data rute.")}`;
  },

  /* ---------- Jadwal ---------- */
  jadwal() {
    const pesawat = Repo.semua("pesawat");
    const rute = Repo.semua("rute");
    const daftar = Repo.semua("jadwal");
    return h`
      <h1>Manajemen Jadwal Penerbangan</h1>
      <p class="muted">Jadwal berisi pesawat, rute, dan waktu tetap. Tanggal keberangkatan dipilih pelanggan saat mencari tiket.</p>
      <section class="kartu">
        <h2>Tambah Jadwal</h2>
        ${!pesawat.length || !rute.length ? alertBox("warn", "Tambahkan data pesawat dan rute terlebih dahulu.") : h`
        <form data-form="tambah-jadwal" class="form" novalidate>
          <label>Pilih Pesawat
            <select name="pesawat">${pesawat.map((p) => h`<option value="${p.kode_pesawat}">${p.kode_pesawat} | ${p.maskapai} ${p.nama_pesawat}</option>`)}</select>
          </label>
          <label>Pilih Rute
            <select name="rute">${rute.map((r) => h`<option value="${r.kode_rute}">${r.kode_rute} | ${r.kota_asal} → ${r.kota_tujuan}</option>`)}</select>
          </label>
          <div class="baris-2">
            <label>Waktu Keberangkatan <input name="berangkat" type="time" value="08:00" required></label>
            <label>Waktu Kedatangan <input name="tiba" type="time" value="10:00" required></label>
          </div>
          <div class="form-pesan" role="alert"></div>
          <button class="btn btn-utama" type="submit">Simpan Jadwal</button>
        </form>`}
      </section>
      <h2>Daftar Jadwal Penerbangan</h2>
      ${daftar.length ? h`<div class="tabel-wrap"><table>
        <thead><tr><th>Kode</th><th>Rute</th><th>Pesawat</th><th>Waktu</th><th></th></tr></thead>
        <tbody>${daftar.map((j) => h`<tr>
          <td>${j.kode_jadwal}</td>
          <td>${j.rute.kota_asal} → ${j.rute.kota_tujuan}<br><small class="muted">${j.rute.bandara_asal} → ${j.rute.bandara_tujuan}</small></td>
          <td>${j.pesawat.maskapai}<br><small class="muted">${j.pesawat.nama_pesawat}</small></td>
          <td>${j.waktu_berangkat} – ${j.waktu_tiba}</td>
          <td class="aksi"><button class="btn btn-bahaya btn-kecil" data-aksi="hapus-jadwal" data-kode="${j.kode_jadwal}">Hapus</button></td>
        </tr>`)}</tbody></table></div>` : alertBox("info", "Belum ada jadwal penerbangan.")}`;
  },

  /* ---------- Pelanggan ---------- */
  pelanggan() {
    const daftar = Repo.semua("pelanggan");
    return h`
      <h1>Data Pelanggan</h1>
      ${daftar.length ? h`<div class="tabel-wrap"><table>
        <thead><tr><th>Kode</th><th>Nama</th><th>Email</th><th>No. HP</th></tr></thead>
        <tbody>${daftar.map((p) => h`<tr><td>${p.kode_pelanggan}</td><td>${p.nama}</td><td>${p.email}</td><td>${p.no_hp}</td></tr>`)}</tbody>
      </table></div>` : alertBox("info", "Belum ada data pelanggan.")}`;
  },

  /* ---------- Pemesanan ---------- */
  pemesanan() {
    const daftar = Repo.semua("pemesanan").reverse();
    return h`
      <h1>Data Pemesanan Tiket</h1>
      <p class="muted">Daftar seluruh transaksi pemesanan pelanggan.</p>
      ${daftar.length ? daftar.map((p) => {
        const f = p.penerbangan;
        const pel = p.pelanggan;
        return h`<article class="kartu pemesanan">
          <header><strong>${p.kode_pemesanan}</strong> ${badgeStatus(p.status)}</header>
          <dl class="detail">
            <dt>Pelanggan</dt><dd>${pel ? `${pel.nama} (${pel.email})` : "-"}</dd>
            <dt>Penerbangan</dt><dd>${f.asal} → ${f.tujuan}</dd>
            <dt>Tanggal / Waktu</dt><dd>${p.tanggal_keberangkatan} | ${f.waktu_berangkat}</dd>
            <dt>Kelas / Kursi</dt><dd>${p.kelas_kabin} | ${p.daftar_kursi.join(", ")}</dd>
            <dt>Total / Pembayaran</dt><dd>${rupiah(p.total_harga)} | ${p.metode_pembayaran || "-"}</dd>
          </dl>
        </article>`;
      }) : alertBox("info", "Belum ada pemesanan tiket.")}`;
  },
};

function badgeStatus(status) {
  const kelas = { Dipesan: "kuning", Dibayar: "hijau", Dibatalkan: "merah" }[status] || "";
  return h`<span class="badge ${kelas}">${status}</span>`;
}

/* ===== Aksi ===== */
Aksi["contoh-data"] = () => { muatDataContoh(); toast("Data contoh berhasil dimuat."); render(); };

Aksi["hapus-pesawat"] = (el) => {
  const kode = el.dataset.kode;
  if (Repo.semua("jadwal").some((j) => j.kode_pesawat === kode)) {
    return toast("Pesawat tidak dapat dihapus karena masih digunakan dalam jadwal.", "error");
  }
  if (!confirm(`Hapus pesawat ${kode}?`)) return;
  Repo.hapus("pesawat", kode); toast("Pesawat berhasil dihapus."); render();
};

Aksi["hapus-rute"] = (el) => {
  const kode = el.dataset.kode;
  if (Repo.semua("jadwal").some((j) => j.kode_rute === kode)) {
    return toast("Rute tidak dapat dihapus karena masih digunakan dalam jadwal.", "error");
  }
  if (!confirm(`Hapus rute ${kode}?`)) return;
  Repo.hapus("rute", kode); toast("Rute berhasil dihapus."); render();
};

Aksi["hapus-jadwal"] = (el) => {
  const kode = el.dataset.kode;
  const aktif = Repo.semua("pemesanan").filter((p) => p.kode_jadwal === kode);
  if (aktif.some((p) => p.status !== "Dibatalkan")) {
    return toast("Jadwal tidak dapat dihapus karena masih memiliki pemesanan aktif. Batalkan seluruh pemesanan terkait terlebih dahulu.", "error");
  }
  if (!confirm(`Hapus jadwal ${kode}?`)) return;
  // Riwayat pesanan yang dibatalkan tetap tersimpan melalui snapshot penerbangan.
  aktif.forEach((p) => { p.kode_jadwal = null; Repo.perbarui("pemesanan", p); });
  Repo.hapus("jadwal", kode);
  toast("Jadwal berhasil dihapus. Riwayat pemesanan yang dibatalkan tetap tersimpan."); render();
};

Form["tambah-pesawat"] = (form) => {
  const nama = form.nama.value.trim();
  const maskapai = form.maskapai.value.trim();
  const ekonomi = Number(form.ekonomi.value);
  const bisnis = Number(form.bisnis.value);
  if (!nama || !maskapai) return pesanForm(form, "error", "Nama pesawat dan maskapai harus diisi.");
  if (!Number.isInteger(ekonomi) || ekonomi < 1) return pesanForm(form, "error", "Kapasitas Ekonomi minimal 1 kursi.");
  if (!Number.isInteger(bisnis) || bisnis < 0) return pesanForm(form, "error", "Kapasitas Bisnis tidak boleh negatif.");
  const kode = Repo.kode("pesawat", "PSW-");
  Repo.tambah("pesawat", new Pesawat(kode, nama, maskapai, ekonomi, bisnis));
  toast(`Pesawat berhasil ditambahkan dengan kode ${kode}.`); render();
};

Form["tambah-rute"] = (form) => {
  const v = (n) => form[n].value.trim();
  const rute = new Rute("TEMP", v("asal"), v("bandara_asal"), v("tujuan"), v("bandara_tujuan"),
    Number(form.jarak.value), Number(form.harga_ekonomi.value), Number(form.harga_bisnis.value));
  if (!v("bandara_asal") || !v("bandara_tujuan") || !rute.validasi_rute()) {
    return pesanForm(form, "error", "Lengkapi data rute. Kota asal dan tujuan tidak boleh sama, serta jarak dan harga harus lebih dari 0.");
  }
  rute.kode_rute = Repo.kode("rute", "RTE-");
  Repo.tambah("rute", rute);
  toast(`Rute berhasil ditambahkan dengan kode ${rute.kode_rute}.`); render();
};

Form["tambah-jadwal"] = (form) => {
  const pesawat = Repo.cari("pesawat", form.pesawat.value);
  const rute = Repo.cari("rute", form.rute.value);
  const berangkat = form.berangkat.value;
  const tiba = form.tiba.value;
  if (!pesawat || !rute) return pesanForm(form, "error", "Pesawat atau rute tidak ditemukan.");
  if (!berangkat || !tiba) return pesanForm(form, "error", "Waktu keberangkatan dan kedatangan harus diisi.");
  const jadwal = new JadwalPenerbangan(Repo.kode("jadwal", "JDW-"), pesawat, rute, berangkat, tiba);
  if (!jadwal.validasi_jadwal()) {
    return pesanForm(form, "error", "Waktu kedatangan harus setelah waktu keberangkatan. Untuk penerbangan lintas tengah malam, sesuaikan jadwal.");
  }
  Repo.tambah("jadwal", jadwal);
  toast(`Jadwal berhasil ditambahkan dengan kode ${jadwal.kode_jadwal}.`); render();
};
