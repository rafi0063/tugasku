import { ref, computed, watch } from 'vue'
import { useAuth } from './useAuth'
import { readJSON, writeJSON, createId, toDateInput } from '@/utils'

// Setiap akun punya daftar tugasnya sendiri di localStorage.
const tasks = ref([])
let activeKey = null

function storageKey(email) {
  return `tugasku_tasks_${email}`
}

function sampleTasks() {
  const now = Date.now()
  const hour = 60 * 60 * 1000
  const day = 24 * hour
  const dueIn = (days) => (days === null ? null : toDateInput(new Date(now + days * day)))
  const make = (title, note, done, hoursAgo, dueDays = null) => ({
    id: createId() + hoursAgo,
    title,
    note,
    due: dueIn(dueDays),
    done,
    createdAt: new Date(now - hoursAgo * hour).toISOString(),
    completedAt: done ? new Date(now - (hoursAgo - 1) * hour).toISOString() : null,
  })
  return [
    make('Menyelesaikan laporan akhir', 'Luangkan waktu untuk melanjutkan laporan akhir. Kerjakan bagian demi bagian, lalu tandai tugas ini saat sudah tuntas.', false, 2, 3),
    make('Membaca materi Vue Router', 'Pahami cara membuat routes, router-link, dan router-view.', false, 3, 0),
    make('Mengerjakan soal praktikum jQuery', 'Lengkapi bagian selector dan animasi progress bar.', false, 4, 1),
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

  // due: tenggat opsional dalam format YYYY-MM-DD (T1-03).
  function addTask(title, note = '', due = null) {
    const task = {
      id: createId(),
      title: title.trim(),
      note: note.trim(),
      due: due || null,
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

  // Fungsi hapus mengembalikan tugas yang dihapus beserta posisinya,
  // supaya bisa dikembalikan lewat tombol "Urungkan" (T1-01).
  function removeTask(id) {
    const index = tasks.value.findIndex((t) => t.id === id)
    if (index === -1) return []
    const [task] = tasks.value.splice(index, 1)
    return [{ task, index }]
  }

  function clearCompleted() {
    const removed = tasks.value.map((task, index) => ({ task, index })).filter(({ task }) => task.done)
    tasks.value = tasks.value.filter((t) => !t.done)
    return removed
  }

  function restoreTasks(removed) {
    const list = [...tasks.value]
    // Sisipkan dari indeks terkecil agar posisi awal tiap tugas kembali seperti semula.
    for (const { task, index } of [...removed].sort((a, b) => a.index - b.index)) {
      if (!list.some((t) => t.id === task.id)) list.splice(Math.min(index, list.length), 0, task)
    }
    tasks.value = list
  }

  return { tasks, remainingCount, completedCount, addTask, findTask, toggleTask, updateTask, removeTask, clearCompleted, restoreTasks }
}
