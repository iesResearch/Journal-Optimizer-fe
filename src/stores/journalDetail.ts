import type { JournalDetail } from '@/api/apiGetJournalDetail'
import { defineStore } from 'pinia'

export const useJournalDetail = defineStore('JournalDetail', () => {
  const journalsMap = new Map<string, JournalDetail>()

  async function getJournalDetail(issn: string) {
    try {
      const data = journalsMap.get(issn)
      if (data)
        return data

      const result = await apiGetJournalDetail(issn)
      if (result.ok) {
        const data = result.data.journalDetail
        journalsMap.set(issn, data)
        return data
      }
    }
    catch (err) {
      console.error('getJournalDetail', err)
    }
  }

  return {
    getJournalDetail,
    journalsMap,
  }
})
