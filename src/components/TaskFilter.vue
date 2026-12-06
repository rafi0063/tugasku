<script setup>
const model = defineModel({ type: String, default: 'all' })

const options = [
  { value: 'all', label: 'Semua' },
  { value: 'active', label: 'Aktif' },
  { value: 'done', label: 'Selesai' },
]
</script>

<template>
  <div class="flex w-full rounded-lg bg-slate-100 p-1 sm:inline-flex sm:w-auto" role="tablist" aria-label="Saring tugas">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      role="tab"
      :aria-selected="model === option.value"
      class="flex-1 rounded-md px-4 py-2 text-xs font-medium transition sm:flex-none sm:py-1.5"
      :class="model === option.value ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'"
      @click="model = option.value"
    >
      {{ option.label }}
    </button>
  </div>
</template>
