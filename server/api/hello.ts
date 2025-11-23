export default defineEventHandler((event) => {
  return {
    message: 'Olá do servidor Nuxt!',
    timestamp: new Date().toISOString()
  }
})
