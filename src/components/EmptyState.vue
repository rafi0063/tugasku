<script setup>
import AppIcon from './AppIcon.vue'

defineProps({
  title: { type: String, required: true },
  description: { type: String, default: '' },
})
</script>

<template>
  <div class="card flex flex-col items-center px-6 py-10 text-center">
    <span class="inline-flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
      <AppIcon name="inbox" :size="22" />
    </span>
    <p class="mt-4 text-sm font-semibold text-slate-900 dark:text-slate-100">{{ title }}</p>
    <p v-if="description" class="mt-1 text-sm text-slate-500 dark:text-slate-400">{{ description }}</p>
    <slot />
  </div>
</template>
