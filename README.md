# TugasKu

Website pengelola tugas harian untuk Proyek Desain Web. Dibangun dengan **Vue 3 (Composition API)**, **Tailwind CSS v4**, dan **Vue Router 4**.

## Cara menjalankan

Butuh Node.js 20.19+ atau 22.12+.

```bash
npm install
npm run dev      # buka alamat yang muncul, biasanya http://localhost:5173
npm run build    # build produksi ke folder dist/
```

Daftar akun dulu di halaman **Daftar**. Akun baru otomatis berisi 5 contoh tugas.

## Halaman (routes)

| Path | Halaman | Keterangan |
| --- | --- | --- |
| `/` | Beranda | Hero, kartu "Satu langkah hari ini", 3 fitur |
| `/tentang` | Tentang | Visi dan 3 langkah TugasKu |
| `/tugas` | Daftar Tugas | Tambah (dengan tenggat opsional), centang, saring (Semua/Belum selesai/Selesai), hapus yang selesai dengan opsi Urungkan. Tugas diurutkan dari tenggat terdekat |
| `/detail/:id` | Detail Tugas | Dynamic route. Tandai selesai, ubah judul/catatan/tenggat, hapus (bisa diurungkan) |
| `/kontak` | Kontak | Form nama, email, pesan dengan validasi |
| `/masuk` | Masuk | Login, "Ingat saya", lihat/sembunyikan kata sandi |
| `/daftar` | Daftar Akun | Registrasi dengan validasi kata sandi |

Halaman `/tugas` bisa dibuka tanpa login, tetapi form tambah tugas diganti ajakan untuk masuk. Halaman `/detail/:id` dilindungi *navigation guard* (`router.beforeEach`): jika belum masuk, pengguna diarahkan ke `/masuk` lalu dikembalikan setelah login.

## Tema gelap/terang

Tombol matahari/bulan di navbar mengganti tema. Caranya:

1. `src/styles/main.css` mendefinisikan varian `@custom-variant dark (&:where(.dark, .dark *));`, sehingga kelas `dark:` aktif saat elemen `<html>` punya class `dark`.
2. `useTheme` menambah/menghapus class `dark` di `<html>` dan menyimpan pilihan ke `localStorage`.
3. Skrip kecil di `index.html` memasang class `dark` sebelum halaman tampil, agar tidak berkedip putih saat dimuat ulang.

## Kenapa tidak ada `tailwind.config.js`?

Proyek ini memakai **Tailwind CSS v4**. Di v4, konfigurasi pindah ke file CSS (*CSS-first configuration*):

| Tailwind v3 (`tailwind.config.js`) | Tailwind v4 (di `main.css`) |
| --- | --- |
| `content: ['./src/**/*.vue']` | Tidak perlu, file sumber dideteksi otomatis |
| `theme.extend.fontFamily` | `@theme { --font-sans: ... }` |
| `darkMode: 'class'` | `@custom-variant dark (...)` |
| `@tailwind base; @tailwind components; ...` | `@import "tailwindcss";` |
| Plugin PostCSS | Plugin Vite `@tailwindcss/vite` di `vite.config.js` |

## Struktur folder

```
src/
├─ assets/        logo + illustrations/ (2 gambar ilustrasi SVG)
├─ components/    14 komponen (AppNavbar, AppFooter, BrandLogo, AppIcon, FeatureCard,
│                 TaskForm, TaskFilter, TaskItem, ConfirmModal, PasswordInput,
│                 ContactPoint, ToastNotice, EmptyState, AuthCard)
├─ composables/   useAuth, useTasks, useToast, useTheme (state bersama + localStorage)
├─ data/          isi kartu fitur
├─ pages/         8 halaman
├─ router/        konfigurasi Vue Router
├─ styles/        main.css (Tailwind, varian dark, kelas komponen)
├─ utils.js       helper localStorage dan format tanggal
└─ App.vue
```

## Pemenuhan syarat minimum

| Syarat | Implementasi |
| --- | --- |
| Vue 3 Composition API | Semua komponen memakai `<script setup>` |
| Tailwind CSS | Tailwind v4 lewat `@tailwindcss/vite` |
| Vue Router, min. 5 halaman | 7 halaman + halaman 404, termasuk `/detail/:id` |
| Min. 8 komponen | 14 komponen di `src/components` |
| Navbar berfungsi | `AppNavbar` dengan `RouterLink`, penanda halaman aktif, menu hamburger di mobile, tombol tema gelap/terang |
| Responsif | Breakpoint `sm`, `md`, `lg` (lihat `docs/m2-menu.png`, `docs/m4-tasks.png`) |
| Min. 2 fitur interaktif | Form tambah tugas, filter, modal konfirmasi, form kontak + modal, login/daftar, toast, edit tugas, tema gelap/terang |
| Min. 3 gambar/ikon | Logo SVG, 2 gambar ilustrasi (`<img>` di Beranda dan Tentang), 24 ikon inline SVG (`AppIcon`) |
| Layout flex/grid | Seluruh layout memakai `flex` dan `grid`, tanpa `<table>` |

## Penyimpanan data

Semua data disimpan di `localStorage` browser:

- `tugasku_users`: daftar akun
- `tugasku_session`: akun yang sedang masuk (di `sessionStorage` jika "Ingat saya" tidak dicentang)
- `tugasku_tasks_<email>`: tugas milik tiap akun
- `tugasku_messages`: pesan dari halaman Kontak
- `tugasku_theme`: pilihan tema (`light` / `dark`). Jika belum pernah dipilih, mengikuti setelan sistem operasi

> Ini hanya untuk demo tugas kuliah. Kata sandi disimpan apa adanya di browser, jadi jangan memakai kata sandi asli.

## Tangkapan layar

Lihat folder `docs/`.
