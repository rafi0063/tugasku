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
import { formatDate } from '@/utils'

const { isLoggedIn } = useAuth()
const { tasks, remainingCount, completedCount, addTask, toggleTask, clearCompleted } = useTasks()
const { showToast } = useToast()

const filter = ref('all')
const confirmClear = ref(false)
const today = formatDate()

const visibleTasks = computed(() => {
  if (filter.value === 'active') return tasks.value.filter((t) => !t.done)
  if (filter.value === 'done') return tasks.value.filter((t) => t.done)
  return tasks.value
})

const emptyText = computed(() => {
  if (filter.value === 'active') return { title: 'Tidak ada tugas aktif', description: 'Semua sudah tuntas. Waktunya istirahat sejenak.' }
  if (filter.value === 'done') return { title: 'Belum ada yang selesai', description: 'Tandai tugas yang sudah kamu tuntaskan.' }
  return { title: 'Belum ada tugas', description: 'Tulis tugas pertamamu di kolom di atas.' }
})

function handleAdd(title, note) {
  addTask(title, note)
  if (filter.value === 'done') filter.value = 'all'
  showToast('Tugas baru ditambahkan.')
}

function handleClear() {
  const total = completedCount.value
  clearCompleted()
  confirmClear.value = false
  showToast(`${total} tugas selesai dihapus.`)
}
</script>

<template>
  <div class="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:py-14">
    <p class="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
      <AppIcon name="calendar" :size="14" /> {{ today }}
    </p>
    <h1 class="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Daftar Tugas Hari Ini</h1>
    <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">Catat dan selesaikan tugasmu satu per satu</p>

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
        <p class="text-xs text-slate-500 dark:text-slate-400">{{ remainingCount }} tugas tersisa • {{ completedCount }} selesai</p>
        <TaskFilter v-model="filter" />
      </div>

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
        <button type="button" class="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium text-slate-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600" @click="confirmClear = true">
          <AppIcon name="trash" :size="14" /> Hapus semua yang selesai
        </button>
      </div>
    </template>

    <ConfirmModal
      :open="confirmClear"
      title="Hapus tugas yang selesai?"
      :message="`${completedCount} tugas yang sudah selesai akan dihapus permanen.`"
      confirm-text="Ya, hapus"
      icon="trash"
      @confirm="handleClear"
      @cancel="confirmClear = false"
    />
  </div>
</template>
