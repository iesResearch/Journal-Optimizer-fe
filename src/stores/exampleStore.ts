import { acceptHMRUpdate, defineStore } from 'pinia'

export const useExampleStore = defineStore('useExampleStore', () => {
  const a = ref('')
  const b = computed(() => `${a.value}b`)

  return {
    a,
    b,
  }
})

if (import.meta.hot)
  import.meta.hot.accept(acceptHMRUpdate(useExampleStore, import.meta.hot))
