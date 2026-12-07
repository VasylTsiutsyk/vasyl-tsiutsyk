export default defineNuxtConfig({
  compatibilityDate: '2024-11-07',
  devtools: { enabled: false },
  css: ['~/assets/styles/index.scss'],
  vite: {
    css: {
      preprocessorOptions: {
        scss: { api: 'modern-compiler' },
      },
    },
  },
  nitro: { prerender: { failOnError: true } },
  app: {
    baseURL: '/vasyl-tsiutsyk/',
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Vasyl Tsiutsyk | Frontend Developer for Agencies',
      meta: [
        { name: 'description', content: 'HTML, CSS, Vue and Nuxt development for agencies, design studios, and product teams. Explore selected work and get in touch with Vasyl Tsiutsyk.' },
        { property: 'og:title', content: 'Vasyl Tsiutsyk | Frontend Developer for Agencies' },
        { property: 'og:description', content: 'HTML, CSS, Vue and Nuxt development for agencies, design studios, and product teams.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: 'https://vasyltsiutsyk.github.io/vasyl-tsiutsyk/me.webp' },
        { property: 'og:url', content: 'https://vasyltsiutsyk.github.io/vasyl-tsiutsyk/' },
      ],
      link: [
        { rel: 'canonical', href: 'https://vasyltsiutsyk.github.io/vasyl-tsiutsyk/' },
        { rel: 'icon', type: 'image/x-icon', href: '/vasyl-tsiutsyk/favicon.ico' },
      ],
    },
  },
});
