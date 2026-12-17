// Helper kecil untuk localStorage dan format tanggal.
export function readJSON(key, fallback, storage = localStorage) {
  try {
    const raw = storage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function writeJSON(key, value, storage = localStorage) {
  try {
    storage.setItem(key, JSON.stringify(value))
  } catch {
    /* penyimpanan penuh atau diblokir browser */
  }
}

export function createId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

const dateFmt = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
const timeFmt = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit' })

export function formatDate(value = new Date()) {
  return dateFmt.format(new Date(value))
}

export function formatDateTime(value) {
  const d = new Date(value)
  return `${dateFmt.format(d)} · ${timeFmt.format(d)}`
}

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// --- Tenggat tugas (T1-03) ---
// Tanggal disimpan sebagai teks YYYY-MM-DD menurut waktu lokal, sama seperti nilai <input type="date">.
export function toDateInput(date = new Date()) {
  const d = new Date(date)
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

const shortDateFmt = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' })

// Selisih hari antara tenggat dan hari ini: negatif = terlambat, 0 = hari ini, 1 = besok.
export function daysUntil(due) {
  if (!due) return null
  const [y, m, d] = due.split('-').map(Number)
  const today = new Date()
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  return Math.round((new Date(y, m - 1, d) - start) / 86400000)
}

// Label dan warna lencana tenggat.
export function dueInfo(due, done = false) {
  const diff = daysUntil(due)
  if (diff === null) return null
  const [y, m, d] = due.split('-').map(Number)
  const date = shortDateFmt.format(new Date(y, m - 1, d))
  if (done) return { label: `Tenggat ${date}`, tone: 'muted' }
  if (diff < 0) return { label: `Terlambat · ${date}`, tone: 'danger' }
  if (diff === 0) return { label: 'Tenggat hari ini', tone: 'warning' }
  if (diff === 1) return { label: 'Tenggat besok', tone: 'warning' }
  return { label: `Tenggat ${date}`, tone: 'normal' }
}
