import qs from 'qs'

const pending = new Map()

function setController(id) {
  const controller = new AbortController()
  pending.set(id, controller)
  return controller
}

function abortPreviousCall(id) {
  const controller = pending.get(id)
  if (controller)
    controller.abort()
}

function generateId(config) {
  const id = [
    config.method,
    config.url,
    qs.stringify(config.params),
    qs.stringify(config.data),
  ].join('&')
  return id
}

export function addPending(config) {
  const id = config.abortId || generateId(config)
  const controller = setController(id)
  config.signal = controller.signal
  return controller.signal
}

export function removePending(config) {
  const id = config.abortId || generateId(config)
  abortPreviousCall(id)
  pending.delete(id)
}

export function clearPending() {
  pending.forEach(controller => controller.abort())
  pending.clear()
  console.log('clear all pending requests')
}
