<script setup lang="ts">
import type { JournalSearchItem } from '@/api/apiGetSearchResult'
import { useJournalComparisonStore } from '@/stores/journalComparison'
import { useTabsStore } from '@/stores/tabs'
import { tooltipText } from '@/utils/constant'
import { numberFormatter } from '@/utils/numberFormatter'

const props = defineProps<{
  journal: JournalSearchItem
  selectedCategoriesSet: Set<string>
}>()

const emits = defineEmits<{
  toggleComparisonSelect: []
  toggleSelectCategory: [key: string]
}>()

const journalComparisonStore = useJournalComparisonStore()

const checkboxTooltip = computed(() => {
  return journalComparisonStore.comparisonCollectionIssnSet.has(props.journal.issn)
    ? 'Remove from comparison list'
    : 'Add to comparison list'
})

const canShowDetail = computed(() => {
  return props.journal.issn && props.journal.data_source === 'regular_journal'
})

function toggleComparisonSelect(value: Array<{ title: string, issn: string }>) {
  if (value.length === 0) {
    journalComparisonStore.selectedItems = []
    return
  }

  if (value.some(e => e.issn === props.journal.issn)) {
    journalComparisonStore.selectItem({ title: props.journal.title, issn: props.journal.issn })
  }
  else {
    journalComparisonStore.unselectItem(props.journal.issn)
  }

  emits('toggleComparisonSelect')
}

function toggleSelectCategory(key: string) {
  emits('toggleSelectCategory', key)
}
</script>

