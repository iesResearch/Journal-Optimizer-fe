import type { apiFilterOption } from './searchFilter'
import type { apiGetSearchResultParams, SearchResultCategoryList, SearchResultPublisherList } from '@/api/apiGetSearchResult'
import { acceptHMRUpdate, defineStore } from 'pinia'
import { tooltipText } from '@/utils/constant'

export const useAdvancedSearchFilterStore = defineStore('useAdvancedSearchFilterStore', () => {
  const filterOptions = shallowRef(buildFilterOptions())
  const expandedFilterOptions = reactive({
    publisher: false,
    category: false,
    sjr: false,
    openAccess: false,
  })
  const loading = reactive({
    initFilters: false,
  })
  const selectedFilterKeys = ref(new Set<string>())
  const selectedCategoryKeysSet = computed(() => {
    return new Set(Array.from(selectedFilterKeys.value).filter(e => e.startsWith('c-')))
  })
  const inputRefineText = ref('')
  const refinedFilterOptions = computed(() => {
    if (!inputRefineText.value) {
      return filterOptions.value
    }

    const rgx = new RegExp(inputRefineText.value, 'i')

    const result = {
      publisher: {
        ...filterOptions.value.publisher,
        children: filterOptions.value.publisher.children.filter((item) => {
          return rgx.test(item.label)
        }),
      },
      category: {
        ...filterOptions.value.category,
        children: filterOptions.value.category.children.filter((item) => {
          return rgx.test(item.label)
        }),
      },
      sjr: filterOptions.value.sjr,
      openAccess: filterOptions.value.openAccess,
    }

    return result
  })

  const searchHelperFilterOptions = shallowRef<ReturnType<typeof buildSearchHelperFilterOptions> | null>(null)

  const useFeeRange = ref(false)
  const useFeeMin = ref(false)
  const useFeeMax = ref(true)
  const feeCurrency = ref<NonNullable<apiGetSearchResultParams['feeRange']>['feeCurrency']>('USD')
  const feeRange = ref<[min: number, max: number]>([0, 2000])

  /**
   * 把例如 c-Accounting 對應到 {value: 'Accounting', field: 'category'}
   * 把例如 p-Fudan University {value: 'Fudan University', field: 'publisher'}
   */
  const filterMap = shallowRef<Record<string, { value: string, field: apiFilterOption }>>({})
  const hasBuiltFiltersMap = computed(() => 'oa-yes' in filterMap.value)

  async function initFilterMap() {
    // 做成 cache 的話
    if (hasBuiltFiltersMap.value) {
      // console.log('This is the cached filters map', this.filtersMap)
      return filterMap.value
    }

    loading.initFilters = true

    const result = await apiGetFiltersList()
    if (result.ok) {
      filterMap.value = buildFiltersMap(result.data)
      searchHelperFilterOptions.value = buildSearchHelperFilterOptions(result.data)
      console.log('searchHelperFilterOptions', searchHelperFilterOptions.value)
      return filterMap.value
    }
    else {
      console.error('getFiltersList', result)
    }

    loading.initFilters = false
  }

  function buildFiltersMap(option: { category: SearchResultCategoryList, publisher: SearchResultPublisherList }) {
    const { category, publisher } = option

    if (!category || !publisher)
      throw new Error('missing category or publisher info')

    const map: Record<string, { value: string, field: apiFilterOption }> = {
      'oa-yes': {
        value: 'Y',
        field: 'openAccess',
      },
      'oa-no': {
        value: 'N',
        field: 'openAccess',
      },
      'sjr-q1': {
        value: 'Q1',
        field: 'SJR',
      },
      'sjr-q2': {
        value: 'Q2',
        field: 'SJR',
      },
      'sjr-q3': {
        value: 'Q3',
        field: 'SJR',
      },
      'sjr-q4': {
        value: 'Q4',
        field: 'SJR',
      },
    }

    category.forEach((e) => {
      map[`c-${e.name}`] = {
        value: e.name,
        field: 'category',
      }
    })

    publisher.forEach((e) => {
      map[`p-${e.name}`] = {
        value: e.name,
        field: 'publisher',
      }
    })

    return map
  }

  function buildFilterOptions(option: { publisher?: SearchResultPublisherList, category?: SearchResultCategoryList } = {}) {
    const { publisher, category } = option

    return {
      publisher: {
        expand: false,
        key: 'publisher' as const,
        label: 'Publishers' as const,
        children: publisher
          ? publisher.map(e => ({
              key: `p-${e.name}`,
              label: `${e.name} (${e.count})`,
              data: e.name,
            }))
          : [],
        description: null,
      },
      category: {
        expand: false,
        key: 'category' as const,
        label: 'Subject Category' as const,
        children: category
          ? category.map(e => ({
              key: `c-${e.name}`,
              label: `${e.name} (${e.count})`,
              data: e.name,
            }))
          : [],
        description: tooltipText.subject_category,
      },
      sjr: {
        expand: false,
        key: 'sjr' as const,
        label: 'SJR Best Quartile 2024' as const,
        description: tooltipText.sjr,
        children: [
          {
            key: 'sjr-q1',
            label: 'Q1',
            data: 'Q1',
          },
          {
            key: 'sjr-q2',
            label: 'Q2',
            data: 'Q2',
          },
          {
            key: 'sjr-q3',
            label: 'Q3',
            data: 'Q3',
          },
          {
            key: 'sjr-q4',
            label: 'Q4',
            data: 'Q4',
          },
        ],
      },
      openAccess: {
        expand: false,
        key: 'openAccess' as const,
        label: 'Open Access' as const,
        description: tooltipText.open_access,
        children: [
          {
            key: 'oa-yes',
            label: 'Yes (open access)',
            data: 'Y',
          },
          {
            key: 'oa-no',
            label: 'No (non-open access)',
            data: 'N',
          },
        ],
      },
    }
  }

  function buildSearchHelperFilterOptions(option: { publisher: SearchResultPublisherList, category: SearchResultCategoryList }) {
    const { publisher, category } = option

    return {
      publisher: publisher.map(e => ({
        key: `p-${e.name}`,
        label: e.name,
        count: e.count,
      })),
      category: category.map(e => ({
        key: `c-${e.name}`,
        label: e.name,
        count: e.count,
      })),
      sjr: [
        {
          key: 'sjr-q1',
          label: 'Q1',
        },
        {
          key: 'sjr-q2',
          label: 'Q2',
        },
        {
          key: 'sjr-q3',
          label: 'Q3',
        },
        {
          key: 'sjr-q4',
          label: 'Q4',
        },
      ],
      openAccess: [
        {
          key: 'oa-yes',
          label: 'Yes (open access)',
        },
        {
          key: 'oa-no',
          label: 'No (non-open access)',
        },
      ],
    }
  }

  function toggleSelectedFilterKey(key: string, to?: boolean) {
    const toTrue = to === true || (to == null && selectedFilterKeys.value.has(key) !== true)

    if (toTrue) {
      selectedFilterKeys.value.add(key)
    }
    else {
      selectedFilterKeys.value.delete(key)
    }
  }

  function toggleFilterOptionExpand(name: keyof typeof expandedFilterOptions, to?: boolean) {
    if (to != null) {
      expandedFilterOptions[name] = to
    }
    else {
      expandedFilterOptions[name] = !expandedFilterOptions[name]
    }
  }

  function isKeySelected(key: string) {
    return selectedFilterKeys.value.has(key)
  }

  function resetSelectedFilterKeys() {
    selectedFilterKeys.value.clear()
  }

  function resetFilter() {
    selectedFilterKeys.value.clear()
    inputRefineText.value = ''
    useFeeRange.value = false
  }

  function getApiFilterPayload(selectedKeys: string[]) {
    const initialAcc: Record<apiFilterOption, string[]> = {
      publisher: [],
      category: [],
      openAccess: [],
      SJR: [],
    }

    const groupAsArray = selectedKeys
      .reduce((acc, k) => {
        const data = filterMap.value[k]
        if (!data)
          return acc

        const { value, field } = data
        acc[field].push(value)
        return acc
      }, initialAcc)

    const groupAsString = Object.entries(groupAsArray).reduce((acc, [key, value]) => {
      acc[key as apiFilterOption] = value.join('|')
      return acc
    }, {} as Record<apiFilterOption, string>)

    return groupAsString
  }

  function getApiFeePayload() {
    if (!useFeeRange.value) {
      return
    }
    return {
      feeMin: useFeeMin.value ? feeRange.value[0] : undefined,
      feeMax: useFeeMax.value ? feeRange.value[1] : undefined,
      feeCurrency: feeCurrency.value,
    }
  }

  function reset() {
    expandedFilterOptions.publisher = false
    expandedFilterOptions.category = false
    expandedFilterOptions.sjr = false
    expandedFilterOptions.openAccess = false
    selectedFilterKeys.value.clear()
    inputRefineText.value = ''
    useFeeRange.value = false
    useFeeMin.value = false
    useFeeMax.value = true
    feeCurrency.value = 'USD'
    feeRange.value = [0, 2000]
  }

  return {
    filterMap,
    filterOptions,
    refinedFilterOptions,
    expandedFilterOptions,
    selectedFilterKeys,
    selectedCategoryKeysSet,
    inputRefineText,
    useFeeRange,
    useFeeMin,
    useFeeMax,
    feeCurrency,
    feeRange,
    searchHelperFilterOptions,
    loading,

    initFilterMap,
    buildFilterOptions,
    toggleSelectedFilterKey,
    toggleFilterOptionExpand,
    isKeySelected,
    resetSelectedFilterKeys,
    getApiFilterPayload,
    getApiFeePayload,
    resetFilter,
    reset,
  }
})

if (import.meta.hot)
  import.meta.hot.accept(acceptHMRUpdate(useAdvancedSearchFilterStore, import.meta.hot))
