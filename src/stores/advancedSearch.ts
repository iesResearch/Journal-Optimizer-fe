import type { SearchHistoryItem } from '@/api/apiGetAdvancedSearchHistory'
import type { JournalAdvancedSearchItem } from '@/api/apiGetAdvancedSearchResult'
import type { SearchResultCategoryList, SearchResultPublisherList } from '@/api/apiGetSearchResult'
import { acceptHMRUpdate, defineStore } from 'pinia'

export const useAdvancedSearchStore = defineStore('useAdvancedSearchStore', () => {
  const advancedSearchFilterStore = useAdvancedSearchFilterStore()
  const searchFilterStore = useSearchFilterStore()

  const searchText = ref('')
  const searchItems = ref<JournalAdvancedSearchItem[]>([])
  const searchHistory = ref<{
    list: SearchHistoryItem[]
    totalItems: number
    page: number
    pageSize: number
    totalPages: number
  } | null>(null)

  const searchResultPublisherList = shallowRef<SearchResultPublisherList>([])
  const searchResultCategoryList = shallowRef<SearchResultCategoryList>([])

  const hasSearchItems = computed(() => searchItems.value.length > 0)
  const selectedKeys = computed(() => searchFilterStore.getApiFilterPayload(Array.from(advancedSearchFilterStore.selectedFilterKeys)))

  const filteredSearchResult = computed(() => {
    const filter = selectedKeys.value

    const filteredList = searchItems.value.filter((item): boolean => {
      const publisher_ok = filter.publisher ? advancedSearchFilterStore.selectedFilterKeys.has(`p-${item.publisher}`) : true
      const category_ok = filter.category ? item.categories.some(e => advancedSearchFilterStore.selectedFilterKeys.has(`c-${e.name}`)) : true
      const openAccess_ok = filter.openAccess ? filter.openAccess.includes(item.isOpenAccess ? 'Y' : 'N') : true
      const sjr_ok = filter.SJR ? filter.SJR.includes(item.sjrBestQuartile) : true
      let fee_ok = true

      const feeValue = item.APC.find(e => e.label === advancedSearchFilterStore.feeCurrency)?.fee
      if (advancedSearchFilterStore.useFeeRange) {
        if (!feeValue) {
          fee_ok = false
        }
        else if (advancedSearchFilterStore.useFeeMax
          && feeValue > advancedSearchFilterStore.feeRange[1]) {
          fee_ok = false
        }
        else if (advancedSearchFilterStore.useFeeMin
          && feeValue < advancedSearchFilterStore.feeRange[0]) {
          fee_ok = false
        }
      }

      return publisher_ok && category_ok && openAccess_ok && sjr_ok && fee_ok
    })

    return filteredList
  })

  const loading = reactive({
    advancedSearching: false,
    searchHistory: false,
  })

  async function advancedSearch() {
    if (loading.advancedSearching || searchText.value === '') {
      return
    }
    loading.advancedSearching = true

    let noResultFound = true
    const result = await apiGetAdvancedSearchResult(searchText.value)
    console.log('apiGetAdvancedSearchResult result', result)
    if (result.ok) {
      searchItems.value = result.data.searchResultList
      searchResultPublisherList.value = result.data.searchResultPublisherList
      searchResultCategoryList.value = result.data.searchResultCategoryList

      if (result.data.searchResultList.length > 0) {
        noResultFound = false
      }

      const historyResult = await apiGetAdvancedSearchHistory(1, 1)
      if (historyResult.ok && searchHistory.value) {
        const latestSearchHistory = historyResult.data.searchHistoryList[0]
        if (latestSearchHistory && !searchHistory.value.list.some(item => item.id === latestSearchHistory.id)) {
          searchHistory.value.list = [latestSearchHistory, ...searchHistory.value.list]
        }
      }
    }

    loading.advancedSearching = false

    return {
      searchItems: searchItems.value,
      noResultFound,
    }
  }

  async function getAdvancedSearchHistory(page: number) {
    if (loading.searchHistory) {
      return
    }
    loading.searchHistory = true

    const result = await apiGetAdvancedSearchHistory(page)
    if (result.ok) {
      let list: SearchHistoryItem[] = []

      if (page === 1) {
        list = result.data.searchHistoryList
      }
      else {
        // 因為 advancedSearch 會抓一個最新的紀錄
        // 然後手動把它加到 searchHistory list 最前面
        // 新抓的 page 裡面的後面幾個 item 就會是重複的
        // 所以這裡要處理每個 item 的 id 是唯一的
        // Create a unique list by id using Map
        const existingItems = new Map(
          (searchHistory.value?.list ?? []).map(item => [item.id, item]),
        )

        // Add new items, overwriting any duplicates
        result.data.searchHistoryList.forEach((item) => {
          existingItems.set(item.id, item)
        })

        list = Array.from(existingItems.values())
      }

      searchHistory.value = {
        list,
        totalItems: result.data.totalItems,
        page: result.data.page,
        pageSize: result.data.pageSize,
        totalPages: result.data.totalPages,
      }
    }

    loading.searchHistory = false
  }

  function reset() {
    searchText.value = ''
    searchItems.value = []
    searchHistory.value = null
    searchResultPublisherList.value = []
    searchResultCategoryList.value = []
    loading.advancedSearching = false
    loading.searchHistory = false
  }

  return {
    searchText,
    searchItems,
    searchHistory,
    hasSearchItems,
    loading,
    searchResultPublisherList,
    searchResultCategoryList,
    filteredSearchResult,

    advancedSearch,
    getAdvancedSearchHistory,
    reset,
  }
})

if (import.meta.hot)
  import.meta.hot.accept(acceptHMRUpdate(useAdvancedSearchStore, import.meta.hot))
