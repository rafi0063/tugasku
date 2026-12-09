<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AuthCard from '@/components/AuthCard.vue'
import PasswordInput from '@/components/PasswordInput.vue'
import ConfirmModal from '@/components/ConfirmModal.vue'
import { useAuth } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'
import { EMAIL_PATTERN } from '@/utils'

const { login } = useAuth()
const { showToast } = useToast()
const route = useRoute()
const router = useRouter()

const form = reactive({ email: '', password: '', remember: true })
const errors = reactive({ email: '', password: '', general: '' })
const forgotOpen = ref(false)

function submit() {
  errors.email = !form.email.trim() ? 'Email wajib diisi.' : EMAIL_PATTERN.test(form.email.trim()) ? '' : 'Format email belum benar.'
  errors.password = form.password ? '' : 'Kata sandi wajib diisi.'
  errors.general = ''
  if (errors.email || errors.password) return
  try {
    login(form)
    showToast('Berhasil masuk. Selamat datang kembali!')
    const redirect = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/') ? route.query.redirect : '/tugas'
    router.push(redirect)
  } catch (err) {
    errors.general = err.message
  }
}
</script>

<template>
  <AuthCard title="Selamat datang kembali" subtitle="Masuk untuk melanjutkan tugas dan rencana harianmu.">
    <p v-if="route.query.redirect" class="mb-4 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 px-3 py-2 text-xs text-indigo-700 dark:text-indigo-300">Masuk dulu untuk membuka daftar tugasmu.</p>
    <p v-if="errors.general" class="mb-4 rounded-lg bg-red-50 dark:bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-300" role="alert">{{ errors.general }}</p>
    <form class="space-y-4" novalidate @submit.prevent="submit">
      <div>
        <label for="login-email" class="form-label">Email</label>
        <input id="login-email" v-model="form.email" type="email" autocomplete="email" placeholder="nama@email.com" class="form-input" :class="{ 'form-input-error': errors.email }" />
        <p v-if="errors.email" class="form-error">{{ errors.email }}</p>
      </div>
      <div>
        <label for="login-password" class="form-label">Kata Sandi</label>
        <PasswordInput id="login-password" v-model="form.password" autocomplete="current-password" placeholder="Kata sandi" :invalid="!!errors.password" />
        <p v-if="errors.password" class="form-error">{{ errors.password }}</p>
      </div>
      <div class="flex items-center justify-between">
        <label class="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
          <input v-model="form.remember" type="checkbox" class="h-4 w-4 rounded border-slate-300 dark:border-slate-600 accent-indigo-600" /> Ingat saya
        </label>
        <button type="button" class="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300" @click="forgotOpen = true">Lupa kata sandi?</button>
      </div>
      <button type="submit" class="btn-primary w-full">Masuk</button>
    </form>
    <p class="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
      Belum punya akun? <RouterLink to="/daftar" class="font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300">Daftar</RouterLink>
    </p>

    <ConfirmModal
      :open="forgotOpen"
      variant="primary"
      icon="message"
      title="Lupa kata sandi?"
      message="Kirim pesan lewat halaman Kontak dengan email akunmu, nanti kami bantu atur ulang."
      confirm-text="Ke halaman Kontak"
      cancel-text="Tutup"
      @confirm="router.push('/kontak')"
      @cancel="forgotOpen = false"
    />
  </AuthCard>
</template>
