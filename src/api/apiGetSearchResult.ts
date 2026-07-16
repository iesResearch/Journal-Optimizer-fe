import axios from 'axios'
import { z } from 'zod'

type Return = {
  ok: true
  data: {
    searchResultList: JournalSearchItem[]
    totalResults: number
    searchResultPublisherList: SearchResultPublisherList
    searchResultCategoryList: SearchResultCategoryList
  }
} | {
  ok: false
  reason: 'unknown' | 'cancel'
}

export interface apiGetSearchResultParams {
  keyword: string
  filters: {
    SJR?: string
    category?: string
    openAccess?: string
    publisher?: string
    languages?: string
    issns?: Array<string> // ai 搜尋時 keyword 傳 "*"
  }
  pagination: {
    num: number
    page: number
    sort: string
    op: string
  }
  // 沒有就不要傳
  feeRange?: {
    feeMin?: number
    feeMax?: number
    feeCurrency: 'USD' | 'EUR' | 'GBP'
  }
}

const responseItemSchema = z.object({
  Title: z.string(),
  Issn1: z.string(),
  SJR_Best_Quartile: z.string().nullable().optional(),
  Categories: z.string().nullable().optional(),
  Publisher: z.string().nullable().optional(),
  sum_article: z.number().nullable().optional(),
  sum_cited: z.number().nullable().optional(),
  CitationMean: z.number().nullable().optional(),
  FieldOfStudy: z.array(z.object({
    topic: z.string(),
    count: z.number(),
    percentage: z.number(),
  })).nullable().optional(),
  openaccess: z.boolean().nullable().optional(),
  InternationalCollaboration: z.number().nullable().optional(),
  warning: z.object({
    field_or_type: z.string().nullable(),
    issn: z.string().nullable(),
    journal_title: z.string().nullable(),
    by_source: z.string().nullable(),
    jcr_title: z.string().nullable(),
    id: z.number().nullable(),
    release_year: z.string().nullable(),
    warning_level: z.string().nullable(),
  }).array().nullable().optional(),
  APC: z.object({
    USD: z.number().nullable(),
    EUR: z.number().nullable(),
    GBP: z.number().nullable(),
  }).nullable().optional(),
  references_count: z.number().nullable().optional(),
  data_source: z.union([z.literal('missing_journal'), z.literal('regular_journal')]).optional(),
  eurekalert_titles_count: z.number().nullable().optional(),
})

const responseSchema = z.object({
  record: responseItemSchema.array(),
  publishers: z.object({
    publisher: z.string(),
    count: z.number(),
  }).array(),
  categories: z.object({
    category: z.string(),
    count: z.number(),
  }).array(),
  totalNumber: z.number(),
})

type ResponseData = z.infer<typeof responseSchema>
type ResponseItem = z.infer<typeof responseItemSchema>

export interface JournalSearchItem {
  title: string
  issn: string
  isOpenAccess?: boolean | null
  publisher?: string | null
  totalArticles?: number | null
  totalCited?: number | null
  citationMean?: string | null
  internationalCollaborationRate?: string | null
  categories?: Array<{
    name: string
    quartile: string | null
  }> | null
  sjrBestQuartile?: string | null
  fieldsOfStudy?: Array<{
    topic: string
    count: number
    percentage: number
  }> | null
  top5FieldsOfStudyName?: Array<string> | null
  link_to_Lens: string
  formattedIssn: string
  warningInfo?: ResponseData['record'][number]['warning'] | null
  APC?: Array<{
    label: string
    fee?: number | null
    symbol: string
  }> | null
  totalReferencesCount?: number | null
  data_source?: 'missing_journal' | 'regular_journal'
  totalPressReleasesCount?: number | null
}

export type SearchResultPublisherList = Array<{
  name: string
  count: number
}>

export type SearchResultCategoryList = Array<{
  name: string
  count: number
}>

const { abortThenCreateNewSignal } = useAbortControl()

