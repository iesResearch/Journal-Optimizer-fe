<script setup lang="ts">
const journalSearchStore = useJournalSearchStore()
const searchFilterStore = useSearchFilterStore()
const searchPaginationStore = useSearchPaginationStore()

const isDirty = ref(false)
const progressBarRef = ref()
const DEBOUNCED_DELAY = 2000

watchEffect(() => {
  searchFilterStore.filterOptions = searchFilterStore.buildFilterOptions({
    publisher: journalSearchStore.searchResultPublisherList,
    category: journalSearchStore.searchResultCategoryList,
  })
})

async function applyFilters() {
  searchPaginationStore.resetPagination()
  journalSearchStore.startLoadingFilterList()

  const result = await journalSearchStore.getSearchResult({
    keyword: journalSearchStore.searchKeyword,
    pagination: searchPaginationStore.apiPagination,
    filters: searchFilterStore.getApiFilterPayload(Array.from(searchFilterStore.selectedFilterKeys)),
    feeRange: searchFilterStore.getApiFeePayload(),
  })

  if (result) {
    journalSearchStore.updateSearchResult({ ...result, shouldUpdateFilterList: true })
  }

  isDirty.value = false
}

const debouncedApplyFilter = useDebounceFn(() => {
  // 有可能 debounce 前先手動觸發了 onFilterChange
  if (!isDirty.value)
    return

  applyFilters()
}, DEBOUNCED_DELAY)

watch(() => searchFilterStore.selectedFilterKeys.size, () => {
  if (journalSearchStore.loading.filterList
    || searchFilterStore.flag.shouldPauseWatchingApplyFilter) {
    return
  }

  isDirty.value = true
  refreshProgressbar()
  debouncedApplyFilter()
})

function refreshProgressbar() {
  progressBarRef.value.classList.remove('progress-go-down')
  setTimeout(() => {
    progressBarRef.value.classList.add('progress-go-down')
  }, 0)
}

function resetFilter() {
  searchFilterStore.resetFilter()
  applyFilters()
}

function handleCheck(e: Event, key: string) {
  const isChecked = (e.target as HTMLInputElement).checked
  searchFilterStore.toggleSelectedFilterKey(key, isChecked)
}
</script>

<template>
  <HomeTabContentWrapper :loading="journalSearchStore.loading.filterList">
    <template #header>
      <div class="flex items-center gap-x-2">
        <InputText
          v-model="searchFilterStore.inputRefineText"
          type="text"
          placeholder="Search for publisher or category..."
          class="w-full"
        />
        <div class="ml-auto flex justify-between gap-2">
          <Button
            v-tooltip.top="`Reset All Filters`"
            icon="pi pi-filter-slash"
            rounded
            @click="resetFilter"
          />
        </div>
      </div>
    </template>

    <template #body>
      <LoadingCube
        v-show="journalSearchStore.loading.filterList"
        class="left-1/2 top-1/2 z-9999 text-cyan-100 !absolute -translate-x-1/2 -translate-y-1/2"
      />

      <div class="pt-2 space-y-3">
        <div v-for="e in searchFilterStore.refinedFilterOptions" :key="e.key">
          <div
            class="sticky top-0 z-10 flex items-center bg-white pb-1"
            @click="searchFilterStore.toggleFilterOptionExpand(e.key)"
          >
            <span
              class="text-3xl"
              :class="[searchFilterStore.expandedFilterOptions[e.key] ? 'i-mdi:chevron-down' : 'i-mdi:chevron-right']"
            />
            <span class="mr-2">
              {{ e.label }}
            </span>
            <div
              v-if="e.description"
              v-tooltip="{ value: e.description, class: '!max-w-[300px]', autoHide: false }"
              class="i-mdi:information flex cursor-default items-center justify-center !text-xl !text-gray-500"
              @click.stop.capture
            />
          </div>

          <div
            v-show="searchFilterStore.expandedFilterOptions[e.key]"
            class="pl-4 space-y-3"
          >
            <div v-if="e.children.length === 0" class="text-gray-500">
              N/A
            </div>
            <div
              v-for="(item) in e.children"
              :key="item.key"
            >
              <input
                :id="item.key"
                class="mr-1.5 size-5 align-middle accent-[#2978b5]"
                type="checkbox"
                :checked="searchFilterStore.isKeySelected(item.key)"
                @change="e => handleCheck(e, item.key)"
              >
              <label :for="item.key" class="align-middle">
                {{ item.label }}
              </label>
            </div>
          </div>
        </div>
      </div>
    </template>

    <template #footer>
      <div>
        <div class="flex items-center justify-between">
          <!-- invisible 暫時隱藏，等做新的 'USD' | 'EUR' | 'GBP' 在開  -->
          <div class="mb-1 flex items-center gap-1">
            <Checkbox
              v-model="searchFilterStore.useFeeRange"
              input-id="Refine-with-pricing"
              :binary="true"
            />
            <label class="cursor-pointer select-none leading-none" for="Refine-with-pricing">
              Article Processing Charges (APC) range
            </label>
          </div>
          <div>
            <Button
              class="relative !h-50px"
              label="Refine"
              @click="applyFilters"
            >
              <span class="!font-bold !tracking-wider">
                Refine
              </span>
              <div
                ref="progressBarRef"
                class="absolute bottom-0 z-999 h-1 w-full bg-blue-200 opacity-0"
                :style="{ '--transition-duration': DEBOUNCED_DELAY }"
                :class="{ 'opacity-100': isDirty }"
              />
            </Button>
          </div>
        </div>

        <SearchResultFeeFilter
          v-show="searchFilterStore.useFeeRange"
          v-model:fee-currency="searchFilterStore.feeCurrency"
          v-model:fee-range="searchFilterStore.feeRange"
          v-model:use-fee-max="searchFilterStore.useFeeMax"
          v-model:use-fee-min="searchFilterStore.useFeeMin"
          class="my-4"
        />
      </div>
    </template>
  </HomeTabContentWrapper>
</template>

<style lang="postcss" scoped>
.progress-go-down {
  --transition-duration: 2000ms;
  will-change: transform, opacity;
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform linear;
  transition-duration: calc(var(--transition-duration) * 1ms);
}

.loading-cube {
  @apply absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white z-10;
}
</style>
