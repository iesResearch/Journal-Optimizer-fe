<script setup lang="ts">
import type { JournalDetail } from '@/api/apiGetJournalDetail'
import { tooltipText } from '@/utils/constant'
import { numberFormatter } from '@/utils/numberFormatter'

const props = defineProps<{
  details: JournalDetail
}>()

const top20FieldsOfStudy = computed(() => {
  return props.details.fieldsOfStudy.filter((e, i) => i < 20)
})

const is20734409 = computed(() => props.details.issn === '20734409')

const newReleasesOf20734409 = [
  {
    id: '1003915',
    link: 'https://www.eurekalert.org/news-releases/1003915',
    title: 'New study at the Alzheimer’s Center at Temple casts light on protein that could help defeat Alzheimer’s disease and increase productive lifespan',
  },
  {
    id: '1036354',
    link: 'https://www.eurekalert.org/news-releases/1036354',
    title: 'Smoking during pregnancy may increase the risk of behavioral disorders in newborns, predicts AI',
  },
  {
    id: '1045372',
    link: 'https://www.eurekalert.org/news-releases/1045372',
    title: 'NUS scientists discover a novel way of activating muscle cells’ natural defenses against cancer using magnetic pulses',
  },
  {
    id: '943474',
    link: 'https://www.eurekalert.org/news-releases/943474',
    title: 'Human olfactory mucosa cell model opens a new perspective on Alzheimer’s disease',
  },
  {
    id: '946606',
    link: 'https://www.eurekalert.org/news-releases/946606',
    title: 'KANPHOS: Newly developed database for kinase-associated protein phosphorylation eases neural signaling research',
  },
  {
    id: '946769',
    link: 'https://www.eurekalert.org/news-releases/946769',
    title: 'From urine to kidney: from understanding acute kidney injury in the Petri dish',
  },
  {
    id: '947573',
    link: 'https://www.eurekalert.org/news-releases/947573',
    title: 'Study of skin biopsies offers potential as new diagnostic marker for Amyotrophic Lateral Sclerosis (ALS)',
  },
  {
    id: '947954',
    link: 'https://www.eurekalert.org/news-releases/947954',
    title: 'I was here first! This is how hepatitis C inhibits hepatitis E',
  },
  {
    id: '951689',
    link: 'https://www.eurekalert.org/news-releases/951689',
    title: 'Stem cell-derived model provides insights on gene activity and addiction',
  },
  {
    id: '953679',
    link: 'https://www.eurekalert.org/news-releases/953679',
    title: 'Cystic fibrosis: Restoring airway integrity',
  },
  {
    id: '962074',
    link: 'https://www.eurekalert.org/news-releases/962074',
    title: 'New target structure against corona',
  },
  {
    id: '964043',
    link: 'https://www.eurekalert.org/news-releases/964043',
    title: 'Champalimaud Foundation researchers discover new tool for improving pancreatic cancer care',
  },
  {
    id: '965463',
    link: 'https://www.eurekalert.org/news-releases/965463',
    title: 'New genetic finding sheds light for congenital heart disease',
  },
  {
    id: '991583',
    link: 'https://www.eurekalert.org/news-releases/991583',
    title: 'Progesterone’s protective potential against Parkinson’s',
  },
  {
    id: '992210',
    link: 'https://www.eurekalert.org/news-releases/992210',
    title: 'A potential new therapeutic approach for curing neurodegenerative diseases',
  },
  {
    id: '992441',
    link: 'https://www.eurekalert.org/news-releases/992441',
    title: 'Peptide from venomous fish toxin controls lung inflammation in mice',
  },
  {
    id: '993368',
    link: 'https://www.eurekalert.org/news-releases/993368',
    title: 'Researchers show the importance of the liver-brain axis in Alzheimer\'s disease',
  },
]
</script>

