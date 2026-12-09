<script setup>
import { computed } from 'vue'

// Ikon disimpan sebagai file SVG di src/assets/icons/<nama>.svg.
// File dibaca sebagai teks (?raw) supaya warnanya tetap mengikuti warna teks (currentColor).
const files = import.meta.glob('@/assets/icons/*.svg', { query: '?raw', import: 'default', eager: true })

const icons = Object.fromEntries(
  Object.entries(files).map(([path, svg]) => [
    path.split('/').pop().replace('.svg', ''),
    svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, ''),
  ]),
)

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 20 },
})

const markup = computed(() => icons[props.name] ?? icons.circle)
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    v-html="markup"
  />
</template>
