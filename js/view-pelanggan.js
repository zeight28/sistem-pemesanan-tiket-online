"use strict";

const MENU_PELANGGAN = [
  ["beranda", "Beranda"],
  ["cari", "Cari Penerbangan"],
  ["jadwal", "Jadwal Penerbangan"],
  ["pesan", "Pemesanan Tiket"],
  ["riwayat", "Riwayat Pemesanan"],
];

const METODE_BAYAR = ["Transfer Bank", "QRIS", "Virtual Account"];

const ViewPelanggan = {
  menu: MENU_PELANGGAN,

  render(pelanggan) {
    switch (App.menu) {
      case "cari": return ViewPelanggan.cari();
      case "jadwal": return ViewPelanggan.jadwal();
      case "pesan": return ViewPelanggan.pesan();
      case "riwayat": return ViewPelanggan.riwayat(pelanggan);
      default: return ViewPelanggan.beranda(pelanggan);
    }
  },

  beranda(pelanggan) {
    const riwayat = Repo.semua("pemesanan").filter((p) => p.kode_pelanggan === pelanggan.kode_pelanggan).length;
    return h`
      <h1>Beranda Pelanggan</h1>
      <p>Selamat datang, <strong>${pelanggan.nama}</strong>!</p>
      ${alertBox("info", "Cari penerbangan berdasarkan kota/bandara asal, tujuan, dan tanggal keberangkatan.")}
      <div class="metrik">
        <div class="kartu metrik-item"><span>Jadwal Tersedia</span><strong>${Repo.semua("jadwal").length}</strong></div>
        <div class="kartu metrik-item"><span>Riwayat Pemesanan</span><strong>${riwayat}</strong></div>
      </div>`;
  },

  /* ---------- Cari ---------- */
  cari() {
    const c = App.cari;
    const hasil = c.aktif ? ViewPelanggan.hasilCari() : "";
    return h`
      <h1>Cari Penerbangan</h1>
      <p class="muted">Temukan penerbangan berdasarkan kota atau bandara dan tanggal keberangkatan.</p>
      <section class="kartu">
        <form data-form="cari" class="form" novalidate>
          <div class="baris-2">
            <label>Kota / Bandara Asal <input name="asal" placeholder="Contoh: Jakarta" value="${c.asal}"></label>
            <label>Kota / Bandara Tujuan <input name="tujuan" placeholder="Contoh: Bali" value="${c.tujuan}"></label>
          </div>
          <label>Tanggal Keberangkatan <input name="tanggal" type="date" min="${tanggalLokal()}" value="${c.tanggal || tanggalLokal()}" required></label>
          <div class="form-pesan" role="alert"></div>
          <button class="btn btn-utama btn-penuh" type="submit">Cari Penerbangan</button>
        </form>
      </section>
      ${hasil}`;
  },

  hasilCari() {
    const c = App.cari;
    const asal = c.asal.toLowerCase();
    const tujuan = c.tujuan.toLowerCase();
    const hasil = Repo.semua("jadwal").filter((j) => {
      const r = j.rute;
      const cocokAsal = !asal || r.kota_asal.toLowerCase().includes(asal) || r.bandara_asal.toLowerCase().includes(asal);
      const cocokTujuan = !tujuan || r.kota_tujuan.toLowerCase().includes(tujuan) || r.bandara_tujuan.toLowerCase().includes(tujuan);
      return cocokAsal && cocokTujuan;
    });
    if (!hasil.length) return alertBox("warn", "Penerbangan tidak ditemukan.");
    return h`
      ${alertBox("ok", `Ditemukan ${hasil.length} jadwal penerbangan untuk ${c.tanggal}.`)}
      ${hasil.map((j) => h`<article class="kartu penerbangan">
        <h3>${j.rute.kota_asal} → ${j.rute.kota_tujuan}</h3>
        <div class="rute-baris">
          <div><strong class="jam">${j.waktu_berangkat}</strong><span>${j.rute.bandara_asal}</span></div>
          <div class="tengah"><strong>${j.pesawat.maskapai}</strong><span>${j.pesawat.nama_pesawat}</span></div>
          <div class="kanan"><strong class="jam">${j.waktu_tiba}</strong><span>${j.rute.bandara_tujuan}</span></div>
        </div>
        <p class="muted kecil">Kode jadwal: ${j.kode_jadwal} | Jarak: ${new Intl.NumberFormat("id-ID").format(j.rute.jarak_km)} km</p>
        <div class="harga-baris">
          <span>Ekonomi mulai <strong>${rupiah(ambil_kelas("Ekonomi").hitung_harga(j.rute))}</strong></span>
          ${j.pesawat.kapasitas_bisnis ? h`<span>Bisnis mulai <strong>${rupiah(ambil_kelas("Bisnis").hitung_harga(j.rute))}</strong></span>` : ""}
        </div>
        <button class="btn btn-utama btn-penuh" data-aksi="pilih-penerbangan" data-kode="${j.kode_jadwal}" data-tanggal="${c.tanggal}">🎫 Pilih Penerbangan</button>
      </article>`)}`;
  },

  /* ---------- Jadwal ---------- */
  jadwal() {
    const daftar = Repo.semua("jadwal");
    return h`
      <h1>Jadwal Penerbangan</h1>
      <p class="muted">Daftar rute dan waktu penerbangan yang tersedia.</p>
      ${daftar.length ? daftar.map((j) => h`<details class="kartu">
        <summary>${j.rute.kota_asal} → ${j.rute.kota_tujuan} | ${j.waktu_berangkat}</summary>
        <dl class="detail">
          <dt>Kode Jadwal</dt><dd>${j.kode_jadwal}</dd>
          <dt>Bandara</dt><dd>${j.rute.bandara_asal} → ${j.rute.bandara_tujuan}</dd>
          <dt>Maskapai / Pesawat</dt><dd>${j.pesawat.maskapai} - ${j.pesawat.nama_pesawat}</dd>
          <dt>Waktu</dt><dd>${j.waktu_berangkat} - ${j.waktu_tiba}</dd>
          <dt>Jarak</dt><dd>${new Intl.NumberFormat("id-ID").format(j.rute.jarak_km)} km</dd>
          <dt>Harga Ekonomi</dt><dd>${rupiah(ambil_kelas("Ekonomi").hitung_harga(j.rute))}</dd>
          ${j.pesawat.kapasitas_bisnis ? h`<dt>Harga Bisnis</dt><dd>${rupiah(ambil_kelas("Bisnis").hitung_harga(j.rute))}</dd>` : ""}
        </dl>
      </details>`) : alertBox("info", "Belum ada jadwal penerbangan.")}`;
  },

  /* ---------- Pemesanan ---------- */
  pesan() {
    const daftar = Repo.semua("jadwal");
    if (!daftar.length) return h`<h1>Pemesanan Tiket</h1>${alertBox("info", "Belum ada jadwal penerbangan yang dapat dipesan.")}`;

    const b = App.booking;
    const j = daftar.find((x) => x.kode_jadwal === b.kode) || daftar[0];
    b.kode = j.kode_jadwal;
    const hariIni = tanggalLokal();
    if (!b.tanggal || b.tanggal < hariIni) b.tanggal = hariIni;
    const adaBisnis = j.pesawat.kapasitas_bisnis > 0;
    if (b.kelas === "Bisnis" && !adaBisnis) b.kelas = "Ekonomi";

    const kelas = ambil_kelas(b.kelas);
    const terpakai = kursiDipesan(j.kode_jadwal, b.tanggal, b.kelas);
    const semua = daftarKursi(j.pesawat, b.kelas);
    b.kursi = b.kursi.filter((k) => semua.includes(k) && !terpakai.has(k));
    const tersedia = semua.filter((k) => !terpakai.has(k));
    const harga = kelas.hitung_harga(j.rute);
    const total = harga * b.kursi.length;

    return h`
      <h1>Pemesanan Tiket</h1>
      <section class="kartu form">
        <label>Pilih Jadwal Penerbangan
          <select data-ubah="booking-jadwal">${daftar.map((x) => h`<option value="${x.kode_jadwal}" ${x.kode_jadwal === j.kode_jadwal ? "selected" : ""}>${x.kode_jadwal} | ${x.rute.kota_asal} → ${x.rute.kota_tujuan} | ${x.waktu_berangkat}</option>`)}</select>
        </label>
        <div class="baris-2">
          <label>Tanggal Keberangkatan <input type="date" min="${hariIni}" value="${b.tanggal}" data-ubah="booking-tanggal"></label>
          <label>Kelas Kabin
            <select data-ubah="booking-kelas">
              <option value="Ekonomi" ${b.kelas === "Ekonomi" ? "selected" : ""}>Ekonomi</option>
              ${adaBisnis ? h`<option value="Bisnis" ${b.kelas === "Bisnis" ? "selected" : ""}>Bisnis</option>` : ""}
            </select>
          </label>
        </div>
      </section>

      <section class="kartu">
        <h2>Informasi Penerbangan</h2>
        <dl class="detail">
          <dt>Rute</dt><dd>${j.rute.kota_asal} (${j.rute.bandara_asal}) → ${j.rute.kota_tujuan} (${j.rute.bandara_tujuan})</dd>
          <dt>Maskapai / Pesawat</dt><dd>${j.pesawat.maskapai} | ${j.pesawat.nama_pesawat}</dd>
          <dt>Waktu</dt><dd>${j.waktu_berangkat} - ${j.waktu_tiba}</dd>
          <dt>Kelas</dt><dd>${b.kelas} | Fasilitas: ${kelas.get_fasilitas().join(", ")}</dd>
        </dl>
      </section>

      <section class="kartu">
        <h2>Pilih Kursi</h2>
        ${tersedia.length ? ViewPelanggan.petaKursi(semua, terpakai, b.kursi, b.kelas) : alertBox("warn", "Semua kursi pada kelas ini sudah dipesan untuk tanggal tersebut.")}
      </section>

      <section class="kartu">
        <h2>Ringkasan Pemesanan</h2>
        <dl class="detail">
          <dt>Harga per tiket</dt><dd>${rupiah(harga)}</dd>
          <dt>Kursi dipilih</dt><dd>${b.kursi.length ? b.kursi.join(", ") : "-"}</dd>
          <dt>Jumlah penumpang</dt><dd>${b.kursi.length}</dd>
          <dt>Total harga</dt><dd><strong>${rupiah(total)}</strong></dd>
        </dl>
        <button class="btn btn-utama btn-penuh" data-aksi="pesan" ${b.kursi.length ? "" : "disabled"}>Pesan Tiket</button>
      </section>`;
  },

  petaKursi(semua, terpakai, dipilih, kelas) {
    const pola = kelas === "Bisnis" ? "ABCD" : "ABCDEF";
    const lorong = pola.length / 2;
    const baris = new Map();
    semua.forEach((k) => {
      const no = k.slice(1, 3);
      if (!baris.has(no)) baris.set(no, []);
      baris.get(no).push(k);
    });
    return h`
      <div class="legenda">
        <span><i class="kursi-contoh"></i>Tersedia</span>
        <span><i class="kursi-contoh dipilih"></i>Dipilih</span>
        <span><i class="kursi-contoh dipesan"></i>Terisi</span>
      </div>
      <div class="peta-kursi" role="group" aria-label="Peta kursi kelas ${kelas}">
        <div class="depan">Depan pesawat</div>
        ${[...baris.entries()].map(([no, kursi]) => h`<div class="baris-kursi">
          <span class="no-baris">${no}</span>
          ${kursi.map((k, i) => h`${i === lorong ? h`<span class="lorong"></span>` : ""}<button type="button"
            class="kursi ${dipilih.includes(k) ? "dipilih" : ""} ${terpakai.has(k) ? "dipesan" : ""}"
            data-aksi="kursi" data-kursi="${k}" ${terpakai.has(k) ? "disabled" : ""}
            aria-pressed="${String(dipilih.includes(k))}"
            aria-label="Kursi ${k}, ${terpakai.has(k) ? "terisi" : dipilih.includes(k) ? "dipilih" : "tersedia"}">${k.slice(3)}</button>`)}
        </div>`)}
      </div>`;
  },

  /* ---------- Riwayat ---------- */
  riwayat(pelanggan) {
    const daftar = Repo.semua("pemesanan").filter((p) => p.kode_pelanggan === pelanggan.kode_pelanggan).reverse();
    return h`
      <h1>Riwayat Pemesanan</h1>
      ${daftar.length ? daftar.map((p) => ViewPelanggan.kartuRiwayat(p, pelanggan)) : alertBox("info", "Kamu belum memiliki riwayat pemesanan.")}`;
  },

  kartuRiwayat(p, pelanggan) {
    const f = p.penerbangan;
    return h`<article class="kartu pemesanan">
      <header><strong>${p.kode_pemesanan}</strong> <span class="muted">${p.tanggal_keberangkatan}</span> ${badgeStatus(p.status)}</header>
      <dl class="detail">
        <dt>Tanggal pemesanan</dt><dd>${p.tanggal_pesan}</dd>
        <dt>Penerbangan</dt><dd>${f.asal} (${f.bandara_asal}) → ${f.tujuan} (${f.bandara_tujuan})</dd>
        <dt>Waktu / Maskapai</dt><dd>${f.waktu_berangkat} - ${f.waktu_tiba} | ${f.maskapai}</dd>
        <dt>Kelas / Kursi</dt><dd>${p.kelas_kabin} | ${p.daftar_kursi.join(", ")}</dd>
        <dt>Jumlah tiket / Total</dt><dd>${p.jumlah_penumpang} | ${rupiah(p.total_harga)}</dd>
      </dl>
      ${p.status === "Dibatalkan" ? alertBox("error", "Pemesanan ini telah dibatalkan. Kursi kembali tersedia untuk penerbangan dan tanggal tersebut.") : h`
        ${p.status === "Dipesan" ? h`
          <div class="bayar">
            <label>Metode Pembayaran
              <select id="metode_${p.kode_pemesanan}">${METODE_BAYAR.map((m) => h`<option>${m}</option>`)}</select>
            </label>
            <button class="btn btn-utama" data-aksi="bayar" data-kode="${p.kode_pemesanan}">Bayar Sekarang</button>
          </div>` : h`
          ${alertBox("ok", `Pembayaran LUNAS melalui ${p.metode_pembayaran}.`)}
          ${ViewPelanggan.eTiket(p, f, pelanggan)}`}
        <button class="btn btn-bahaya-garis btn-penuh" data-aksi="batal" data-kode="${p.kode_pemesanan}">Batalkan Pemesanan</button>`}
    </article>`;
  },

  eTiket(p, f, pelanggan) {
    return h`<div class="tiket" aria-label="E-Tiket Pesawat">
      <div class="tiket-kepala"><strong>✈️ ${f.maskapai}</strong><span>BOARDING PASS / E-TICKET</span></div>
      <div class="tiket-rute">
        <div><h3>${f.asal.toUpperCase()}</h3><strong>${f.waktu_berangkat}</strong><span>${f.bandara_asal}</span></div>
        <div class="panah" aria-hidden="true">✈</div>
        <div class="kanan"><h3>${f.tujuan.toUpperCase()}</h3><strong>${f.waktu_tiba}</strong><span>${f.bandara_tujuan}</span></div>
      </div>
      <div class="tiket-grid">
        <div><small>PENUMPANG</small>${pelanggan.nama}</div>
        <div><small>TANGGAL</small>${p.tanggal_keberangkatan}</div>
        <div><small>KELAS</small>${p.kelas_kabin}</div>
        <div><small>KODE BOOKING</small>${p.kode_pemesanan}</div>
        <div><small>KURSI</small>${p.daftar_kursi.join(", ")}</div>
        <div><small>PESAWAT</small>${f.pesawat}</div>
      </div>
      <div class="tiket-kaki"><strong>Total pembayaran: ${rupiah(p.total_harga)}</strong><span class="badge hijau">STATUS: LUNAS</span></div>
    </div>`;
  },
};

