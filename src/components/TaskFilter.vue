<script setup>
const model = defineModel({ type: String, default: 'all' })

// counts (opsional): jumlah tugas per pilihan, ditampilkan di samping label.
defineProps({
  counts: { type: Object, default: () => ({}) },
})

const options = [
  { value: 'all', label: 'Semua' },
  { value: 'active', label: 'Belum selesai' },
  { value: 'done', label: 'Selesai' },
]
</script>

<template>
  <!-- T1-02: label "Tampilkan:" memperjelas bahwa tombol ini menyaring daftar -->
  <div class="flex w-full items-center gap-2 sm:w-auto">
    <span id="filter-label" class="shrink-0 text-xs font-medium text-slate-600 dark:text-slate-400">Tampilkan:</span>
    <div class="flex flex-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800 sm:flex-none" role="tablist" aria-labelledby="filter-label">
      <button
        v-for="option in options"
        :key="option.value"
        type="button"
        role="tab"
        :aria-selected="model === option.value"
        class="flex-1 rounded-md px-3 py-2 text-xs font-medium whitespace-nowrap transition sm:flex-none sm:py-1.5"
        :class="model === option.value ? 'bg-white text-indigo-700 shadow-sm dark:bg-slate-900 dark:text-indigo-300' : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'"
        @click="model = option.value"
      >
        {{ option.label }}<span v-if="counts[option.value] !== undefined" class="ml-1 hidden opacity-70 sm:inline">({{ counts[option.value] }})</span>
      </button>
    </div>
  </div>
</template>
