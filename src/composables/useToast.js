import { ref } from 'vue'

const toast = ref(null)
let timer

export function useToast() {
  // action (opsional): { label, onClick } — misalnya tombol "Urungkan" setelah menghapus tugas.
  // Toast dengan tombol aksi tampil lebih lama agar pengguna sempat menekannya.
  function showToast(message, type = 'success', action = null) {
    toast.value = { message, type, action, id: Date.now() }
    clearTimeout(timer)
    timer = setTimeout(() => (toast.value = null), action ? 7000 : 3200)
  }

  function hideToast() {
    clearTimeout(timer)
    toast.value = null
  }

  function runAction() {
    const action = toast.value?.action
    hideToast()
    action?.onClick()
  }

  return { toast, showToast, hideToast, runAction }
}
