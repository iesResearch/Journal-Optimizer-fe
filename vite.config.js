import path from 'node:path'
import Vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'
import AutoImport from 'unplugin-auto-import/vite'
import IconsResolver from 'unplugin-icons/resolver'
import Icons from 'unplugin-icons/vite'
// import { PrimeVueResolver } from 'unplugin-vue-components/resolvers'
import { PrimeVueResolver } from '@primevue/auto-import-resolver'
import Components from 'unplugin-vue-components/vite'
import { defineConfig } from 'vite'
import webfontDownload from 'vite-plugin-webfont-dl'

export default defineConfig({
  server: {
    fs: {
      strict: false,
      allow: ['.'],
    },
    port: 3000,
  },
  plugins: [
    Vue(),
    UnoCSS(),
    AutoImport({
      imports: [
        'vue',
        'vue-router',
        '@vueuse/core',
      ],
      dirs: [
        './src/api',
        './src/stores',
      ],
      eslintrc: {
        enabled: true,
      },
    }),
    Components({
      dts: true,
      resolvers: [
        PrimeVueResolver(),
        // auto import icons
        // https://github.com/antfu/unplugin-icons
        IconsResolver({
          prefix: false,
        }),
      ],
    }),

    Icons({
      scale: 1.5,
      compiler: 'vue3',
    }),

    webfontDownload([
      'https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap',
    ]),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
