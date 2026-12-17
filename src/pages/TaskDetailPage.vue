<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import ConfirmModal from '@/components/ConfirmModal.vue'
import EmptyState from '@/components/EmptyState.vue'
import DueBadge from '@/components/DueBadge.vue'
import { useTasks } from '@/composables/useTasks'
import { useToast } from '@/composables/useToast'
import { formatDateTime, formatDate } from '@/utils'

// id datang dari dynamic route /detail/:id (props: true di router).
const props = defineProps({
  id: { type: String, required: true },
})

const router = useRouter()
const { tasks, toggleTask, updateTask, removeTask, restoreTasks } = useTasks()
const { showToast } = useToast()

const task = computed(() => tasks.value.find((t) => t.id === props.id))
const confirmDelete = ref(false)
const editing = ref(false)
const draftTitle = ref('')
const draftNote = ref('')
const draftDue = ref('')
const editError = ref('')

const defaultNote = computed(
  () => `Luangkan waktu untuk melanjutkan ${task.value?.title.toLowerCase()}. Kerjakan bagian demi bagian, lalu tandai tugas ini saat sudah tuntas.`,
)

watch(() => props.id, () => (editing.value = false))

function startEdit() {
  draftTitle.value = task.value.title
  draftNote.value = task.value.note
  draftDue.value = task.value.due || ''
  editError.value = ''
  editing.value = true
}

function saveEdit() {
  if (draftTitle.value.trim().length < 3) {
    editError.value = 'Judul tugas minimal 3 karakter.'
    return
  }
  updateTask(task.value.id, { title: draftTitle.value.trim(), note: draftNote.value.trim(), due: draftDue.value || null })
  editing.value = false
  showToast('Perubahan disimpan.')
}

function handleToggle() {
  toggleTask(task.value.id)
  showToast(task.value.done ? 'Tugas ditandai selesai. Mantap!' : 'Tugas kembali aktif.')
}

function handleDelete() {
  const removed = removeTask(task.value.id)
  confirmDelete.value = false
  // T1-01: tugas tidak langsung hilang permanen; pengguna bisa menekan "Urungkan".
  showToast('Tugas dihapus.', 'success', {
    label: 'Urungkan',
    onClick: () => {
      restoreTasks(removed)
      showToast('Tugas dikembalikan.')
    },
  })
  router.push({ name: 'tasks' })
}
</script>

