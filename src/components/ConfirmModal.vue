<script setup>
import { watch, onBeforeUnmount } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, required: true },
  message: { type: String, default: '' },
  confirmText: { type: String, default: 'Ya, lanjutkan' },
  cancelText: { type: String, default: 'Batal' },
  variant: { type: String, default: 'danger' }, // danger | primary
  icon: { type: String, default: 'alert' },
  hideCancel: { type: Boolean, default: false },
})
const emit = defineEmits(['confirm', 'cancel'])

function onKeydown(event) {
  if (event.key === 'Escape') emit('cancel')
}

watch(
  () => props.open,
  (open) => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) window.addEventListener('keydown', onKeydown)
    else window.removeEventListener('keydown', onKeydown)
  },
)

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0" leave-active-class="transition duration-150" leave-to-class="opacity-0">
      <div v-if="open" class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4" @click.self="emit('cancel')">
        <div role="dialog" aria-modal="true" :aria-labelledby="'modal-title'" class="w-full max-w-sm rounded-2xl bg-white dark:bg-slate-900 p-6 shadow-xl">
          <span
            class="inline-flex h-11 w-11 items-center justify-center rounded-full"
            :class="variant === 'danger' ? 'bg-red-50 dark:bg-red-500/10 text-red-500' : 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400'"
          >
            <AppIcon :name="icon" :size="22" />
          </span>
          <h2 id="modal-title" class="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">{{ title }}</h2>
          <p v-if="message" class="mt-1.5 text-sm text-slate-500 dark:text-slate-400">{{ message }}</p>
          <slot />
          <div class="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button v-if="!hideCancel" type="button" class="btn-secondary" @click="emit('cancel')">{{ cancelText }}</button>
            <button type="button" :class="variant === 'danger' ? 'btn-danger' : 'btn-primary'" @click="emit('confirm')">{{ confirmText }}</button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
