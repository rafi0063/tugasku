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
