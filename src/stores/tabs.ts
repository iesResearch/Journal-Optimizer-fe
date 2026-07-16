import { defineStore } from 'pinia'

type Tabs = 'homePage' | 'aiSearch'

export const useTabsStore = defineStore('useTabsStore', () => {
  // state
  const tabsIndex = ref<Record<Tabs, number>>({
    homePage: 0,
    aiSearch: 0,
  })

  // actions
  function switchTabToIndex(tabName: Tabs, index: number) {
    tabsIndex.value[tabName] = index
  }

  return {
    tabsIndex,
    switchTabToIndex,
  }
})
