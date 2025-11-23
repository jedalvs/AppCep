<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 p-8">
    <div class="max-w-6xl mx-auto">
      <!-- Hero Section -->
      <div class="text-center text-white mb-16">
        <h1 class="text-6xl font-bold mb-4">
          🚀 Nuxt 4
        </h1>
        <p class="text-2xl mb-8">
          O futuro do desenvolvimento web está aqui!
        </p>
        <div class="flex gap-4 justify-center flex-wrap">
          <button 
            @click="increment" 
            class="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Contador: {{ count }}
          </button>
          <button 
            @click="decrement" 
            class="bg-purple-900 text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-800 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Decrementar
          </button>
          <NuxtLink 
            to="/produtos"
            class="bg-green-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-600 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            🛍️ Ver Produtos
          </NuxtLink>
        </div>
      </div>

      <!-- Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div class="bg-white rounded-xl shadow-2xl p-6 hover:scale-105 transition-transform duration-300">
          <div class="text-4xl mb-4">⚡</div>
          <h3 class="text-xl font-bold mb-2 text-gray-800">Super Rápido</h3>
          <p class="text-gray-600">Performance otimizada com Vite e Rolldown</p>
        </div>

        <div class="bg-white rounded-xl shadow-2xl p-6 hover:scale-105 transition-transform duration-300">
          <div class="text-4xl mb-4">🎨</div>
          <h3 class="text-xl font-bold mb-2 text-gray-800">Tailwind CSS</h3>
          <p class="text-gray-600">Estilização moderna e responsiva</p>
        </div>

        <div class="bg-white rounded-xl shadow-2xl p-6 hover:scale-105 transition-transform duration-300">
          <div class="text-4xl mb-4">🔥</div>
          <h3 class="text-xl font-bold mb-2 text-gray-800">TypeScript</h3>
          <p class="text-gray-600">Type-safe por padrão</p>
        </div>
      </div>

      <!-- Component Demo -->
      <div class="flex justify-center">
        <HelloWorld msg="Componente funcionando perfeitamente! 🎉" />
      </div>
    </div>
  </div>
</template>

<script setup>
const { count, increment, decrement } = useCounter()
</script>
