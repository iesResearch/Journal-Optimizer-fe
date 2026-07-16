<script setup>
const props = defineProps({
  publicationTrend: {
    type: Object,
    required: true,
  },
})

const chartLabels = computed(() => props.publicationTrend.normal.map(e => String(e.year)))

const chartDataNormalTrend = computed(() => {
  return props.publicationTrend.normal.map(e => e.count)
})

const chartDataInternationalCollaborationTrend = computed(() => {
  return props.publicationTrend.normal.map((e) => {
    const year = e.year
    const totalPublicationsOfTheYear = e.count
    const internationalCollaborationOfTheYear
    = props.publicationTrend.internationalCollaboration
      .find(ee => ee.year === year)

    if (!internationalCollaborationOfTheYear)
      return null

    const proportion
    = internationalCollaborationOfTheYear.count / totalPublicationsOfTheYear * 100
    return proportion.toFixed(1)
  })
})

const basicData = ref(
  {
    labels: chartLabels.value,
    datasets: [
      {
        type: 'line',
        label: 'Publications',
        data: chartDataNormalTrend.value,
        // fill: true,
        borderColor: '#4A6283',
        tension: 0.4, // 控制線的彎曲
        yAxisID: 'y',
      },
      {
        type: 'bar',
        label: 'Collaborative publications',
        data: chartDataInternationalCollaborationTrend.value,
        // fill: true,
        borderColor: 'red',
        tension: 0.4,
        yAxisID: 'percentage',
      },
    ],
  },
)

let delayed
const basicOptions = ref(
  {
    interaction: {
      mode: 'index', // 顯示在同一組的 data
      intersect: false, // true 的話，滑鼠要移到點上才會顯示
    },
    // animation: {
    //   onComplete: () => {
    //     delayed = true
    //   },
    //   delay: (context) => {
    //     let delay = 0
    //     if (context.type === 'data' && context.mode === 'default' && !delayed)
    //       delay = context.dataIndex * 300 + context.datasetIndex * 100

    //     return delay
    //   },
    // },
    plugins: {
      legend: null,
      tooltip: {
        callbacks: { // 自訂 tooltip 內容
          label: (tooltipItem) => {
            // console.log({ tooltipItem })
            const { dataset: { label, yAxisID, data }, dataIndex, formattedValue } = tooltipItem

            if (yAxisID === 'percentage') {
              const isValueUnknown = data[dataIndex] == null
              return isValueUnknown ? `${label}: N/A` : `${label}: ${formattedValue}%`
            }
            else {
              return `${label}: ${formattedValue}`
            }
          },
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: '#374151',
        },
        grid: {
          color: '#9DBBE9',
        },
      },
      y: {
        type: 'linear',
        position: 'left',
        beginAtZero: true,
        ticks: {
          color: '#374151',
          // stepSize: 1,
          precision: 0, // force to show integer, no floats
        },
        grid: {
          color: '#9DBBE9',
        },
      },
      // 對應 yAxisID: 'percentage'
      percentage: {
        beginAtZero: true,
        type: 'linear',
        position: 'right',
        // grid line settings
        grid: {
          drawOnChartArea: false, // only want the grid lines for one axis to show up
        },
        ticks: {
          callback(value, index, values) {
            return `${value}%`
          },
        },
        suggestedMax: 100,
        suggestedMin: 0,
      },
    },
  },
)
</script>

<template>
  <div>
    <Chart
      id="chart_publication-trend"
      type="line"
      :data="basicData"
      :options="basicOptions"
    />
    <div class="flex justify-evenly">
      <div class="flex items-center justify-center gap-2">
        <span class="h-2 w-8 rounded-full" style="background-color:#4A6283" />
        Publications
      </div>

      <div class="flex items-center justify-center gap-2">
        <span class="h-2 w-8 rounded-full" style="background-color:#d9dbdd" />
        International co-authored publications (%)
      </div>
    </div>
    <p class="mt-4 text-right text-gray-500">
      *The data might not be available for some years.
    </p>
  </div>
</template>
