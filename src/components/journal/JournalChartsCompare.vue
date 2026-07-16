<script setup lang="ts">
import type { JournalDetail } from '@/api/apiGetJournalDetail'

const props = defineProps<{
  journals: Array<JournalDetail>
}>()

const activeIndex = ref(0)
const tabs = [
  {
    header: 'Field of Study',
  },
  {
    header: 'Publications by Year',
  },
  {
    header: 'Internationalization',
  },
  {
    header: 'Open Access',
  },
]
</script>

<template>
  <div>
    <Tabs v-model:value="activeIndex">
      <TabList>
        <Tab v-for="tab, i in tabs" :key="i" :value="i">
          {{ tab.header }}
        </Tab>
      </TabList>
    </Tabs>

    <p v-show="props.journals.length === 0" class="ml-4 mt-4 text-base">
      Select two journals to compare
    </p>

    <div class="space-y-4">
      <div
        v-for="item in props.journals"
        :key="item.issn"
        class="py-4 space-y-2"
      >
        <router-link
          class="inline-block text-2xl font-bold"
          w:hover="underline text-light-blue-500"
          :to="{ name: 'JournalDetail', params: { id: item.issn } }"
        >
          {{ item.title }}
        </router-link>

        <!-- 只能用 v-if -->
        <ScrollPanel
          v-if="activeIndex === 0"
          class="custombar1 max-h-30vh"
        >
          <FieldsOfStudyChart :list="item.fieldsOfStudy" />
        </ScrollPanel>

        <PublicationTrend
          v-else-if="activeIndex === 1"
          :publication-trend="item.publicationTrend"
          class="mx-auto max-w-lg"
        />

        <template v-else-if="activeIndex === 2">
          <WorldMapNewAPI
            v-if="item?.internationalCollaborationDistribution?.list"
            :country-distribution="item.internationalCollaborationDistribution.list"
            label-of-count="Publications"
          />
          <div v-else>
            <p>No data</p>
          </div>
        </template>

        <OpenAccessChart
          v-else-if="activeIndex === 3"
          :values="item.openAccess.values"
          :total-articles="item.totalArticles"
        />
      </div>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
:deep(.p-tabview .p-tabview-panels) {
  background: none;
  border: none;
  padding-top: 0;
}
</style>
