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
  <form class="card space-y-4 p-4 sm:p-5" novalidate @submit.prevent="submit">
    <div>
      <label for="new-task" class="form-label">Tugas baru</label>
      <input
        id="new-task"
        v-model="title"
        type="text"
        maxlength="120"
        placeholder="Misalnya: Membaca bab 3"
        class="form-input"
        :class="{ 'form-input-error': error }"
        @input="error = ''"
      />
      <p v-if="error" class="form-error" role="alert">{{ error }}</p>
    </div>
    <div>
      <label for="new-task-note" class="form-label">
        Catatan <span class="font-normal text-slate-400 dark:text-slate-500">(opsional)</span>
      </label>
      <input
        id="new-task-note"
        v-model="note"
        type="text"
        maxlength="300"
        placeholder="Misalnya: kerjakan latihan nomor 1–5"
        class="form-input"
      />
    </div>
    <div class="flex justify-end">
      <button type="submit" class="btn-primary w-full sm:w-auto">
        <AppIcon name="plus" :size="16" /> Tambah Tugas
      </button>
    </div>
  </form>
</template>
