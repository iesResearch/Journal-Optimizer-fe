export function useAbortControl() {
  const map = new Map<string, AbortController>()

  function createControl(id: string) {
    const controller = new AbortController()
    map.set(id, controller)
    return controller
  }

  function getControl(id: string) {
    return map.get(id)
  }

  function abort(id: string) {
    const controller = map.get(id)
    if (controller) {
      controller.abort()
      map.delete(id)
    }
  }

  function abortThenCreateNewSignal(id: string) {
    abort(id)
    const controller = createControl(id)
    return controller.signal
  }

  return {
    createControl,
    abort,
    abortThenCreateNewSignal,
  }
}