<template>
  <div class="text-gray-700">
    <section id="journalDetail-metadata" class="container mx-auto mb-16 mt-12">
      <div class="px-16">
        <div class="mb-8">
          <div class="mb-2 flex items-center gap-2">
            <h1 class="text-4xl font-bold leading-tight">
              {{ details.title }}
            </h1>
            <PrintDetail :details="details" class="ml-auto translate-y-1.5 self-start" />
          </div>

          <div class="mb-4">
            <p>ISSN: {{ details.formattedIssn }}</p>
            <p>Published by {{ details.publisher }}</p>
          </div>

          <div class="flex flex-wrap gap-1">
            <div class="h-12 flex items-center bg-[#99A2B1] px-4 py-2 text-white">
              <p v-tooltip.bottom="{ value: tooltipText.publications, class: '!max-w-[300px]', autoHide: false }">
                <span class="font-bold">
                  {{ numberFormatter.format(details.totalArticles) }}
                </span>
                publications
              </p>
            </div>
            <div class="flex items-center bg-gray-200 px-4 py-2">
              <p v-tooltip.bottom="{ value: tooltipText.cited_times, class: '!max-w-[300px]', autoHide: false }">
                <span class="font-bold">
                  {{ numberFormatter.format(details.totalCited) }}
                </span>
                times cited
              </p>
            </div>
            <div class="flex items-center bg-[#99A2B1] px-4 py-2 text-white">
              <p v-tooltip.bottom="{ value: tooltipText.citation_mean, class: '!max-w-[300px]', autoHide: false }">
                <span class="font-bold">
                  {{ details.citationMean }}
                </span>
                citation (mean)
              </p>
            </div>
            <div class="flex items-center bg-[#e5e7eb] px-4 py-2">
              <p v-tooltip.bottom="{ value: tooltipText.references_count, class: '!max-w-[300px]', autoHide: false }">
                <span class="font-bold">
                  {{ numberFormatter.format(details.totalReferencesCount) }}
                </span>
                references count
              </p>
            </div>
            <div class="flex items-center bg-[#99A2B1] px-4 py-2 text-white">
              <p v-tooltip.bottom="{ value: tooltipText.international_collaboration, class: '!max-w-[300px]', autoHide: false }">
                International collaboration:
                <span class="font-bold">
                  {{ details.internationalCollaborationRate }}
                </span>
              </p>
            </div>
            <div class="flex items-center bg-[#e5e7eb] px-4 py-2">
              <p v-tooltip.bottom="{ value: tooltipText.press_releases, class: '!max-w-[300px]', autoHide: false }">
                <span class="font-bold">
                  {{ numberFormatter.format(details.totalPressReleasesCount) }}
                </span>
                press releases <span class="ml-0.5 inline-block scale-150 transform">📢</span>
              </p>
            </div>
            <div class="flex items-center justify-end gap-x-2">
              <div
                v-if="details.isOpenAccess"
                class="i-cib:open-access size-7 cursor-default text-orange-400"
              />
              <CloseAccessIcon
                v-else-if="details.isOpenAccess === false"
                class="size-7 cursor-default"
              />
            </div>

            <!-- SJR widget 範例 -->
            <!-- <div class="w-full border-2 border-gray-300 border-solid py-2 pl-4">
              <div class="flex gap-10">
                <div>
                  <h2 class="mb-2 text-xl font-semibold">
                    <span v-tooltip.bottom="{ value: tooltipText.sjr, class: '!max-w-[300px]', autoHide: false }">
                      SJR Quartile 2023
                    </span>
                  </h2>
                  <SJRBestQuartileList :list="details.categories" />
                </div>
                <div>
                  <a href="https://www.scimagojr.com/journalsearch.php?q=4700153006&amp;tip=sid&amp;exact=no" title="SCImago Journal &amp; Country Rank"><img border="0" src="https://www.scimagojr.com/journal_img.php?id=4700153006" alt="SCImago Journal &amp; Country Rank"></a>
                </div>
              </div>
            </div> -->

            <div class="w-full border-2 border-gray-300 border-solid py-2 pl-4">
              <h2 class="mb-2 text-xl font-semibold">
                <span v-tooltip.bottom="{ value: tooltipText.sjr, class: '!max-w-[300px]', autoHide: false }">
                  SJR Quartile 2023
                </span>
              </h2>
              <SJRBestQuartileList :list="details.categories" />
            </div>

            <div class="isolate grid grid-rows-[auto,minmax(20px,auto)] w-full border-2 border-gray-300 border-solid py-2 pl-4">
              <div class="mb-2 flex items-center justify-between">
                <h2 class="text-xl font-semibold">
                  Fields of study (top 20)
                </h2>
              </div>
              <div class="max-h-40 overflow-y-auto">
                <div class="flex flex-wrap gap-2 overflow-x-hidden">
                  <span
                    v-for="(item) in top20FieldsOfStudy"
                    :key="item.title"
                    class="rounded-full bg-[#e5e7eb] px-2 py-0.5 text-black/90"
                  >
                    {{ `${item.title} (${item.proportion})` }}
                  </span>
                </div>
              </div>
            </div>

            <div class="w-full border-2 border-gray-300 border-solid py-2 pl-4">
              <DetailPublicationsAndPressCoverage v-if="details.totalAdditionalTitlesCount > 0" :details="details" />
            </div>

            <div v-if="is20734409" class="w-full border-2 border-gray-300 border-solid py-2 pl-4">
              <div>
                <h2 class="shrink-0 text-xl font-semibold">
                  News Releases on EurekAlert!, 2022-2024
                </h2>
                <ul class="grid max-h-[160px] list-disc overflow-y-auto pl-5 pt-2 space-y-2">
                  <li v-for="item in newReleasesOf20734409" :key="item.id" class="">
                    <a
                      :href="item.link"
                      class="block whitespace-nowrap text-slate-700 visited:text-blue-800 hover:underline"
                      target="_blank"
                    >
                      {{ item.title }}
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div class="border-2 border-gray-300 border-solid px-4 py-2">
              <h2 class="mb-2 text-xl font-semibold">
                Article Processing Charge (APC)
              </h2>
              <div>
                <template v-if="details.pricing.isUnknown">
                  N/A
                </template>
                <template v-else-if="details.pricing.isFree">
                  No charges
                </template>
                <template v-else>
                  <ul class="flex flex-wrap divide-x-2 divide-gray-300">
                    <li
                      v-for="(item, index) in details.pricing.availableValues"
                      :key="item.currency"
                      class="pr-2"
                      :class="{ 'pl-2': index > 0 }"
                    >
                      {{ `${numberFormatter.format(item.value)} ${item.currency}` }}
                    </li>

                    <li v-if="details.pricing.availableValues && details.pricing.availableValues.length === 0">
                      {{ details.pricing.DOAJ_pricing }}
                    </li>
                  </ul>
                </template>
              </div>
            </div>

            <div class="min-w-[160px] bg-gray-200 px-4 py-2">
              <h2 class="mb-2 text-xl font-semibold">
                License
              </h2>
              <p>{{ details.license }}</p>
            </div>

            <div class="min-w-[160px] border-2 border-gray-300 border-solid px-4 py-2">
              <h2 class="mb-2 text-xl font-semibold">
                Sources
              </h2>

              <JournalSources :details="details" />
            </div>

            <div v-if="details.journalSpotlight" class="min-w-[160px] bg-gray-200 px-4 py-2">
              <h2 class="mb-2 text-xl font-semibold">
                Journal Spotlight
              </h2>

              <JournalSpotlight :details="details" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="container mx-auto mb-16 pl-16">
      <p class="mb-1 text-xl">
        Explore
      </p>
      <DetailSectionsNavLink />
    </div>

    <section id="journalDetail-fields-of-research" class="container mx-auto mb-32 px-16">
      <h2 class="mb-9 text-4xl font-bold">
        Fields of study
      </h2>

      <div class="mb-8 flex overflow-hidden">
        <div class="max-h-[400px] shrink-0 overflow-y-auto pr-2">
          <table class="sticky-table-header">
            <thead
              class="mb-4 border-0 border-gray-400 border-b-solid"
            >
              <tr>
                <th class="pb-1 text-left" scope="col">
                  Fields of study (top 20)
                </th>
                <th class="pb-1 text-right" scope="col">
                  Publications (%)
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="item in details.fieldsOfStudy"
                :key="item.title"
                class="border-b border-gray-400 border-b-solid py-2"
              >
                <td class="py-1">
                  {{ item.title }}
                </td>
                <td class="text-right">
                  {{ item.count }}
                  <span class="inline-block w-6ch text-gray-600">
                    ({{ item.proportion }})
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="ml-2 overflow-x-auto">
          <FieldsOfStudyWordCloud :field-of-study="details.fieldsOfStudy" />
        </div>
      </div>

      <div
        class="rounded-xl bg-gray-200 py-16 pl-4"
      >
        <h3 class="mb-2 text-center font-bold uppercase">
          Publications
        </h3>

        <div class="max-h-xl overflow-y-auto pr-3">
          <FieldsOfStudyChart :list="details.fieldsOfStudy" />
        </div>
      </div>
    </section>

    <section class="container mx-auto mb-32">
      <div class="flex gap-8 px-16">
        <div id="journalDetail-open-acess" class="w-full">
          <h2 class="mb-9 text-4xl font-bold">
            Open Access
          </h2>
          <OpenAccessChart
            :values="details.openAccess.values"
            :total-articles="details.totalArticles"
          />
        </div>
        <div id="journalDetail-publications-by-year" class="w-full">
          <h2 class="mb-9 text-4xl font-bold">
            Publications (all) by year
          </h2>

          <PublicationTrend
            :publication-trend="details.publicationTrend"
            class="mx-auto max-w-lg"
          />
        </div>
      </div>
    </section>

    <section
      id="journalDetail-international-collaboration"
      class="container mx-auto mb-32 px-16"
    >
      <JournalCountryDistribution :details="details" />
    </section>
  </div>
</template>

<style lang="postcss" scoped>
:deep(.p-divider) {
  &.p-divider-horizontal {
    margin: 3rem 0;
  }
  .p-divider-content {
    @apply bg-light-300;
  }
}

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
