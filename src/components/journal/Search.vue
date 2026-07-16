<script setup>
import { useJournalSearchStore } from '@/stores/journalSearch'
import { scrollToElementTop } from '@/utils/scrollToElementTop'
import useVuelidate from '@vuelidate/core'
import { minLength, required } from '@vuelidate/validators'

const journalSearchStore = useJournalSearchStore()
const searchFilterStore = useSearchFilterStore()
const searchPaginationStore = useSearchPaginationStore()

const selectedOption = ref()
const options = [
  { property: 'Title', target: 'title' },
  { property: 'ISSN', target: 'issn' },
  // { property: 'All fields', target: 'all' },
  // { property: 'Journal Language', target: 'language' },
]

selectedOption.value = options[0]

const searchPlaceholderText = computed(() => {
  let text = 'Enter keyword e.g. Nature'
  if (selectedOption.value.target === 'issn')
    text = 'Enter ISSN format e.g. 1234-4321'
  return text
})

const state = reactive({
  keyword: '',
})
const rules = {
  keyword: { required, minLegthValue: minLength(2) },
}
const v$ = useVuelidate(rules, state)

async function handleSubmit() {
  v$.value.$touch()
  if (v$.value.$invalid)
    return

  searchPaginationStore.resetPagination()
  searchFilterStore.resetFilter()
  searchFilterStore.flag.shouldPauseWatchingApplyFilter = true
  journalSearchStore.startLoadingFilterList()

  const result = await journalSearchStore.getSearchResult({
    keyword: state.keyword,
    pagination: searchPaginationStore.apiPagination,
  })
  if (result) {
    journalSearchStore.updateSearchResult({ ...result, shouldUpdateFilterList: true })
  }

  await nextTick()
  searchFilterStore.flag.shouldPauseWatchingApplyFilter = false

  setTimeout(() => {
    scrollToElementTop('SearchResultDisplay', 'smooth')
  }, 0)
}
</script>

<template>
  <div>
    <form class="flex" @submit.prevent="handleSubmit">
      <div class="relative">
        <div class="i-mingcute:search-line absolute left-2 top-1/2 z-999 text-xl text-gray-400 -translate-y-1/2" />
        <InputText
          v-model="state.keyword"
          type="text"
          :placeholder="searchPlaceholderText"
          class="!h-16 !w-[408px] !rounded-r-0 !px-8"
          data-note="dropdown 拿掉後，把 w 設的跟 title 一樣寬"
        />
        <button
          v-show="state.keyword.length > 1"
          type="button"
          class="i-material-symbols:close-rounded absolute right-2 top-1/2 z-999 text-xl text-gray-500 -translate-y-1/2"
          @click="state.keyword = ''"
        >
          close
        </button>
        <div />
      </div>
      <Button
        type="submit"
        label="Search"
        class="uppercase !w-32 !rounded-l-0"
        pt:label="!font-bold !tracking-wider"
        :loading="journalSearchStore.loading.list"
      />
    </form>
    <transition name="slide-fade">
      <p v-if="v$.keyword.$error" w:text="red-500 sm" class="absolute ml-1 font-semibold">
        Please enter at least 2 characters
      </p>
    </transition>
  </div>
</template>