/* ===== Aksi ===== */
Aksi["pilih-penerbangan"] = (el) => {
  App.booking = { kode: el.dataset.kode, tanggal: el.dataset.tanggal, kelas: "Ekonomi", kursi: [] };
  App.menu = "pesan";
  render();
  window.scrollTo(0, 0);
};

Aksi["kursi"] = (el) => {
  const k = el.dataset.kursi;
  const i = App.booking.kursi.indexOf(k);
  if (i >= 0) App.booking.kursi.splice(i, 1); else App.booking.kursi.push(k);
  render({ pertahankanScroll: true });
};

Aksi["pesan"] = () => {
  const b = App.booking;
  const sesi = Sesi.baca();
  const pelanggan = sesi && Repo.cari("pelanggan", sesi.kode_pelanggan);
  const jadwal = Repo.cari("jadwal", b.kode);
  try {
    if (!pelanggan) throw new PelangganTidakTerdaftarError("Data pelanggan tidak ditemukan. Silakan login kembali.");
    if (!jadwal) throw new Error("Jadwal tidak ditemukan.");
    if (!b.kursi.length) throw new Error("Pilih minimal satu kursi.");
    const terpakai = kursiDipesan(b.kode, b.tanggal, b.kelas);
    if (b.kursi.some((k) => terpakai.has(k))) {
      throw new KursiPenuhError("Ada kursi yang baru saja dipesan pengguna lain. Silakan pilih ulang.");
    }
    const harga = ambil_kelas(b.kelas).hitung_harga(jadwal.rute);
    const kode = Repo.kode("pemesanan", "PSN-");
    Repo.tambah("pemesanan", new PemesananTiket(kode, waktuSekarang(), b.tanggal, b.kelas, b.kursi,
      b.kursi.length, harga * b.kursi.length, pelanggan, jadwal));
    toast(`Pemesanan berhasil. Kode pemesanan: ${kode}`);
    App.booking.kursi = [];
    App.menu = "riwayat";
    render();
    window.scrollTo(0, 0);
  } catch (e) {
    toast(e.message, "error");
    if (e instanceof KursiPenuhError) { b.kursi = []; render({ pertahankanScroll: true }); }
  }
};

