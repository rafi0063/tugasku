<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-slate-200/70">
    <div class="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <p>© {{ year }} TugasKu · Satu tugas, satu langkah.</p>
      <p>Dibuat untuk hari yang lebih terarah.</p>
    </div>
  </footer>
</template>
