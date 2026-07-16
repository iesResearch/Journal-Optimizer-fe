<script setup lang="ts">
import type { JournalDetail } from '@/api/apiGetJournalDetail'
import { numberFormatter } from '@/utils/numberFormatter'

const props = defineProps<{
  journals: Array<JournalDetail>
}>()

const router = useRouter()
const expandedRows = ref<Array<string>>([])
const toggleFrozen = ref(false)
const lockedRows = ref<Array<JournalDetail>>([])
const lockedRowsId = computed(() => {
  return lockedRows.value.map(e => e.issn)
})
const unlockedRows = computed(() => {
  return props.journals.filter(e => !lockedRowsId.value.includes(e.issn))
})

function toggleLock(data: JournalDetail, isFrozen: boolean, index: number) {
  // console.log({ data, isFrozen })
  if (isFrozen)
    lockedRows.value = lockedRows.value.filter(e => e.issn !== data.issn)
  else
    lockedRows.value.push(data)
}

// generate columns with v-for
const columns = ref([
  { field: 'citationMean', header: 'Citations (mean)' },
  { field: 'internationalCollaborationRate', header: 'International collaboration (%)' },
  { field: 'license', header: 'License' },
  { field: 'totalArticles', header: 'Number of publications' },
  { field: 'openAccess.rate', header: 'Open Access' },
  { field: 'sjrBestQuartile', header: 'SJR Best Quartile' },
  // { field: 'issn', header: 'ISSN' },
  { field: 'totalCited', header: 'Times cited' },
])

const defaultSelectedColumns = computed(() => {
  const columnLabels = [
    'SJR Best Quartile',
    'Number of publications',
    'Times cited',
    'Citations (mean)',
  ]
  return columns.value.filter(e => columnLabels.includes(e.header))
})

// control columns width, here is the default value
// should not be included in the above columns data
// otherwise, column width will revert to default when toggled
const columnsWidth = ref({
  'title': '320px',
  // 'issn': '108px',
  'sjrBestQuartile': '210px',
  'openAccess.rate': '170px',
  'citationMean': '200px',
  'expand': '60px',
  'internationalCollaborationRate': '312px',
  'license': '128px',
  'totalArticles': '260px',
  'totalCited': '160px',
})

// columns to display, show all as default
const selectedColumns = ref(defaultSelectedColumns.value)
// toggle column to display
function onToggle(val: Array<string>) {
  // 維持順序
  selectedColumns.value = columns.value.filter(col => val.includes(col.header))

  // 不維持順序
  // selectedColumns.value = val
}

// journal that got right clicked
const selectedJournal = ref()
const menu = ref()
const menuModel = ref([
  { label: 'View', icon: 'pi pi-fw pi-search', command: () => viewDetails() },
])

// handle right clicked row
function onRowContextMenu(event: { originalEvent: MouseEvent, index: number, data: JournalDetail }) {
  console.log('right click', event)
  // display menu
  menu.value.show(event.originalEvent)
  // tracking the right clicked target
  selectedJournal.value = props.journals[event.index]
  // console.log('title ', selectedJournal.value.title)
}

// connect to journal details page
function viewDetails() {
  const issn = selectedJournal.value.issn
  // open in new tab
  const route = router.resolve({ name: 'JournalDetail', params: { id: issn } })
  window.open(route.href)

  // normal routing
  // router.push({ name: 'JournalDetail', params: { id: issn } })
}

// update column width
// 把 table 空間填滿
function onColumnResizeEnd(e) {
  // 2 是 table cell 兩邊的 border width 加起來
  const TABLE_CELL_HORIZONTAL_BORDER_WIDTH = 2
  const className = [...e.element.classList].find(c => c.includes('table-col'))
  const fieldName = className.slice(10)
  const newWidth = Math.ceil(e.element.clientWidth) + TABLE_CELL_HORIZONTAL_BORDER_WIDTH
  // console.log('before', columnsWidth.value[field])
  columnsWidth.value = {
    ...columnsWidth.value,
    [fieldName]: `${newWidth}px`,
  }
  // console.log('after', columnsWidth.value[field])
}

function top5InArray(array: Array<any> | null | undefined) {
  if (array == null) {
    return []
  }
  return array.slice(0, 5)
}
</script>

