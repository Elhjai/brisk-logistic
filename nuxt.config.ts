// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  
  css: ['aos/dist/aos.css'],
  
  modules: [
    '@nuxtjs/tailwindcss'
  ],

  app: {
    head: {
      title: 'Brisk Logistic - Global Cargo Shipping Solutions',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { 
          name: 'description', 
          content: 'Brisk Logistic provides reliable global cargo shipping and logistics solutions. Fast, secure, and efficient transportation services worldwide.' 
        }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://api.fontshare.com' },
        { 
          rel: 'stylesheet', 
          href: 'https://api.fontshare.com/v2/css?f[]=satoshi@900,700,500,400,300&display=swap' 
        }
      ]
    }
  },

  compatibilityDate: '2024-10-14'
})