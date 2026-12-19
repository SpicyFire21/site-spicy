import { createApp } from 'vue'
import { createPinia } from 'pinia'
import "./assets/styles/styles.css"
import { createI18n } from 'vue-i18n'
import fr from '@/locales/fr.json'
import en from '@/locales/en.json'

import App from './App.vue'
import router from './router'

const app = createApp(App)

const locale = localStorage.getItem("lang") || "fr"


const i18n = createI18n({
    legacy: false,
    locale,
    fallbackLocale: 'en',
    messages:{fr,en}
})

app.use(createPinia())
app.use(router)
app.use(i18n)

app.mount('#app')
