export default defineNuxtRouteMiddleware((to, from) => {
  // Exemplo de middleware de autenticação
  const isAuthenticated = false // Substitua pela sua lógica de autenticação

  if (!isAuthenticated && to.path !== '/login') {
    return navigateTo('/login')
  }
})
