"use strict";

const ViewAuth = {
  render() {
    const login = App.tabAuth === "login";
    return h`
      <main class="auth">
        <section class="auth-kartu">
          <div class="auth-ikon" aria-hidden="true">✈️</div>
          <h1>Sistem Pemesanan Tiket Pesawat</h1>
          <p class="muted">Temukan penerbangan dan pesan tiket dengan mudah.</p>
          <div class="tabs" role="tablist">
            <button type="button" role="tab" aria-selected="${String(login)}" data-aksi="auth-tab" data-tab="login">Login</button>
            <button type="button" role="tab" aria-selected="${String(!login)}" data-aksi="auth-tab" data-tab="registrasi">Registrasi</button>
          </div>
          ${login ? ViewAuth.formLogin() : ViewAuth.formRegistrasi()}
        </section>
      </main>`;
  },

  formLogin() {
    return h`
      <form data-form="login" class="form" novalidate>
        <h2>Login</h2>
        <label>Nama / Email
          <input name="identitas" type="text" autocomplete="username" required autofocus>
        </label>
        <label>Password
          <input name="password" type="password" autocomplete="current-password" required>
        </label>
        <div class="form-pesan" role="alert"></div>
        <button class="btn btn-utama btn-penuh" type="submit">Masuk</button>
      </form>`;
  },

  formRegistrasi() {
    return h`
      <form data-form="registrasi" class="form" novalidate>
        <h2>Registrasi Pelanggan</h2>
        <label>Nama Lengkap <input name="nama" type="text" autocomplete="name" required></label>
        <label>Email <input name="email" type="email" autocomplete="email" required></label>
        <label>Nomor HP <input name="no_hp" type="tel" inputmode="numeric" autocomplete="tel" placeholder="Contoh: 081234567890" required></label>
        <label>Password <input name="password" type="password" autocomplete="new-password" required></label>
        <label>Konfirmasi Password <input name="konfirmasi" type="password" autocomplete="new-password" required></label>
        <div class="form-pesan" role="alert"></div>
        <button class="btn btn-utama btn-penuh" type="submit">Daftar</button>
      </form>`;
  },
};

Aksi["auth-tab"] = (el) => { App.tabAuth = el.dataset.tab; render(); };

Form["login"] = async (form) => {
  const tombol = form.querySelector("button[type=submit]");
  tombol.disabled = true;
  try {
    const ok = await login(form.identitas.value, form.password.value);
    if (ok) { App.menu = "beranda"; render(); return; }
    pesanForm(form, "error", "Nama/email atau password salah.");
    form.password.value = "";
  } catch (e) {
    pesanForm(form, "error", e.message);
  } finally {
    tombol.disabled = false;
  }
};

Form["registrasi"] = async (form) => {
  if (form.password.value !== form.konfirmasi.value) {
    return pesanForm(form, "error", "Konfirmasi password tidak sama.");
  }
  const tombol = form.querySelector("button[type=submit]");
  tombol.disabled = true;
  try {
    const hasil = await registrasi(form.nama.value, form.email.value, form.no_hp.value, form.password.value);
    if (hasil.ok) {
      App.tabAuth = "login"; render();
      toast(hasil.pesan);
    } else {
      pesanForm(form, "error", hasil.pesan);
    }
  } catch (e) {
    pesanForm(form, "error", e.message);
  } finally {
    tombol.disabled = false;
  }
};
