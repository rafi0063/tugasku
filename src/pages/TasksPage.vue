<script setup>
import { ref, computed } from 'vue'
import TaskForm from '@/components/TaskForm.vue'
import TaskFilter from '@/components/TaskFilter.vue'
import TaskItem from '@/components/TaskItem.vue'
import EmptyState from '@/components/EmptyState.vue'
import ConfirmModal from '@/components/ConfirmModal.vue'
import AppIcon from '@/components/AppIcon.vue'
import { useAuth } from '@/composables/useAuth'
import { useTasks } from '@/composables/useTasks'
import { useToast } from '@/composables/useToast'
import { formatDate, daysUntil } from '@/utils'
import illustrationUrl from '@/assets/illustrations/fokus.svg'

const { isLoggedIn } = useAuth()
const { tasks, remainingCount, completedCount, addTask, toggleTask, clearCompleted, restoreTasks } = useTasks()
const { showToast } = useToast()

const filter = ref('all')
const confirmClear = ref(false)
const today = formatDate()

// T1-03: tugas belum selesai diurutkan dari tenggat terdekat (yang terlambat paling atas),
// tugas tanpa tenggat menyusul, lalu tugas selesai di bagian bawah. Urutan lain tetap seperti semula.
function sortKey(task) {
  if (task.done) return Infinity
  const diff = daysUntil(task.due)
  return diff === null ? Number.MAX_SAFE_INTEGER : diff
}
const sortedTasks = computed(() =>
  tasks.value
    .map((task, index) => ({ task, index }))
    .sort((a, b) => sortKey(a.task) - sortKey(b.task) || a.index - b.index)
    .map(({ task }) => task),
)

const visibleTasks = computed(() => {
  if (filter.value === 'active') return sortedTasks.value.filter((t) => !t.done)
  if (filter.value === 'done') return sortedTasks.value.filter((t) => t.done)
  return sortedTasks.value
})

const filterCounts = computed(() => ({ all: tasks.value.length, active: remainingCount.value, done: completedCount.value }))
const overdueCount = computed(() => tasks.value.filter((t) => !t.done && daysUntil(t.due) < 0).length)
const dueSoonCount = computed(() => tasks.value.filter((t) => !t.done && [0, 1].includes(daysUntil(t.due))).length)

// Persentase tugas selesai untuk progress bar di header.
const progress = computed(() => (tasks.value.length ? Math.round((completedCount.value / tasks.value.length) * 100) : 0))

const progressMessage = computed(() => {
  if (progress.value === 100) return 'Semua tugas tuntas. Hebat!'
  if (progress.value >= 50) return 'Sudah lewat setengah jalan, sedikit lagi!'
  if (progress.value > 0) return 'Awal yang bagus, lanjutkan pelan-pelan.'
  return 'Mulai dari satu tugas kecil dulu.'
})

const emptyText = computed(() => {
  if (filter.value === 'active') return { title: 'Tidak ada tugas aktif', description: 'Semua sudah tuntas. Waktunya istirahat sejenak.' }
  if (filter.value === 'done') return { title: 'Belum ada yang selesai', description: 'Tandai tugas yang sudah kamu tuntaskan.' }
  return { title: 'Belum ada tugas', description: 'Tulis tugas pertamamu di kolom di atas.' }
})

function handleAdd(title, note, due) {
  addTask(title, note, due)
  if (filter.value === 'done') filter.value = 'all'
  showToast('Tugas baru ditambahkan.')
}

function handleClear() {
  const removed = clearCompleted()
  confirmClear.value = false
  // T1-01: penghapusan bisa dibatalkan lewat tombol "Urungkan" di notifikasi.
  showToast(`${removed.length} tugas selesai dihapus.`, 'success', {
    label: 'Urungkan',
    onClick: () => {
      restoreTasks(removed)
      showToast(`${removed.length} tugas dikembalikan.`)
    },
  })
}
</script>

