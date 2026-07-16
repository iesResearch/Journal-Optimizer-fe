/**
 * 滑到物件頂部
 * @param  {String} elementId 物件的 id
 */
export function scrollToElementTop(elementId, behavior = 'smooth') {
  const element = document.querySelector(`#${elementId}`)
  if (!element)
    return
  const topPos = element.getBoundingClientRect().top + window.pageYOffset

  window.scrollTo({
    top: topPos, // scroll so that the element is at the top of the view
    // behavior: 'smooth', // smooth scroll
    behavior,
  })
}
