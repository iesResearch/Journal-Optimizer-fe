<script setup lang="ts">
const props = defineProps<{
  loading?: boolean
}>()
</script>

<template>
  <div class="my-2 space-y-2">
    <div class="">
      <slot name="header" />
    </div>

    <BlockUI :blocked="props.loading">
      <div class="h-lg overflow-y-auto">
        <slot name="body" />
      </div>
    </BlockUI>

    <div class="">
      <slot name="footer" />
    </div>
  </div>
</template>
