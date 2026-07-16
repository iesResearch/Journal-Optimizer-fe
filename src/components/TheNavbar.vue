<script setup lang="ts">
import logoPng from '../assets/logo/JO-by-IesResearch_80px.png'
import logoWebp from '../assets/logo/JO-by-IesResearch_80px.webp'

type RouteName = 'Home' | 'About' | 'AdvancedSearch'

const userStore = useUserStore()
const router = useRouter()
const links = computed<{ routeName: RouteName, label: string }[]>(() => {
  return [
    { routeName: 'Home', label: 'Home' },
    { routeName: 'About', label: 'About' },
    // { routeName: 'AdvancedSearch', label: 'AI' },
  ]
})

const loginDialog = ref(false)
const isDevMode = import.meta.env.MODE === 'development'

function handleLogin() {
  loginDialog.value = true
}

function handleLogout() {
  userStore.logout()
  router.replace({ name: 'Home' })
}

function handleNavLinkClick(routeName: RouteName) {
  if (routeName === 'AdvancedSearch' && !userStore.hasAuth) {
    loginDialog.value = true
  }
}
</script>

<template>
  <nav class="bg-white uppercase">
    <div class="container mx-auto flex items-center justify-between px-6 py-3">
      <!-- left -->
      <div class="flex items-center">
        <router-link to="/">
          <picture id="JO-logo">
            <source :srcset="logoWebp">
            <img width="168" height="80" :src="logoPng" alt="JO logo">
          </picture>
        </router-link>
      </div>

      <!-- right -->
      <div class="flex items-center space-x-2">
        <NavLink
          v-for="link in links"
          :key="link.routeName"
          :to="{ name: link.routeName }"
          class="text-accent relative font-bold"
          @click="handleNavLinkClick(link.routeName)"
        >
          {{ link.label }}

          <div
            v-if="link.routeName === 'AdvancedSearch'"
            class="absolute left-1/2 top-full rounded text-[11px] text-blue-700 tracking-widest -translate-x-1/2"
          >
            beta
          </div>
        </NavLink>

        <!-- <button
          v-if="!userStore.hasAuth"
          class="translate-y-[1px] font-500 uppercase"
          @click="handleLogin"
        >
          sign in
        </button>
        <button
          v-else
          class="translate-y-[1px] font-500 uppercase"
          @click="handleLogout"
        >
          sign out
        </button> -->
      </div>
    </div>
    <LoginDialog v-model="loginDialog" />
  </nav>
</template>
