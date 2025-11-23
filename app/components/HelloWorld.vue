<template>
  <div class="bg-white rounded-2xl shadow-2xl p-8 max-w-md">
    <h2 class="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-4">
      {{ msg }}
    </h2>
    <p class="text-gray-600">
      Este é um componente reutilizável criado em <code class="bg-purple-100 text-purple-800 px-2 py-1 rounded">app/components/</code>
    </p>
  </div>
</template>

<script setup>
defineProps({
  msg: {
    type: String,
    default: 'Olá Mundo!'
  }
})
</script>
