const siteUrl = 'https://vasyltsiutsyk.github.io/vasyl-tsiutsyk/';
const siteTitle = 'Vasyl Tsiutsyk | HTML/CSS & Vue/Nuxt Frontend Developer';
const siteDescription =
  'Professional, responsive, accessible and semantic HTML/CSS implementation, plus Vue and Nuxt frontend development for agencies and product teams.';
const previewImage = `${siteUrl}me.webp`;

export default defineNuxtConfig({
  compatibilityDate: '2026-12-07',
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
      title: siteTitle,
      script: [
        {
          innerHTML:
            "try{const theme=localStorage.getItem('theme');if(theme==='dark'||theme==='light')document.documentElement.dataset.theme=theme}catch{}",
          tagPosition: 'head',
        },
      ],
      meta: [
        { name: 'description', content: siteDescription },
        { name: 'author', content: 'Vasyl Tsiutsyk' },
        { property: 'og:title', content: siteTitle },
        { property: 'og:description', content: siteDescription },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Vasyl Tsiutsyk' },
        { property: 'og:image', content: previewImage },
        { property: 'og:image:width', content: '640' },
        { property: 'og:image:height', content: '640' },
        { property: 'og:image:alt', content: 'Portrait of Vasyl Tsiutsyk' },
        { property: 'og:url', content: siteUrl },
        { name: 'twitter:card', content: 'summary' },
        { name: 'twitter:title', content: siteTitle },
        { name: 'twitter:description', content: siteDescription },
        { name: 'twitter:image', content: previewImage },
        { name: 'twitter:image:alt', content: 'Portrait of Vasyl Tsiutsyk' },
      ],
      link: [
        { rel: 'canonical', href: siteUrl },
        { rel: 'icon', type: 'image/x-icon', href: '/vasyl-tsiutsyk/favicon.ico' },
      ],
    },
  },
});
