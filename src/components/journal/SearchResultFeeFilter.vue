<script setup lang='ts'>
const feeCurrency = defineModel<'USD' | 'EUR' | 'GBP'>('feeCurrency', { required: true })
const useFeeMax = defineModel<boolean>('useFeeMax', { required: true })
const useFeeMin = defineModel<boolean>('useFeeMin', { required: true })
const feeRange = defineModel<[min: number, max: number]>('feeRange', { required: true })

const currencyOptions = shallowRef([
  {
    label: 'USD',
    value: 'USD',
    symbol: '$',
  } as const,
  {
    label: 'EUR',
    value: 'EUR',
    symbol: '€',
  } as const,
  {
    label: 'GBP',
    value: 'GBP',
    symbol: '£',
  } as const,
])

// const selectedCurrency = ref(journalFilterStore.feeCurrency)
const selectedCurrencySymbol = computed(() => {
  return currencyOptions.value.find(e => e.value === feeCurrency.value)?.symbol
})

const PRICE_MAX = 12000
const DEFAULT_PRICE_GAP = 200

watch(useFeeMin, (newValue) => {
  // 剛勾 minCheckbox，然後原本已經有勾 maxCheckbox
  // 如果 min > max，把 min 設為 max - DEFAULT_PRICE_GAP 或是最小等於 0
  if (newValue === true
    && useFeeMax.value === true
    && feeRange.value[0] > feeRange.value[1]
  ) {
    feeRange.value[0] = Math.max(0, feeRange.value[1] - DEFAULT_PRICE_GAP)
  }
  // 如果取消 minCheckbox，然後原本 max 沒勾
  // 把 max 勾起來
  else if (newValue === false && useFeeMax.value === false) {
    useFeeMax.value = true
  }
})

watch(useFeeMax, (newValue) => {
  // 剛勾 maxCheckbox，然後原本已經有勾 minCheckbox
  // 如果 max < min，把 max 設為 min + DEFAULT_PRICE_GAP 或是最大等於 PRICE_MAX
  if (newValue === true
    && useFeeMin.value === true
    && feeRange.value[1] < feeRange.value[0]
  ) {
    feeRange.value[1] = Math.min(PRICE_MAX, feeRange.value[0] + DEFAULT_PRICE_GAP)
  }
  // 如果取消 maxCheckbox，然後原本 min 沒勾
  // 把 min 勾起來
  else if (newValue === false && useFeeMin.value === false) {
    useFeeMin.value = true
  }
})
</script>

<template>
  <div class="my-4 space-y-4">
    <div>
      <Slider
        v-if="useFeeMin && useFeeMax"
        v-model="feeRange"
        :range="true"
        :min="0"
        :max="PRICE_MAX"
      />
      <Slider
        v-else-if="useFeeMin"
        v-model="feeRange[0]"
        :max="PRICE_MAX"
      />
      <Slider
        v-else-if="useFeeMax"
        v-model="feeRange[1]"
        :max="PRICE_MAX"
      />
    </div>
    <div class="flex flex-wrap justify-between">
      <Select
        v-model="feeCurrency"
        :options="currencyOptions"
        option-label="label"
        option-value="value"
        placeholder="Select a City"
        class="w-28"
      />

      <div class="flex items-center gap-1">
        <Checkbox v-model="useFeeMin" :binary="true" />
        <label for="filter_pricing_min">Min</label>
        <InputNumber
          v-model="feeRange[0]"
          :min="0"
          :max="PRICE_MAX"
          input-id="filter_pricing_min"
          :pt="{
            // pc 開頭的是 `p`rimevue `c`omponent https://primevue.org/passthrough/#pcprefix
            pcInputText: { root: '!max-w-5rem' },
          }"
          :prefix="selectedCurrencySymbol"
          :disabled="!useFeeMin"
        />
      </div>
      <div class="flex items-center gap-1">
        <Checkbox v-model="useFeeMax" :binary="true" />
        <label for="filter_pricing_max">Max</label>
        <InputNumber
          v-model="feeRange[1]"
          :min="0"
          :max="PRICE_MAX"
          class="filter-pricing"
          :pt="{
            // pc 開頭的是 `p`rimevue `c`omponent https://primevue.org/passthrough/#pcprefix
            pcInputText: { root: '!max-w-6rem' },
          }"
          input-id="filter_pricing_max"
          :prefix="selectedCurrencySymbol"
          :disabled="!useFeeMax"
        />
      </div>
    </div>
  </div>
</template>
