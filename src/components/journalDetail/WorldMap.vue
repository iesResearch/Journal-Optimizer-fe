<script setup lang="ts">
import { generateId } from '@/utils/helper'
import SvgMap from 'svgmap'
import 'svgmap/dist/svgMap.min.css'

type GetPropertyHasThresholdMax<T> = keyof ({
  [K in keyof T as T[K] extends { thresholdMax: number } ? K : never ]: 'yes';
})

export interface MapData {
  data: {
    count: {
      name: string
      thresholdMax: number
      thresholdMin: number
      // format: string,
    }
    proportion: {
      name: string
      // format: string,
    }
  }
  applyData: GetPropertyHasThresholdMax<MapData['data']>
  values: Record<string, {
    count: number
    proportion: string
  }>
}

const props = defineProps<{
  mapData: MapData
}>()

// 用來撐初始高度，比較不會跳動
const el = ref(null)
const { width, height } = useElementSize(el)
const expectedMapHight = computed(() => width.value / 2 /* 地圖的寬高比是 2 比 1 */)
const isMapReady = ref(false)

const id = ref(generateId())

function setupMap() {
  return new Promise((resolve, reject) => {
    // 沒用 setTimeout 包會錯誤
    setTimeout(() => {
      const map = new SvgMap({
        targetElementID: id.value,
        colorMax: '#6CAF53',
        colorMin: '#F7F6C4',
        hideFlag: true,
        data: props.mapData,
      })
      isMapReady.value = true
      resolve('ok')
    }, 20)
  })
}

onMounted(async () => {
  setupMap()
})

// watch(() => props.mapData, async () => {
//   isMapReady.value = false
//   id.value = generateId()
//   setupMap()
// })
</script>

<template>
  <Transition
    enter-from-class="opacity-0"
    leave-to-class="opacity-0"
    enter-active-class="transition duration-800 ease-in"
    leave-active-class="transition duration-800 ease-out"
    appear
  >
    <div ref="el" class="relative will-change-opacity">
      <div
        v-if="!isMapReady"
        :style="{ height: `${expectedMapHight}px` }"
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

<style>
.svgMap-map-wrapper {
  background: #fff;
}
.map-indicator {
  background: linear-gradient(90deg, rgba(221, 221, 221, 1) 0%, rgba(247, 246, 196, 1) 10%, rgba(108, 175, 83, 1) 100%);
}
.will-change-opacity {
  will-change: opacity;
}
</style>
