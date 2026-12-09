<script setup>
import AppIcon from './AppIcon.vue'
import { formatDateTime } from '@/utils'

defineProps({
  task: { type: Object, required: true },
})
defineEmits(['toggle'])
</script>

<template>
  <li class="card flex items-center gap-3 px-4 py-3.5 transition hover:border-slate-300 dark:hover:border-slate-600">
    <button
      type="button"
      class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition"
      :class="task.done ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300 dark:border-slate-600 text-transparent hover:border-indigo-400'"
      :aria-label="task.done ? `Tandai belum selesai: ${task.title}` : `Tandai selesai: ${task.title}`"
      @click="$emit('toggle', task.id)"
    >
      <AppIcon name="check" :size="14" />
    </button>
    <div class="min-w-0 flex-1">
      <p class="truncate text-sm font-medium" :class="task.done ? 'text-slate-400 dark:text-slate-500 line-through' : 'text-slate-900 dark:text-slate-100'">{{ task.title }}</p>
      <p v-if="task.note" class="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400" :title="task.note">{{ task.note }}</p>
      <p class="mt-0.5 text-xs text-slate-400 dark:text-slate-500">{{ formatDateTime(task.createdAt) }}</p>
    </div>
    <RouterLink
      :to="{ name: 'task-detail', params: { id: task.id } }"
      class="inline-flex shrink-0 items-center gap-0.5 rounded-md px-2 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/15"
    >
      Detail <AppIcon name="chevron-right" :size="14" />
    </RouterLink>
  </li>
</template>
