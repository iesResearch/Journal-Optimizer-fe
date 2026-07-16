<script setup>
import { useJournalSearchStore } from '@/stores/journalSearch'
import { numberFormatter } from '@/utils/numberFormatter.js'

const journalSearchStore = useJournalSearchStore()
const noRecordFound = computed(() => journalSearchStore.totalResults === 0)
const isUsingSearchHelper = computed(() => journalSearchStore.isUsingSearchHelper)
</script>

<template>
  <div>
    <transition name="slide-fade" mode="out-in">
      <p v-if="journalSearchStore.loading.filterList">
        Searching for
        <span v-if="isUsingSearchHelper" class="italic">
          selected filters
        </span>
        <span v-else class="italic">
          "{{ journalSearchStore.searchKeyword }}"
        </span>
      </p>
      <p v-else class="text-gray-800">
        <span class="font-bold">
          {{ numberFormatter.format(journalSearchStore.totalResults) }}
        </span>
        records found for
        <span v-if="isUsingSearchHelper" class="italic">
          selected filters
        </span>
        <span v-else class="italic">
          "{{ journalSearchStore.searchKeyword }}"
        </span>
      </p>
    </transition>
  </div>
</template>
