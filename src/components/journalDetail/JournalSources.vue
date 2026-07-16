<script setup lang="ts">
import type { JournalDetail } from '@/api/apiGetJournalDetail'
import { tooltipText } from '@/utils/constant'

const props = defineProps<{
  details: JournalDetail
}>()
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <a
      v-if="props.details.links.homepage"
      v-tooltip.bottom="{ value: 'Journal Homepage', class: '!max-w-[300px]' }"
      :href="props.details.links.homepage"
      target="_blank"
      class="i-material-symbols:home size-6 text-blue-500"
      aria-label="Link to publisher's website"
    />

    <LinkToLens
      v-if="props.details.links.Lens"
      :link="props.details.links.Lens"
    />

    <a
      v-if="props.details.links.DOAJ"
      v-tooltip.bottom="{ value: 'Link to DOAJ', class: '!max-w-[300px]' }"
      :href="props.details.links.DOAJ"
      target="_blank"
    >
      <DOAJ_LOGO class="max-h-6 w-auto" />
    </a>

    <a
      v-if="props.details.links.SherpaRomeo"
      v-tooltip.bottom="{ value: 'Link to Sherpa Romeo', class: '!max-w-[300px]' }"
      :href="props.details.links.SherpaRomeo"
      target="_blank"
    >
      <JISC_LOGO class="h-6" />
    </a>

    <a
      v-if="props.details.links.sjr_link"
      v-tooltip.bottom="{ value: 'Link to Scimago Journal Rank', class: '!max-w-[300px]' }"
      class="inline-block rounded-[1px] bg-[#e77642] px-1.5 text-white"
      :href="props.details.links.sjr_link"
      target="_blank"
    >
      SJR
    </a>

    <a
      v-if="props.details.links.sinta_link"
      v-tooltip.bottom="{ value: 'Link to Sinta', class: '!max-w-[300px]' }"
      :href="props.details.links.sinta_link"
      target="_blank"
      class="h-5 w-5 flex cursor-pointer items-center justify-center"
    >
      <img
        class="absolute max-h-[26px]"
        src="@/assets/logo/brand_sinta.png"
        alt="sinta logo"
      >
    </a>

    <a
      v-if="props.details.links.j_stage_link"
      v-tooltip.bottom="{ value: 'Link to J-Stage', class: '!max-w-[300px]' }"
      :href="props.details.links.j_stage_link"
      target="_blank"
      class="cursor-pointer"
    >
      <img
        class="max-h-[22px]"
        src="@/assets/logo/J-STAGE_logo_A3.png"
        alt="J-Stage logo"
      >
    </a>

    <a
      v-if="props.details.links.dergipark_link"
      :href="props.details.links.dergipark_link"
      target="_blank"
    >
      <img src="@/assets/logo/DergiPark_logo.png" alt="dergipark logo" class="h-6">
    </a>

    <a
      v-if="props.details.links.trdizin_link"
      :href="props.details.links.trdizin_link"
      target="_blank"
    >
      <img src="@/assets/logo/TRDizin_logo.png" alt="TR Dizin logo" class="h-4">
    </a>

    <a
      v-if="props.details.links.kci_link"
      :href="props.details.links.kci_link"
      target="_blank"
      class="inline-block h-6 w-6 overflow-hidden"
    >
      <img src="@/assets/logo/korea-citation-index_logo.png" alt="Korean Citation Index logo" class="h-6 w-6 object-none object-[-10px_center]">
    </a>

    <a
      v-if="props.details.links.scielo_link"
      :href="props.details.links.scielo_link"
      target="_blank"
    >
      <img src="@/assets/logo/SciELO_logo.png" alt="SciELO logo" class="h-6">
    </a>

    <a
      v-if="props.details.links.sjr_HowToPublishInThisJournal"
      :href="props.details.links.sjr_HowToPublishInThisJournal"
      target="_blank"
      class="text-blue-500 underline"
    >
      How to Publish
    </a>

    <AppLink
      v-if="props.details.warningInfo && props.details.warningInfo[0]"
      v-tooltip.bottom="{
        value: tooltipText.early_warning_journal,
        class: 'tooltip-max-w-20rem',
      }"
      :to="props.details.warningInfo[0].by_source"
      class="text-2xl text-amber-500"
      i-ph:circle-wavy-warning-duotone
    />
  </div>
</template>

<style scoped>

</style>
