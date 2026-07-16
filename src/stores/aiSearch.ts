import type { AISearchHistoryItem } from '@/api/apiAISearchHistory'
import { acceptHMRUpdate, defineStore } from 'pinia'
import { apiAISearch } from '@/api/apiAISearch'
import { apiAISearchHistory } from '@/api/apiAISearchHistory'

export interface ChatMessage {
  type: 'user' | 'assistant'
  content: string
}

export const useAISearchStore = defineStore('useAISearchStore', () => {
  const HISTORY_PAGE_SIZE = 20

  const searchHistory = ref<{
    list: AISearchHistoryItem[]
    totalItems: number
    page: number
    pageSize: number
    totalPages: number
  } | null>(null)

  const selectedHistoryItem = ref<AISearchHistoryItem | null>(null)

  const messages = ref<ChatMessage[]>([])
  const errorMessage = ref('')

  const loading = reactive({
    searchHistory: false,
    search: false,
  })

  async function getAISearchHistory(page: number) {
    if (loading.searchHistory) {
      return
    }
    loading.searchHistory = true

    const result = await apiAISearchHistory(page, HISTORY_PAGE_SIZE)
    if (result.ok) {
      let list: AISearchHistoryItem[] = []

      if (page === 1) {
        list = result.data.searchHistoryList
      }
      else {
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

  function setSelectedHistoryItem(item: AISearchHistoryItem | null) {
    selectedHistoryItem.value = item
  }

  function loadHistoryItem(item: AISearchHistoryItem) {
    messages.value = [
      {
        type: 'user',
        content: item.query,
      },
      {
        type: 'assistant',
        content: item.full_response || '',
      },
    ]
  }

  async function aiSearch(question: string) {
    if (loading.search || !question.trim()) {
      return
    }

    const userQuestion = question.trim()
    errorMessage.value = ''

    messages.value.push({
      type: 'user',
      content: userQuestion,
    })

    messages.value.push({
      type: 'assistant',
      content: '',
    })

    loading.search = true
    const assistantMessageIndex = messages.value.length - 1
    const assistantMessage = messages.value[assistantMessageIndex]

    if (!assistantMessage) {
      loading.search = false
      return
    }

    const result = await apiAISearch(
      { question: userQuestion },
      {
        onChunk: (chunk) => {
          assistantMessage.content = chunk.full_response
        },
        onComplete: async (finalChunk) => {
          if (finalChunk.status === 'error') {
            if (finalChunk.error_code === 'USAGE_LIMIT_EXCEEDED') {
              errorMessage.value = 'Usage limit exceeded'
            }
            else {
              errorMessage.value = 'An error occurred'
            }

            assistantMessage.content += `\n\nError: ${errorMessage.value}`
            loading.search = false

            return
          }

          assistantMessage.content = finalChunk.full_response
          loading.search = false

          // Fetch latest history item after search completes
          const historyResult = await apiAISearchHistory(1, 1)
          if (historyResult.ok) {
            const latestSearchHistory = historyResult.data.searchHistoryList[0]
            if (latestSearchHistory) {
              if (searchHistory.value) {
                // Add new item if it doesn't exist
                if (!searchHistory.value.list.some(item => item.id === latestSearchHistory.id)) {
                  searchHistory.value.list = [latestSearchHistory, ...searchHistory.value.list]
                }
                // Only update totalItems since we're fetching with pageSize=1
                // page, pageSize, and totalPages should remain from the last full fetch
                searchHistory.value.totalItems = historyResult.data.totalItems
              }
              else {
                // Initialize searchHistory if it doesn't exist
                searchHistory.value = {
                  list: [latestSearchHistory],
                  totalItems: historyResult.data.totalItems,
                  page: historyResult.data.page,
                  pageSize: historyResult.data.pageSize,
                  totalPages: historyResult.data.totalPages,
                }
              }
            }
          }
        },
        onError: (error) => {
          errorMessage.value = error.message || 'An error occurred'
          assistantMessage.content = `Error: ${errorMessage.value}`
          loading.search = false
        },
      },
    )

    if (!result.ok && result.reason !== 'cancel') {
      errorMessage.value = 'Failed to get response'
      assistantMessage.content = `Error: ${errorMessage.value}`
      loading.search = false
    }
  }

  function reset() {
    searchHistory.value = null
    selectedHistoryItem.value = null
    messages.value = []
    errorMessage.value = ''
    loading.search = false
  }

  return {
    searchHistory,
    selectedHistoryItem,
    messages,
    errorMessage,
    loading,
    getAISearchHistory,
    setSelectedHistoryItem,
    loadHistoryItem,
    aiSearch,
    reset,
  }
})

if (import.meta.hot)
  import.meta.hot.accept(acceptHMRUpdate(useAISearchStore, import.meta.hot))
