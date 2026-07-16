import { defineStore } from 'pinia'

export const useJournalComparisonStore = defineStore('journalComparison', {
  state: () => ({
    /** @type {import('vue').Ref<Array<{issn: string, title: string}>>} */
    collection: useStorage('JO_COMPARISON_COLLECTION', []),
    /** @type {import('vue').Ref<Array<{issn: string, title: string}>>} */
    selectedItems: useStorage('JO_COMPARISON_SELECTED-ITEMS', []),
    /** @type {import('vue').Ref<Array<import('@/api/apiGetJournalDetail').JournalDetail>>} */
    comparedItems: [],
  }),
  getters: {
    comparisonCollectionIssnSet() {
      return new Set(this.collection.map(e => e.issn))
    },
    isAllCollectionSelected() {
      return this.collection.length === this.selectedItems.length
    },
    isCollectionEmpty() {
      return this.collection.length === 0
    },
    isOutOfSelectionLimit() {
      return this.selectedItems.length < 2 || this.selectedItems.length > 10
    },
  },
  actions: {
    selectAll() {
      this.selectedItems = [...this.collection].filter((e, i) => i < 10)
    },
    unselectAll() {
      this.selectedItems = []
    },
    resetCollection() {
      this.collection = []
      this.unselectAll()
    },
    removeItemFromCollection(issn) {
      this.collection = this.collection.filter(e => e.issn !== issn)
      this.unselectItem(issn)
    },
    selectItem(item) {
      if (this.selectedItems.length < 10 && !this.selectedItems.some(e => e.issn === item.issn)) {
        this.selectedItems = [...this.selectedItems, item]
      }
    },
    unselectItem(issn) {
      this.selectedItems = this.selectedItems.filter((e) => {
        return e.issn !== issn
      })
    },
    setComparedItems(data) {
      this.comparedItems = data
    },
    checkItemIsSelected(issn) {
      return this.selectedItems.some(e => e.issn === issn)
    },
    checkItemIsInCollection(issn) {
      return this.collection.some(e => e.issn === issn)
    },
  },
})
