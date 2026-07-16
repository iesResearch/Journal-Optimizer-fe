import type { UserProfile } from './apiLoginUser'
import axios from 'axios'
import { z } from 'zod'

type Return = {
  ok: true
  data: {
    userProfile: UserProfile
  }
} | {
  ok: false
  reason: 'unknown' | '404'
}

const responseSchema = z.object({
  account: z.string(),
  name: z.string(),
  email: z.string(),
  country: z.string(),
  permission: z.enum(['admin', 'user']),
  description: z.string(),
  id: z.string(),
  created_at: z.string(),
  status: z.string(),
})

type ResponseData = z.infer<typeof responseSchema>

export async function apiGetUserProfile(
  user_id: string,
): Promise<Return> {
  try {
    const response = await axiosInstance<ResponseData>({
      method: 'GET',
      url: `/2025_api_jo/2025/users/${user_id}`,
    })

    const parsedSchema = responseSchema.safeParse(response.data)
    if (parsedSchema.success !== true) {
      console.error('apiGetUserProfile schema issues', parsedSchema.error.issues)
      return { ok: false, reason: 'unknown' }
    }

    // handle response data
    const r = parsedSchema.data

    return {
      ok: true,
      data: {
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
    if (axios.isAxiosError(err)) {
      if (err.response?.status === 404) {
        return { ok: false, reason: '404' }
      }
      // handle error
    }

    console.error('apiGetUserProfile', err)
    return { ok: false, reason: 'unknown' }
  }
}
