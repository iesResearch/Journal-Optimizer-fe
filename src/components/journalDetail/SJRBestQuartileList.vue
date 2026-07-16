<script setup>
const props = defineProps({
  list: {
    type: Array,
    required: true,
  },
})

const list = computed(() => {
  return props.list
    .filter(e => e.quartile)
    .map((entry) => {
      return {
        label: `${entry.name} (${entry.quartile})`,
        colorClass: `clr-${entry.quartile}`,
      }
    })
})
</script>

<template>
  <p class="flex flex-wrap gap-x-2 gap-y-1">
    <span
      v-for="item in list"
      :key="item.label"
      :class="[item.colorClass]"
      class="color-style border-l-4 border-l-solid bg-opacity-20 px-2 py-0.5"
    >
      {{ item.label }}
    </span>
  </p>
</template>

<style>
.clr-Q1 {
  --bg-clr: hsla(70, 80%, 50%, 0.2);
  --border-clr: hsl(70, 80%, 50%);
}

.clr-Q2 {
  --bg-clr: hsla(130, 80%, 50%, 0.2);
  --border-clr: hsl(130, 80%, 50%);
}

.clr-Q3 {
  --bg-clr: hsla(190, 80%, 50%, 0.2);
  --border-clr: hsl(190, 80%, 50%);
}

.clr-Q4 {
  --bg-clr: hsla(22, 50%, 30%, 0.2);
  --border-clr: hsl(22, 50%, 30%);
}

.color-style {
  background-color: var(--bg-clr);
  border-color: var(--border-clr);
}
</style>
