import { ref, watch } from 'vue'

// Tema gelap/terang. Pilihan pengguna disimpan di localStorage agar tetap sama saat halaman dibuka lagi.
const THEME_KEY = 'tugasku_theme'

function initialTheme() {
  const saved = localStorage.getItem(THEME_KEY)
  if (saved === 'dark' || saved === 'light') return saved
  // Belum pernah memilih: ikuti setelan sistem operasi.
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const theme = ref(initialTheme())

// T1-04: selama pengguna belum memilih sendiri, tema ikut berubah saat setelan sistem berganti
// (misalnya HP otomatis masuk mode gelap di malam hari).
const media = window.matchMedia('(prefers-color-scheme: dark)')
media.addEventListener?.('change', (event) => {
  if (!localStorage.getItem(THEME_KEY)) theme.value = event.matches ? 'dark' : 'light'
})

// Tailwind v4 mengaktifkan kelas dark: saat <html> punya class "dark" (lihat @custom-variant di main.css).
watch(theme, (value) => document.documentElement.classList.toggle('dark', value === 'dark'), { immediate: true })

export function useTheme() {
  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    localStorage.setItem(THEME_KEY, theme.value)
  }
  return { theme, toggleTheme }
}
