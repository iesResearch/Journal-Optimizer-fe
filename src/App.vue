<script setup>
import { useFontSize } from './stores/useFontSize'

const { setRootFontSize } = useFontSize()
setRootFontSize()

// Function to send message to parent window
function sendMessageToParent(action, data) {
  window.parent.postMessage({
    action,
    data,
  }, '*') // Replace '*' with your parent domain for security
}

onMounted(() => {
  sendMessageToParent('history-ready', { hello: 'world' })
})
</script>

<template>
  <div
    class="grid min-h-screen bg-light-600"
    style="grid-template-rows: min-content 1fr;"
  >
    <TheNavbar />
    <main>
      <router-view v-slot="{ Component }">
        <transition name="slide-fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
  <ScrollTop />
  <ChangeFontSize />
  <Toast position="top-right" group="global" />

  <!-- <TheFooter /> -->
</template>
