import { z } from 'zod'
import { countryCodeToName } from '@/utils/helper'

type Return = {
  ok: true
  data: {
    internationalCollaborationDistribution: CountryDistribution
    totalPapersCount: number
    internationalCollaborationPapersCount: number
    internationalCollaborationRate: string
  }
} | {
  ok: false
  reason: 'unknown'
}

const responseSchema = z.object({
  JournalInternationalCollaboration: z.array(z.object({
    country_code: z.string().length(2),
    count: z.number(),
    percentage: z.number(), // 前端顯示加 %
  })),
  TotalPapers: z.number(),
  InternationalPapers: z.number(),
  InternationalCollaborationRatio: z.number().nullable(), // 前端顯示加 %
})

type ResponseData = z.infer<typeof responseSchema>

export async function apiGetJournalInternationalCollaborationDistribution(issn: string, limit?: number): Promise<Return> {
  try {
    const response = await axiosInstance<ResponseData>({
      method: 'GET',
      url: `/2025_api_jo/2025/journal_int_collaboration/${issn}`,
      params: {
        limit,
      },
    })

    const validSchema = responseSchema.safeParse(response.data)
    console.log('apiGetJournalInternationalCollaborationDistribution', validSchema)
    if (validSchema.success) {
      const internationalCollaborationDistribution: CountryDistribution = response.data.JournalInternationalCollaboration.map((e) => {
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
          internationalCollaborationDistribution,
          totalPapersCount: validSchema.data.TotalPapers,
          internationalCollaborationPapersCount: validSchema.data.InternationalPapers,
          internationalCollaborationRate: validSchema.data.InternationalCollaborationRatio ? `${validSchema.data.InternationalCollaborationRatio}%` : 'N/A',
        },
      }
    }

    return { ok: false, reason: 'unknown' }
  }
  catch (err) {
    console.error('apiGetJournalInternationalCollaborationDistribution', err)
    return { ok: false, reason: 'unknown' }
  }
}