<template>
  <div class="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:py-14">
    <nav class="flex items-center gap-2 text-xs" aria-label="Breadcrumb">
      <RouterLink :to="{ name: 'tasks' }" class="inline-flex items-center gap-1 font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300">
        <AppIcon name="arrow-left" :size="14" /> Daftar Tugas
      </RouterLink>
      <span class="text-slate-400 dark:text-slate-600" aria-hidden="true">/</span>
      <span class="text-slate-500 dark:text-slate-400">Detail Tugas</span>
    </nav>

    <template v-if="task">
      <article class="card mt-5 p-6 sm:p-8">
        <span
          class="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium"
          :class="task.done ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' : 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400'"
        >
          <AppIcon :name="task.done ? 'check-circle' : 'circle'" :size="13" />
          {{ task.done ? 'Selesai · Sudah tuntas' : 'Aktif · Belum selesai' }}
        </span>

        <template v-if="!editing">
          <h1 class="mt-4 text-2xl font-bold tracking-tight break-words text-slate-900 dark:text-slate-100 sm:text-3xl" :class="{ 'text-slate-500 dark:text-slate-400 line-through': task.done }">{{ task.title }}</h1>

          <dl class="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <dt class="text-xs text-slate-500 dark:text-slate-400">Ditambahkan</dt>
              <dd class="mt-1 flex items-center gap-1.5 text-sm text-slate-800 dark:text-slate-200"><AppIcon name="calendar" :size="15" /> {{ formatDateTime(task.createdAt) }}</dd>
            </div>
            <div v-if="task.due">
              <dt class="text-xs text-slate-500 dark:text-slate-400">Tenggat</dt>
              <dd class="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-800 dark:text-slate-200">{{ formatDate(task.due + 'T00:00') }} <DueBadge :due="task.due" :done="task.done" /></dd>
            </div>
            <div v-if="task.completedAt">
              <dt class="text-xs text-slate-500 dark:text-slate-400">Diselesaikan</dt>
              <dd class="mt-1 flex items-center gap-1.5 text-sm text-slate-800 dark:text-slate-200"><AppIcon name="clock" :size="15" /> {{ formatDateTime(task.completedAt) }}</dd>
            </div>
          </dl>

          <div class="mt-6 border-t border-slate-100 dark:border-slate-800 pt-5">
            <div class="flex items-center justify-between">
              <h2 class="text-sm font-semibold text-slate-900 dark:text-slate-100">{{ task.done ? 'Catatan' : 'Fokus langkah berikutnya' }}</h2>
              <button type="button" class="btn-secondary px-3 py-1.5 text-xs" @click="startEdit">
                <AppIcon name="pencil" :size="13" /> Ubah judul, catatan &amp; tenggat
              </button>
            </div>
            <p class="mt-2 text-sm whitespace-pre-line text-slate-500 dark:text-slate-400">{{ task.note || defaultNote }}</p>
          </div>
        </template>

        <form v-else class="mt-4 space-y-4" @submit.prevent="saveEdit">
          <div>
            <label for="edit-title" class="form-label">Judul tugas</label>
            <input id="edit-title" v-model="draftTitle" class="form-input" :class="{ 'form-input-error': editError }" maxlength="120" />
            <p v-if="editError" class="form-error">{{ editError }}</p>
          </div>
          <div>
            <label for="edit-note" class="form-label">Catatan / langkah berikutnya</label>
            <textarea id="edit-note" v-model="draftNote" rows="4" class="form-input resize-y" placeholder="Apa langkah kecil berikutnya?" />
          </div>
          <div class="sm:max-w-[13rem]">
            <label for="edit-due" class="form-label">Tenggat <span class="font-normal text-slate-500 dark:text-slate-400">(opsional)</span></label>
            <input id="edit-due" v-model="draftDue" type="date" class="form-input" />
          </div>
          <div class="flex gap-2">
            <button type="submit" class="btn-primary">Simpan</button>
            <button type="button" class="btn-secondary" @click="editing = false">Batal</button>
          </div>
        </form>

        <div v-if="!editing" class="mt-6 flex flex-col gap-3 border-t border-slate-100 dark:border-slate-800 pt-6 sm:flex-row">
          <button type="button" :class="task.done ? 'btn-secondary' : 'btn-primary'" @click="handleToggle">
            <AppIcon :name="task.done ? 'circle' : 'check'" :size="16" />
            {{ task.done ? 'Tandai belum selesai' : 'Tandai selesai' }}
          </button>
          <button type="button" class="btn-danger" @click="confirmDelete = true">
            <AppIcon name="trash" :size="16" /> Hapus tugas
          </button>
        </div>
      </article>

      <p class="mt-5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <AppIcon name="check-circle" :size="15" class="text-indigo-600 dark:text-indigo-400" /> Tidak perlu semuanya sekaligus. Satu langkah tetap berarti.
      </p>
    </template>

    <EmptyState v-else class="mt-5" title="Tugas tidak ditemukan" description="Mungkin tugas ini sudah dihapus.">
      <RouterLink :to="{ name: 'tasks' }" class="btn-primary mt-5">Kembali ke Daftar Tugas</RouterLink>
    </EmptyState>

    <ConfirmModal
      :open="confirmDelete"
      title="Hapus tugas ini?"
      :message="task ? `“${task.title}” akan dihapus. Kamu masih bisa mengurungkannya beberapa detik setelah menghapus.` : ''"
      confirm-text="Ya, hapus"
      icon="trash"
      @confirm="handleDelete"
      @cancel="confirmDelete = false"
    />
  </div>
</template>
