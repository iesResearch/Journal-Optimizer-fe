import axios from 'axios'
import { z } from 'zod'

type Return = {
  ok: true
  data: {
    token: string
    userProfile: UserProfile
  }
} | {
  ok: false
  reason: 'unknown' | 'invalid credentials'
}

const responseSchema = z.object({
  access_token: z.string(),
  token_type: z.string(),
  user: z.object({
    account: z.string(),
    name: z.string(),
    email: z.string(),
    country: z.string(),
    permission: z.enum(['admin', 'user']),
    description: z.string(),
    id: z.string(),
    created_at: z.string(),
    status: z.string(),
  }),
})

type ResponseData = z.infer<typeof responseSchema>

export interface UserProfile {
  account: string
  name: string
  email: string
  country: string
  permission: 'admin' | 'user'
  description: string
  id: string
  created_at: string
  status: string
}

interface apiLoginUserPayload {
  username: string
  password: string
}

export async function apiLoginUser(
  payload: apiLoginUserPayload,
): Promise<Return> {
  try {
    const response = await axiosInstance<ResponseData>({
      method: 'POST',
      url: `/2025_api_jo/2025/login`,
      data: payload,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    })

    const parsedSchema = responseSchema.safeParse(response.data)
    if (parsedSchema.success !== true) {
      console.error('apiLoginUser schema issues', parsedSchema.error.issues)
      return { ok: false, reason: 'unknown' }
    }

    // handle response data
    const r = parsedSchema.data.user

    return {
      ok: true,
      data: {
        token: parsedSchema.data.access_token,
        userProfile: {
          account: r.account,
          name: r.name,
          email: r.email,
          country: r.country,
          permission: r.permission,
          description: r.description,
          id: r.id,
          created_at: r.created_at,
          status: r.status,
        },
      },
    }
  }
  catch (err) {
    // handle status code 400+
    if (axios.isAxiosError<{ detail: string }>(err)) {
      const msg = err.response?.data.detail
      if (msg?.includes('Incorrect')) {
        return { ok: false, reason: 'invalid credentials' }
      }
      // handle error
    }

    console.error('apiLoginUser', err)
    return { ok: false, reason: 'unknown' }
  }
}
