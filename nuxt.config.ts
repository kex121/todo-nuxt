import { defineNuxtConfig } from 'nuxt/config';

export default defineNuxtConfig({
  ssr: true,
  devtools: { enabled: false },

  modules: ['@nuxt/eslint'],

  spaLoadingTemplate: false,

  nitro: {
    compressPublicAssets: true,
    minify: true,
  },

  app: {
    head: {
      title: 'TODO',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Приложение для заметок' },
        { charset: 'utf-8' },
      ],
      htmlAttrs: {
        lang: 'ru',
      },
    },
    pageTransition: false,
    layoutTransition: false,
  },
});
