<script setup lang="ts">
import { useJournalSearchStore } from '@/stores/journalSearch'
import { scrollToElementTop } from '@/utils/scrollToElementTop'

const journalSearchStore = useJournalSearchStore()
const searchFilterStore = useSearchFilterStore()
const searchPaginationStore = useSearchPaginationStore()
const tabsStore = useTabsStore()

const sortOptions = ref([
  { label: 'Title (A-Z)', sort: 'asc', field: 'title' },
  { label: 'Title (Z-A)', sort: 'desc', field: 'title' },
])
const sortKey = ref(sortOptions.value[0])

const isLoadingList = computed(() => journalSearchStore.loading.list)

async function searchWithParamsChange() {
  const result = await journalSearchStore.getSearchResult({
    keyword: journalSearchStore.searchKeyword,
    pagination: searchPaginationStore.apiPagination,
    filters: searchFilterStore.getApiFilterPayload(Array.from(searchFilterStore.selectedFilterKeys)),
    feeRange: searchFilterStore.getApiFeePayload(),
  })
  if (result)
    journalSearchStore.updateSearchResult(result)
}

function onPage(e: { page: number, first: number }) {
  console.log('onPage', e)
  // api 的頁數從 1 開始，PrimeVue event 回傳的頁數從 0 開始，所以要加 1
  searchPaginationStore.changePage(e.page + 1, e.first)
  searchWithParamsChange()
  scrollToElementTop('SearchResultDisplay')
}

function changeItemsPerPage(e: { value: number }) {
  console.log('changeItemsPerPage', e)
  searchPaginationStore.changeItemsPerPage(e.value)
  searchWithParamsChange()
}

function changeSort(e: { value: { field: string, sort: string } }) {
  console.log('changeSort', e)
  const { field, sort } = e.value
  searchPaginationStore.resetPagination()
  searchPaginationStore.setSorting(sort, field)
  searchWithParamsChange()
}

function toggleSelectCategory(key: string) {
  searchFilterStore.toggleSelectedFilterKey(key)
  tabsStore.switchTabToIndex('homePage', 0)
}
</script>

<template>
  <DataView
    :value="journalSearchStore.searchResultList"
    paginator-position="both"
    :paginator="true"
    :rows="searchPaginationStore.itemsPerPage"
    :total-records="journalSearchStore.totalResults"
    lazy
    data-key="issn"
    :first="searchPaginationStore.firstItemIndex"
    @page="onPage($event)"
  >
    <template #paginatorstart>
      <div>
        <span class="mr-1 text-sm font-bold tracking-widest">Sort by</span>
        <Select
          v-model="sortKey"
          :options="sortOptions"
          option-label="label"
          placeholder="Select..."
          class="!rounded-r-0"
          @change="changeSort"
        />
        <Select
          v-model="searchPaginationStore.itemsPerPage"
          :options="[10, 20, 30]"
          class="!rounded-l-0"
          @change="changeItemsPerPage"
        />
      </div>
    </template>
    <!-- <template #paginatorend>
      <div class="ml-auto">
        <Select
          v-model="searchPaginationStore.itemsPerPage"
          :options="[10, 20, 30]"
          @change="changeItemsPerPage"
        />
      </div>
    </template> -->
    <template #list="{ items }">
      <ol>
        <li v-for="i in items" :key="i.key" class="mt-3 border-t-1 border-gray-300 border-t-solid pt-3 last:mb-6 first:border-0">
          <JournalSearchListItem
            :journal="i"
            :selected-categories-set="searchFilterStore.selectedCategoryKeysSet"
            @toggle-comparison-select="tabsStore.switchTabToIndex('homePage', 1)"
            @toggle-select-category="toggleSelectCategory"
          />
        </li>
      </ol>
    </template>
    <template #empty>
      <template v-if="isLoadingList">
        <JournalSkeleton v-for="i in searchPaginationStore.itemsPerPage" :key="i" />
      </template>
      <template v-else>
        <div class="min-h-xl">
          <p class="pl-4 pt-4 text-4xl">
            No data Available.
          </p>
        </div>
      </template>
    </template>
  </DataView>
</template>

<style lang="postcss">
.p-dataview .p-dataview-content {
  @apply bg-light-600;
}
.p-paginator-right-content {
  margin: 0;
}
.p-paginator {
  border: 0;
}

.p-splitbutton.p-component.checkbox-disabled {
  .p-button {
    @apply bg-gray-200 border-transparent;
  }
  .p-button-label {
    @apply text-gray-500;
  }
  .p-button-icon-only.p-splitbutton-menubutton {
    display: none;
  }
  &:hover {
    .p-button-label {
      @apply text-gray-100;
    }
    .p-button {
      @apply bg-gray-400;
    }
  }
}

.p-dataview.p-dataview-list .p-dataview-content > .p-grid > div:last-child {
  border: none;
}
</style>
