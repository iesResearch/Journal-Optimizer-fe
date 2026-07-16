<script setup lang="ts">
import { sleep } from '@/utils/helper'

const emit = defineEmits<{
  backToLogin: []
}>()

const router = useRouter()

const step = ref<'email' | 'reset' | 'success'>('email')
const verificationEmail = ref('')
const verificationCode = ref('')
const newPassword = ref('')
const newPasswordConfirm = ref('')
const loading = reactive({
  sendCode: false,
  resetPassword: false,
})

const buttonLabel = computed(() => {
  if (step.value === 'email')
    return 'Send code'
  else if (step.value === 'reset')
    return 'Reset password'
  else if (step.value === 'success')
    return 'Reset Completed'
  return 'BUTTON'
})

const message = ref<null | { text: string, severity: 'error' | 'success' | 'warn' }>(null)

async function handleForgotPassword() {
  message.value = null

  if (step.value === 'email') {
    loading.sendCode = true
    const result = await apiForgotPasswordRequest({ email: verificationEmail.value })
    if (result.ok) {
      step.value = 'reset'
    }
    else {
      message.value = {
        text: 'Something went wrong, please try again later',
        severity: 'error',
      }
    }
    loading.sendCode = false
  }
  else if (step.value === 'reset') {
    if (verificationCode.value.length !== 6 || !newPassword.value || !newPasswordConfirm.value) {
      message.value = {
        text: 'Please fill in all fields',
        severity: 'warn',
      }
      return
    }

    if (newPassword.value !== newPasswordConfirm.value) {
      message.value = {
        text: 'Passwords do not match',
        severity: 'warn',
      }
      return
    }

    loading.resetPassword = true

    const result = await apiForgotPasswordReset({
      email: verificationEmail.value,
      reset_code: verificationCode.value,
      new_password: newPassword.value,
    })

    if (result.ok) {
      step.value = 'success'
    }
    else {
      message.value = {
        text: 'Invalid request',
        severity: 'error',
      }
    }

    loading.resetPassword = false
  }
  else if (step.value === 'success') {
    emit('backToLogin')
  }
}
</script>

<template>
  <div>
    <form
      class="mx-auto w-[300px] flex flex-col gap-4"
      @submit.prevent="handleForgotPassword"
    >
      <InputText
        v-if="step === 'email'"
        v-model="verificationEmail"
        size="large"
        name="email"
        type="email"
        placeholder="Email"
        variant="filled"
        autocomplete="account"
      />
      <template v-else-if="step === 'reset'">
        <p class="text-center text-sm">
          Enter the code that sent to your email {{ verificationEmail }}
        </p>

        <InputOtp
          v-model="verificationCode"
          class="self-center"
          variant="filled"
          :length="6"
        />

        <InputText
          v-model="newPassword"
          size="large"
          name="newPassword"
          type="password"
          placeholder="New Password"
          variant="filled"
        />

        <InputText
          v-model="newPasswordConfirm"
          size="large"
          name="newPasswordConfirm"
          type="password"
          placeholder="Confirm Password"
          variant="filled"
        />
      </template>

      <Message v-if="message" :severity="message.severity">
        {{ message.text }}
      </Message>

      <Button
        :label="buttonLabel"
        class="tracking-wider"
        type="submit"
        size="large"
        :pt="{
          label: {
            class: 'uppercase !font-550',
            style: 'font-weight: 550',
          },
        }"
        :loading="loading.sendCode || loading.resetPassword"
      />
    </form>
    <p
      class="mt-4 cursor-pointer text-center text-sm hover:underline"
      @click="emit('backToLogin')"
    >
      Back to login
    </p>
  </div>
</template>

<style scoped>

</style>
