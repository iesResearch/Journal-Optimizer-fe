import { useStorage } from '@vueuse/core'

export function useFontSize() {
  const fontSize = useStorage('base-fs', 16)

  const disableIncrease = computed(() => fontSize.value >= 20)
  const disableDecrease = computed(() => fontSize.value <= 12)

  function increase() {
    if (fontSize.value === 20)
      return
    fontSize.value++
    setRootFontSize(fontSize.value)
  }

  function decrease() {
    if (fontSize.value === 12)
      return
    fontSize.value--
    setRootFontSize(fontSize.value)
  }

  function setRootFontSize(size = fontSize.value) {
    document.documentElement.style.setProperty('--base-fs', size)
  }

  return {
    increase,
    decrease,
    disableIncrease,
    disableDecrease,
    setRootFontSize,
  }
}
