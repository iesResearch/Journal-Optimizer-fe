<template>
  <AppLink
    v-bind="$attrs"
    w:p="x-2 t-1"
    w:border="b-solid b-2 gray-200"
    w:text="uppercase lg"
    class="inline-flex items-center leading-5 transition-colors duration-200 ease-in-out underline-none"
    active-class="border-indigo-500 text-gray-900"
    inactive-class="text-gray-500 hover:text-gray-600 hover:border-gray-600 focus:text-gray-900 focus:border-gray-900"
  >
    <slot />
  </AppLink>
</template>
