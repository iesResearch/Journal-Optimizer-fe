<script setup lang="ts">
const emit = defineEmits<{
  forgotPassword: []
  goRegister: []
  loginSuccess: []
}>()

const userStore = useUserStore()

const isLoadingLogin = ref(false)
const checkboxRememberMe = ref(false)
const email = ref('')
const password = ref('')
const message = ref<{ text: string, severity: 'error' | 'warn' } | null>(null)

async function handleLogin() {
  if (!email.value || !password.value) {
    message.value = {
      text: 'Please enter your account and password',
      severity: 'warn',
    }
    return
  }

  isLoadingLogin.value = true

  const result = await apiLoginUser({
    username: email.value,
    password: password.value,
  })

  console.log('handleSubmit', result)
  if (result.ok) {
    message.value = null
    userStore.userProfile = result.data.userProfile
    userStore.setToken(checkboxRememberMe.value ? 'local' : 'session', result.data.token)
    userStore.setUserId(result.data.userProfile.id)
    emit('loginSuccess')
    return
  }

  // !result.ok
  if (result.reason === 'invalid credentials') {
    message.value = {
      text: 'Invalid credentials',
      severity: 'error',
    }
  }
  else {
    message.value = {
      text: 'Something went wrong, please try again later',
      severity: 'error',
    }
  }

  isLoadingLogin.value = false
}
</script>

<template>
  <div>
    <form class="mx-auto w-[300px] flex flex-col gap-4" @submit.prevent="handleLogin">
      <InputText
        v-model="email"
        size="large"
        class=""
        name="JO_AuthAccount"
        type="text"
        placeholder="Email"
        variant="filled"
        autocomplete="JO_AuthAccount"
      />
      <InputText
        v-model="password"
        size="large"
        class=""
        name="JO_AuthPassword"
        type="password"
        placeholder="Password"
        variant="filled"
        autocomplete="JO_AuthPassword"
      />
      <div class="flex items-center">
        <Checkbox v-model="checkboxRememberMe" binary input-id="Remember me" />
        <label for="Remember me" class="cursor-pointer select-none pl-2 text-sm">Remember me</label>
      </div>

      <Message v-if="message" :severity="message.severity">
        {{ message.text }}
      </Message>

      <Button
        label="Sign in"
        class="tracking-wider"
        type="submit"
        size="large"
        :pt="{
          label: {
            class: 'uppercase !font-550',
            style: 'font-weight: 550',
          },
        }"
        :loading="isLoadingLogin"
      />
    </form>
    <p class="mt-4 cursor-pointer text-center text-sm text-blue-600 hover:underline" @click="emit('goRegister')">
      Don't have an account? Sign up
    </p>
    <p class="mt-2 cursor-pointer text-center text-sm hover:underline" @click="emit('forgotPassword')">
      Forgot your password ?
    </p>
  </div>
</template>

<style scoped>

</style>
