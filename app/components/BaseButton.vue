<template>
  <button
    @click="$emit('click')"
    :disabled="disabled"
    :class="buttonClasses"
  >
    <slot>{{ text }}</slot>
  </button>
</template>

<script setup>
const props = defineProps({
  text: {
    type: String,
    default: 'Botão'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  variant: {
    type: String,
    default: 'blue',
    validator: (value) => ['blue', 'red', 'green', 'gray'].includes(value)
  }
})

defineEmits(['click'])

const buttonClasses = computed(() => {
  const baseClasses = 'px-6 py-2 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
  
  const variantClasses = {
    blue: 'bg-blue-500 hover:bg-blue-600 focus:ring-blue-500',
    red: 'bg-red-500 hover:bg-red-600 focus:ring-red-500',
    green: 'bg-green-500 hover:bg-green-600 focus:ring-green-500',
    gray: 'bg-gray-500 hover:bg-gray-600 focus:ring-gray-500'
  }
  
  return `${baseClasses} ${variantClasses[props.variant]}`
})
</script>