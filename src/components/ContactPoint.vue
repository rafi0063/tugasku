<script setup>
import AppIcon from './AppIcon.vue'

defineProps({
  icon: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
})
</script>

<template>
  <div class="flex items-start gap-3">
    <span class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
      <AppIcon :name="icon" :size="18" />
    </span>
    <div>
      <p class="text-sm font-semibold text-slate-900">{{ title }}</p>
      <p class="mt-0.5 text-sm text-slate-500">{{ description }}</p>
    </div>
  </div>
</template>
