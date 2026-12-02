<script setup>
import { ref } from 'vue'
import { api } from '../api'
import { useRoute } from 'vue-router'
import { areas as practiceAreas } from '../data/practiceAreas'

const form = ref(null)
const sent = ref(false)
const today = new Date().toISOString().slice(0, 10)
const blank = () => ({ name: '', email: '', phone: '', area: null, date: '', mode: 'office', message: '' })
const m = ref(blank())
const preset = practiceAreas.find(a => a.slug === useRoute().query.area)
if (preset) m.value.area = preset.t
const areas = [...practiceAreas.map(a => a.t), 'Other']
const required = v => !!v || 'This field is required'
const emailRule = v => /.+@.+\..+/.test(v) || 'Enter a valid email address'

const sending = ref(false)
const failed = ref('')

async function submit() {
  const res = await form.value.validate()
  if (!res.valid) return
  sending.value = true
  try {
    await api('/consultations', { method: 'POST', body: m.value })
    sent.value = true
    m.value = blank()
    form.value.resetValidation()
  } catch (e) {
    failed.value = e.errors ? Object.values(e.errors).flat()[0] || e.message : e.message
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <section class="section">
    <div class="wrap">
      <h1 class="display page-title">Book a consultation</h1>
      <p class="mt-4 text-medium-emphasis" style="max-width: 60ch">
        Tell us a little about your matter. We reply within one working day to confirm your slot.
      </p>
      <v-row class="mt-6">
        <v-col cols="12" md="8">
          <v-form ref="form" @submit.prevent="submit">
            <v-row>
              <v-col cols="12" sm="6"><v-text-field v-model="m.name" label="Full name" prepend-inner-icon="mdi-account-outline" :rules="[required]" /></v-col>
              <v-col cols="12" sm="6"><v-text-field v-model="m.phone" label="Phone number" prepend-inner-icon="mdi-phone-outline" :rules="[required]" /></v-col>
              <v-col cols="12" sm="6"><v-text-field v-model="m.email" label="Email address" type="email" prepend-inner-icon="mdi-email-outline" :rules="[required, emailRule]" /></v-col>
              <v-col cols="12" sm="6"><v-select v-model="m.area" :items="areas" label="Area of law" prepend-inner-icon="mdi-gavel" :rules="[required]" /></v-col>
              <v-col cols="12" sm="6"><v-text-field v-model="m.date" label="Preferred date" type="date" :min="today" prepend-inner-icon="mdi-calendar-outline" :rules="[required]" /></v-col>
              <v-col cols="12" sm="6">
                <v-btn-toggle v-model="m.mode" mandatory color="primary" variant="outlined" divided class="w-100">
                  <v-btn value="office" prepend-icon="mdi-office-building-outline" class="flex-grow-1">Office</v-btn>
                  <v-btn value="phone" prepend-icon="mdi-phone-outline" class="flex-grow-1">Phone</v-btn>
                  <v-btn value="video" prepend-icon="mdi-video-outline" class="flex-grow-1">Video</v-btn>
                </v-btn-toggle>
              </v-col>
              <v-col cols="12"><v-textarea v-model="m.message" label="Briefly describe your matter" rows="4" auto-grow :rules="[required]" /></v-col>
            </v-row>
            <v-btn type="submit" color="primary" size="large" prepend-icon="mdi-send-outline" :loading="sending">Request consultation</v-btn>
          </v-form>
        </v-col>
        <v-col cols="12" md="4">
          <div class="bg-tint pa-6">
            <div class="display text-h5 mb-4">Office hours</div>
            <div class="d-flex justify-space-between"><span>Monday to Friday</span><span>8:00 to 17:00</span></div>
            <div class="d-flex justify-space-between mt-1"><span>Saturday</span><span>9:00 to 13:00</span></div>
            <v-divider class="my-4" />
            <div class="text-body-2 text-medium-emphasis">
              <v-icon icon="mdi-lock-outline" size="small" class="mr-1" />Everything you share is confidential.
            </div>
          </div>
        </v-col>
      </v-row>
    </div>
    <v-snackbar v-model="sent" color="primary" timeout="6000">Request sent. We will confirm your slot within one working day.</v-snackbar>
    <v-snackbar :model-value="!!failed" color="error" timeout="6000" @update:model-value="failed = ''">{{ failed }}</v-snackbar>
  </section>
</template>