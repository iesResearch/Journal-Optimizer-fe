<script setup lang="ts">
import { useTabsStore } from '@/stores/tabs'

const tabsStore = useTabsStore()
const advancedSearchFilterStore = useAdvancedSearchFilterStore()
// const searchFilterStore = useSearchFilterStore()

// searchFilterStore.initFilterMap()

// function toggleSelectCategory(key: string) {
//   advancedSearchFilterStore.toggleSelectedFilterKey(key)
//   tabsStore.switchTabToIndex('aiSearch', 1)
// }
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
                <!-- <Tab :value="1">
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
                </Tab> -->
                <Tab :value="0">
                  <div class="flex items-center justify-center gap-1 text-lg">
                    <div class="i-icon-park-twotone:history-query" />
                    <span class="capitalize">History</span>
                  </div>
                </Tab>
              </TabList>
              <TabPanels>
                <!-- <TabPanel :value="1">
                  <AdvancedSearchResultFilters />
                </TabPanel>
                <TabPanel :value="2">
                  <ComparisonSelection />
                </TabPanel> -->
                <TabPanel :value="0">
                  <AISearchHistory />
                </TabPanel>
              </TabPanels>
            </Tabs>
          </div>
        </div>

        <AIChatBox />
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
