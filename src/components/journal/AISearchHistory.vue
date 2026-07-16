<script setup lang="ts">
import type { AISearchHistoryItem } from '@/api/apiAISearchHistory'
import { formatDateTime, formatRelativeTime } from '@/utils/formatDate'
import { useMinLoading } from '@/utils/useMinLoading'

const aiSearchStore = useAISearchStore()
getFirstPageHistory()

const target = ref(null)
const targetIsVisible = useElementVisibility(target)
const isLoadingList = useMinLoading(computed(() => aiSearchStore.loading.searchHistory), 500)

const hasNoData = computed(() => {
  return aiSearchStore.loading.searchHistory === false
    && (aiSearchStore.searchHistory == null || aiSearchStore.searchHistory.list.length === 0)
})

const statusText = computed(() => {
  if (aiSearchStore.searchHistory == null && isLoadingList.value) {
    return 'Loading...'
  }
  else if (aiSearchStore.searchHistory && aiSearchStore.searchHistory.list.length > 0) {
    return `(${aiSearchStore.searchHistory.list.length} / ${aiSearchStore.searchHistory.totalItems}) records loaded`
  }
  return ''
})

function getFirstPageHistory() {
  aiSearchStore.getAISearchHistory(1)
}

function formatHistoryDateString(dateString: string) {
  return `${formatDateTime(dateString)} about ${formatRelativeTime(dateString)}`
}

function handleHistoryItemClick(item: AISearchHistoryItem) {
  aiSearchStore.setSelectedHistoryItem(item)
}

watch(targetIsVisible, () => {
  if (targetIsVisible.value === true
    && aiSearchStore.searchHistory
    && aiSearchStore.searchHistory.page < aiSearchStore.searchHistory.totalPages
    && isLoadingList.value !== true) {
    aiSearchStore.getAISearchHistory(aiSearchStore.searchHistory.page + 1)
  }
})
</script>

<template>
  <HomeTabContentWrapper>
    <template #header>
      <div class="flex items-center gap-x-2">
        <p class="text-base">
          Your Query History
        </p>
        <div class="ml-auto flex justify-between gap-x-2">
          <Button
            v-tooltip.top="'Refresh'"
            icon="pi pi-refresh"
            rounded
            @click="getFirstPageHistory"
          />
        </div>
      </div>
    </template>

    <template #body>
      <div class="relative min-h-full flex flex-col bg-white p-2">
        <div v-if="hasNoData" class="flex flex-grow items-center justify-center">
          <p class="text-xl text-gray-600">
            No Data
          </p>
        </div>
        <div v-else>
          <ul class="space-y-4">
            <li v-for="item in aiSearchStore.searchHistory?.list" :key="item.id" class="border-b-1 border-gray-200 border-b-solid pb-4 last:border-0">
              <div
                class="line-clamp-2 cursor-pointer text-gray-800 font-medium hover:text-blue-600"
                @click="handleHistoryItemClick(item)"
              >
                {{ item.query }}
              </div>
              <div class="mt-1 text-xs text-gray-600">
                {{ formatHistoryDateString(item.timestamp) }}
              </div>
            </li>
          </ul>
          <div ref="target" class="h-1px" />
          <!-- <div ref="target" class="mt-6 flex items-center justify-center">
            <p
              :class="[isAllDataLoaded ? 'visible' : 'invisible']"
              class="select-none py-1 text-center text-xs text-gray-600 uppercase"
            >
              All data loaded
            </p>
          </div> -->
          <Transition
            mode="out-in"
            enter-from-class="opacity-0"
            leave-to-class="opacity-0"
            enter-active-class="transition-opacity duration-200"
            leave-active-class="transition-opacity duration-200"
          >
            <div v-if="isLoadingList" class="sticky bottom-0 max-h-0 flex justify-center">
              <LoadingCube
                class="bottom-10 scale-50 text-blue-700 !absolute !h-0"
              />
            </div>
          </Transition>
        </div>
      </div>
    </template>

    <template #footer>
      <div class="h-50px flex items-end justify-center">
        <!-- <Button
          class="compare-btn !h-50px"
          pt:label="!tracking-wider !font-bold"
          label="Lalala"
          :loading="loading"
        /> -->
        <p
          v-if="statusText"
          class="select-none py-1 text-sm text-gray-600 uppercase"
        >
          {{ statusText }}
        </p>
      </div>
    </template>
  </HomeTabContentWrapper>
</template>

<style scoped>

</style>
