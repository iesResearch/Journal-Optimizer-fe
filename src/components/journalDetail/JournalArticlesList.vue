<script setup lang="ts">
import type { JournalDetail } from '@/api/apiGetJournalDetail'

const props = defineProps<{
  details: JournalDetail
}>()

const showArticleFieldsOfStudy = ref(false)
const options = ref(['Either one' as const, 'All' as const]) // as const 寫在 [] 外面的話，SelectButton 會有 readonly type error
const inputSwitchContainsAllOrOne = ref<typeof options.value[number]>('Either one')

const selectedFieldOfStudy = ref(new Set<string>())
const filteredArticles = computed(() => {
  if (showArticleFieldsOfStudy.value === false) {
    return props.details.journal_articles.list
  }

  return props.details.journal_articles.list.filter((article) => {
    if (selectedFieldOfStudy.value.size === 0) {
      return true
    }
    else if (inputSwitchContainsAllOrOne.value === 'All') {
      return Array.from(selectedFieldOfStudy.value).every(e => article.fieldsOfStudySet.has(e))
    }
    else if (inputSwitchContainsAllOrOne.value === 'Either one') {
      return Array.from(selectedFieldOfStudy.value).some(e => article.fieldsOfStudySet.has(e))
    }
    else {
      return true
    }
  })
})

function toggleSelectedFieldOfStudy(field: string) {
  if (selectedFieldOfStudy.value.has(field)) {
    selectedFieldOfStudy.value.delete(field)
  }
  else {
    selectedFieldOfStudy.value.add(field)
  }
}

function resetArticleFieldsOfStudySelection() {
  selectedFieldOfStudy.value.clear()
}

function lens_idToLink(lens_id: string) {
  return `https://www.lens.org/lens/scholar/article/${lens_id}/main`
}
</script>

<template>
  <div class="flex items-center gap-2">
    <h2 class="shrink-0 text-xl font-semibold">
      Journal Articles ({{ filteredArticles.length }})
    </h2>
    <div class="text-sm">
      View the fields of study for further exploration
    </div>
    <Checkbox v-model="showArticleFieldsOfStudy" binary />
  </div>

  <div v-if="showArticleFieldsOfStudy" class="text-sm">
    <div class="mb-1 flex items-center gap-2">
      <div class="flex items-center gap-1">
        Filter by contain
        <SelectButton
          v-model="inputSwitchContainsAllOrOne"
          :options="options"
          :pt="{
            pcToggleButton: {
              root: '!bg-gray-200',
            },
          }"
        />
        selected fields of study
      </div>
      <Button
        size="small"
        severity="primary"
        variant="outlined"
        raised
        @click="resetArticleFieldsOfStudySelection"
      >
        Reset Selection ({{ selectedFieldOfStudy.size }})
      </Button>
    </div>

    <div class="mb-2 flex gap-1 overflow-x-auto whitespace-nowrap pb-1">
      <div
        v-for="field in details.journal_articles.fieldsOfStudyCounter"
        :key="field.name"
        class="cursor-pointer select-none rounded-full bg-blue-100 px-2 font-600"
        :class="{ '!bg-blue-500 text-white': selectedFieldOfStudy.has(field.name) }"
        @click="toggleSelectedFieldOfStudy(field.name)"
      >
        {{ `${field.name} (${field.count})` }}
      </div>
    </div>
  </div>

  <ul class="grid max-h-[160px] list-disc overflow-y-auto pl-5 pt-2 space-y-2">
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
        <div
          v-if="showArticleFieldsOfStudy"
          class="inline-flex cursor-default gap-1.5 whitespace-nowrap text-sm"
        >
          <span
            v-for="(e, i) in article.fieldsOfStudySet"
            :key="e"
            class="rounded-full bg-blue-100 px-1"
            :class="{ '!bg-blue-500 text-white': selectedFieldOfStudy.has(e) }"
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
        <div
          v-if="showArticleFieldsOfStudy"
          class="inline-flex cursor-default gap-1.5 whitespace-nowrap text-sm"
        >
          <span
            v-for="(e, i) in article.fieldsOfStudySet"
            :key="e"
            class="rounded-full bg-blue-100 px-1"
            :class="{ '!bg-blue-500 text-white': selectedFieldOfStudy.has(e) }"
          >
            {{ e }}
          </span>
        </div>
      </div>
    </li>
  </ul>
</template>

<style scoped>

</style>
