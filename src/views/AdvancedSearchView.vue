<script setup lang="ts">
import { useTabsStore } from '@/stores/tabs'

const tabsStore = useTabsStore()
const advancedSearchStore = useAdvancedSearchStore()
const advancedSearchFilterStore = useAdvancedSearchFilterStore()
const searchFilterStore = useSearchFilterStore()

const MAX_SEARCH_CHARS_LENGTH = ref(1000)
const showNoResultFound = ref(false)

searchFilterStore.initFilterMap()

async function handleSearch() {
  showNoResultFound.value = false
  const result = await advancedSearchStore.advancedSearch()
  if (result?.noResultFound) {
    showNoResultFound.value = true
  }

  await nextTick()
  tabsStore.switchTabToIndex('aiSearch', 1)
}

watch(() => advancedSearchStore.searchText, (newValue, oldValue) => {
  if (newValue.length > MAX_SEARCH_CHARS_LENGTH.value) {
    nextTick(() => {
      advancedSearchStore.searchText = newValue.slice(0, MAX_SEARCH_CHARS_LENGTH.value)
    })
  }
})

function testIncreaseMaxLength() {
  MAX_SEARCH_CHARS_LENGTH.value += 500
}

function toggleSelectCategory(key: string) {
  advancedSearchFilterStore.toggleSelectedFilterKey(key)
  tabsStore.switchTabToIndex('aiSearch', 1)
}
</script>

<template>
  <div class="relative h-full text-gray-700">
    <div
      class="container mx-auto h-full px-3 pb-8 pt-8"
    >
      <div class="relative grid h-full gap-12" style="grid-template-columns: 472px 1fr;">
        <div>
          <div class="home-tab-wrapper sticky top-6vh">
            <Tabs v-model:value="tabsStore.tabsIndex.aiSearch">
              <TabList>
                <Tab :value="1">
                  <div class="flex items-center justify-center gap-1 text-lg">
                    <div class="i-mdi:filter-outline" />
                    <span class="capitalize">Refine</span>
                  </div>
                </Tab>
                <Tab :value="2">
                  <div class="flex items-center justify-center gap-1 text-lg">
                    <div class="i-mdi:file-compare" />
                    <span class="capitalize">Compare</span>
                  </div>
                </Tab>
                <Tab :value="0">
                  <div class="flex items-center justify-center gap-1 text-lg">
                    <div class="i-icon-park-twotone:history-query" />
                    <span class="capitalize">History</span>
                  </div>
                </Tab>
              </TabList>
              <TabPanels>
                <TabPanel :value="1">
                  <AdvancedSearchResultFilters />
                </TabPanel>
                <TabPanel :value="2">
                  <ComparisonSelection />
                </TabPanel>
                <TabPanel :value="0">
                  <!-- <AdvancedSearchHistory /> -->
                  <AISearchHistory />
                </TabPanel>
              </TabPanels>
            </Tabs>
          </div>
        </div>

        <AIChatBox />

        <div v-if="false" class="grid">
          <ol v-if="advancedSearchStore.hasSearchItems" class="space-y-3">
            <li
              v-for="e in advancedSearchStore.filteredSearchResult"
              :key="e.issn"
              class="border-t-1 border-gray-300 border-t-solid last:mb-6 first:border-0 not-first:pt-3"
            >
              <JournalSearchListItem
                :journal="e"
                :selected-categories-set="advancedSearchFilterStore.selectedCategoryKeysSet"
                @toggle-comparison-select="tabsStore.switchTabToIndex('aiSearch', 2)"
                @toggle-select-category="toggleSelectCategory"
              />
            </li>
            <div
              v-if="advancedSearchStore.filteredSearchResult.length === 0"
              class="mt-4 text-xl"
            >
              No result matches filter.
            </div>
          </ol>

          <div
            :class="[
              advancedSearchStore.hasSearchItems
                ? 'sticky bottom-0 mt-auto bg-light-600'
                : 'my-auto',
            ]"
            class="pt-4"
          >
            <h1 v-if="!advancedSearchStore.hasSearchItems" class="mb-8 text-center text-4xl font-bold">
              What can I help with?
            </h1>

            <div>
              <div class="max-h-xl overflow-y-auto bg-gray-200">
                <Textarea
                  v-model="advancedSearchStore.searchText"
                  rows="3"
                  class="w-full !overflow-y-auto !border-none !bg-transparent !shadow-none"
                  :class="[advancedSearchStore.hasSearchItems ? '!max-h-[100px]' : '!max-h-[300px]']"
                  placeholder="Enter abstract or description (e.g., 'machine learning algorithms for image processing')..."
                  auto-resize
                />
              </div>

              <div class="min-h-10 flex items-center">
                <div class="flex-1" />

                <div class="flex flex-1 justify-center">
                  <p
                    v-if="showNoResultFound"
                    class="rounded bg-[#f36969e6] px-1 py-0.5 text-white"
                  >
                    NO RESULT WAS FOUND
                  </p>
                </div>
                <div class="flex flex-1 items-center justify-end gap-2">
                  <div class="text-sm" @click="testIncreaseMaxLength">
                    {{ advancedSearchStore.searchText.length }} / {{ MAX_SEARCH_CHARS_LENGTH }} chars
                  </div>
                  <button
                    class="text-2xl"
                    @click="handleSearch"
                  >
                    <div v-if="advancedSearchStore.loading.advancedSearching" class="i-mdi:loading animate-spin text-blue-700" />
                    <div v-else class="i-mdi:send" />
                  <!-- send -->
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="postcss">
:deep(.home-tab-wrapper .p-tabview .p-tabview-panels) {
  border: 0;
  background: none;
  padding: 0;
}
</style>
