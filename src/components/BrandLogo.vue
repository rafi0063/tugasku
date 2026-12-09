<script setup>
import logoUrl from '@/assets/logo.svg'
</script>

<template>
  <RouterLink to="/" class="inline-flex items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-indigo-600">
    <img :src="logoUrl" alt="" class="h-7 w-7" />
    <span class="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">TugasKu</span>
  </RouterLink>
</template>
