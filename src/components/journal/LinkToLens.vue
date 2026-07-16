<script setup>
const props = defineProps({
  link: {
    type: String,
  },
})
</script>

<template>
  <span v-if="link" class="w-5" @click.stop>
    <a
      v-tooltip.bottom="'Link to LENS.ORG'"
      :href="link"
      rel="noreferrer noopener"
      target="_blank"
      class="hover:text-blue-400"
    >
      <picture>
        <source srcset="@/assets/logo/lens-logo-64x64.webp" type="image/webp">
        <img src="@/assets/logo/lens-logo-64x64.png" alt="lens logo">
      </picture>
    </a>
  </span>
</template>

<style>

</style>
