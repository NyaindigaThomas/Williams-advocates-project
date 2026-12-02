<script setup>
import { ref } from 'vue'
import { api } from '../api'
import { auth } from '../stores/auth.'

const blank = () => ({ name: '', email: '', phone: '', type: 'individual', company: '', password: '', confirm: '', agree: false })
const form = ref(null)
const m = ref(blank())
const showPw = ref(false)
const created = ref(false)
const welcome = ref('')

const benefits = [
  { icon: 'mdi-calendar-check-outline', t: 'Book and manage consultations in one place' },
  { icon: 'mdi-file-lock-outline', t: 'Share documents with your advocate securely' },
  { icon: 'mdi-bell-outline', t: 'Get updates on the progress of your matter' },
  { icon: 'mdi-book-open-page-variant-outline', t: 'Save guides and forms for later' }
]

const required = v => !!v || 'This field is required'
const emailRule = v => /.+@.+\..+/.test(v) || 'Enter a valid email address'
const pwRule = v => (v && v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v)) || 'Use at least 8 characters, including a letter and a number'
const matchRule = v => v === m.value.password || 'Passwords do not match'
const agreeRule = v => v || 'Please accept the terms to continue'

const sending = ref(false)
const serverError = ref('')

async function submit() {
  const res = await form.value.validate()
  if (!res.valid) return
  sending.value = true
  serverError.value = ''
  try {
    // Laravel expects password_confirmation. The new account is signed in straight away.
    auth.setSession(await api('/register', { method: 'POST', body: { ...m.value, password_confirmation: m.value.confirm } }))
    welcome.value = m.value.name.trim().split(' ')[0]
    created.value = true
    m.value = blank()
  } catch (e) {
    serverError.value = e.errors ? Object.values(e.errors).flat()[0] || e.message : e.message
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <section class="bg-tint section">
    <div class="wrap">
      <v-card flat class="elevation-4 overflow-hidden">
        <v-row no-gutters>
          <v-col cols="12" md="5" class="bg-primary pa-8 pa-md-12 order-last order-md-first">
            <h2 class="display text-h4">Why create an account</h2>
            <p class="mt-3 info-lead">A client account keeps everything about your matter together. You do not need one to book a consultation.</p>
            <div v-for="b in benefits" :key="b.t" class="d-flex mt-6">
              <v-icon :icon="b.icon" class="mr-4 mt-1" />
              <span>{{ b.t }}</span>
            </div>
          </v-col>

          <v-col cols="12" md="7" class="pa-8 pa-md-12 order-first order-md-last">
            <div v-if="created" class="text-center py-8">
              <v-icon icon="mdi-check-circle-outline" color="primary" size="64" />
              <h1 class="display text-h4 mt-4">Welcome, {{ welcome }}</h1>
              <p class="mt-2 text-medium-emphasis">Your account has been created. You can book a consultation or browse our resources.</p>
              <div class="d-flex flex-wrap justify-center ga-3 mt-6">
                <v-btn to="/consultation" color="primary" variant="flat" size="large">Book a consultation</v-btn>
                <v-btn to="/resources" color="primary" variant="outlined" size="large">Browse resources</v-btn>
              </div>
            </div>

            <v-form v-else ref="form" @submit.prevent="submit">
              <h1 class="display text-h4">Create your account</h1>
              <p class="mt-2 mb-6 text-medium-emphasis">It takes about a minute.</p>

              <v-btn-toggle v-model="m.type" mandatory color="primary" variant="outlined" divided class="w-100 mb-4">
                <v-btn value="individual" prepend-icon="mdi-account-outline" class="flex-grow-1">Individual</v-btn>
                <v-btn value="business" prepend-icon="mdi-domain" class="flex-grow-1">Business</v-btn>
              </v-btn-toggle>

              <v-text-field v-if="m.type === 'business'" v-model="m.company" label="Company name" prepend-inner-icon="mdi-domain" autocomplete="organization" :rules="[required]" />
              <v-text-field v-model="m.name" label="Full name" prepend-inner-icon="mdi-account-outline" autocomplete="name" :rules="[required]" />
              <v-text-field v-model="m.email" label="Email address" type="email" prepend-inner-icon="mdi-email-outline" autocomplete="email" :rules="[required, emailRule]" />
              <v-text-field v-model="m.phone" label="Phone number" type="tel" prepend-inner-icon="mdi-phone-outline" autocomplete="tel" :rules="[required]" />
              <v-text-field
                v-model="m.password" label="Password" prepend-inner-icon="mdi-lock-outline" autocomplete="new-password"
                :type="showPw ? 'text' : 'password'" :append-inner-icon="showPw ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
                hint="At least 8 characters, with a letter and a number" :rules="[required, pwRule]" @click:append-inner="showPw = !showPw"
              />
              <v-text-field
                v-model="m.confirm" label="Confirm password" prepend-inner-icon="mdi-lock-check-outline" autocomplete="new-password"
                :type="showPw ? 'text' : 'password'" :rules="[required, matchRule]"
              />
              <v-checkbox v-model="m.agree" color="primary" hide-details="auto" :rules="[agreeRule]">
                <template #label>
                  <span>I agree to the <a href="#" @click.stop>Terms of use</a> and <a href="#" @click.stop>Privacy policy</a></span>
                </template>
              </v-checkbox>

              <v-alert v-if="serverError" type="error" variant="tonal" class="mt-2">{{ serverError }}</v-alert>
              <v-btn type="submit" color="primary" variant="flat" size="x-large" block class="mt-4" prepend-icon="mdi-account-plus-outline" :loading="sending">Create account</v-btn>
            </v-form>
          </v-col>
        </v-row>
      </v-card>
    </div>
  </section>
</template>

<style scoped>
.info-lead { color: rgba(255, 255, 255, 0.85); }
</style>