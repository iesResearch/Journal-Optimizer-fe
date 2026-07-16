<script setup>
import { useJournalComparisonStore } from '@/stores/journalComparison'

const router = useRouter()
const journalComparisonStore = useJournalComparisonStore()
const loading = ref(false)

function goToCompare() {
  loading.value = true

  journalComparisonStore.selectedItems = journalComparisonStore.selectedItems.filter((e) => {
    return journalComparisonStore.comparisonCollectionIssnSet.has(e.issn)
  })

  const query = journalComparisonStore.selectedItems.map(e => e.issn).join('&')
  console.log('selected items', { query })
  router.push({
    name: 'JournalCompare',
    query: {
      journals: query,
    },
  })
}

const toggleCheckAllTooltipText = computed(() => {
  return journalComparisonStore.isAllCollectionSelected
    ? 'Uncheck all'
    : 'Check all'
})

function toggleCheckAll() {
  if (journalComparisonStore.isCollectionEmpty)
    return

  if (journalComparisonStore.isAllCollectionSelected)
    journalComparisonStore.unselectAll()
  else
    journalComparisonStore.selectAll()
}
</script>

<template>
  <HomeTabContentWrapper>
    <template #header>
      <div class="flex items-center gap-x-2">
        <p class="text-base">
          Select maximum 10 journals to compare
        </p>
        <div class="ml-auto flex justify-between gap-x-2">
          <Button
            v-tooltip.top="toggleCheckAllTooltipText"
            icon="pi pi-check-square"
            rounded
            @click="toggleCheckAll"
          />
          <Button
            v-tooltip.top="`Remove All`"
            icon="pi pi-times"
            rounded
            @click="journalComparisonStore.resetCollection()"
          />
        </div>
      </div>
    </template>

    <template #body>
      <div class="relative min-h-full flex flex-col bg-white p-2">
        <div v-if="journalComparisonStore.isCollectionEmpty" class="flex flex-grow items-center justify-center">
          <p class="absolute left-1/2 top-1/2 transform text-xl text-gray-600 -translate-x-1/2 -translate-y-1/2">
            No item in the list.
          </p>
        </div>
        <ul v-else>
          <li
            v-for="item in journalComparisonStore.collection"
            :key="item.issn"
            class="group flex items-center justify-between gap-2 rounded-r-full py-1 pl-1.5"
            w:hover="!bg-gray-200"
          >
            <div class="min-h-10 w-full flex items-center gap-2">
              <Checkbox
                v-model="journalComparisonStore.selectedItems"
                :input-id="`templist-${item.issn}`"
                name="journalsToCompare"
                w:group-hover="!bg-white"
                :value="item"
              />

              <label
                :for="`templist-${item.issn}`"
                class="flex-grow cursor-pointer truncate whitespace-nowrap leading-none"
                :title="item.title"
              >
                {{ item.title }}
              </label>
              <div class="mr-1 hidden" w:group-hover="block">
                <Button
                  icon="pi pi-times"
                  rounded
                  class="!border-none !bg-white !text-red-600"
                  w:hover="!text-white !bg-red-500"
                  @click="journalComparisonStore.removeItemFromCollection(item.issn)"
                />
              </div>
            </div>
          </li>
        </ul>
      </div>
    </template>

    <template #footer>
      <div class="flex justify-end">
        <Button
          class="compare-btn !h-50px"
          pt:label="!tracking-wider !font-bold"
          label="Compare"
          :badge="journalComparisonStore.isCollectionEmpty ? undefined : journalComparisonStore.selectedItems.length.toString()"
          :disabled="journalComparisonStore.isOutOfSelectionLimit"
          :loading="loading"
          @click="goToCompare"
        />
      </div>
    </template>
  </HomeTabContentWrapper>
</template>
