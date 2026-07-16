<script setup lang="ts">
import MarkdownRender from 'vue-renderer-markdown'
import 'vue-renderer-markdown/index.css'

const MAX_SEARCH_CHARS_LENGTH = ref(1000)
const question = ref('')

const aiSearchStore = useAISearchStore()

watch(() => question.value, (newValue) => {
  if (newValue.length > MAX_SEARCH_CHARS_LENGTH.value) {
    nextTick(() => {
      question.value = newValue.slice(0, MAX_SEARCH_CHARS_LENGTH.value)
    })
  }
})

watch(() => aiSearchStore.selectedHistoryItem, (newItem) => {
  if (newItem) {
    aiSearchStore.loadHistoryItem(newItem)
    nextTick(() => {
      aiSearchStore.setSelectedHistoryItem(null)
    })
  }
})

async function handleSend() {
  if (!question.value.trim() || aiSearchStore.loading.search) {
    return
  }

  const userQuestion = question.value.trim()
  question.value = ''
  await aiSearchStore.aiSearch(userQuestion)
}

function handleKeyDown(event: KeyboardEvent) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault()
    handleSend()
  }
}
</script>

<template>
  <div class="grid">
    <!-- Chat Messages Area -->
    <ol v-if="aiSearchStore.messages.length > 0" class="space-y-3">
      <li
        v-for="(message, index) in aiSearchStore.messages"
        :key="index"
        class="border-t-1 border-gray-300 border-t-solid last:mb-6 first:border-0 not-first:pt-3"
      >
        <div
          class="flex"
          :class="message.type === 'user' ? 'justify-end' : 'justify-start'"
        >
          <div
            class="max-w-[80%] rounded-lg p-4"
            :class="message.type === 'user' ? 'bg-blue-100 text-gray-800' : 'bg-gray-50 text-gray-800'"
          >
            <div v-if="message.type === 'user'" class="whitespace-pre-wrap">
              {{ message.content }}
            </div>
            <div v-else>
              <MarkdownRender v-if="message.content" :content="message.content" :animation-iteration="0" />
              <div v-else-if="aiSearchStore.loading.search && index === aiSearchStore.messages.length - 1" class="flex items-center gap-2">
                <div class="i-mdi:loading animate-spin text-blue-700" />
                <span class="text-gray-500">Thinking...</span>
              </div>
            </div>
          </div>
        </div>
      </li>
    </ol>

    <!-- Input Area -->
    <div
      :class="[
        aiSearchStore.messages.length > 0
          ? 'sticky bottom-0 mt-auto bg-light-600'
          : 'my-auto',
      ]"
      class="pt-4"
    >
      <h1 v-if="aiSearchStore.messages.length === 0" class="mb-8 text-center text-4xl font-bold">
        What can I help with?
      </h1>

      <div>
        <div class="max-h-xl overflow-y-auto bg-gray-200">
          <Textarea
            v-model="question"
            rows="3"
            class="w-full !overflow-y-auto !border-none !bg-transparent !shadow-none"
            :class="[aiSearchStore.messages.length > 0 ? '!max-h-[100px]' : '!max-h-[300px]']"
            placeholder="Enter your question (e.g., 'What journals are about remote sensing meteorology?')..."
            auto-resize
            @keydown="handleKeyDown"
          />
        </div>

        <div class="min-h-10 flex items-center">
          <div class="flex-1" />

          <div class="flex flex-1 items-center justify-center">
            <p
              v-if="aiSearchStore.errorMessage && aiSearchStore.messages.length === 0"
              class="rounded bg-[#f36969e6] px-1 py-0.5 text-white"
            >
              NO RESULT WAS FOUND
            </p>
          </div>

          <div class="flex flex-1 items-center justify-end gap-2">
            <div class="text-sm">
              {{ question.length }} / {{ MAX_SEARCH_CHARS_LENGTH }} chars
            </div>
            <button
              class="text-2xl"
              :class="{ 'opacity-50 cursor-not-allowed': aiSearchStore.loading.search || !question.trim() }"
              :disabled="aiSearchStore.loading.search || !question.trim()"
              @click="handleSend"
            >
              <div v-if="aiSearchStore.loading.search" class="i-mdi:loading animate-spin text-blue-700" />
              <div v-else class="i-mdi:send" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
