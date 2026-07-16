export const generateId = () => (Math.random() + 1).toString(36).substring(2)

// https://bobbyhadz.com/blog/javascript-get-country-name-from-country-code
const regionNames = new Intl.DisplayNames(
  ['en'],
  { type: 'region' },
)

/**
 * @param {string} code country code
 * @returns {string} country name
 */
export function countryCodeToName(code) {
  return regionNames.of(code)
}

export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}
