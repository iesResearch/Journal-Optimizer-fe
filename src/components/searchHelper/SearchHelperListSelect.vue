<script setup lang="ts">
const props = defineProps<{
  list: {
    key: string
    label: string
    count?: number
  }[]
  filter: boolean
  selectedFilterKeys: Set<string>
}>()

const emit = defineEmits<{
  toggleKey: [key: string, to: boolean]
  resetFilter: []
}>()

const searchFilterStore = useSearchFilterStore()

const filterKeyword = ref('')
const sorting = ref<'AZ' | 'ZA' | null>(null)
const sortingAZ = computed(() => {
  return [...props.list].sort((a, b) => a.label.localeCompare(b.label))
})
const sortingZA = computed(() => {
  return [...props.list].sort((a, b) => b.label.localeCompare(a.label))
})

const list = computed(() => {
  let _list = props.list
  if (sorting.value === 'AZ' && sortingAZ.value) {
    _list = sortingAZ.value
  }
  else if (sorting.value === 'ZA' && sortingZA.value) {
    _list = sortingZA.value
  }

  const rgx = new RegExp(filterKeyword.value, 'i')

  if (filterKeyword.value) {
    const filtered = _list.filter((e) => {
      return rgx.test(e.label)
    })

    return filtered
  }
  else {
    return _list
  }
})

function toggleSearchHelperSelectedKey(key: string, to: boolean) {
  emit('toggleKey', key, to)
}

function toggleSorting(value: 'AZ' | 'ZA') {
  if (sorting.value === value) {
    sorting.value = null
  }
  else {
    sorting.value = value
  }
}
</script>

<template>
  <div>
    <div v-if="props.filter" class="sticky top-0 z-10 mb-2 bg-white text-xl">
      Enter keyword to search
      <div class="relative flex items-center">
        <div class="absolute right-0 top-0 z-20 h-full flex items-center gap-2 px-2">
          <button
            v-tooltip.top="'Reset Keyword'"
            class="i-mdi-close"
            @click="filterKeyword = ''"
          />
        </div>
        <InputText
          v-model="filterKeyword"
          class="w-full !pr-22"
          type="text"
          placeholder="..."
        />
      </div>
      <div class="absolute right-2 top-full flex translate-y-2 items-center justify-end gap-2">
        <button
          class="i-bi:sort-alpha-down"
          :class="{
            'text-blue-500': sorting === 'AZ',
          }"
          @click="toggleSorting('AZ')"
        >
          sort alpha down
        </button>
        <button
          class="i-bi:sort-alpha-down-alt"
          :class="{
            'text-blue-500': sorting === 'ZA',
          }"
          @click="toggleSorting('ZA')"
        >
          sort alpha down alt
        </button>
        <button
          v-tooltip.top="'RESET'"
          class="i-ic:round-refresh"
          @click="emit('resetFilter')"
        />
      </div>
    </div>

    <div
      v-if="searchFilterStore.loading.initFilters !== true && list.length === 0"
      class="text-center text-xl"
    >
      N/A
    </div>

    <SearchHelperCheckboxItem
      v-for="item in list"
      :key="item.key"
      :value="item.key"
      :label="item.label"
      :count="item.count"
      :checked="selectedFilterKeys.has(item.key)"
      @toggle-key="toggleSearchHelperSelectedKey"
    />
  </div>
</template>
