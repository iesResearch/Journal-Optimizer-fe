import axios from 'axios'
import { z } from 'zod'

type Return = {
  ok: true
  data: {
    something: Something
  }
} | {
  ok: false
  reason: 'unknown'
}

const responseSchema = z.object({
  status: z.string(),
  record: z.any(),
})

type ResponseData = z.infer<typeof responseSchema>

interface Something {
  abc: string
}

// 用於中斷前一個 request
const { abortThenCreateNewSignal } = useAbortControl()

export async function apiTemplate(
  paramA: string,
  payload: Record<string, any>,
  query: Record<string, string | number>,
): Promise<Return> {
  try {
    const response = await axiosInstance<ResponseData>({
      method: 'GET',
      url: `/p/${paramA}`,
      data: payload,
      params: query,
      signal: abortThenCreateNewSignal('apiTemplate'),
    })

    // handle status code is 200+ but response.data.status !== 'success'
    if (response.data.status !== 'success') {
      // handle error
      return { ok: false, reason: 'unknown' }
    }

    const parsedSchema = responseSchema.safeParse(response.data)
    if (parsedSchema.success !== true) {
      console.error('apiTemplate schema issues', parsedSchema.error.issues)
      return { ok: false, reason: 'unknown' }
    }

    // handle response data
    const r = parsedSchema.data.record

    return {
      ok: true,
      data: {
        something: { abc: 'abc' },
      },
    }
  }
  catch (err) {
    // handle status code 400+
    if (axios.isAxiosError<ResponseData>(err)) {
      // const msg = err.response?.data.message
      // handle error
    }

    console.error('apiTemplate', err)
    return { ok: false, reason: 'unknown' }
  }
}

const apiTemplate_response1 = {}
