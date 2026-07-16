<script setup lang="ts">
import type { CountryDistribution } from '@/api/apiGetJournalDetail'
import SvgMap from 'svgmap'
import { generateId } from '@/utils/helper'
import 'svgmap/dist/svgMap.min.css'

const props = defineProps<{
  countryDistribution: CountryDistribution
  labelOfCount: string
}>()

// 用來撐初始高度，比較不會跳動
const el = ref(null)
const { width, height } = useElementSize(el)
const mapHeight = computed(() => width.value / 2 /* 地圖的寬高比是 2 比 1 */)
const isMapReady = ref(false)

const id = generateId()

const highestCount = computed(() => props.countryDistribution[0]?.count)
const mapValues = computed(() => {
  return props.countryDistribution.reduce((acc, e) => {
    acc[e.code] = {
      count: e.count,
      proportion: e.proportion,
    }
    return acc
  }, {} as Record<string, { count: number, proportion: string }>)
})

onMounted(async () => {
  // 沒用 setTimeout 包會錯誤
  setTimeout(() => {
    const map = new SvgMap({
      targetElementID: id,
      colorMax: '#6CAF53',
      colorMin: '#F7F6C4',
      hideFlag: true,
      data: {
        data: {
          count: {
            name: props.labelOfCount,
            thresholdMax: highestCount.value,
            thresholdMin: 0,
          // format: '{0}',
          },
          proportion: {
            name: 'Percentage',
            // format: '{0} %',
          },

        },
        applyData: 'count',
        values: mapValues.value,
      },
    })
    isMapReady.value = true
  }, 20)
})
</script>

<template>
  <Transition
    enter-from-class="opacity-0"
    leave-to-class="opacity-0"
    enter-active-class="transition duration-500 ease-in"
    leave-active-class="transition duration-500 ease-out"
    appear
  >
    <div ref="el" class="relative will-change-opacity">
      <div
        v-if="!isMapReady"
        :style="{ height: `${mapHeight}px` }"
      />
      <div :id="id" />
      <div class="absolute left-2 top-2">
        <div class="map-indicator h-4 w-40 rounded" />
        <div class="w-40 flex justify-between text-xs text-gray-500">
          <span>MIN</span>
          <span>MAX</span>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style  lang="postcss">
  .svgMap-map-wrapper {
  background: #fff;
}
.map-max-indicator {
  background: #7b80ff;
  color: #35465f;
}
.map-min-indicator {
  background: #35465f;
  color: #7b80ff;
}
.map-indicator {
  background: linear-gradient(90deg, rgba(221, 221, 221, 1) 0%, rgba(247, 246, 196, 1) 10%, rgba(108, 175, 83, 1) 100%);
}
.will-change-opacity {
  will-change: opacity;
}
</style>
