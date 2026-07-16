<script setup>
import { scrollToElementTop } from '@/utils/scrollToElementTop'

const items = [
  // { label: 'Metadata', id: 'journalDetail-metadata' },
  { label: 'Fields of Study', id: 'journalDetail-fields-of-research' },
  { label: 'Publications by Year', id: 'journalDetail-publications-by-year' },
  { label: 'Open Access', id: 'journalDetail-open-acess' },
  { label: 'Internationalization', id: 'journalDetail-international-collaboration' },
]
</script>

<template>
  <div>
    <div class="flex gap-1 text-xl">
      <Button
        v-for="item in items"
        :key="item.id"
        class="!font-semibold"
        @click="scrollToElementTop(item.id, 'smooth')"
      >
        {{ item.label }}
      </Button>
    </div>
  </div>
</template>

<style lang="postcss" scoped>

</style>
