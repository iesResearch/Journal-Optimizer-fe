import axios from 'axios'

// import { getDeviceId } from './getDeviceId'
// import { useUserStore } from '@/stores/userStore'
import router from '@/router'

export const apiBaseURL = 'https://jo.igroupnet.com'

export const axiosInstance = axios.create({
  baseURL: apiBaseURL,
})

export function setAxiosToken(token: string) {
  axiosInstance.defaults.headers.common.Authorization = `Bearer ${token}`
}

export function unsetAxiosToken() {
  delete axiosInstance.defaults.headers.common.Authorization
}

// axiosInstance.interceptors.request.use((request) => {
//   const userStore = useUserStore()
//   const tokenIdDoesNotMatchDeviceId = userStore.hasAuth && userStore.buid !== getDeviceId()

//   if (tokenIdDoesNotMatchDeviceId) {
//     router.push({ name: 'logout' })
//     return Promise.reject(new Error('bad id'))
//   }
//   // console.log('axiosInstance.interceptors.request', request)
//   return request
// }, (error) => {
//   // console.error('axiosInstance.interceptors.request', error)
//   return Promise.reject(error)
// })

axiosInstance.interceptors.response.use((response) => {
  // console.log(response.config.url, response.data)
  return response
}, (error) => {
  if (axios.isAxiosError(error)) {
    console.log('interceptors response error', error)

    if (error.message === 'Network Error') {
      console.log('network error', { error })
    }

    else if (error.response?.status === 401) {
      console.log('401 logout')
      router.push({ name: 'Home', query: { logout: 'true' } })
    }
  }

  return Promise.reject(error)
})
