<script setup>
import AppIcon from './AppIcon.vue'
import { useToast } from '@/composables/useToast'

const { toast, hideToast, runAction } = useToast()
</script>

<template>
  <div class="pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex justify-center px-4" aria-live="polite">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="translate-y-3 opacity-0"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="translate-y-3 opacity-0"
    >
      <div
        v-if="toast"
        :key="toast.id"
        class="pointer-events-auto flex max-w-md items-center gap-3 rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-lg dark:bg-slate-800 dark:ring-1 dark:ring-slate-700"
      >
        <AppIcon :name="toast.type === 'error' ? 'alert' : 'check-circle'" :size="18" :class="toast.type === 'error' ? 'text-red-300' : 'text-emerald-300'" />
        <span>{{ toast.message }}</span>
        <!-- T1-01: tombol aksi (mis. "Urungkan") agar penghapusan bisa dibatalkan -->
        <button
          v-if="toast.action"
          type="button"
          class="ml-1 rounded-md px-2 py-1 font-semibold text-indigo-300 hover:bg-white/10 hover:text-indigo-200 focus-visible:outline-2 focus-visible:outline-indigo-300"
          @click="runAction"
        >
          {{ toast.action.label }}
        </button>
        <button type="button" class="ml-1 text-slate-400 hover:text-white" aria-label="Tutup notifikasi" @click="hideToast">
          <AppIcon name="x" :size="16" />
        </button>
      </div>
    </Transition>
  </div>
</template>
