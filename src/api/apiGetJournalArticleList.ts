import axios from 'axios'
import { z } from 'zod'
import { axiosInstance } from './index'

export interface JournalArticleListItem {
  title: string
  lens_id?: string | null
  fields_of_study: string[]
  source?: string | null
  doi?: string | null
  pr_id?: string | null
  year?: number | null
}

export interface JournalArticleListData {
  articles: JournalArticleListItem[]
  current_page: number
  page_size: number
  total_articles: number
  total_pages: number
  articles_count: number
  eurekalert_count: number
  has_more: boolean
  filters: {
    field_of_study: string | string[] | null
    source: string | null
  }
}

type Return = {
  ok: true
  data: JournalArticleListData
} | {
  ok: false
  reason: 'unknown' | '404'
}

const articleSchema = z.object({
  title: z.string(),
  lens_id: z.string().nullable().optional(),
  fields_of_study: z.array(z.string()),
  source: z.string().nullable().optional(),
  doi: z.string().nullable().optional(),
  pr_id: z.string().nullable().optional(),
  year: z.number().nullable().optional(),
})

const responseSchema = z.object({
  articles: z.array(articleSchema),
  current_page: z.number(),
  page_size: z.number(),
  total_articles: z.number(),
  total_pages: z.number(),
  articles_count: z.number(),
  eurekalert_count: z.number(),
  has_more: z.boolean(),
  filters: z.object({
    field_of_study: z.union([z.string(), z.array(z.string())]).nullable(),
    source: z.string().nullable(),
  }),
})

type ResponseData = z.infer<typeof responseSchema>

interface Params {
  issn: string
  source?: string
  field_of_study?: string[]
  page_size?: number
  page?: number
}

export async function apiGetJournalArticleList(
  params: Params,
): Promise<Return> {
  try {
    const searchParams = new URLSearchParams()
    if (params.source) {
      searchParams.append('source', params.source)
    }
    if (params.field_of_study) {
      params.field_of_study.forEach((field) => {
        searchParams.append('field_of_study', field)
      })
    }
    if (params.page_size) {
      searchParams.append('page_size', params.page_size.toString())
    }
    if (params.page) {
      searchParams.append('page', params.page.toString())
    }

    const queryString = searchParams.toString()
    const url = `/2025_api_jo/2025/detail/${params.issn}/articles${queryString ? `?${queryString}` : ''}`

    const response = await axiosInstance<ResponseData>({
      method: 'GET',
      url,
    })

    const parsedSchema = responseSchema.safeParse(response.data)
    if (parsedSchema.success !== true) {
      console.error('apiGetJournalArticleList schema issues', parsedSchema.error.issues)
      return { ok: false, reason: 'unknown' }
    }

    const r = parsedSchema.data

    return {
      ok: true,
      data: {
        articles: r.articles,
        current_page: r.current_page,
        page_size: r.page_size,
        total_articles: r.total_articles,
        total_pages: r.total_pages,
        articles_count: r.articles_count,
        eurekalert_count: r.eurekalert_count,
        has_more: r.has_more,
        filters: r.filters,
      },
    }
  }
  catch (err) {
    if (axios.isAxiosError(err)) {
      if (err.response?.status === 404) {
        return { ok: false, reason: '404' }
      }
    }

    console.error('apiGetJournalArticleList', err)
    return { ok: false, reason: 'unknown' }
  }
}
