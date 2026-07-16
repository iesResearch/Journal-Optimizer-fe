<script setup lang="ts">
import type { JournalDetail } from '@/api/apiGetJournalDetail'
import { useElementSize, useScroll } from '@vueuse/core'
import { apiGetJournalArticleList, type JournalArticleListItem } from '@/api/apiGetJournalArticleList'
import { numberFormatter } from '@/utils/numberFormatter'

const props = defineProps<{
  details: JournalDetail
}>()

const PAGE_SIZE = 2000

const selectedFieldOfStudy = ref<string[]>([])
const onlyWithPressReleases = ref(false)
const fieldOfStudyOptions = computed(() => {
  return props.details.fieldsOfStudy.map(field => ({
    name: field.title,
    label: `${field.title} (${field.count})`,
  }))
})

interface TransformedArticle {
  title: string
  lens_id: string | null
  fieldsOfStudySet: Set<string>
  doi: string | null
  pr_id: string | null
  hasPressRelease: boolean
  pressReleaseLink: string | null
}

const normalArticleList = ref<TransformedArticle[]>([])
const pressReleaseArticleList = ref<TransformedArticle[]>([])
const filteredArticleList = ref<TransformedArticle[]>([])

const normalListPage = ref(1)
const pressReleaseListPage = ref(1)
const filteredListPage = ref(1)

const normalListHasNextPage = ref(true)
const pressReleaseListHasNextPage = ref(true)
const filteredListHasNextPage = ref(true)

const isLoading = ref(false)
const listContainerRef = ref<HTMLElement | null>(null)
const { width } = useElementSize(listContainerRef)

const hasFieldFilter = computed(() => selectedFieldOfStudy.value.length > 0)

function transformArticle(item: JournalArticleListItem): TransformedArticle {
  const hasPressRelease = item.source === 'eurekalert'
  return {
    title: item.title,
    lens_id: item.lens_id || null,
    fieldsOfStudySet: new Set(item.fields_of_study),
    doi: item.doi || null,
    pr_id: item.pr_id || null,
    hasPressRelease,
    pressReleaseLink: item.pr_id ? `https://www.eurekalert.org/news-releases/${item.pr_id}` : null,
  }
}

const currentHasNextPage = computed(() => {
  if (hasFieldFilter.value) {
    return filteredListHasNextPage.value
  }
  return onlyWithPressReleases.value ? pressReleaseListHasNextPage.value : normalListHasNextPage.value
})

interface LoadArticlesParams {
  pageSize?: number
  reset?: boolean
}

async function loadArticles(params: LoadArticlesParams = {}) {
  const { pageSize = PAGE_SIZE, reset = false } = params

  if (isLoading.value)
    return
  if (!reset && !currentHasNextPage.value)
    return

  const isPressRelease = onlyWithPressReleases.value
  const isFiltered = hasFieldFilter.value

  if (reset) {
    if (isFiltered) {
      filteredArticleList.value = []
      filteredListPage.value = 1
      filteredListHasNextPage.value = true
    }
    else if (isPressRelease) {
      pressReleaseArticleList.value = []
      pressReleaseListPage.value = 1
      pressReleaseListHasNextPage.value = true
    }
    else {
      normalArticleList.value = []
      normalListPage.value = 1
      normalListHasNextPage.value = true
    }
  }

  let page: number
  if (isFiltered) {
    page = filteredListPage.value
  }
  else if (isPressRelease) {
    page = pressReleaseListPage.value
  }
  else {
    page = normalListPage.value
  }

  isLoading.value = true

  const result = await apiGetJournalArticleList({
    issn: props.details.issn,
    source: isPressRelease ? 'eurekalert' : undefined,
    field_of_study: isFiltered ? selectedFieldOfStudy.value : undefined,
    page_size: pageSize,
    page,
  })

  if (result.ok) {
    const transformed = result.data.articles.map(transformArticle)

    if (isFiltered) {
      filteredArticleList.value.push(...transformed)
      filteredListHasNextPage.value = result.data.has_more
      filteredListPage.value++
    }
    else if (isPressRelease) {
      pressReleaseArticleList.value.push(...transformed)
      pressReleaseListHasNextPage.value = result.data.has_more
      pressReleaseListPage.value++
    }
    else {
      normalArticleList.value.push(...transformed)
      normalListHasNextPage.value = result.data.has_more
      normalListPage.value++
    }
  }

  isLoading.value = false
}

function resetFilteredList() {
  filteredArticleList.value = []
  filteredListPage.value = 1
  filteredListHasNextPage.value = true
}

const { arrivedState } = useScroll(listContainerRef, {
  offset: { bottom: 50 },
})

