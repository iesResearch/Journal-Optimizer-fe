<script setup>
import { useFontSize } from '@/stores/useFontSize'

const { increase: increaseFontSize, decrease: decreaseFontSize, disableIncrease, disableDecrease } = useFontSize()
</script>

<template>
  <div class="fixed bottom-[20px] left-[20px] z-99999">
    <div class="text-accent grid justify-items-center gap-1">
      <button
        type="button"
        class="cursor-pointer border-none bg-transparent text-2xl text-black disabled:opacity-30"
        :disabled="disableIncrease"
        @click="increaseFontSize"
      >
        +
      </button>
      <span
        title="resize font size"
        class="i-ic:baseline-format-size inline-block text-xl text-black"
      />
      <button
        type="button"
        class="cursor-pointer border-none bg-transparent text-2xl text-black disabled:opacity-30"
        :disabled="disableDecrease"
        @click="decreaseFontSize"
      >
        -
      </button>
    </div>
  </div>
</template>
