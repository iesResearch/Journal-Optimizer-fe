import axios from 'axios'
import { z } from 'zod'

type Return = {
  ok: true
  // data: {

  // }
} | {
  ok: false
  reason: 'unknown' | 'account already exists'
}

const responseSchema = z.object({
  account: z.string(),
  name: z.string(),
  email: z.string(),
  country: z.string(),
  permission: z.enum(['user']),
  description: z.string(),
  id: z.string(),
  created_at: z.string(),
  status: z.string(),
})

type ResponseData = z.infer<typeof responseSchema>

interface apiRegisterUserPayload {
  account: string
  name: string
  country: string
  permission: 'user'
  password: string
  email: string
  description: string
}

export async function apiRegisterUser(
  payload: apiRegisterUserPayload,
): Promise<Return> {
  try {
    const response = await axiosInstance<ResponseData>({
      method: 'POST',
      url: `/2025_api_jo/2025/register`,
      data: payload,
    })

    const parsedSchema = responseSchema.safeParse(response.data)
    if (parsedSchema.success !== true) {
      console.error('apiRegisterUser schema issues', parsedSchema.error.issues)
      return { ok: false, reason: 'unknown' }
    }

    return {
      ok: true,
      // data: {

      // },
    }
  }
  catch (err) {
    // handle status code 400+
    if (axios.isAxiosError<{ detail: string }>(err)) {
      const msg = err.response?.data.detail
      // handle error
      if (msg?.includes('Account already exists')) {
        return { ok: false, reason: 'account already exists' }
      }
    }

    console.error('apiRegisterUser', err)
    return { ok: false, reason: 'unknown' }
  }
}