watch(() => arrivedState.bottom, (isBottom) => {
  if (isBottom && currentHasNextPage.value && !isLoading.value) {
    loadArticles()
  }
})

const currentArticleList = computed(() => {
  if (hasFieldFilter.value) {
    return filteredArticleList.value
  }
  return onlyWithPressReleases.value ? pressReleaseArticleList.value : normalArticleList.value
})

const filteredArticles = computed(() => {
  if (currentArticleList.value.length > 0) {
    return currentArticleList.value
  }
  return props.details.journal_articles.list
})

watch(selectedFieldOfStudy, () => {
  resetFilteredList()
  if (selectedFieldOfStudy.value.length > 0) {
    loadArticles()
  }
}, { deep: true })

watch(onlyWithPressReleases, () => {
  if (currentArticleList.value.length === 0) {
    loadArticles()
  }
})

function lens_idToLink(lens_id: string) {
  return `https://www.lens.org/lens/scholar/article/${lens_id}/main`
}
</script>

<template>
  <div class="mb-2 flex items-center gap-2">
    <h2 class="text-xl font-semibold">
      Publications & Press Coverage ({{ numberFormatter.format(details.totalAdditionalTitlesCount) }} Publications | {{ numberFormatter.format(details.totalPressReleasesCount) }} Press Releases)
    </h2>
  </div>

  <div class="flex flex-wrap items-center gap-2 text-sm">
    <div>
      <span class="mr-1">
        Filter by
      </span>
      <MultiSelect
        v-model="selectedFieldOfStudy"
        display="chip"
        :options="fieldOfStudyOptions"
        :virtual-scroller-options="{ itemSize: 30 }"
        option-label="label"
        option-value="name"
        show-clear
        filter
        placeholder="Fields of Study"
        :max-selected-labels="3"
        :class="{
          'w-sm': selectedFieldOfStudy.length === 1,
          'w-md': selectedFieldOfStudy.length === 2,
          'w-lg': selectedFieldOfStudy.length > 2,
        }"
        :pt="{
          pcFilter: {
            root: 'text-sm',
          },
        }"
      />
    </div>
    <div>
      <span class="mr-1">
        Only with Press Releases
      </span>
      <Checkbox v-model="onlyWithPressReleases" binary />
    </div>
  </div>

  <ul
    ref="listContainerRef"
    class="grid max-h-[160px] list-disc overflow-y-auto pb-2 pl-5 pt-2 space-y-2"
  >
    <p v-if="filteredArticles.length === 0 && !isLoading" class="text-gray-500 -ml-5">
      No items match the filter.
    </p>
    <li
      v-for="(article, i) in filteredArticles"
      :key="i"
    >
      <a
        v-if="article.lens_id"
        :href="lens_idToLink(article.lens_id)"
        class="block whitespace-nowrap text-slate-700 visited:text-blue-800 hover:underline"
        target="_blank"
      >
        <span class="mr-2" v-html="article.title" />
        <a
          v-if="article.pressReleaseLink"
          :href="article.pressReleaseLink"
          target="_blank"
          class="mx-0.5 inline-block text-blue-600"
        >
          (📢 Press Release)
        </a>

        <div
          class="inline-flex cursor-default gap-1.5 whitespace-nowrap text-sm"
        >
          <span
            v-for="e in article.fieldsOfStudySet"
            :key="e"
            class="rounded-full bg-blue-100 px-1"
            :class="{ '!bg-blue-500 text-white': selectedFieldOfStudy.includes(e) }"
          >
            {{ e }}
          </span>
        </div>
      </a>
      <div
        v-else
        class="block whitespace-nowrap text-slate-500"
      >
        <span class="mr-2" v-html="article.title" />
        <a
          v-if="article.pressReleaseLink"
          :href="article.pressReleaseLink"
          target="_blank"
          class="mx-0.5 inline-block text-blue-600"
        >
          (📢 Press Release)
        </a>

        <div
          class="inline-flex cursor-default gap-1.5 whitespace-nowrap text-sm"
        >
          <span
            v-for="e in article.fieldsOfStudySet"
            :key="e"
            class="rounded-full bg-blue-100 px-1"
            :class="{ '!bg-blue-500 text-white': selectedFieldOfStudy.includes(e) }"
          >
            {{ e }}
          </span>
        </div>
      </div>
    </li>
    <div
      v-if="!currentHasNextPage && currentArticleList.length > 0"
      class="relative w-fit list-none text-sm text-gray-500 uppercase -translate-x-1/2"
      :style="{ left: `${width / 2}px` }"
    >
      List is completely loaded.
    </div>
  </ul>
</template>

<style scoped>

</style>