<template>
  <DataTable
    id="my-data-table"
    v-model:expanded-rows="expandedRows"
    :class="{ 'hide-expand-column': toggleFrozen }"
    :value="unlockedRows"
    :resizable-columns="!toggleFrozen"
    column-resize-mode="expand"
    data-key="issn"
    :scrollable="true"
    scroll-height="600px"
    scroll-direction="both"
    removable-sort
    sort-mode="multiple"
    striped-rows
    :frozen-value="lockedRows"
    @row-contextmenu="onRowContextMenu"
    @column-resize-end="onColumnResizeEnd"
  >
    <template #header>
      <MultiSelect
        :model-value="selectedColumns"
        :options="columns"
        option-label="header"
        placeholder="Select fields to display"
        display="chip"
        class="max-w-full"
        @update:model-value="onToggle"
      />
    </template>

    <!-- 不能用 v-if 或 v-show，只能這樣隱藏 -->
    <Column
      :expander="true"
      class="table-col-expand"
      :class="{ '!hidden': toggleFrozen }"
      :style="{ 'min-width': columnsWidth.expand }"
    />

    <Column
      id="table-col-title"
      field="title"
      :frozen="toggleFrozen"
      class="table-col-title"
      :class="[toggleFrozen ? 'font-bold' : '']"
      :style="{ width: columnsWidth.title }"
      sortable
    >
      <template #header>
        <div class="flex items-center">
          <span class="mr-2">Title</span>
          <button
            v-tooltip.top="{
              value: toggleFrozen ? '' : 'Make this column fixed during horizontal scrolling',
              pt: { text: 'w-max' },
              showDelay: 1000,
            }"
            :class="[
              toggleFrozen
                ? 'i-material-symbols:lock-outline hover:i-material-symbols:lock-open-right-outline'
                : 'i-material-symbols:lock-open-right-outline hover:i-material-symbols:lock-outline',
            ]"
            class="mx-1 !size-5"
            @click="toggleFrozen = !toggleFrozen"
          />
        </div>
      </template>
      <template #body="{ data, frozenRow, index }">
        <div
          :class="{ 'font-semibold': frozenRow }"
          class="flex items-center"
          style="width: inherit;"
        >
          <!-- 這個奇怪的作法是為了讓 title 可以 ... 然後右邊有鎖頭 -->
          <div class="inline-block !truncate" style="max-width: calc(100% - 40px);">
            {{ data.title }}
          </div>

          <button
            v-tooltip.top="{
              value: toggleFrozen ? '' : 'Make this row fixed during vertical scrolling',
              pt: { text: 'w-max' },
              showDelay: 1000,
            }"
            :class="[
              frozenRow
                ? 'i-material-symbols:lock-outline hover:i-material-symbols:lock-open-right-outline'
                : 'i-material-symbols:lock-open-right-outline hover:i-material-symbols:lock-outline',
            ]"
            class="mx-1 shrink-0 !size-5"
            @click="toggleLock(data, frozenRow, index)"
          />
        </div>
      </template>
    </Column>

    <Column
      v-for="(col, index) of selectedColumns"
      :key="`${col.field}_${index}`"
      :field="col.field"
      :header="col.header"
      :style="{ width: columnsWidth[col.field] }"
      :class="[`table-col-${col.field}`]"
      sortable
    />

    <template #expansion="{ data }">
      <div class="w-full flex gap-8">
        <div class="bg-gray-100 px-4 py-2">
          <h3 class="mb-1 text-xl font-semibold">
            APC
          </h3>
          <template v-if="data.pricing.isUnknown">
            N/A
          </template>
          <template v-else-if="data.pricing.isFree">
            No charges
          </template>
          <template v-else>
            <ul class="font-mono">
              <li
                v-for="item in data.pricing.availableValues"
                :key="item.currency"
              >
                {{ `${numberFormatter.format(item.value)} ${item.currency}` }}
              </li>

              <li v-if="data.pricing.availableValues.length === 0">
                {{ data.pricing.DOAJ_pricing }}
              </li>
            </ul>
          </template>
        </div>
        <div class="bg-gray-100 px-4 py-2">
          <h3 class="mb-1 text-xl font-semibold">
            Top 5 countries by international collaboration
          </h3>
          <ol class="grid gap-1 pl-3">
            <li
              v-for="item in top5InArray(data.internationalCollaborationDistribution)"
              :key="item.code"
              class="flex justify-between border-b-2 font-mono"
            >
              <span>{{ item.name }}</span>
              <span>{{ item.count }}</span>
            </li>
          </ol>
        </div>

        <div class="bg-gray-100 px-4 py-2">
          <h3 class="mb-1 text-xl font-semibold">
            Top 5 fields of study
          </h3>
          <ol class="grid gap-1 pl-3">
            <li
              v-for="item in top5InArray(data.fieldsOfStudy)"
              :key="item.title"
              class="flex justify-between gap-4 border-b-2 font-mono"
            >
              <span>
                {{ item.title }}
              </span>
              <span>
                ({{ item.proportion }})
              </span>
            </li>
          </ol>
        </div>
      </div>
    </template>

    <template #empty>
      <div v-if="lockedRows.length === 0" class="flex items-center justify-center">
        No Journal is Selected.
      </div>
    </template>
  </DataTable>
  <ContextMenu ref="menu" :model="menuModel" />
</template>

<style lang="postcss">
[data-pc-section='sort'] {
  line-height: 0;
}
</style>
