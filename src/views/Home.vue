<script setup lang="ts">
import { useTabsStore } from '@/stores/tabs'
import png_Lens_brand_logo from '../assets/logo/Lens-brand_300px.png'
import webp_Lens_brand_logo from '../assets/logo/Lens-brand_300px.webp'

const userStore = useUserStore()
const route = useRoute()
const router = useRouter()

if (route.query.logout === 'true') {
  userStore.logout()
  router.replace({ name: 'Home' })
}

const tabsStore = useTabsStore()
const journalSearchStore = useJournalSearchStore()
const searchFilterStore = useSearchFilterStore()

searchFilterStore.initFilterMap()
</script>

<template>
  <div class="relative h-full text-gray-700">
    <section
      class="bg-home flex px-3 py-16"
      :class="[journalSearchStore.hasSearchResult ? 'h-[calc(100vh-6.625rem)]' : 'h-full']"
    >
      <div
        class="m-auto max-w-2xl flex flex-col"
      >
        <div>
          <h1 class="mb-12 inline-block text-5xl font-750">
            Journal Optimizer
          </h1>
        </div>

        <div>
          <Search class="mb-6 border-b-2 border-gray-700 border-opacity-10 rounded-b pb-8" />

          <SearchHelper />
        </div>

        <div class="mt-12 rounded">
          <p class="mb-2 w-max text-xs leading-none">
            Powered By
          </p>
          <div>
            <picture>
              <source :srcset="webp_Lens_brand_logo">
              <img width="300" height="48" :src="png_Lens_brand_logo" alt="The Lens logo">
            </picture>
          </div>
        </div>
      </div>
    </section>

    <div
      v-if="journalSearchStore.hasSearchResult"
      class="mx-auto px-3 pb-12 container"
    >
      <div id="SearchResultDisplay" class="py-8 text-3xl">
        <SearchResultDisplayNewAPI v-if="journalSearchStore.hasSearchResult" />
      </div>

      <div class="relative grid grid-cols-12 gap-12">
        <div class="col-span-4">
          <div class="home-tab-wrapper sticky top-6vh">
            <Tabs v-model:value="tabsStore.tabsIndex.homePage">
              <TabList>
                <Tab :value="0">
                  <div class="flex items-center justify-center gap-1 text-lg">
                    <div class="i-mdi:filter-outline" />
                    <span class="capitalize">Refine</span>
                  </div>
                </Tab>
                <Tab :value="1">
                  <div class="flex items-center justify-center gap-1 text-lg">
                    <div class="i-mdi:file-compare" />
                    <span class="capitalize">Compare</span>
                  </div>
                </Tab>
              </TabList>
              <TabPanels>
                <TabPanel :value="0">
                  <SearchResultFilters />
                </TabPanel>
                <TabPanel :value="1">
                  <ComparisonSelection />
                </TabPanel>
              </TabPanels>
            </Tabs>
          </div>
        </div>

        <div id="search-results-container" class="col-span-8">
          <JournalList />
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
