// Chrome DevTools probes this URL; keep it out of Nuxt's page router.
export default defineEventHandler((event) => sendNoContent(event));