<template>
  <div class="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:py-14">
    <!-- Header berwarna: judul, progres, dan ilustrasi -->
    <section class="relative overflow-hidden rounded-2xl bg-linear-to-br from-indigo-600 to-violet-600 px-6 py-7 text-white shadow-sm sm:px-8">
      <!-- lingkaran hiasan di latar -->
      <span class="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10" aria-hidden="true" />
      <span class="pointer-events-none absolute -bottom-14 left-1/3 h-32 w-32 rounded-full bg-white/5" aria-hidden="true" />

      <div class="relative flex items-center gap-3 sm:gap-6">
        <div class="min-w-0 flex-1">
          <p class="flex items-center gap-1.5 text-xs text-indigo-100">
            <AppIcon name="calendar" :size="14" /> {{ today }}
          </p>
          <h1 class="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Daftar Tugas Hari Ini</h1>
          <p class="mt-1 text-sm text-indigo-100">Catat dan selesaikan tugasmu satu per satu</p>
        </div>
        <img :src="illustrationUrl" alt="" class="w-20 shrink-0 self-start sm:w-36 sm:self-center md:w-44" width="200" height="160" />
      </div>
      <div v-if="isLoggedIn && tasks.length" class="relative mt-5">
        <div class="flex items-center justify-between text-xs text-indigo-100">
          <span>Progres</span>
          <span class="font-semibold text-white">{{ completedCount }} dari {{ tasks.length }} selesai</span>
        </div>
        <div class="mt-1.5 h-2 overflow-hidden rounded-full bg-white/20" role="progressbar" :aria-valuenow="progress" aria-valuemin="0" aria-valuemax="100">
          <div class="h-full rounded-full bg-white transition-all duration-500" :style="{ width: `${progress}%` }" />
        </div>
        <p class="mt-2 text-xs text-indigo-100">{{ progressMessage }}</p>
      </div>
    </section>

    <!-- Belum masuk: form tambah tugas diganti ajakan untuk masuk atau daftar. -->
    <div v-if="!isLoggedIn" class="card mt-6 flex flex-col items-center px-6 py-10 text-center">
      <span class="inline-flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
        <AppIcon name="plus" :size="22" />
      </span>
      <p class="mt-4 text-sm font-semibold text-slate-900 dark:text-slate-100">Masuk dulu untuk menambahkan tugas</p>
      <p class="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">Setiap akun punya daftar tugasnya sendiri. Masuk atau buat akun baru untuk mulai mencatat.</p>
      <div class="mt-5 flex flex-wrap justify-center gap-3">
        <RouterLink :to="{ name: 'login', query: { redirect: '/tugas' } }" class="btn-primary">Masuk untuk Menambah Tugas</RouterLink>
        <RouterLink :to="{ name: 'register' }" class="btn-secondary">Daftar Akun</RouterLink>
      </div>
    </div>

    <template v-else>
      <TaskForm class="mt-6" @add="handleAdd" />

      <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p class="text-xs text-slate-600 dark:text-slate-400">
          {{ remainingCount }} tugas tersisa • {{ completedCount }} selesai
          <span v-if="overdueCount" class="font-semibold text-red-700 dark:text-red-300"> • {{ overdueCount }} terlambat</span>
          <span v-if="dueSoonCount" class="font-semibold text-amber-800 dark:text-amber-300"> • {{ dueSoonCount }} tenggat dekat</span>
        </p>
        <TaskFilter v-model="filter" :counts="filterCounts" />
      </div>
      <p class="mt-2 text-xs text-slate-500 dark:text-slate-400">Klik lingkaran untuk menandai selesai, atau klik judul tugas untuk melihat detail dan mengubah catatan.</p>

      <TransitionGroup
        v-if="visibleTasks.length"
        tag="ul"
        class="mt-4 space-y-2.5"
        enter-active-class="transition duration-200"
        enter-from-class="-translate-y-1 opacity-0"
        leave-active-class="transition duration-150"
        leave-to-class="opacity-0"
      >
        <TaskItem v-for="task in visibleTasks" :key="task.id" :task="task" @toggle="toggleTask" />
      </TransitionGroup>
      <EmptyState v-else class="mt-4" v-bind="emptyText" />

      <div v-if="completedCount > 0" class="mt-6 flex justify-center">
        <button type="button" class="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600" @click="confirmClear = true">
          <AppIcon name="trash" :size="14" /> Hapus semua yang selesai
        </button>
      </div>
    </template>

    <ConfirmModal
      :open="confirmClear"
      title="Hapus tugas yang selesai?"
      :message="`${completedCount} tugas yang sudah selesai akan dihapus. Kamu masih bisa mengurungkannya beberapa detik setelah menghapus.`"
      confirm-text="Ya, hapus"
      icon="trash"
      @confirm="handleClear"
      @cancel="confirmClear = false"
    />
  </div>
</template>
