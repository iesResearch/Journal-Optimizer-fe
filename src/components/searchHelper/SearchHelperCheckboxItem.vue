<script setup lang="ts">
const props = defineProps<{
  value: string
  label: string
  count?: number
  checked: boolean
}>()

const emit = defineEmits<{
  toggleKey: [key: string, to: boolean]
}>()

function handleInputToggleKey(e: Event, key: string) {
  const to = (e.target as HTMLInputElement).checked
  emit('toggleKey', key, to)
}
</script>

<template>
  <div
    class="p-2"
    :class="[checked ? 'bg-blue-100' : 'hover:(bg-gray-100)']"
  >
    <input
      :id="`search-helper-${value}`"
      type="checkbox"
      :name="label"
      :value="value"
      class="mr-1.5 size-5 align-middle accent-[#2978b5]"
      :checked="checked"
      @change="e => handleInputToggleKey(e, value)"
    >
    <label :for="`search-helper-${value}`" class="cursor-pointer align-middle">
      {{ count ? `${label} (${count})` : label }}
    </label>
  </div>
</template>

<style scoped>

</style>
