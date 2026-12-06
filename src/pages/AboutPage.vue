<script setup>
import FeatureCard from '@/components/FeatureCard.vue'
import AppIcon from '@/components/AppIcon.vue'
import { features } from '@/data/features'
</script>

<template>
  <div class="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
    <section class="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
      <div>
        <p class="eyebrow">Tentang TugasKu</p>
        <h1 class="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Ruang kecil untuk langkah yang berarti.</h1>
        <p class="mt-4 text-base text-slate-500">TugasKu membantu mahasiswa dan siapa pun yang ingin menata kegiatan harian tanpa kerumitan.</p>
        <p class="mt-3 text-base text-slate-500">Dari tugas kuliah hingga rencana harian, fokus pada langkah berikutnya.</p>
      </div>
      <aside class="rounded-xl bg-indigo-50 p-6">
        <div class="flex items-center gap-2 text-indigo-600">
          <AppIcon name="compass" :size="20" />
          <h2 class="text-base font-semibold text-slate-900">Hari yang lebih terarah.</h2>
        </div>
        <p class="mt-2 text-sm text-slate-600">Produktivitas bukan tentang melakukan semuanya sekaligus, tetapi menuntaskan satu hal dengan sadar.</p>
        <p class="mt-3 text-sm font-semibold text-indigo-600">Sederhana · Fokus · Konsisten</p>
      </aside>
    </section>

    <section class="mt-14">
      <h2 class="text-xl font-semibold tracking-tight text-slate-900">Tiga langkah, satu kebiasaan baik.</h2>
      <div class="mt-5 grid gap-4 sm:grid-cols-3">
        <FeatureCard v-for="item in features" :key="item.title" v-bind="item" />
      </div>
    </section>

    <section class="mt-8 flex flex-col gap-4 rounded-xl px-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-3">
      <p class="text-sm text-slate-600">Mulai dari satu tugas kecil hari ini.</p>
      <RouterLink to="/tugas" class="btn-primary sm:w-40">Mulai Sekarang</RouterLink>
    </section>
  </div>
</template>
