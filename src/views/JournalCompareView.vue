<script setup>
import { useJournalComparisonStore } from '@/stores/journalComparison'

const journalComparisonStore = useJournalComparisonStore()

const basicComparisonList = ref([...journalComparisonStore.comparedItems])
const inDepthComparisonList = ref(basicComparisonList.value.filter((e, i) => i < 2))

function disableItemSelection(item) {
  const isSelected = inDepthComparisonList.value.includes(item)
  return inDepthComparisonList.value.length >= 2 && !isSelected
}
</script>

<template>
  <div class="mx-auto px-3 py-24 text-gray-700 container space-y-12">
    <div>
      <h1 class="mb-9 text-2.25rem font-bold capitalize">
        Basic Comparison
      </h1>
      <div class="grid grid-cols-12 gap-16">
        <div class="col-span-4 mr-8">
          <h2 class="mb-4 text-2xl">
            Journals selected
          </h2>

          <ScrollPanel class="custombar1 h-lg">
            <ul>
              <li
                v-for="item of journalComparisonStore.comparedItems"
                :key="`compare-many-${item.issn}`"
                class="mb-4 flex items-center gap-2 py-1 pl-1.5"
                w:hover="!bg-gray-200"
              >
                <Checkbox
                  v-model="basicComparisonList"
                  :input-id="`compare-many-${item.issn}`"
                  :value="item"
                />
                <label
                  :for="`compare-many-${item.issn}`"
                  class="cursor-pointer"
                >{{ item.title }}</label>
              </li>
            </ul>
          </ScrollPanel>
        </div>
        <div class="col-span-8">
          <div>
            <JournalTableDisplay :journals="basicComparisonList" />
          </div>
        </div>
      </div>
    </div>

    <div class="min-h-100vh">
      <h1 class="mb-9 text-2.25rem font-bold capitalize">
        In-depth Comparison
      </h1>
      <div class="grid grid-cols-12 gap-16">
        <div class="col-span-4 mr-8">
          <h2 class="mb-4 text-2xl">
            Select up to 2 journals
          </h2>

          <ScrollPanel class="custombar1 h-lg">
            <ul>
              <li
                v-for="item of journalComparisonStore.comparedItems"
                :key="`compare-two-${item.issn}`"
                class="mb-4 flex items-center gap-2 py-1 pl-1.5"
                w:hover="!bg-gray-200"
              >
                <Checkbox
                  v-model="inDepthComparisonList"
                  :input-id="`compare-two-${item.issn}`"
                  :value="item"
                  :disabled="disableItemSelection(item)"
                />
                <label
                  :for="`compare-two-${item.issn}`"
                  :class="[
                    disableItemSelection(item)
                      ? 'text-gray-300 cursor-not-allowed'
                      : 'cursor-pointer',
                  ]"
                >{{ item.title }}</label>
              </li>
            </ul>
          </ScrollPanel>
        </div>
        <div class="col-span-8 space-y-8">
          <JournalChartsCompare :journals="inDepthComparisonList" />
        </div>
      </div>
    </div>
  </div>
</template>
