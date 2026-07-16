import { acceptHMRUpdate, defineStore } from 'pinia'

export const useSearchPaginationStore = defineStore('useSearchPaginationStore', () => {
  const firstItemIndex = ref(0)
  const currentPage = ref(1) // api 從 1 開始，primevue 組件從 0 開始
  const itemsPerPage = ref(10)
  const sortingOrder = ref('asc')
  const sortingField = ref('title')

  const apiPagination = computed(() => {
    return {
      num: itemsPerPage.value,
      page: currentPage.value,
      sort: sortingOrder.value,
      op: sortingField.value,
    }
  })

  function changeItemsPerPage(itemsPerPage: number) {
    const PAGE_START = 1
    const newPage = Math.floor(firstItemIndex.value / itemsPerPage) || PAGE_START // 至少第一頁
    const newFirstItemIndex = (newPage - PAGE_START) * itemsPerPage

    changePage(newPage, newFirstItemIndex)
  }

  function changePage(page: number, _firstItemIndex: number) {
    currentPage.value = page
    firstItemIndex.value = _firstItemIndex
  }

  function resetPagination() {
    firstItemIndex.value = 0
    currentPage.value = 1
  }

  function setSorting(order: string, field: string) {
    sortingOrder.value = order
    sortingField.value = field
  }

  return {
    firstItemIndex,
    currentPage,
    itemsPerPage,
    sortingOrder,
    sortingField,
    apiPagination,

    changePage,
    changeItemsPerPage,
    resetPagination,
    setSorting,
  }
})

if (import.meta.hot)
  import.meta.hot.accept(acceptHMRUpdate(useSearchPaginationStore, import.meta.hot))
