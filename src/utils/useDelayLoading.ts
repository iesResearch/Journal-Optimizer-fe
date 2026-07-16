export function useDelayLoading(sourceRef: Ref | ComputedRef, delay = 300) {
  const delayedLoading = ref(false)
  let timeId: number
  watch(sourceRef, (newValue, oldValue) => {
    if (newValue === true) {
      timeId = setTimeout(() => {
        delayedLoading.value = true
      }, delay)
    }
    else {
      clearTimeout(timeId)
      delayedLoading.value = false
    }
  }, { immediate: true })

  return { delayedLoading }
}
