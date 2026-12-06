import { ref } from 'vue'

const toast = ref(null)
let timer

export function useToast() {
  function showToast(message, type = 'success') {
    toast.value = { message, type, id: Date.now() }
    clearTimeout(timer)
    timer = setTimeout(() => (toast.value = null), 3200)
  }

  function hideToast() {
    toast.value = null
  }

  return { toast, showToast, hideToast }
}