<template>
  <article
    class="journal-card relative grid grid-cols-12 bg-white text-0.9375rem"
    w:p="x-8 t-3 b-4"
  >
    <div class="relative col-span-8">
      <template v-if="canShowDetail">
        <div class="mb-1 flex items-center -ml-8">
          <div class="min-w-8 flex items-center justify-center">
            <Checkbox
              v-if="journal.issn"
              v-model="journalComparisonStore.collection"
              v-tooltip.top="{
                value: checkboxTooltip,
                pt: { text: 'w-max' },
              }"
              :input-id="`checkbox-${journal.issn}`"
              class="bg-gray-400"
              name="journals"
              :value="{ title: journal.title, issn: journal.issn }"
              @update:model-value="toggleComparisonSelect"
            />
          </div>
          <router-link
            class="link:text-gray-600"
            :to="{ name: 'JournalDetail', params: { id: journal.issn } }"
          >
            <span
              class="inline-block pr-2 text-1.25rem font-bold"
              w:hover="underline text-light-blue-500"
            >
              {{ journal.title }}
            </span>
          </router-link>
        </div>
      </template>
      <template v-else>
        <h3
          v-tooltip.top="{
            value: 'Some JO metrics and the detailed page for this journal are unavailable due to limited data from the sources.',
            class: '!max-w-[300px]',
          }"
          class="mb-1 text-1.25rem font-bold"
        >
          {{ journal.title }}
        </h3>
      </template>

      <div class="mb-4">
        <p>
          ISSN:
          <span>{{ journal.formattedIssn }}</span>
        </p>

        <p>
          Published by
          <span>{{ journal.publisher }}</span>
        </p>
      </div>

      <div class="mb-5">
        <p class="flex items-center gap-1 font-bold">
          <span class="py-1">
            Top 5 fields of study
          </span>

          <span v-tooltip="{ value: tooltipText.field_of_study, class: '!max-w-[300px]', autoHide: false }" class="i-mdi:information text-xl text-gray-500" />
        </p>
        <ol v-if="journal.top5FieldsOfStudyName?.length" class="ml-4 flex flex-wrap list-decimal gap-x-8 gap-y-1">
          <li v-for="item in journal.top5FieldsOfStudyName" :key="item">
            {{ item }}
          </li>
        </ol>
        <div v-else>
          N/A
        </div>
      </div>

      <div>
        <p class="mb-1 font-bold">
          Subject category:
        </p>
        <JournalCardCategory
          v-if="journal.categories"
          :categories="journal.categories"
          :selected-categories-set="props.selectedCategoriesSet"
          @toggle-select-category="toggleSelectCategory"
        />
        <div v-else>
          N/A
        </div>
      </div>
    </div>
    <div class="relative col-span-4 border-l-2 border-l-gray-200 border-l-solid pl-5">
      <ul class="my-1 space-y-1">
        <li v-if="journal.totalArticles" v-tooltip.left="{ value: tooltipText.publications, class: '!max-w-[300px]', autoHide: false }">
          <span class="">{{ numberFormatter.format(journal.totalArticles) }}</span>
          publications
        </li>
        <li v-if="journal.totalCited" v-tooltip.left="{ value: tooltipText.cited_times, class: '!max-w-[300px]', autoHide: false }">
          <span class="">{{ numberFormatter.format(journal.totalCited) }}</span>
          times cited
        </li>
        <li v-if="journal.citationMean" v-tooltip.left="{ value: tooltipText.citation_mean, class: '!max-w-[300px]', autoHide: false }">
          <span class="">
            {{ journal.citationMean }}
          </span>
          Citation (mean)
        </li>
        <li v-if="journal.totalReferencesCount" v-tooltip.left="{ value: tooltipText.references_count, class: '!max-w-[300px]', autoHide: false }">
          <span class="">
            {{ numberFormatter.format(journal.totalReferencesCount) }}
          </span>
          references count
        </li>
        <li v-if="journal.sjrBestQuartile" v-tooltip.left="{ value: tooltipText.sjr, class: '!max-w-[300px]', autoHide: false }">
          SJR Best Quartile:
          <span class="">
            {{ journal.sjrBestQuartile }}
          </span>
        </li>
        <li v-if="journal.internationalCollaborationRate" v-tooltip.left="{ value: tooltipText.international_collaboration, class: '!max-w-[300px]', autoHide: false }">
          International Collaboration:
          <span class="">
            {{ journal.internationalCollaborationRate }}
          </span>
        </li>
        <li v-if="journal.totalPressReleasesCount" v-tooltip.left="{ value: tooltipText.press_releases, class: '!max-w-[300px]', autoHide: false }">
          <span class="">
            {{ numberFormatter.format(journal.totalPressReleasesCount) }}
          </span>
          press releases
        </li>
        <li v-if="journal.APC" class="flex items-center gap-2">
          <div
            v-for="item in journal.APC"
            :key="item.label"
            v-tooltip.left="{ value: item.label, class: '!max-w-[300px]', autoHide: false }"
          >
            <span class="mr-0.5">{{ item.symbol }}</span>
            <span v-if="item.fee">{{ item.fee }}</span>
            <span v-else class="text-xs">N/A</span>
          </div>
        </li>
      </ul>

      <router-link
        v-if="canShowDetail"
        class="text-light-blue-500 underline"
        :to="{ name: 'JournalDetail', params: { id: journal.issn } }"
      >
        more
      </router-link>

      <div class="mt-2 flex items-center gap-1 pr-1">
        <LinkToLens :link="journal.link_to_Lens" class="w-5" @click.stop />

        <div
          v-if="journal.isOpenAccess"
          class="i-cib:open-access translate-y size-5 cursor-default text-orange-400"
        />
        <CloseAccessIcon v-else-if="journal.isOpenAccess === false" class="size-5 cursor-default" />

        <AppLink
          v-if="props.journal.warningInfo?.[0]?.by_source"
          v-tooltip.bottom="{
            value: tooltipText.early_warning_journal,
            class: 'tooltip-max-w-20rem',
          }"
          :to="props.journal.warningInfo[0].by_source"
          class="shrink-0 text-xl text-amber-500"
          i-ph:circle-wavy-warning-duotone
        />
      </div>
    </div>
  </article>
</template>
