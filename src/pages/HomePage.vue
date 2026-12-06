<script setup>
import { computed } from 'vue'
import FeatureCard from '@/components/FeatureCard.vue'
import AppIcon from '@/components/AppIcon.vue'
import { useAuth } from '@/composables/useAuth'
import { useTasks } from '@/composables/useTasks'
import { features } from '@/data/features'

const { isLoggedIn, firstName } = useAuth()
const { tasks, toggleTask } = useTasks()

// Jika sudah masuk, kartu hero menampilkan tugas aktif milik pengguna.
const previewTasks = computed(() => {
  if (!isLoggedIn.value) {
    return [
      { id: 'contoh-1', title: 'Menyelesaikan laporan akhir', done: false },
      { id: 'contoh-2', title: 'Membaca materi Vue Router', done: true },
    ]
  }
  return tasks.value.filter((t) => !t.done).slice(0, 2)
})

function onToggle(id) {
  if (isLoggedIn.value) toggleTask(id)
}
</script>

<template>
  <div class="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
    <section class="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <p class="eyebrow">Ruang untuk harimu</p>
        <h1 class="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Hari lebih terarah, satu tugas satu langkah.</h1>
        <p class="mt-4 max-w-md text-base text-slate-500">Kelola tugas kuliah dan rencana harian di satu tempat. Catat, atur, lalu selesaikan satu per satu.</p>
        <div class="mt-7 flex flex-wrap gap-3">
          <RouterLink to="/tugas" class="btn-primary">Mulai Sekarang <AppIcon name="arrow-right" :size="16" /></RouterLink>
          <RouterLink to="/tentang" class="btn-secondary">Pelajari Dulu</RouterLink>
        </div>
      </div>

      <div class="rounded-2xl bg-indigo-50/70 p-5 shadow-[0_20px_50px_-20px_rgba(79,70,229,0.35)] sm:p-6">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-semibold text-slate-900">Satu langkah hari ini</h2>
          <span class="text-xs text-slate-400">{{ isLoggedIn ? 'Tugas aktifmu' : 'Contoh TugasKu' }}</span>
        </div>
        <ul v-if="previewTasks.length" class="mt-4 space-y-3">
          <li v-for="task in previewTasks" :key="task.id" class="flex items-center gap-3 rounded-xl bg-white px-4 py-4 shadow-sm">
            <button
              type="button"
              class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition"
              :class="task.done ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 text-transparent'"
              :aria-label="`Tandai: ${task.title}`"
              @click="onToggle(task.id)"
            >
              <AppIcon name="check" :size="12" />
            </button>
            <span class="text-sm" :class="task.done ? 'text-slate-400 line-through' : 'text-slate-800'">{{ task.title }}</span>
          </li>
        </ul>
        <div v-else class="mt-4 flex flex-col items-center rounded-xl bg-white px-4 py-6 text-center shadow-sm">
          <p class="text-sm text-slate-500">{{ tasks.length ? 'Semua tugas sudah selesai. Hebat!' : 'Belum ada tugas.' }}</p>
          <RouterLink to="/tugas" class="btn-primary mt-4"><AppIcon name="plus" :size="16" /> Tambah Tugas</RouterLink>
        </div>
      </div>
    </section>

    <section class="mt-16">
      <h2 class="text-xl font-semibold tracking-tight text-slate-900">Sederhana, dari awal sampai selesai.</h2>
      <div class="mt-5 grid gap-4 sm:grid-cols-3">
        <FeatureCard v-for="item in features" :key="item.title" v-bind="item" />
      </div>
    </section>

    <section class="mt-8 flex flex-col gap-2 rounded-xl bg-indigo-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <template v-if="isLoggedIn">
        <p class="text-sm text-slate-600">Halo, {{ firstName }}. Tugasmu menunggu.</p>
        <RouterLink to="/tugas" class="text-sm font-semibold text-indigo-600 hover:text-indigo-700">Lanjutkan tugasmu →</RouterLink>
      </template>
      <template v-else>
        <p class="text-sm text-slate-600">Sudah punya akun?</p>
        <RouterLink to="/masuk" class="text-sm font-semibold text-indigo-600 hover:text-indigo-700">Masuk untuk melanjutkan →</RouterLink>
      </template>
    </section>
  </div>
</template>
