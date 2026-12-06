<script setup>
import AppIcon from './AppIcon.vue'

defineProps({
  icon: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
})
</script>

<template>
  <article class="card p-5 transition hover:-translate-y-0.5 hover:shadow-md">
    <span class="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
      <AppIcon :name="icon" :size="18" />
    </span>
    <h3 class="mt-4 text-sm font-semibold text-slate-900">{{ title }}</h3>
    <p class="mt-1 text-sm text-slate-500">{{ description }}</p>
  </article>
</template>
