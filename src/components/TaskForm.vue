<script setup>
import { ref } from 'vue'
import AppIcon from './AppIcon.vue'

const emit = defineEmits(['add'])
const title = ref('')
const note = ref('')
const error = ref('')

function submit() {
  const value = title.value.trim()
  if (value.length < 3) {
    error.value = 'Tulis tugas minimal 3 karakter.'
    return
  }
  emit('add', value, note.value)
  title.value = ''
  note.value = ''
  error.value = ''
}
</script>

<template>
  <form class="card p-2" novalidate @submit.prevent="submit">
    <div class="flex flex-col gap-2 sm:flex-row">
      <label for="new-task" class="sr-only">Tugas baru</label>
      <input
        id="new-task"
        v-model="title"
        type="text"
        maxlength="120"
        placeholder="Tulis tugas baru, misalnya: Membaca bab 3"
        class="min-w-0 flex-1 rounded-lg px-3 py-2.5 text-base text-slate-900 dark:text-slate-100 sm:text-sm placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-slate-50 dark:focus:bg-slate-800 focus:outline-none"
        @input="error = ''"
      />
      <button type="submit" class="btn-primary sm:w-36">
        <AppIcon name="plus" :size="16" /> Tambah
      </button>
    </div>
    <label for="new-task-note" class="sr-only">Catatan (opsional)</label>
    <input
      id="new-task-note"
      v-model="note"
      type="text"
      maxlength="300"
      placeholder="Catatan (opsional), misalnya: kerjakan latihan nomor 1–5"
      class="mt-1 w-full rounded-lg px-3 py-2 text-sm text-slate-700 dark:text-slate-300 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-slate-50 dark:focus:bg-slate-800 focus:outline-none"
    />
    <p v-if="error" class="form-error px-3 pb-1" role="alert">{{ error }}</p>
  </form>
</template>
