import { ref, computed, watch } from 'vue'
import { useAuth } from './useAuth'
import { readJSON, writeJSON, createId } from '@/utils'

// Setiap akun punya daftar tugasnya sendiri di localStorage.
const tasks = ref([])
let activeKey = null

function storageKey(email) {
  return `tugasku_tasks_${email}`
}

function sampleTasks() {
  const now = Date.now()
  const hour = 60 * 60 * 1000
  const make = (title, note, done, hoursAgo) => ({
    id: createId() + hoursAgo,
    title,
    note,
    done,
    createdAt: new Date(now - hoursAgo * hour).toISOString(),
    completedAt: done ? new Date(now - (hoursAgo - 1) * hour).toISOString() : null,
  })
  return [
    make('Menyelesaikan laporan akhir', 'Luangkan waktu untuk melanjutkan laporan akhir. Kerjakan bagian demi bagian, lalu tandai tugas ini saat sudah tuntas.', false, 2),
    make('Membaca materi Vue Router', 'Pahami cara membuat routes, router-link, dan router-view.', false, 3),
    make('Mengerjakan soal praktikum jQuery', 'Lengkapi bagian selector dan animasi progress bar.', false, 4),
    make('Merapikan catatan kuliah', '', true, 6),
    make('Menyiapkan bahan presentasi', '', true, 8),
  ]
}

const { currentUser } = useAuth()

watch(
  () => currentUser.value?.email,
  (email) => {
    if (!email) {
      tasks.value = []
      activeKey = null
      return
    }
    activeKey = storageKey(email)
    tasks.value = readJSON(activeKey, null) ?? sampleTasks()
  },
  { immediate: true },
)

watch(
  tasks,
  (value) => {
    if (activeKey) writeJSON(activeKey, value)
  },
  { deep: true },
)

export function useTasks() {
  const remainingCount = computed(() => tasks.value.filter((t) => !t.done).length)
  const completedCount = computed(() => tasks.value.filter((t) => t.done).length)

  function addTask(title, note = '') {
    const task = {
      id: createId(),
      title: title.trim(),
      note: note.trim(),
      done: false,
      createdAt: new Date().toISOString(),
      completedAt: null,
    }
    tasks.value.unshift(task)
    return task
  }

  function findTask(id) {
    return tasks.value.find((t) => t.id === id)
  }

  function toggleTask(id) {
    const task = findTask(id)
    if (!task) return
    task.done = !task.done
    task.completedAt = task.done ? new Date().toISOString() : null
  }

  function updateTask(id, patch) {
    const task = findTask(id)
    if (task) Object.assign(task, patch)
  }

  function removeTask(id) {
    tasks.value = tasks.value.filter((t) => t.id !== id)
  }

  function clearCompleted() {
    tasks.value = tasks.value.filter((t) => !t.done)
  }

  return { tasks, remainingCount, completedCount, addTask, findTask, toggleTask, updateTask, removeTask, clearCompleted }
}