Aksi["bayar"] = (el) => {
  const p = Repo.cari("pemesanan", el.dataset.kode);
  const metode = document.getElementById(`metode_${el.dataset.kode}`).value;
  if (p && p.status === "Dipesan") {
    p.bayar(metode); Repo.perbarui("pemesanan", p);
    toast("Pembayaran berhasil!");
  }
  render({ pertahankanScroll: true });
};

Aksi["batal"] = (el) => {
  const p = Repo.cari("pemesanan", el.dataset.kode);
  if (!(p && ["Dipesan", "Dibayar"].includes(p.status))) return toast("Pemesanan ini sudah dibatalkan.", "error");
  if (!confirm("Batalkan pemesanan ini?")) return;
  p.batalkan(); Repo.perbarui("pemesanan", p);
  toast("Pemesanan berhasil dibatalkan. Kursi kembali tersedia.");
  render({ pertahankanScroll: true });
};

Form["cari"] = (form) => {
  const tanggal = form.tanggal.value;
  if (!tanggal || tanggal < tanggalLokal()) return pesanForm(form, "error", "Pilih tanggal keberangkatan mulai hari ini.");
  App.cari = { asal: form.asal.value.trim(), tujuan: form.tujuan.value.trim(), tanggal, aktif: true };
  render({ pertahankanScroll: true });
};

/* Perubahan isian pada halaman pemesanan */
Ubah["booking-jadwal"] = (el) => { App.booking = { ...App.booking, kode: el.value, kelas: "Ekonomi", kursi: [] }; render({ pertahankanScroll: true }); };
Ubah["booking-tanggal"] = (el) => { App.booking.tanggal = el.value; App.booking.kursi = []; render({ pertahankanScroll: true }); };
Ubah["booking-kelas"] = (el) => { App.booking.kelas = el.value; App.booking.kursi = []; render({ pertahankanScroll: true }); };
