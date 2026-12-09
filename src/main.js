import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './composables/useTheme' // terapkan tema tersimpan sejak awal, termasuk di halaman Masuk/Daftar
import './styles/main.css'

createApp(App).use(router).mount('#app')
