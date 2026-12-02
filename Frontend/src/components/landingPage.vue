<script setup>
import { ref } from 'vue'
import HeroCarousel from '../components/HeroCarousel.vue'
 
const steps = [
  { t: 'Consultation', d: 'A confidential conversation about what has happened and what you need.' },
  { t: 'Case review', d: 'We read your documents and confirm the legal position in writing.' },
  { t: 'Strategy', d: 'You choose between negotiation, mediation or court, with costs set out.' },
  { t: 'Representation', d: 'We act for you and report at every stage until the matter closes.' }
]
 
// Footer
const year = new Date().getFullYear()
const email = ref('')
const emailError = ref('')
const subscribed = ref(false)
const socials = [
  { icon: 'mdi-instagram', label: 'Instagram', href: '#' },
  { icon: 'mdi-twitter', label: 'X (Twitter)', href: '#' },
  { icon: 'mdi-facebook', label: 'Facebook', href: '#' }
]
const quickLinks = [
  { title: 'Home', to: '/home' },
  { title: 'Resources', to: '/resources' },
  { title: 'Book a consultation', to: '/consultation' }
]
 
function subscribe() {
  if (!/.+@.+\..+/.test(email.value)) {
    emailError.value = 'Enter a valid email address'
    return
  }
  // TODO: send email.value to your mailing list service
  subscribed.value = true
  email.value = ''
}
</script>
 
<template>
  <HeroCarousel />
 
  <section class="section">
    <div class="wrap">
      <h2 class="display page-title mb-10">How we work with you</h2>
      <v-row>
        <v-col v-for="(s, i) in steps" :key="s.t" cols="12" sm="6" md="3">
          <div class="display step-no text-primary">{{ i + 1 }}</div>
          <div class="text-h6 mt-2">{{ s.t }}</div>
          <p class="mt-2 text-medium-emphasis">{{ s.d }}</p>
        </v-col>
      </v-row>
    </div>
  </section>
 
  <section class="bg-primary section">
    <div class="wrap d-flex flex-wrap align-center justify-space-between ga-6">
      <h2 class="display page-title">Have a legal matter on your mind?</h2>
      <v-btn to="/consultation" color="white" size="x-large" variant="flat">Book a consultation</v-btn>
    </div>
  </section>
 
  <!-- Footer -->
  <footer class="bg-primary">
    <div class="wrap pt-14 pb-6">
      <v-row>
        <v-col cols="12" md="5">
          <h3 class="display text-h5">Stay informed</h3>
          <p class="mt-2 f-muted">Get practical legal guides and firm updates delivered to your inbox.</p>
          <div class="d-flex ga-2 mt-4">
            <v-text-field
              v-model="email"
              label="Email address"
              type="email"
              variant="solo"
              flat
              bg-color="white"
              density="comfortable"
              hide-details="auto"
              :error-messages="emailError"
              @update:model-value="emailError = ''"
              @keyup.enter="subscribe"
            />
            <v-btn color="primary" variant="flat" height="48" @click="subscribe">Subscribe</v-btn>
          </div>
          <div class="mt-6">
            <p class="mb-2 f-muted">Follow us</p>
            <div class="d-flex ga-2">
              <v-btn v-for="s in socials" :key="s.label" :href="s.href" :icon="s.icon" :aria-label="s.label" variant="outlined" size="small" />
            </div>
          </div>
        </v-col>
 
        <v-col cols="12" sm="6" md="4">
          <h3 class="display text-h6 mb-3">Contact information</h3>
          <ul class="f-list">
            <li><v-icon icon="mdi-map-marker-outline" size="small" class="mr-2" />William Law Advocates</li>
            <li class="pl-7">Office address, City</li>
            <li><v-icon icon="mdi-phone-outline" size="small" class="mr-2" /><a href="tel:+254740241416" class="f-link">+254740241416</a></li>
            <li><v-icon icon="mdi-email-outline" size="small" class="mr-2" /><a href="mailto:info@williamlaw.example" class="f-link">info@williamlaw.example</a></li>
          </ul>
        </v-col>
 
        <v-col cols="12" sm="6" md="3">
          <h3 class="display text-h6 mb-3">Quick links</h3>
          <ul class="f-list">
            <li v-for="l in quickLinks" :key="l.to"><router-link :to="l.to" class="f-link">{{ l.title }}</router-link></li>
          </ul>
        </v-col>
      </v-row>
 
      <v-divider class="my-6 f-divider" />
      <div class="text-body-2 f-muted">
        <p>© {{ year }} William Law Advocates. All rights reserved.</p>
        <p class="mt-1">Information on this website is general and is not legal advice.</p>
      </div>
    </div>
  </footer>
 
  <v-snackbar v-model="subscribed" color="primary" timeout="5000">Thank you for subscribing.</v-snackbar>
</template>
 
<style scoped>
.step-no { font-size: 3.5rem; line-height: 1; }
.f-list { list-style: none; margin: 0; padding: 0; }
.f-list li { margin-bottom: 10px; }
.f-muted { color: rgba(255, 255, 255, 0.72); }
.f-link { color: rgba(255, 255, 255, 0.85); text-decoration: none; }
.f-link:hover { color: #fff; text-decoration: underline; }
.f-divider { opacity: 0.25 !important; }
</style>
 