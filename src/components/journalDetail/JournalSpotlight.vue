<script setup lang="ts">
import type { JournalDetail } from '@/api/apiGetJournalDetail'

const props = defineProps<{
  details: JournalDetail
}>()

const popoverRef = ref()
function toggleWechat(event: Event) {
  popoverRef.value.toggle(event)
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <a
      v-if="props.details?.journalSpotlight?.iestory"
      :href="props.details.journalSpotlight.iestory"
      target="_blank"
    >
      <img src="@/assets/logo/iestory.png" alt="iestory logo" class="h-8">
    </a>
    <a
      v-if="props.details?.journalSpotlight?.facebook"
      :href="props.details.journalSpotlight.facebook"
      target="_blank"
    >
      <svg class="size-6" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M48 24C48 10.7438 37.2562 0 24 0C10.7438 0 0 10.7438 0 24C0 35.9813 8.775 45.9094 20.25 47.7094V30.9375H14.1562V24H20.25V18.7125C20.25 12.6984 23.8313 9.375 29.3156 9.375C31.9406 9.375 34.6875 9.84375 34.6875 9.84375V15.75H31.6594C28.6781 15.75 27.75 17.6016 27.75 19.5V24H34.4062L33.3422 30.9375H27.75V47.7094C39.225 45.9094 48 35.9813 48 24Z" fill="#1877F2" />
        <path d="M33.3422 30.9375L34.4062 24H27.75V19.5C27.75 17.6016 28.6781 15.75 31.6594 15.75H34.6875V9.84375C34.6875 9.84375 31.9406 9.375 29.3156 9.375C23.8313 9.375 20.25 12.6984 20.25 18.7125V24H14.1562V30.9375H20.25V47.7094C21.4734 47.9016 22.725 48 24 48C25.275 48 26.5266 47.9016 27.75 47.7094V30.9375H33.3422Z" fill="white" />
      </svg>
    </a>
    <a
      v-if="props.details?.journalSpotlight?.x"
      :href="props.details.journalSpotlight.x"
      target="_blank"
    >
      <svg class="size-6" xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision" text-rendering="geometricPrecision" image-rendering="optimizeQuality" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 512 512"><path d="M256 0c141.385 0 256 114.615 256 256S397.385 512 256 512 0 397.385 0 256 114.615 0 256 0z" /><path fill="#fff" fill-rule="nonzero" d="M318.64 157.549h33.401l-72.973 83.407 85.85 113.495h-67.222l-52.647-68.836-60.242 68.836h-33.423l78.052-89.212-82.354-107.69h68.924l47.59 62.917 55.044-62.917zm-11.724 176.908h18.51L205.95 176.493h-19.86l120.826 157.964z" /></svg>
    </a>
    <a
      v-if="props.details?.journalSpotlight?.youtube"
      :href="props.details.journalSpotlight.youtube"
      target="_blank"
    >
      <svg class="size-6" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 24C0 10.7452 10.7452 0 24 0C37.2548 0 48 10.7452 48 24C48 37.2548 37.2548 48 24 48C10.7452 48 0 37.2548 0 24Z" fill="#FF0000" />
        <path d="M36.265 18.0732C35.9706 16.9422 35.1031 16.0516 34.0016 15.7493C32.0054 15.2 24 15.2 24 15.2C24 15.2 15.9946 15.2 13.9983 15.7493C12.8967 16.0516 12.0292 16.9422 11.7348 18.0732C11.2 20.1231 11.2 24.4 11.2 24.4C11.2 24.4 11.2 28.6768 11.7348 30.7268C12.0292 31.8578 12.8967 32.7484 13.9983 33.0508C15.9946 33.6 24 33.6 24 33.6C24 33.6 32.0054 33.6 34.0016 33.0508C35.1031 32.7484 35.9706 31.8578 36.265 30.7268C36.8 28.6768 36.8 24.4 36.8 24.4C36.8 24.4 36.8 20.1231 36.265 18.0732" fill="white" />
        <path d="M21.6 28.8V20.8L28 24.8001L21.6 28.8Z" fill="#FF0000" />
      </svg>
    </a>
    <button
      v-if="props.details?.journalSpotlight?.wechat"
      :href="props.details?.journalSpotlight?.wechat"
      target="_blank"
      @click="toggleWechat"
    >
      <svg class="size-6" width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 24C0 10.7452 10.7452 0 24 0C37.2548 0 48 10.7452 48 24C48 37.2548 37.2548 48 24 48C10.7452 48 0 37.2548 0 24Z" fill="#45B035" />
        <path fill-rule="evenodd" clip-rule="evenodd" d="M30.7232 19.296C30.564 19.2872 30.404 19.2856 30.2424 19.2856C24.4952 19.2856 19.8328 23.1912 19.8328 28.0112C19.8328 28.8 19.9616 29.564 20.196 30.2912C19.9416 30.304 19.6856 30.3144 19.428 30.3144C18.1648 30.3144 16.9472 30.1432 15.812 29.8272C15.7472 29.808 15.6176 29.7712 15.6176 29.7712L11.4864 31.8752L12.5904 28.4168L12.4856 28.3504C9.7584 26.604 8 23.8528 8 20.7576C8 15.4792 13.116 11.2 19.428 11.2C25.1448 11.2 29.8816 14.7096 30.7232 19.296ZM15.4512 19.02C14.5648 19.02 13.8464 18.3232 13.8464 17.4656C13.8464 16.6072 14.5648 15.9128 15.4512 15.9128C16.3376 15.9128 17.0576 16.6072 17.0576 17.4656C17.0576 18.3232 16.3376 19.02 15.4512 19.02ZM23.4048 15.9128C24.2912 15.9128 25.0088 16.6072 25.0088 17.4656C25.0088 18.3232 24.2912 19.02 23.4048 19.02C22.5176 19.02 21.8008 18.3232 21.8008 17.4656C21.8008 16.6072 22.5176 15.9128 23.4048 15.9128Z" fill="white" />
        <path fill-rule="evenodd" clip-rule="evenodd" d="M30.3297 36.1425C24.9969 36.1425 20.6729 32.5273 20.6729 28.0673C20.6729 23.6089 24.9969 19.9937 30.3297 19.9937C35.6601 19.9937 39.9825 23.6089 39.9825 28.0673C39.9825 30.6833 38.4961 33.0073 36.1929 34.4825L36.1041 34.5377L37.0369 37.4609L33.5481 35.6817C33.5481 35.6817 33.4385 35.7145 33.3833 35.7289C32.4249 35.9969 31.3961 36.1425 30.3297 36.1425ZM25.6129 25.2857C25.6129 24.5625 26.2209 23.9745 26.9689 23.9745C27.7185 23.9745 28.3257 24.5625 28.3257 25.2857C28.3257 26.0121 27.7185 26.6009 26.9689 26.6009C26.2209 26.6009 25.6129 26.0121 25.6129 25.2857ZM32.3321 25.2857C32.3321 24.5625 32.9385 23.9745 33.6873 23.9745C34.4369 23.9745 35.0433 24.5625 35.0433 25.2857C35.0433 26.0121 34.4369 26.6009 33.6873 26.6009C32.9385 26.6009 32.3321 26.0121 32.3321 25.2857Z" fill="white" />
      </svg>
    </button>

    <Popover ref="popoverRef">
      <div>
        <img :src="`/${props.details?.journalSpotlight?.wechat}`" alt="wechat QR code">
      </div>
    </Popover>
  </div>
</template>

<style scoped>

</style>
