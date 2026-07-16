<script setup>
const props = defineProps({
  values: {
    type: Array,
    required: true,
  },
  totalArticles: {
    type: Number,
    required: true,
  },
})

const backgroundColor = {
  gold: 'hsl(45, 100%, 50%)',
  green: 'hsl(147, 100%, 34%)',
  hybrid: 'hsl(219, 51%, 71%)',
  bronze: 'hsl(45, 100%, 37%)',
  closed: 'hsl(0,0%,79%)',
  unknown: 'hsl(356, 9%, 35%) ',

}

const hoverBackgroundColor = {
  gold: 'hsla(45, 100%, 50%, .8)',
  green: 'hsla(147, 100%, 34%, .8)',
  hybrid: 'hsla(219, 51%, 71%, .8)',
  bronze: 'hsla(45, 100%, 37%, .8)',
  closed: 'hsla(0,0%,79%, .8)',
  unknown: 'hsla(356, 9%, 35%, .8) ',
}

const chartLabels = computed(() => props.values.map(e => e.label.toUpperCase()))
const chartValues = computed(() => props.values.map(e => e.count))
const bgColors = computed(() => props.values.map(e => backgroundColor[e.type]))
const hoverColors = computed(() => props.values.map(e => hoverBackgroundColor[e.type]))

const chartData = computed(() => {
  return {
    labels: chartLabels.value,
    datasets: [
      {
        data: chartValues.value,
        backgroundColor: bgColors.value,
        hoverBackgroundColor: hoverColors.value,
      },
    ],
  }
})

const option = ref(
  {
    plugins: {
      legend: null,
      tooltips: {
        mode: 'index',
        intersect: true,
      },
    },
  },
)
</script>

<template>
  <div class="flex justify-evenly text-gray-700">
    <ul>
      <li v-for="(item, i) in props.values" :key="i" class="flex items-center justify-between gap-2">
        <div class="mr-4 flex items-center gap-2">
          <div class="h-2 w-8" :class="[`oa-${item.type}`]" />
          <div class="capitalize">
            {{ item.label }}
          </div>
        </div>

        <div>
          {{ item.proportion }}
        </div>
      </li>
    </ul>
    <div class="relative isolate grid place-items-center">
      <div class="h-[300px] w-[300px]">
        <Chart
          id="chart_open-access"
          class="relative z-10 col-start-1 row-start-1 w-full"
          type="doughnut"
          :data="chartData"
          :options="option"
        />
      </div>
      <div class="position-center-self grid place-items-center">
        <span class="uppercase">
          total
        </span>
        <span class="font-bold">
          {{ totalArticles }}
        </span>
      </div>
    </div>
  </div>
</template>

<style lang="postcss" scoped>
.position-center-self {
  position: absolute;
  top: 52%;
  left: 50%;
  transform: translate(-50%, -50%);
}
.oa-gold {
  background: hsl(45, 100%, 50%);
}
.oa-green {
  background: hsl(147, 100%, 34%);
}
.oa-hybrid {
  background: hsl(219, 51%, 71%);
}
.oa-bronze {
  background: hsl(45, 100%, 37%);
}
.oa-closed {
  background: hsl(0, 0%, 79%);
}

.oa-unknown {
  background: hsl(356, 9%, 35%);
}
</style>
