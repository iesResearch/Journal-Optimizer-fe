import axios from 'axios'
import { z } from 'zod'

type Return = {
  ok: true
} | {
  ok: false
  reason: 'unknown'
}

interface ResponseData {
  message: string
}

interface apiForgotPasswordRequestQuery {
  email: string
}

export async function apiForgotPasswordRequest(
  query: apiForgotPasswordRequestQuery,
): Promise<Return> {
  try {
    const response = await axiosInstance<ResponseData>({
      method: 'POST',
      url: `/2025_api_jo/2025/request-password-reset`,
      params: query,
    })

    return {
      ok: true,
    }
  }
  catch (err) {
    // handle status code 400+
    if (axios.isAxiosError<ResponseData>(err)) {
      if (err.response?.status === 404) {
        return { ok: true }
      }
      // const msg = err.response?.data.message
      // handle error
    }

    console.error('apiForgotPasswordRequest', err)
    return { ok: false, reason: 'unknown' }
  }
}

const apiTemplate_response1 = {}
