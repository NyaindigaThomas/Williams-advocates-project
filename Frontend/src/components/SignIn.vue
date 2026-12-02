<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { auth } from '../stores/auth.'

const route = useRoute()
const router = useRouter()
const form = ref(null)
const m = ref({ email: '', password: '' })
const showPw = ref(false)
const sending = ref(false)
const error = ref('')
const required = v => !!v || 'This field is required'

async function submit() {
  if (!(await form.value.validate()).valid) return
  sending.value = true
  error.value = ''
  try {
    await auth.signIn(m.value.email, m.value.password)
    const next = String(route.query.redirect || '')
    router.push(next.startsWith('/') ? next : '/account')
  } catch (e) {
    error.value = e.errors ? Object.values(e.errors).flat()[0] || e.message : e.message
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <section class="bg-tint section">
    <div class="wrap">
      <v-card flat class="elevation-4 mx-auto pa-8 pa-md-10" max-width="480">
        <h1 class="display text-h4">Sign in</h1>
        <p class="mt-2 mb-6 text-medium-emphasis">Welcome back. Sign in to your client account.</p>
        <v-form ref="form" @submit.prevent="submit">
          <v-text-field v-model="m.email" label="Email address" type="email" prepend-inner-icon="mdi-email-outline" autocomplete="email" :rules="[required]" />
          <v-text-field
            v-model="m.password" label="Password" prepend-inner-icon="mdi-lock-outline" autocomplete="current-password"
            :type="showPw ? 'text' : 'password'" :append-inner-icon="showPw ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
            :rules="[required]" @click:append-inner="showPw = !showPw"
          />
          <v-alert v-if="error" type="error" variant="tonal" class="mb-2">{{ error }}</v-alert>
          <v-btn type="submit" color="primary" variant="flat" size="x-large" block class="mt-2" prepend-icon="mdi-login" :loading="sending">Sign in</v-btn>
        </v-form>
        <p class="mt-6 text-center text-body-2">New here? <router-link to="/signup" class="text-primary">Create an account</router-link></p>
      </v-card>
    </div>
  </section>
</template>