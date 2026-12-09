<script setup>
import { reactive, ref } from 'vue'
import ContactPoint from '@/components/ContactPoint.vue'
import ConfirmModal from '@/components/ConfirmModal.vue'
import { useAuth } from '@/composables/useAuth'
import { readJSON, writeJSON, EMAIL_PATTERN } from '@/utils'

const { currentUser } = useAuth()

const form = reactive({
  name: currentUser.value?.name ?? '',
  email: currentUser.value?.email ?? '',
  message: '',
})
const errors = reactive({ name: '', email: '', message: '' })
const sending = ref(false)
const sent = ref(false)

function validate() {
  errors.name = form.name.trim() ? '' : 'Nama wajib diisi.'
  errors.email = !form.email.trim() ? 'Email wajib diisi.' : EMAIL_PATTERN.test(form.email.trim()) ? '' : 'Format email belum benar.'
  errors.message = form.message.trim().length >= 10 ? '' : 'Pesan minimal 10 karakter.'
  return !errors.name && !errors.email && !errors.message
}

function submit() {
  if (!validate()) return
  sending.value = true
  // Simulasi kirim: pesan disimpan ke localStorage.
  setTimeout(() => {
    const messages = readJSON('tugasku_messages', [])
    messages.push({ ...form, sentAt: new Date().toISOString() })
    writeJSON('tugasku_messages', messages)
    sending.value = false
    sent.value = true
    form.message = ''
  }, 600)
}
</script>

<template>
  <div class="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
    <div class="grid gap-10 lg:grid-cols-2 lg:items-start">
      <section>
        <p class="eyebrow">Kontak</p>
        <h1 class="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">Ada yang ingin kamu sampaikan?</h1>
        <p class="mt-3 max-w-md text-base text-slate-500 dark:text-slate-400">Punya pertanyaan tentang TugasKu atau ide agar lebih baik? Tulis pesanmu di sini.</p>
        <div class="mt-8 space-y-5">
          <ContactPoint icon="message" title="Pertanyaan penggunaan" description="Ceritakan bagian yang ingin kamu pahami." />
          <ContactPoint icon="bulb" title="Saran dan masukan" description="Bantu kami melihat apa yang bisa diperbaiki." />
        </div>
      </section>

      <section class="card p-6 sm:p-7">
        <h2 class="text-lg font-semibold text-slate-900 dark:text-slate-100">Kirim pesan</h2>
        <form class="mt-5 space-y-4" novalidate @submit.prevent="submit">
          <div>
            <label for="contact-name" class="form-label">Nama</label>
            <input id="contact-name" v-model="form.name" type="text" autocomplete="name" placeholder="Nama kamu" class="form-input" :class="{ 'form-input-error': errors.name }" />
            <p v-if="errors.name" class="form-error">{{ errors.name }}</p>
          </div>
          <div>
            <label for="contact-email" class="form-label">Email</label>
            <input id="contact-email" v-model="form.email" type="email" autocomplete="email" placeholder="nama@email.com" class="form-input" :class="{ 'form-input-error': errors.email }" />
            <p v-if="errors.email" class="form-error">{{ errors.email }}</p>
          </div>
          <div>
            <label for="contact-message" class="form-label">Pesan</label>
            <textarea id="contact-message" v-model="form.message" rows="5" placeholder="Tulis pesanmu..." class="form-input resize-y" :class="{ 'form-input-error': errors.message }" />
            <p v-if="errors.message" class="form-error">{{ errors.message }}</p>
          </div>
          <button type="submit" class="btn-primary w-full" :disabled="sending">{{ sending ? 'Mengirim...' : 'Kirim Pesan' }}</button>
        </form>
      </section>
    </div>

    <ConfirmModal
      :open="sent"
      variant="primary"
      icon="check-circle"
      title="Pesan terkirim!"
      :message="`Terima kasih, ${form.name.split(' ')[0]}. Kami akan membalas ke ${form.email}.`"
      confirm-text="Tutup"
      hide-cancel
      @confirm="sent = false"
      @cancel="sent = false"
    />
  </div>
</template>
