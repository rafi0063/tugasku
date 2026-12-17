<script setup>
import AppIcon from './AppIcon.vue'
import DueBadge from './DueBadge.vue'
import { formatDateTime } from '@/utils'

defineProps({
  task: { type: Object, required: true },
})
defineEmits(['toggle'])
</script>

<template>
  <li class="card flex items-center gap-1 py-1.5 pr-2 pl-1 transition hover:border-slate-300 dark:hover:border-slate-600">
    <!-- T1-02: area klik centang 44×44 px (lingkaran tetap 24 px) agar mudah ditekan di HP -->
    <button
      type="button"
      class="group flex h-11 w-11 shrink-0 items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-indigo-600"
      :aria-label="task.done ? `Tandai belum selesai: ${task.title}` : `Tandai selesai: ${task.title}`"
      :title="task.done ? 'Tandai belum selesai' : 'Tandai selesai'"
      @click="$emit('toggle', task.id)"
    >
      <span
        class="flex h-6 w-6 items-center justify-center rounded-full border-2 transition"
        :class="task.done ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-400 text-transparent group-hover:border-indigo-500 group-hover:text-indigo-300 dark:border-slate-500'"
      >
        <AppIcon name="check" :size="14" />
      </span>
    </button>

    <!-- T1-02: judul dan catatan ikut bisa diklik untuk membuka detail/mengubah catatan -->
    <RouterLink :to="{ name: 'task-detail', params: { id: task.id } }" class="group min-w-0 flex-1 rounded-md py-2 pr-1">
      <p class="truncate text-sm font-medium group-hover:text-indigo-700 dark:group-hover:text-indigo-300" :class="task.done ? 'text-slate-500 dark:text-slate-400 line-through' : 'text-slate-900 dark:text-slate-100'">{{ task.title }}</p>
      <p v-if="task.note" class="mt-0.5 truncate text-xs text-slate-600 dark:text-slate-400" :title="task.note">{{ task.note }}</p>
      <div class="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
        <DueBadge :due="task.due" :done="task.done" />
        <span class="text-xs text-slate-500 dark:text-slate-400">Dibuat {{ formatDateTime(task.createdAt) }}</span>
      </div>
    </RouterLink>

    <RouterLink
      :to="{ name: 'task-detail', params: { id: task.id } }"
      class="inline-flex shrink-0 items-center gap-1 rounded-md border border-indigo-100 px-2.5 py-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 dark:border-indigo-500/30 dark:text-indigo-400 dark:hover:bg-indigo-500/15"
      :aria-label="`Buka detail dan catatan: ${task.title}`"
    >
      <AppIcon name="pencil" :size="13" /> <span class="hidden sm:inline">Detail &amp; catatan</span><span class="sm:hidden">Detail</span>
    </RouterLink>
  </li>
</template>
