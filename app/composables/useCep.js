export const useCep = () => {
  const cepData = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const formatCep = (cep) => {
    // Remove caracteres não numéricos
    const cleanCep = cep.replace(/\D/g, '')
    
    // Formata com hífen se tiver 8 dígitos
    if (cleanCep.length === 8) {
      return cleanCep.replace(/(\d{5})(\d{3})/, '$1-$2')
    }
    
    return cleanCep
  }

  const validateCep = (cep) => {
    const cleanCep = cep.replace(/\D/g, '')
    return cleanCep.length === 8 && /^\d{8}$/.test(cleanCep)
  }

  const searchCep = async (cep) => {
    if (!validateCep(cep)) {
      error.value = 'CEP deve conter 8 dígitos'
      return false
    }

    loading.value = true
    error.value = null
    cepData.value = null

    try {
      const cleanCep = cep.replace(/\D/g, '')
      const response = await $fetch(`https://viacep.com.br/ws/${cleanCep}/json/`)
      
      if (response.erro) {
        error.value = 'CEP não encontrado'
        return false
      }

      cepData.value = response
      return true
    } catch (err) {
      error.value = 'Erro ao buscar CEP. Tente novamente.'
      return false
    } finally {
      loading.value = false
    }
  }

  const clearData = () => {
    cepData.value = null
    error.value = null
    loading.value = false
  }

  return {
    cepData: readonly(cepData),
    loading: readonly(loading),
    error: readonly(error),
    formatCep,
    validateCep,
    searchCep,
    clearData
  }
}