<script setup lang="ts">
import type { ChartData, ChartOptions } from 'chart.js'

interface FieldOfStudy {
  title: string
  count: number
}

const props = defineProps<{
  list: FieldOfStudy[]
}>()

// Chart.js options with proper typing
const option: ChartOptions<'bar'> = {
  maintainAspectRatio: false,
  responsive: true,
  interaction: {
    mode: 'index',
  },
  indexAxis: 'y' as const,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      mode: 'index',
      intersect: true,
    },
  },
  scales: {
    y1: {
      display: true,
      position: 'top' as const,
      beginAtZero: true,
      ticks: {
        color: '#374151',
        precision: 0,
        padding: 20,
      },
      grid: {
        color: '#9DBBE9',
        offset: true,
      },
    },
    y: {
      display: true,
      position: 'left' as const,
      ticks: {
        padding: 20,
        callback(value: string | number) {
          // value 是 index
          const label = this.getLabelForValue(Number(value))
          const maxLength = 20

          if (typeof label === 'string' && label.length > maxLength) {
            return `${label.slice(0, maxLength)}...`
          }
          return label
        },
      },
      afterFit(scaleInstance) {
        scaleInstance.width = 160
      },
    },
    x: {
      display: false,
    },
  },
}

const lengthOfItems = computed(() => props.list.length)
const labels = computed(() => props.list.map(e => e.title))
const labelsValue = computed(() => props.list.map(e => e.count))

const basicData = computed<ChartData<'bar'>>(() => {
  return {
    labels: labels.value,
    datasets: [
      {
        label: 'Publications',
        data: labelsValue.value,
        barThickness: 20,
        grouped: false,
        minBarLength: 10,
        backgroundColor: '#cfd0d4',
      },
    ],
  }
})
</script>

<template>
  <div ref="el" class="relative">
    <Chart
      id="chart_fields-of-study"
      type="bar"
      :data="basicData"
      :options="option"
      :height="lengthOfItems * 35"
    />
  </div>
</template>
