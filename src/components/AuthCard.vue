<script setup>
import BrandLogo from './BrandLogo.vue'

defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
})
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-slate-100 dark:bg-slate-950 px-4 py-10">
    <BrandLogo class="mb-6" />
    <section class="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm sm:p-8">
      <h1 class="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">{{ title }}</h1>
      <p v-if="subtitle" class="mt-1 text-sm text-slate-500 dark:text-slate-400">{{ subtitle }}</p>
      <div class="mt-6">
        <slot />
      </div>
    </section>
    <RouterLink to="/" class="mt-6 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200">← Kembali ke Beranda</RouterLink>
  </div>
</template>