export async function apiGetSearchResult(params: apiGetSearchResultParams): Promise<Return> {
  try {
    // 沒傳空字串 API 會錯誤
    let filters = {
      SJR: params?.filters?.SJR || '',
      category: params?.filters?.category || '',
      openAccess: params?.filters?.openAccess || '',
      publisher: params?.filters?.publisher || '',
      languages: params?.filters?.languages || '',
    }

    if (params.feeRange) {
      filters = { ...filters, ...params.feeRange }
    }

    const response = await axiosInstance<ResponseData>({
      method: 'POST',
      url: `/2025_api_jo/2025/listpost-combined/${params.keyword}`,
      data: {
        filter_in: filters,
        list_post_request: params.pagination,
      },
      signal: abortThenCreateNewSignal('apiGetSearchResult'),
    })

    const validSchema = responseSchema.safeParse(response.data)
    console.log('apiGetSearchResult', validSchema)
    if (validSchema.success) {
      return {
        ok: true,
        data: {
          searchResultList: response.data.record.map(parseJournalSearchItem),
          totalResults: response.data.totalNumber,
          searchResultPublisherList: parseSearchResultPublisherList(response.data.publishers),
          searchResultCategoryList: parseSearchResultCategoryList(response.data.categories),
        },
      }
    }

    return { ok: false, reason: 'unknown' }
  }
  catch (err) {
    console.error('apiGetSearchResult', err)
    if (axios.isCancel(err)) {
      return { ok: false, reason: 'cancel' }
    }
    return { ok: false, reason: 'unknown' }
  }
}

function parseJournalSearchItem(data: ResponseData['record'][number]): JournalSearchItem {
  return {
    title: data.Title,
    isOpenAccess: data.openaccess,
    issn: data.Issn1,
    publisher: data.Publisher,
    totalArticles: data.sum_article,
    totalCited: data.sum_cited,
    citationMean: data.CitationMean != null ? (data.CitationMean).toFixed(1) : null,
    internationalCollaborationRate: parseInternationalCollaborationRate(data.InternationalCollaboration),
    categories: data.Categories ? massageItemCategories(data.Categories) : null,
    sjrBestQuartile: parseBestQuartile(data.SJR_Best_Quartile),
    fieldsOfStudy: data.FieldOfStudy,
    top5FieldsOfStudyName: data.FieldOfStudy?.slice(0, 5).map(e => e.topic),
    link_to_Lens: makeLensLink(data.Issn1),
    formattedIssn: toIssnFormat(data.Issn1),
    warningInfo: data.warning,
    APC: parseAPC(data),
    totalReferencesCount: data.references_count,
    data_source: data.data_source,
    totalPressReleasesCount: data.eurekalert_titles_count,
  }
}

function parseInternationalCollaborationRate(data: ResponseItem['InternationalCollaboration']) {
  if (data != null) {
    return (data * 100).toFixed(1)
  }
  return null
}

function parseSearchResultPublisherList(data: ResponseData['publishers']) {
  return data.map((entry) => {
    return { name: entry.publisher, count: entry.count }
  })
}

function parseSearchResultCategoryList(data: ResponseData['categories']) {
  return data.map((entry) => {
    return { name: entry.category, count: entry.count }
  })
}

function parseBestQuartile(data: ResponseItem['SJR_Best_Quartile']) {
  if (data && /q[1-4]/i.test(data)) {
    return data
  }
  return null
}

function parseAPC(data: ResponseData['record'][number]): JournalSearchItem['APC'] {
  const { APC } = data

  const result: JournalSearchItem['APC'] = [
    { label: 'USD', fee: APC?.USD, symbol: '$' },
    { label: 'EUR', fee: APC?.EUR, symbol: '€' },
    { label: 'GBP', fee: APC?.GBP, symbol: '£' },
  ]

  if (result.every(e => e.fee == null)) {
    return null
  }

  return result
}
