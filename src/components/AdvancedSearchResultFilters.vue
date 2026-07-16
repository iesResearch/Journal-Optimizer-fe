<script setup lang="ts">
const advancedSearchStore = useAdvancedSearchStore()
const advancedSearchFilterStore = useAdvancedSearchFilterStore()

const isDirty = ref(false)
const progressBarRef = ref()
const DEBOUNCED_DELAY = 2000

watchEffect(() => {
  advancedSearchFilterStore.filterOptions = advancedSearchFilterStore.buildFilterOptions({
    publisher: advancedSearchStore.searchResultPublisherList,
    category: advancedSearchStore.searchResultCategoryList,
  })
})

async function applyFilters() {
  isDirty.value = false
}

function resetFilter() {
  advancedSearchFilterStore.resetFilter()
  applyFilters()
}

function handleCheck(e: Event, key: string) {
  const isChecked = (e.target as HTMLInputElement).checked
  advancedSearchFilterStore.toggleSelectedFilterKey(key, isChecked)
}
</script>

<template>
  <HomeTabContentWrapper :loading="advancedSearchStore.loading.advancedSearching">
    <template #header>
      <div class="flex items-center gap-x-2">
        <InputText
          v-model="advancedSearchFilterStore.inputRefineText"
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
        v-show="advancedSearchStore.loading.advancedSearching"
        class="left-1/2 top-1/2 z-9999 text-cyan-100 !absolute -translate-x-1/2 -translate-y-1/2"
      />

      <div class="pt-2 space-y-3">
        <div v-for="e in advancedSearchFilterStore.refinedFilterOptions" :key="e.key">
          <div
            class="sticky top-0 z-10 flex items-center bg-white pb-1"
            @click="advancedSearchFilterStore.toggleFilterOptionExpand(e.key)"
          >
            <span
              class="text-3xl"
              :class="[advancedSearchFilterStore.expandedFilterOptions[e.key] ? 'i-mdi:chevron-down' : 'i-mdi:chevron-right']"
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
            v-show="advancedSearchFilterStore.expandedFilterOptions[e.key]"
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
                :checked="advancedSearchFilterStore.isKeySelected(item.key)"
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
              v-model="advancedSearchFilterStore.useFeeRange"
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
          v-show="advancedSearchFilterStore.useFeeRange"
          v-model:fee-currency="advancedSearchFilterStore.feeCurrency"
          v-model:fee-range="advancedSearchFilterStore.feeRange"
          v-model:use-fee-max="advancedSearchFilterStore.useFeeMax"
          v-model:use-fee-min="advancedSearchFilterStore.useFeeMin"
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
