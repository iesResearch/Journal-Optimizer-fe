import axios from 'axios'
import { z } from 'zod'

type Return = {
  ok: true
} | {
  ok: false
  reason: 'unknown' | 'invalid request'
}

interface ResponseData {
  message: string
}

interface apiForgotPasswordResetQuery {
  email: string
  reset_code: string
  new_password: string
}

export async function apiForgotPasswordReset(
  query: apiForgotPasswordResetQuery,
): Promise<Return> {
  try {
    const response = await axiosInstance<ResponseData>({
      method: 'POST',
      url: `/2025_api_jo/2025/reset-password`,
      params: query,
    })

    return {
      ok: true,
    }
  }
  catch (err) {
    console.error('apiForgotPasswordReset', err)
    // handle status code 400+
    if (axios.isAxiosError<ResponseData>(err)) {
      // const msg = err.response?.data.message
      // if (msg?.includes('code')) {
      // }
      return { ok: false, reason: 'invalid request' }
    }

    return { ok: false, reason: 'unknown' }
  }
}

const apiTemplate_response1 = {}
