<script setup lang="ts">
import { scrollToElementTop } from '@/utils/scrollToElementTop'

const searchFilterStore = useSearchFilterStore()
const journalSearchStore = useJournalSearchStore()
const searchPaginationStore = useSearchPaginationStore()

const currentIndex = ref<0 | 1 | 2 | 3>(0)
const loading = ref(false)
const dialogVisible = ref(false)
const selectedFilterKeys = ref(defaultSelectedKeys())
function defaultSelectedKeys() {
  return new Set<string>(['sjr-q1', 'sjr-q2', 'sjr-q3', 'sjr-q4', 'oa-yes', 'oa-no'])
}

// 為了分開載入超長清單，不然開 dialog 的時候會卡
const showContent = ref(false)
watch(dialogVisible, (newValue, oldValue) => {
  if (newValue === true) {
    setTimeout(() => {
      showContent.value = true
    }, 50)
    return
  }

  if (newValue === false) {
    resetState()
    showContent.value = false
  }
})

const scrollContainer = useTemplateRef<HTMLDivElement>('scrollContainer')
const items = ref([
  {
    id: 'category' as const,
    header: 'What subject field(s) are you looking for?',
    list: computed(() => searchFilterStore.searchHelperFilterOptions?.category ?? []),
    filter: true,
    scrollTop: 0,
  },
  {
    id: 'publisher' as const,
    header: 'Which publisher are you looking for?',
    list: computed(() => searchFilterStore.searchHelperFilterOptions?.publisher ?? []),
    filter: true,
    scrollTop: 0,
  },
  {
    id: 'sjr' as const,
    header: 'Do you want to specify the SJR (Scimago Journal Rank) ranking position?',
    list: computed(() => searchFilterStore.searchHelperFilterOptions?.sjr ?? []),
    filter: false,

  },
  {
    id: 'openAccess' as const,
    header: 'Do you consider publishing in Open Access (OA)?',
    list: computed(() => searchFilterStore.searchHelperFilterOptions?.openAccess ?? []),
    filter: false,
  },
])

const currentItem = computed(() => items.value[currentIndex.value])
const currentHeader = computed(() => currentItem.value?.header)
const isFirstComponent = computed(() => currentIndex.value === 0)
const isLastComponent = computed(() => currentIndex.value === (items.value.length - 1))

async function applySearchHelper() {
  searchFilterStore.flag.shouldPauseWatchingApplyFilter = true
  searchFilterStore.resetFilter()
  searchPaginationStore.resetPagination()
  journalSearchStore.startLoadingFilterList()

  const result = await journalSearchStore.getSearchResult({
    keyword: '*',
    pagination: searchPaginationStore.apiPagination,
    filters: searchFilterStore.getApiFilterPayload(Array.from(selectedFilterKeys.value)),
    feeRange: searchFilterStore.getApiFeePayload(),
  })

  searchFilterStore.selectedFilterKeys = selectedFilterKeys.value

  if (result) {
    journalSearchStore.updateSearchResult({ ...result, shouldUpdateFilterList: true })
  }

  await nextTick()
  searchFilterStore.flag.shouldPauseWatchingApplyFilter = false
}

function resetState() {
  currentIndex.value = 0
  dialogVisible.value = false
  loading.value = false
  selectedFilterKeys.value = defaultSelectedKeys()
}

async function next() {
  if (isLastComponent.value) {
    loading.value = true
    await applySearchHelper()
    await nextTick()
    scrollToElementTop('SearchResultDisplay', 'smooth')
    resetState()
    return
  }

  saveScrollTop()
  currentIndex.value++
  await nextTick()
  reuseScrollTop()
}

async function back() {
  if (isFirstComponent.value)
    return

  saveScrollTop()
  currentIndex.value--
  await nextTick()
  reuseScrollTop()
}

const nextBtn = computed(() => {
  return isLastComponent.value
    ? { label: 'SUBMIT', icon: 'pi pi-angle-double-right' }
    : { label: 'NEXT', icon: 'pi pi-angle-right' }
})

const currentStep = computed(() => `${currentIndex.value + 1}/${items.value.length}`)

function toggleSearchHelperSelectedKey(key: string, to: boolean) {
  if (to) {
    selectedFilterKeys.value.add(key)
  }
  else {
    selectedFilterKeys.value.delete(key)
  }
}

function resetFilter() {
  if (items.value[currentIndex.value]?.id === 'publisher') {
    selectedFilterKeys.value.forEach((e) => {
      if (e.startsWith('p-')) {
        selectedFilterKeys.value.delete(e)
      }
    })
  }
  else if (items.value[currentIndex.value]?.id === 'category') {
    selectedFilterKeys.value.forEach((e) => {
      if (e.startsWith('c-')) {
        selectedFilterKeys.value.delete(e)
      }
    })
  }
}

function saveScrollTop() {
  if ((currentItem.value?.id === 'publisher' || currentItem.value?.id === 'category') && scrollContainer.value) {
    items.value[currentIndex.value]!.scrollTop = scrollContainer.value.scrollTop
  }
}

function reuseScrollTop() {
  if ((currentItem.value?.id === 'publisher' || currentItem.value?.id === 'category') && scrollContainer.value) {
    scrollContainer.value.scrollTop = currentItem.value.scrollTop
  }
}
</script>

<template>
  <div>
    <p class="mb-9 text-1.375rem leading-snug">
      Do you want to publish? <br>
      We can help you to choose where to publish!
    </p>
    <Button
      label="Try it out!"
      pt:label="!font-bold !tracking-wider"
      @click="dialogVisible = true"
    />

    <Dialog
      v-model:visible="dialogVisible"
      header="Header"
      class="search-helper-dialog max-w-3xl w-xl"
    >
      <template #header>
        <h3 class="text-xl">
          <span class="font-semibold font-mono">{{ currentStep }}</span>
          {{ currentHeader }}
        </h3>
      </template>

      <div ref="scrollContainer" class="h-lg overflow-y-auto pl-1 pr-3">
        <Transition
          mode="out-in"
          enter-from-class="opacity-0"
          leave-to-class="opacity-0"
          enter-active-class="transition-opacity duration-100"
          leave-active-class="transition-opacity duration-100"
        >
          <LoadingCube
            v-if="!searchFilterStore.searchHelperFilterOptions || showContent === false"
            class="left-1/2 top-1/2 z-9999 text-[#2978b5] !absolute -translate-x-1/2 -translate-y-1/2"
          />
        </Transition>

        <template v-if="showContent">
          <SearchHelperListSelect
            v-for="(item, index) in items"
            v-show="currentIndex === index"
            :key="item.id"
            :list="item.list"
            :filter="item.filter"
            :selected-filter-keys="selectedFilterKeys"
            @toggle-key="toggleSearchHelperSelectedKey"
            @reset-filter="resetFilter"
          />
        </template>
      </div>

      <template #footer>
        <Button
          label="BACK"
          icon="pi pi-angle-left"
          :class="{ invisible: isFirstComponent || loading }"
          class="!mr-auto"
          @click="back"
        />
        <Button
          v-show="currentIndex < 3"
          label="SKIP"
          severity="secondary"
          @click="next"
        />
        <Button
          icon-pos="right"
          :label="nextBtn.label"
          :icon="nextBtn.icon"
          autofocus
          :loading="loading"
          @click="next"
        />
      </template>
    </Dialog>
  </div>
</template>

<style  lang="postcss">
.search-helper-dialog {
  border-radius: 10px;
  overflow: hidden;
  .p-dialog-footer {
    display: flex;
    text-align: unset;
  }
  .p-treenode-label {
    max-width: 80%;
  }
}
</style>
