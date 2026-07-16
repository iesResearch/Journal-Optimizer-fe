<script setup lang="ts">
import type { JournalSearchItem } from '@/api/apiGetSearchResult'

const props = defineProps<{
  categories: NonNullable<JournalSearchItem['categories']>
  selectedCategoriesSet: Set<string>
}>()

const emit = defineEmits<{
  toggleSelectCategory: [category: string]
}>()

const list = computed(() => {
  return props.categories.map((c) => {
    const key = `c-${c.name}`
    const label = c.name
    const isSelected = props.selectedCategoriesSet.has(key)

    return {
      key,
      label,
      isSelected,
    }
  })
})

function toggleSelectCategory(key: string) {
  emit('toggleSelectCategory', key)
}
</script>

<template>
  <div class="flex flex-wrap gap-1">
    <div
      v-for="item in list" :key="item.key"
      class="item flex cursor-pointer items-center justify-center rounded-full px-2 py-1"
      :class="{ highlight: item.isSelected }"
      @click="toggleSelectCategory(item.key)"
    >
      {{ item.label }}
    </div>
  </div>
</template>

<style scoped>
.item {
  --light-clr: #e8f0f2;
  --dark-clr: #7b95a3;
  background: var(--light-clr);
  transition-property: color background;
  transition: 200ms ease-in;
  &:hover {
    background: var(--dark-clr);
    color: var(--light-clr);
    opacity: 0.9;
    transition: 100ms ease-out;
  }
  &.highlight {
    background: var(--dark-clr);
    color: var(--light-clr);
    opacity: 1;
  }
}
</style>
