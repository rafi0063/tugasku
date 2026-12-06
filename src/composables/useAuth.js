import { ref, computed } from 'vue'
import { readJSON, writeJSON } from '@/utils'

const USERS_KEY = 'tugasku_users'
const SESSION_KEY = 'tugasku_session'

// Sesi disimpan di localStorage jika "Ingat saya" dicentang, selain itu di sessionStorage.
function loadSession() {
  return readJSON(SESSION_KEY, null) ?? readJSON(SESSION_KEY, null, sessionStorage)
}

const currentUser = ref(loadSession())

function setSession(user, remember) {
  localStorage.removeItem(SESSION_KEY)
  sessionStorage.removeItem(SESSION_KEY)
  writeJSON(SESSION_KEY, user, remember ? localStorage : sessionStorage)
  currentUser.value = user
}

export function useAuth() {
  const isLoggedIn = computed(() => currentUser.value !== null)
  const firstName = computed(() => currentUser.value?.name.split(' ')[0] ?? '')

  function register({ name, email, password }) {
    const users = readJSON(USERS_KEY, [])
    const normalized = email.trim().toLowerCase()
    if (users.some((u) => u.email === normalized)) {
      throw new Error('Email ini sudah terdaftar. Silakan masuk.')
    }
    const user = { name: name.trim(), email: normalized }
    // Catatan: ini hanya demo. Aplikasi sungguhan menyimpan akun di server, bukan di browser.
    users.push({ ...user, password, createdAt: new Date().toISOString() })
    writeJSON(USERS_KEY, users)
    setSession(user, true)
  }

  function login({ email, password, remember }) {
    const users = readJSON(USERS_KEY, [])
    const normalized = email.trim().toLowerCase()
    const found = users.find((u) => u.email === normalized && u.password === password)
    if (!found) {
      throw new Error('Email atau kata sandi salah.')
    }
    setSession({ name: found.name, email: found.email }, remember)
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY)
    sessionStorage.removeItem(SESSION_KEY)
    currentUser.value = null
  }

  return { currentUser, isLoggedIn, firstName, register, login, logout }
}
