<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function goBack() {
  if (window.history?.state?.back) {
    router.back()
  }
  else {
    router.push({ name: 'Home' })
  }
}
</script>

<template>
  <div class="h-full flex items-center justify-center">
    <div>
      <h1 class="mb-3 text-center text-9xl">
        404
      </h1>
      <p class="mb-3">
        It looks like the page you are looking for doesn't exist.
      </p>
      <div class="flex items-center justify-center">
        <Button class="p-button-link text-white" @click="goBack">
          Go Back
        </Button>
      </div>
    </div>
  </div>
</template>
