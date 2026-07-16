import type { UserProfile } from '@/api/apiLoginUser'
import { useStorage } from '@vueuse/core'
import { acceptHMRUpdate, defineStore } from 'pinia'

export const useUserStore = defineStore('user', () => {
  const localToken = useStorage<string>('JO_Auth-Token', null, localStorage)
  const sessionToken = useStorage<string>('JO_Auth-Token', null, sessionStorage)
  const authToken = computed(() => localToken.value || sessionToken.value)
  const hasAuth = computed(() => authToken.value != null)
  const userProfile = ref<UserProfile | null>(null)
  // 因為 getUserProfile 一定要傳 user_id，所以需要先存起來
  const userId = useStorage<string>('JO_UserID', null, localStorage)

  function setUserId(id: string) {
    userId.value = id
  }

  async function getUserProfile() {
    const result = await apiGetUserProfile(userId.value)
    if (result.ok) {
      userProfile.value = result.data.userProfile
      setUserId(result.data.userProfile.id)
    }
  }

  function setToken(type: 'local' | 'session', token: string) {
    if (type === 'local') {
      localToken.value = token
    }
    else {
      sessionToken.value = token
    }
    setAxiosToken(token)
  }

  async function autoLogin() {
    if (authToken.value) {
      setToken('session', authToken.value)
      await getUserProfile()
    }
    else {
      // 把 userId 清掉
      userId.value = null
    }
  }

  function resetToken() {
    localToken.value = null
    sessionToken.value = null
    unsetAxiosToken()
  }

  function reset() {
    resetToken()
    userId.value = null
  }

  async function logout() {
    await Promise.allSettled([
      import('./aiSearch').then(e => e.useAISearchStore().reset()),
      import('./advancedSearch').then(e => e.useAdvancedSearchStore().reset()),
      import('./advancedSearchFilter').then(e => e.useAdvancedSearchFilterStore().reset()),
    ])
    reset()
  }

  return {
    hasAuth,
    setToken,
    userProfile,
    logout,
    autoLogin,
    setUserId,
    resetToken,
  }
})

if (import.meta.hot)
  import.meta.hot.accept(acceptHMRUpdate(useUserStore, import.meta.hot))
