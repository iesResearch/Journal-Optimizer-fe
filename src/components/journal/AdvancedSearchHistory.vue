<script setup lang="ts">
import { formatDateTime, formatRelativeTime } from '@/utils/formatDate'
import { useMinLoading } from '@/utils/useMinLoading'

const advancedSearchStore = useAdvancedSearchStore()
getFirstPageHistory()

const target = ref(null)
const targetIsVisible = useElementVisibility(target)
const isLoadingList = useMinLoading(computed(() => advancedSearchStore.loading.searchHistory), 500)

const hasNoData = computed(() => {
  return advancedSearchStore.loading.searchHistory === false
    && (advancedSearchStore.searchHistory == null || advancedSearchStore.searchHistory.list.length === 0)
})
// const isAllDataLoaded = computed(() => {
//   return isLoadingList.value === false
//     && advancedSearchStore.searchHistory
//     && advancedSearchStore.searchHistory.list.length === advancedSearchStore.searchHistory.totalItems
// })

const statusText = computed(() => {
  if (advancedSearchStore.searchHistory == null && isLoadingList.value) {
    return 'Loading...'
  }
  else if (advancedSearchStore.searchHistory && advancedSearchStore.searchHistory.list.length > 0) {
    return `(${advancedSearchStore.searchHistory.list.length} / ${advancedSearchStore.searchHistory.totalItems}) records loaded`
  }
  return ''
})

const showMoreMap = ref(new Map<string, boolean>())

function getFirstPageHistory() {
  advancedSearchStore.getAdvancedSearchHistory(1)
}

function formatHistoryDateString(dateString: string) {
  return `${formatDateTime(dateString)} about ${formatRelativeTime(dateString)}`
}

watch(targetIsVisible, (newValue, oldValue) => {
  if (targetIsVisible.value === true
    && advancedSearchStore.searchHistory
    && advancedSearchStore.searchHistory.page < advancedSearchStore.searchHistory.totalPages
    && isLoadingList.value !== true) {
    advancedSearchStore.getAdvancedSearchHistory(advancedSearchStore.searchHistory.page + 1)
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
            <li v-for="item in advancedSearchStore.searchHistory?.list" :key="item.id">
              <div
                :class="[showMoreMap.get(item.id) ? 'line-clamp-none' : 'line-clamp-2']"
                class="cursor-pointer"
                @click="showMoreMap.set(item.id, !showMoreMap.get(item.id))"
              >
                {{ item.query }}
              </div>
              <div class="text-xs text-gray-700">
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
