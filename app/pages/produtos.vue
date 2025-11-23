<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow-md">
      <div class="max-w-7xl mx-auto px-4 py-6">
        <div class="flex justify-between items-center">
          <h1 class="text-3xl font-bold text-gray-900">🛍️ Nossos Produtos</h1>
          <NuxtLink to="/" class="text-purple-600 hover:text-purple-800 font-semibold">
            ← Voltar
          </NuxtLink>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 py-12">
      <!-- Filtros -->
      <div class="mb-8 flex gap-4 flex-wrap">
        <button 
          v-for="categoria in categorias" 
          :key="categoria"
          @click="filtroAtivo = categoria"
          :class="[
            'px-6 py-2 rounded-full font-semibold transition-all duration-300',
            filtroAtivo === categoria 
              ? 'bg-purple-600 text-white shadow-lg' 
              : 'bg-white text-gray-700 hover:bg-gray-100'
          ]"
        >
          {{ categoria }}
        </button>
      </div>

      <!-- Grid de Produtos -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="produto in produtosFiltrados" 
          :key="produto.id"
          class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
        >
          <!-- Imagem do Produto -->
          <div :class="['h-48 flex items-center justify-center text-6xl', produto.cor]">
            {{ produto.emoji }}
          </div>

          <!-- Informações do Produto -->
          <div class="p-6">
            <div class="flex justify-between items-start mb-2">
              <h3 class="text-xl font-bold text-gray-900">{{ produto.nome }}</h3>
              <span class="bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">
                {{ produto.categoria }}
              </span>
            </div>
            
            <p class="text-gray-600 mb-4">{{ produto.descricao }}</p>
            
            <div class="flex justify-between items-center">
              <span class="text-2xl font-bold text-purple-600">
                R$ {{ produto.preco.toFixed(2) }}
              </span>
              <button class="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors duration-300">
                Comprar
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Mensagem quando não há produtos -->
      <div v-if="produtosFiltrados.length === 0" class="text-center py-12">
        <p class="text-gray-500 text-xl">Nenhum produto encontrado nesta categoria.</p>
      </div>
    </main>
  </div>
</template>

<script setup>
const filtroAtivo = ref('Todos')

const categorias = ['Todos', 'Eletrônicos', 'Moda', 'Casa', 'Esportes']

const produtos = [
  {
    id: 1,
    nome: 'Smartphone Pro',
    descricao: 'Último modelo com câmera de 108MP',
    preco: 2999.99,
    categoria: 'Eletrônicos',
    emoji: '📱',
    cor: 'bg-blue-100'
  },
  {
    id: 2,
    nome: 'Notebook Gamer',
    descricao: 'RTX 4090, 32GB RAM, SSD 1TB',
    preco: 8999.99,
    categoria: 'Eletrônicos',
    emoji: '💻',
    cor: 'bg-purple-100'
  },
  {
    id: 3,
    nome: 'Tênis Running',
    descricao: 'Conforto e performance para corridas',
    preco: 499.99,
    categoria: 'Esportes',
    emoji: '👟',
    cor: 'bg-green-100'
  },
  {
    id: 4,
    nome: 'Camiseta Premium',
    descricao: '100% algodão, diversos tamanhos',
    preco: 89.99,
    categoria: 'Moda',
    emoji: '👕',
    cor: 'bg-pink-100'
  },
  {
    id: 5,
    nome: 'Relógio Smart',
    descricao: 'Monitor cardíaco e GPS integrado',
    preco: 1299.99,
    categoria: 'Eletrônicos',
    emoji: '⌚',
    cor: 'bg-indigo-100'
  },
  {
    id: 6,
    nome: 'Sofá Confort',
    descricao: '3 lugares, tecido premium',
    preco: 2499.99,
    categoria: 'Casa',
    emoji: '🛋️',
    cor: 'bg-yellow-100'
  },
  {
    id: 7,
    nome: 'Bola de Futebol',
    descricao: 'Oficial, tamanho profissional',
    preco: 149.99,
    categoria: 'Esportes',
    emoji: '⚽',
    cor: 'bg-orange-100'
  },
  {
    id: 8,
    nome: 'Óculos de Sol',
    descricao: 'Proteção UV, design moderno',
    preco: 299.99,
    categoria: 'Moda',
    emoji: '🕶️',
    cor: 'bg-gray-100'
  },
  {
    id: 9,
    nome: 'Luminária LED',
    descricao: 'Controle por app, RGB',
    preco: 199.99,
    categoria: 'Casa',
    emoji: '💡',
    cor: 'bg-amber-100'
  }
]

const produtosFiltrados = computed(() => {
  if (filtroAtivo.value === 'Todos') {
    return produtos
  }
  return produtos.filter(p => p.categoria === filtroAtivo.value)
})
</script>
