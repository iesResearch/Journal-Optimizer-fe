import type { apiGetSearchResultParams, JournalSearchItem, SearchResultCategoryList, SearchResultPublisherList } from '@/api/apiGetSearchResult'
import { defineStore } from 'pinia'

export const useJournalSearchStore = defineStore('journalSearch', () => {
  const searchKeyword = ref('')
  const searchResultList = shallowRef<JournalSearchItem[]>([])
  const searchResultPublisherList = shallowRef<SearchResultPublisherList>([])
  const searchResultCategoryList = shallowRef<SearchResultCategoryList>([])
  const totalResults = ref<number>()

  const loading = reactive({
    list: false,
    filterList: false,
  })

  const searchResultFeeRange = ref({ min: 0, max: 1000, enable: false, currency: 'USD' })

  const hasSearchResult = computed(() => totalResults.value != null)
  const isUsingSearchHelper = computed(() => searchKeyword.value === '*')

  async function getSearchResult(options: apiGetSearchResultParams) {
    try {
      loading.list = true
      searchKeyword.value = options.keyword
      searchResultList.value = []

      const response = await apiGetSearchResult(options)

      if (!response.ok) {
        if (response.reason === 'cancel') {
          return
        }

        loading.list = false
        loading.filterList = false
        totalResults.value = undefined

        return {
          searchResultList: [],
          totalResults: 0,
          searchResultPublisherList: [],
          searchResultCategoryList: [],
        }
      }

      loading.list = false
      loading.filterList = false

      const result = {
        searchResultList: response.data.searchResultList,
        totalResults: response.data.totalResults,
        searchResultPublisherList: response.data.searchResultPublisherList,
        searchResultCategoryList: response.data.searchResultCategoryList,
      }

      console.log('getSearchResult', {
        result,
        options,
      })

      return result
    }
    catch (err) {
      console.error('getSearchResult', err)
      loading.list = false
      loading.filterList = false
      totalResults.value = undefined
      return {
        searchResultList: [],
        totalResults: 0,
        searchResultPublisherList: [],
        searchResultCategoryList: [],
      }
    }
  }
  function startLoadingFilterList() {
    loading.filterList = true
  }

  function updateSearchResult(options: {
    searchResultList: JournalSearchItem[]
    totalResults: number | undefined
    searchResultPublisherList: SearchResultPublisherList
    searchResultCategoryList: SearchResultCategoryList
    shouldUpdateFilterList?: boolean
  }) {
    searchResultList.value = options.searchResultList
    totalResults.value = options.totalResults

    if (options.shouldUpdateFilterList) {
      searchResultPublisherList.value = options.searchResultPublisherList
      searchResultCategoryList.value = options.searchResultCategoryList
    }
  }

  return {
    searchKeyword,
    searchResultList,
    searchResultPublisherList,
    searchResultCategoryList,
    totalResults,
    loading,
    searchResultFeeRange,
    hasSearchResult,
    isUsingSearchHelper,
    getSearchResult,
    startLoadingFilterList,
    updateSearchResult,
  }
})
