import { definePreset, palette } from '@primevue/themes'
// primevue
import Aura from '@primevue/themes/aura'
import PrimeVue from 'primevue/config'
import ToastService from 'primevue/toastservice'
import { createApp } from 'vue'
import { configure } from 'vue-gtag'
import App from './App.vue'
import router from './router/index'
import { pinia } from './stores'
// css reset
import '@unocss/reset/tailwind.css'
import 'primeicons/primeicons.css'
// unocss
import 'virtual:uno.css'
import 'virtual:unocss-devtools'
// my style
import './styles/index.css'

const MyPrimeVuePreset = definePreset(Aura, {
  semantic: {
    // primary: palette('{sky}'),
    primary: palette('#2978b5'),
    secondary: palette('#6e8ca4'),
  },
})

/** @type {import('primevue/config').PrimeVueConfiguration} */
const primeVueConfig = {
  // unstyled: true,
  theme: {
    preset: MyPrimeVuePreset,
    options: {
      prefix: 'p',
      // 不要 dark mode
      darkModeSelector: false, // 不要預設 dark mode 的東西
      cssLayer: false, // 用 true 會怪怪的
    },
  },
  ripple: true,
  pt: {
    // 沒有 tooltip
    // tooltip: {
    //   root: '!max-w-[300px]',
    // },
  },
}

configure({
  tagId: 'G-KM8YHXK6CS',
})

createApp(App)
  .use(PrimeVue, primeVueConfig)
  .use(router)
  .use(pinia)
  .use(ToastService)
  .mount('#app')
