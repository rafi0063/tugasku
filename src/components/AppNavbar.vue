<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BrandLogo from './BrandLogo.vue'
import AppIcon from './AppIcon.vue'
import { useAuth } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'

const links = [
  { to: '/', label: 'Beranda' },
  { to: '/tentang', label: 'Tentang' },
  { to: '/tugas', label: 'Daftar Tugas' },
  { to: '/kontak', label: 'Kontak' },
]

const { isLoggedIn, firstName, logout } = useAuth()
const { showToast } = useToast()
const route = useRoute()
const router = useRouter()
const menuOpen = ref(false)

// Tutup menu mobile setiap kali halaman berganti.
watch(() => route.fullPath, () => (menuOpen.value = false))

function isActive(to) {
  if (to === '/') return route.path === '/'
  if (to === '/tugas') return route.path.startsWith('/tugas') || route.path.startsWith('/detail')
  return route.path.startsWith(to)
}

function handleLogout() {
  logout()
  showToast('Kamu sudah keluar. Sampai jumpa lagi!')
  router.push('/')
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
    <nav class="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6" aria-label="Navigasi utama">
      <BrandLogo />

      <ul class="hidden items-center gap-1 md:flex">
        <li v-for="link in links" :key="link.to">
          <RouterLink
            :to="link.to"
            class="rounded-md px-3 py-2 text-sm font-medium transition"
            :class="isActive(link.to) ? 'bg-indigo-50 text-indigo-600' : 'text-slate-600 hover:text-slate-900'"
          >
            {{ link.label }}
          </RouterLink>
        </li>
      </ul>

      <div class="hidden items-center gap-3 md:flex">
        <template v-if="isLoggedIn">
          <span class="text-sm text-slate-600">Hai, <span class="font-semibold text-slate-900">{{ firstName }}</span></span>
          <button type="button" class="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-medium text-indigo-600 hover:bg-indigo-50" @click="handleLogout">
            <AppIcon name="logout" :size="16" /> Keluar
          </button>
        </template>
        <RouterLink v-else to="/masuk" class="text-sm font-semibold text-indigo-600 hover:text-indigo-700">Masuk / Daftar</RouterLink>
      </div>

      <button
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-700 hover:bg-slate-100 md:hidden"
        :aria-expanded="menuOpen"
        aria-controls="mobile-menu"
        :aria-label="menuOpen ? 'Tutup menu' : 'Buka menu'"
        @click="menuOpen = !menuOpen"
      >
        <AppIcon :name="menuOpen ? 'x' : 'menu'" :size="22" />
      </button>
    </nav>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="-translate-y-2 opacity-0"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <div v-if="menuOpen" id="mobile-menu" class="border-t border-slate-200 bg-white px-4 pb-4 md:hidden">
        <ul class="flex flex-col gap-1 pt-3">
          <li v-for="link in links" :key="link.to">
            <RouterLink
              :to="link.to"
              class="block rounded-md px-3 py-2.5 text-sm font-medium"
              :class="isActive(link.to) ? 'bg-indigo-50 text-indigo-600' : 'text-slate-700 hover:bg-slate-50'"
            >
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
        <div class="mt-3 border-t border-slate-100 pt-3">
          <div v-if="isLoggedIn" class="flex items-center justify-between px-3">
            <span class="text-sm text-slate-600">Hai, <span class="font-semibold text-slate-900">{{ firstName }}</span></span>
            <button type="button" class="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600" @click="handleLogout">
              <AppIcon name="logout" :size="16" /> Keluar
            </button>
          </div>
          <RouterLink v-else to="/masuk" class="block px-3 py-2 text-sm font-semibold text-indigo-600">Masuk / Daftar</RouterLink>
        </div>
      </div>
    </Transition>
  </header>
</template>
