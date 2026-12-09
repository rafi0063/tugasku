<script setup>
const model = defineModel({ type: String, default: 'all' })

const options = [
  { value: 'all', label: 'Semua' },
  { value: 'active', label: 'Aktif' },
  { value: 'done', label: 'Selesai' },
]
</script>

<template>
  <div class="flex w-full rounded-lg bg-slate-100 dark:bg-slate-800 p-1 sm:inline-flex sm:w-auto" role="tablist" aria-label="Saring tugas">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      role="tab"
      :aria-selected="model === option.value"
      class="flex-1 rounded-md px-4 py-2 text-xs font-medium transition sm:flex-none sm:py-1.5"
      :class="model === option.value ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'"
      @click="model = option.value"
    >
      {{ option.label }}
    </button>
  </div>
</template>
