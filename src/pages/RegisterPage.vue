<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import AuthCard from '@/components/AuthCard.vue'
import PasswordInput from '@/components/PasswordInput.vue'
import { useAuth } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'
import { EMAIL_PATTERN } from '@/utils'

const { register } = useAuth()
const { showToast } = useToast()
const router = useRouter()

const form = reactive({ name: '', email: '', password: '', confirm: '', agree: false })
const errors = reactive({ name: '', email: '', password: '', confirm: '', agree: '', general: '' })

function validate() {
  errors.name = form.name.trim().length >= 3 ? '' : 'Nama minimal 3 karakter.'
  errors.email = !form.email.trim() ? 'Email wajib diisi.' : EMAIL_PATTERN.test(form.email.trim()) ? '' : 'Format email belum benar.'
  errors.password = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(form.password) ? '' : 'Minimal 8 karakter, dengan huruf dan angka.'
  errors.confirm = form.confirm && form.confirm === form.password ? '' : 'Konfirmasi kata sandi belum sama.'
  errors.agree = form.agree ? '' : 'Kamu perlu menyetujui syarat dan ketentuan.'
  errors.general = ''
  return !errors.name && !errors.email && !errors.password && !errors.confirm && !errors.agree
}

function submit() {
  if (!validate()) return
  try {
    register(form)
    showToast('Akun berhasil dibuat. Selamat datang!')
    router.push('/tugas')
  } catch (err) {
    errors.general = err.message
  }
}
</script>

<template>
  <AuthCard title="Daftar Akun" subtitle="Mulai kelola tugas dan rencana harianmu di satu tempat.">
    <p v-if="errors.general" class="mb-4 rounded-lg bg-red-50 dark:bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-300" role="alert">{{ errors.general }}</p>
    <form class="space-y-4" novalidate @submit.prevent="submit">
      <div>
        <label for="reg-name" class="form-label">Nama lengkap</label>
        <input id="reg-name" v-model="form.name" type="text" autocomplete="name" placeholder="Nama lengkap" class="form-input" :class="{ 'form-input-error': errors.name }" />
        <p v-if="errors.name" class="form-error">{{ errors.name }}</p>
      </div>
      <div>
        <label for="reg-email" class="form-label">Email</label>
        <input id="reg-email" v-model="form.email" type="email" autocomplete="email" placeholder="nama@email.com" class="form-input" :class="{ 'form-input-error': errors.email }" />
        <p v-if="errors.email" class="form-error">{{ errors.email }}</p>
      </div>
      <div>
        <label for="reg-password" class="form-label">Kata Sandi</label>
        <PasswordInput id="reg-password" v-model="form.password" autocomplete="new-password" placeholder="Kata sandi" :invalid="!!errors.password" />
        <p :class="errors.password ? 'form-error' : 'mt-1.5 text-xs text-slate-500 dark:text-slate-400'">Minimal 8 karakter, dengan huruf dan angka.</p>
      </div>
      <div>
        <label for="reg-confirm" class="form-label">Konfirmasi kata sandi</label>
        <PasswordInput id="reg-confirm" v-model="form.confirm" autocomplete="new-password" placeholder="Ulangi kata sandi" :invalid="!!errors.confirm" />
        <p v-if="errors.confirm" class="form-error">{{ errors.confirm }}</p>
      </div>
      <div>
        <label class="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
          <input v-model="form.agree" type="checkbox" class="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 dark:border-slate-600 accent-indigo-600" />
          <span>Saya menyetujui <span class="font-medium text-indigo-600 dark:text-indigo-400">Syarat &amp; Ketentuan</span> serta <span class="font-medium text-indigo-600 dark:text-indigo-400">Kebijakan Privasi</span>.</span>
        </label>
        <p v-if="errors.agree" class="form-error">{{ errors.agree }}</p>
      </div>
      <button type="submit" class="btn-primary w-full">Daftar</button>
    </form>
    <p class="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
      Sudah punya akun? <RouterLink to="/masuk" class="font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300">Masuk</RouterLink>
    </p>
  </AuthCard>
</template>
