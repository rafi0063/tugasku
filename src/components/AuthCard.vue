<script setup>
import BrandLogo from './BrandLogo.vue'

defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
})
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-10">
    <BrandLogo class="mb-6" />
    <section class="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h1 class="text-2xl font-bold tracking-tight text-slate-900">{{ title }}</h1>
      <p v-if="subtitle" class="mt-1 text-sm text-slate-500">{{ subtitle }}</p>
      <div class="mt-6">
        <slot />
      </div>
    </section>
    <RouterLink to="/" class="mt-6 text-xs font-medium text-slate-500 hover:text-slate-800">← Kembali ke Beranda</RouterLink>
  </div>
</template>
