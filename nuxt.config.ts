// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-11-06',
  
  future: {
    compatibilityVersion: 4,
  },

  devtools: { enabled: false },
  
  modules: ['@nuxtjs/tailwindcss'],

  tailwindcss: {
    exposeConfig: true,
    viewer: true,
  }
})