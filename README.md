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
| `/tugas` | Daftar Tugas | Tambah, centang, saring (Semua/Aktif/Selesai), hapus yang selesai. Daftar memakai `v-for` |
| `/detail/:id` | Detail Tugas | Dynamic route. Tandai selesai, ubah judul/catatan, hapus |
| `/kontak` | Kontak | Form nama, email, pesan dengan validasi |
| `/masuk` | Masuk | Login, "Ingat saya", lihat/sembunyikan kata sandi |
| `/daftar` | Daftar Akun | Registrasi dengan validasi kata sandi |

Halaman `/tugas` bisa dibuka tanpa login, tetapi form tambah tugas diganti ajakan untuk masuk. Halaman `/detail/:id` dilindungi *navigation guard* (`router.beforeEach`): jika belum masuk, pengguna diarahkan ke `/masuk` lalu dikembalikan setelah login.

## Struktur folder

```
src/
├─ assets/        logo
├─ components/    13 komponen (AppNavbar, AppFooter, BrandLogo, AppIcon, FeatureCard,
│                 TaskForm, TaskFilter, TaskItem, ConfirmModal, PasswordInput,
│                 ContactPoint, ToastNotice, EmptyState, AuthCard)
├─ composables/   useAuth, useTasks, useToast (state bersama + localStorage)
├─ data/          isi kartu fitur
├─ pages/         8 halaman
├─ router/        konfigurasi Vue Router
├─ styles/        main.css (Tailwind + kelas komponen)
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
| Navbar berfungsi | `AppNavbar` dengan `RouterLink`, penanda halaman aktif, menu hamburger di mobile |
| Responsif | Breakpoint `sm`, `md`, `lg` (lihat `docs/m2-menu.png`, `docs/m4-tasks.png`) |
| Min. 2 fitur interaktif | Form tambah tugas, filter, modal konfirmasi, form kontak + modal, login/daftar, toast, edit tugas |
| Min. 3 gambar/ikon | Logo SVG + 20 ikon inline SVG (`AppIcon`) |
| Layout flex/grid | Seluruh layout memakai `flex` dan `grid`, tanpa `<table>` |

## Penyimpanan data

Semua data disimpan di `localStorage` browser:

- `tugasku_users`: daftar akun
- `tugasku_session`: akun yang sedang masuk (di `sessionStorage` jika "Ingat saya" tidak dicentang)
- `tugasku_tasks_<email>`: tugas milik tiap akun
- `tugasku_messages`: pesan dari halaman Kontak

> Ini hanya untuk demo tugas kuliah. Kata sandi disimpan apa adanya di browser, jadi jangan memakai kata sandi asli.

## Tangkapan layar

Lihat folder `docs/`.
