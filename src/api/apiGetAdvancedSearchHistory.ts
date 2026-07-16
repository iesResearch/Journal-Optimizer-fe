import axios from 'axios'
import { z } from 'zod'

type Return = {
  ok: true
  data: {
    searchHistoryList: SearchHistoryItem[]
    totalItems: number
    page: number
    pageSize: number
    totalPages: number
  }
} | {
  ok: false
  reason: 'unknown' | '404'
}

const responseSchema = z.object({
  items: z.array(z.object({
    id: z.string(),
    user_id: z.string(),
    query: z.string(),
    timestamp: z.string(),
    result_count: z.number(),
    search_params: z.object({
      size: z.number(),
      search_type: z.string(),
    }),
    ip_address: z.string(),
  })),
  total: z.number(),
  page: z.number(),
  page_size: z.number(),
  total_pages: z.number(),
})

export interface SearchHistoryItem {
  id: string
  user_id: string
  query: string
  timestamp: string
  result_count: number
  search_params: {
    size: number
    search_type: string
  }
}

type ResponseData = z.infer<typeof responseSchema>

export async function apiGetAdvancedSearchHistory(
  page: number,
  pageSize: number = 20,
): Promise<Return> {
  try {
    const response = await axiosInstance<ResponseData>({
      method: 'GET',
      url: `/2025_api_jo/2025/search_history`,
      params: {
        page,
        page_size: pageSize,
      },
    })

    const parsedSchema = responseSchema.safeParse(response.data)
    console.log('apiGetAdvancedSearchHistory', parsedSchema)
    if (parsedSchema.success !== true) {
      console.error('apiGetAdvancedSearchHistory schema issues', parsedSchema.error.issues)
      return { ok: false, reason: 'unknown' }
    }

    // handle response data
    const searchHistoryList = parsedSchema.data.items.map(item => ({
      id: item.id,
      user_id: item.user_id,
      query: item.query,
      timestamp: item.timestamp,
      result_count: item.result_count,
      search_params: item.search_params,
    }))

    return {
      ok: true,
      data: {
        searchHistoryList,
        totalItems: parsedSchema.data.total,
        page: parsedSchema.data.page,
        pageSize: parsedSchema.data.page_size,
        totalPages: parsedSchema.data.total_pages,
      },
    }
  }
  catch (err) {
    // handle status code 400+
    if (axios.isAxiosError(err)) {
      if (err.response?.status === 404) {
        return { ok: false, reason: '404' }
      }
      // handle error
    }

    console.error('apiGetAdvancedSearchHistory', err)
    return { ok: false, reason: 'unknown' }
  }
}
