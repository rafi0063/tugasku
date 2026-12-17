<script setup>
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'
import { dueInfo } from '@/utils'

// Lencana tenggat (T1-03): merah = terlambat, kuning = hari ini/besok.
const props = defineProps({
  due: { type: String, default: null },
  done: { type: Boolean, default: false },
})

const info = computed(() => dueInfo(props.due, props.done))
const toneClass = {
  danger: 'bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-300',
  warning: 'bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  normal: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  muted: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
}
</script>

<template>
  <span v-if="info" class="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-medium" :class="toneClass[info.tone]">
    <AppIcon name="calendar" :size="12" /> {{ info.label }}
  </span>
</template>
