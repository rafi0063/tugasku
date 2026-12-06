import { createRouter, createWebHistory } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import HomePage from '@/pages/HomePage.vue'

const routes = [
  { path: '/', name: 'home', component: HomePage, meta: { title: 'Beranda' } },
  { path: '/tentang', name: 'about', component: () => import('@/pages/AboutPage.vue'), meta: { title: 'Tentang' } },
  { path: '/tugas', name: 'tasks', component: () => import('@/pages/TasksPage.vue'), meta: { title: 'Daftar Tugas' } },
  { path: '/detail/:id', name: 'task-detail', component: () => import('@/pages/TaskDetailPage.vue'), props: true, meta: { title: 'Detail Tugas', requiresAuth: true } },
  { path: '/kontak', name: 'contact', component: () => import('@/pages/ContactPage.vue'), meta: { title: 'Kontak' } },
  { path: '/masuk', name: 'login', component: () => import('@/pages/LoginPage.vue'), meta: { title: 'Masuk', layout: 'auth', guestOnly: true } },
  { path: '/daftar', name: 'register', component: () => import('@/pages/RegisterPage.vue'), meta: { title: 'Daftar Akun', layout: 'auth', guestOnly: true } },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/pages/NotFoundPage.vue'), meta: { title: 'Halaman tidak ditemukan' } },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  linkActiveClass: 'is-active',
  scrollBehavior() {
    return { top: 0 }
  },
})

// Navigation guard: halaman detail tugas hanya untuk pengguna yang sudah masuk.
// Halaman /tugas boleh dibuka siapa saja, tapi menambah tugas wajib masuk dulu.
router.beforeEach((to) => {
  const { isLoggedIn } = useAuth()
  if (to.meta.requiresAuth && !isLoggedIn.value) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.meta.guestOnly && isLoggedIn.value) {
    return { name: 'tasks' }
  }
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · TugasKu` : 'TugasKu'
})

export default router
