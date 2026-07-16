import { defineStore } from 'pinia'
import { useToast } from 'primevue/usetoast'

export const useToastStore = defineStore('toast', {
  state: () => ({
    toast: useToast(),
  }),
  actions: {
    global({ severity, summary, detail, life = 5000 } = {}) {
      this.toast.add({ severity, summary, detail, life, group: 'global' })
    },
  },
})
