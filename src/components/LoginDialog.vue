<script setup lang="ts">
import logo from '@/assets/logo/JO_LOGO-300.png'

const router = useRouter()
const showDialog = defineModel<boolean>()
const currentForm = ref<'login' | 'forgotPassword' | 'register'>('login')

// 如果dialog在忘記密碼表單關掉，重新打開還是要開登入表單
// 因為按鈕是寫 sign in
watch(showDialog, (newValue, oldValue) => {
  if (newValue) {
    currentForm.value = 'login'
  }
})

function handleLoginSuccess() {
  showDialog.value = false
  router.push({ name: 'AdvancedSearch' })
}

function goToLogin() {
  currentForm.value = 'login'
}
</script>

<template>
  <Dialog
    v-model:visible="showDialog"
    modal
    class="w-lg"
    :dismissable-mask="true"
    :closable="false"
  >
    <div class="pb-14 pt-9">
      <img :src="logo" alt="JO logo" class="mx-auto mb-10 w-min">
      <LoginForm
        v-if="currentForm === 'login'"
        @forgot-password="currentForm = 'forgotPassword'"
        @go-register="currentForm = 'register'"
        @login-success="handleLoginSuccess"
      />
      <RegisterForm
        v-else-if="currentForm === 'register'"
        @go-login="currentForm = 'login'"
        @register-success="goToLogin"
      />
      <ForgotPasswordForm
        v-else-if="currentForm === 'forgotPassword'"
        @back-to-login="goToLogin"
      />
    </div>
  </Dialog>
</template>

<style scoped>

</style>
