import { z } from 'zod'
import { countryCodeToName } from '@/utils/helper'

type Return = {
  ok: true
  data: {
    authorCountryDistribution: CountryDistribution
    totalAuthors: number
  }
} | {
  ok: false
  reason: 'unknown'
}

const responseSchema = z.object({
  countries: z.array(z.object({
    country_code: z.string().length(2),
    count: z.number(),
    percentage: z.number(), // 前端顯示加 %
  })),
  total: z.number(),
})

type ResponseData = z.infer<typeof responseSchema>

export async function apiGetJournalAuthorCountryDistribution(issn: string, limit?: number): Promise<Return> {
  try {
    const response = await axiosInstance<ResponseData>({
      method: 'GET',
      url: `/2025_api_jo/2025/journal_authors/${issn}/country_counts`,
      params: {
        limit,
      },
    })

    const validSchema = responseSchema.safeParse(response.data)
    console.log('apiGetJournalAuthorCountryDistribution', validSchema)
    if (validSchema.success) {
      const authorCountryDistribution: CountryDistribution = response.data.countries.map((e) => {
        return {
          code: e.country_code,
          name: countryCodeToName(e.country_code),
          count: e.count,
          proportion: `${e.percentage}%`,
        }
      })

      return {
        ok: true,
        data: {
          authorCountryDistribution,
          totalAuthors: response.data.total,
        },
      }
    }

    return { ok: false, reason: 'unknown' }
  }
  catch (err) {
    console.error('apiGetJournalAuthorCountryDistribution', err)
    return { ok: false, reason: 'unknown' }
  }
}
