<script setup lang="ts">
import type { JournalDetail } from '@/api/apiGetJournalDetail'

const props = defineProps<{
  details: JournalDetail
}>()

const tabs = ref([{
  title: 'Publication Output by Country' as const,
  subtitle: 'Displays the number of publications in the journal, categorized by the authors\' countries.',
  note: 'Country data may not be available for all publications.',
  data: props.details.publicationOutputByCountryDistribution?.list || [],
  dataDenominator: props.details.publicationOutputByCountryDistribution?.total || 0,
  countryCount: props.details.publicationOutputByCountryDistribution?.list?.length || 0,
  labelOfCount: 'Publications',
}, {
  title: 'International Collaboration Distribution' as const,
  subtitle: 'Shows the number of internationally co-authored publications in the journal, categorized by the authors\' countries.',
  note: 'Country data may not be available for all publications.',
  data: props.details.internationalCollaborationDistribution?.list || [],
  dataDenominator: props.details.internationalCollaborationDistribution?.total || 0,
  countryCount: props.details.internationalCollaborationDistribution?.list?.length || 0,
  labelOfCount: 'Publications',
}, {
  title: 'Authorship by Country' as const,
  subtitle: 'Displays the number of identified authors in the journal, categorized by their countries.',
  note: 'This indicator relies on OpenAlex data and is unavailable for publications without an OpenAlex identifier.',
  data: props.details.authorshipByCountryDistribution?.list || [],
  dataDenominator: props.details.authorshipByCountryDistribution?.total || 0,
  countryCount: props.details.authorshipByCountryDistribution?.list?.length || 0,
  labelOfCount: 'Authors',
}])

const activeTabIndex = ref(0)
const activeTab = computed(() => tabs.value[activeTabIndex.value]!)
</script>

<template>
  <div>
    <div class="mb-4 flex flex-wrap gap-x-4 gap-y-2">
      <h2
        v-for="tab, i in tabs" :key="tab.title"
        class="text-4xl font-bold"
        :class="[
          i >= 1 ? 'border-l-solid border-l-4 pl-4 border-l-gray-400' : '',
          {
            'text-gray-400': tab !== activeTab,
          },
        ]"
      >
        <button
          class="cursor-pointer border-none p-0 text-inherit"
          @click="activeTabIndex = i"
        >
          {{ tab.title }}
        </button>
      </h2>
    </div>

    <p class="mb-6 text-xl">
      {{ activeTab.subtitle }}
      <br>
      <span class="text-sm italic">
        *{{ activeTab.note }}
      </span>
    </p>

    <div
      v-if="activeTab.data.length > 0"
      class="grid gap-10"
      style="grid-template-columns: 320px 1fr;"
    >
      <div class="relative max-h-[55vh] overflow-y-auto pr-2">
        <table class="sticky-table-header w-full">
          <thead
            class="mb-4 border-0 border-gray-400 border-b-solid"
          >
            <tr>
              <th class="pb-1 text-left" scope="col">
                Country
                <br>
                <span class="text-sm font-400 italic">
                  total: {{ activeTab.countryCount }}
                </span>
              </th>
              <th class="whitespace-nowrap pb-1 text-right" scope="col">
                {{ activeTab.labelOfCount }} (%)
                <br>
                <span class="text-sm font-400 italic">
                  total: {{ activeTab.dataDenominator }}
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="country in activeTab.data" :key="country.code"
              class="border-b border-gray-400 border-b-solid py-2"
            >
              <td class="py-1">
                {{ country.name }}
              </td>
              <td class="text-right">
                {{ country.count }}
                <span class="inline-block w-8ch text-gray-600">
                  ({{ country.proportion }})
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="isolate grid" style="grid-template-areas: 'one';">
        <!-- 不要用 :label-of-count="activeTab.labelOfCount"，
             因為 activeTab 換的時候，map 不會 rerender，除非手動刷新 key -->
        <WorldMapNewAPI
          v-if="props.details.publicationOutputByCountryDistribution?.list?.length"
          :class="[activeTab.title === 'Publication Output by Country' ? 'z-10' : 'z-0 invisible']"
          :country-distribution="props.details.publicationOutputByCountryDistribution.list"
          style="grid-area: one;"
          label-of-count="Publications"
        />
        <WorldMapNewAPI
          v-if="props.details.internationalCollaborationDistribution?.list?.length"
          :class="[activeTab.title === 'International Collaboration Distribution' ? 'z-10' : 'z-0 invisible']"
          :country-distribution="props.details.internationalCollaborationDistribution.list"
          style="grid-area: one;"
          label-of-count="Publications"
        />
        <WorldMapNewAPI
          v-if="props.details.authorshipByCountryDistribution?.list?.length"
          :class="[activeTab.title === 'Authorship by Country' ? 'z-10' : 'z-0 invisible']"
          :country-distribution="props.details.authorshipByCountryDistribution.list"
          style="grid-area: one;"
          label-of-count="Authors"
        />
      </div>
    </div>

    <p v-else class="text-xl">
      Data unavailable.
    </p>
  </div>
</template>

<style scoped lang="postcss">
.sticky-table-header {
  table {
    position: relative;
  }
  th {
    background-color: rgb(241 243 245);
    position: sticky;
    top: 0;
  }
}
</style>
