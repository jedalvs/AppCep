<template>
  <div class="min-h-screen bg-gray-50 flex justify-center p-8 pt-32">
    <div class="max-w-md w-full">
      <h1 class="text-3xl font-bold text-gray-800 mb-8 text-center">Busca de CEP</h1>
      
      <div class="bg-white rounded-lg shadow-md p-6">
        <div class="flex gap-4 items-center justify-center">
          <BaseInput 
            v-model="cepValue"
            placeholder="Digite o CEP"
          />
          <BaseButton 
            text="Buscar"
            variant="red"
            @click="handleSearch"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import BaseInput from '~/components/BaseInput.vue'
import BaseButton from '~/components/BaseButton.vue'

const cepValue = ref('')
const { cepData, loading, error, searchCep } = useCep()

const handleSearch = async () => {
  if (cepValue.value.trim()) {
    await searchCep(cepValue.value)
  }
}
</script>