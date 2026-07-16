import { z } from 'zod'

type Return = {
  ok: true
  data: {
    category: Array<{ name: string, count: number }>
    publisher: Array<{ name: string, count: number }>
  }
} | {
  ok: false
  reason: 'unknown'
}

const responseSchema = z.object({
  SJR: z.array(z.string()),
  category: z.array(z.object({
    topic: z.string(),
    count: z.number(),
  })),
  publisher: z.array(z.object({
    Publisher: z.string(),
    count: z.number(),
  })),
  languages: z.array(z.object({
    language: z.string(),
    count: z.number(),
  })),
})

type ResponseData = z.infer<typeof responseSchema>

export async function apiGetFiltersList(): Promise<Return> {
  try {
    const response = await axiosInstance<ResponseData>({
      method: 'GET',
      url: `/2025_api_jo/2025/listfilter/publisher`,
    })

    const validSchema = responseSchema.safeParse(response.data)
    console.log('apiGetFiltersList', validSchema)
    if (validSchema.success) {
      return {
        ok: true,
        data: {
          category: response.data.category.map(entry => ({
            name: entry.topic,
            count: entry.count,
          })),
          publisher: response.data.publisher.map(entry => ({
            name: entry.Publisher,
            count: entry.count,
          })),
        },
      }
    }

    return { ok: false, reason: 'unknown' }
  }
  catch (err) {
    console.error('apiGetFiltersList', err)
    return { ok: false, reason: 'unknown' }
  }
}
