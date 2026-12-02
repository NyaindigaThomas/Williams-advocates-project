<script setup>
import { ref } from 'vue'

const logoOk = ref(true) // falls back to the icon if /images/logo.png is missing
const year = new Date().getFullYear()

const firmLinks = [
  { title: 'Home', to: '/home' },
  { title: 'Practice areas', to: '/practice-areas' },
  { title: 'Resources', to: '/resources' },
  { title: 'Book a consultation', to: '/consultation' }
]
const areas = ['Corporate and commercial', 'Land and property', 'Family and succession', 'Litigation', 'Criminal defence', 'Employment and labour']
const socials = [
  { icon: 'mdi-linkedin', label: 'LinkedIn', href: '#' },
  { icon: 'mdi-facebook', label: 'Facebook', href: '#' },
  { icon: 'mdi-twitter', label: 'X (Twitter)', href: '#' }
]
const legal = [
  { title: 'Privacy policy', to: '#' },
  { title: 'Terms of use', to: '#' },
  { title: 'Disclaimer', to: '#' }
]
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>

<template>
  <v-footer color="secondary" class="pa-0">
    <div class="wrap w-100 pt-14 pb-6">
      <v-row>
        <v-col cols="12" md="4">
          <div class="display text-h5 d-flex align-center">
            <img v-if="logoOk" src="/images/logo.png" alt="" height="40" class="mr-3" @error="logoOk = false" />
            <v-icon v-else icon="mdi-scale-balance" class="mr-2" />William Law Advocates
          </div>
          <p class="mt-4 f-muted" style="max-width: 36ch">
            Advocates and legal consultants acting for individuals, families and businesses.
          </p>
          <div class="mt-4 d-flex ga-2">
            <v-btn v-for="s in socials" :key="s.label" :href="s.href" :icon="s.icon" :aria-label="s.label" variant="outlined" size="small" />
          </div>
        </v-col>

        <v-col cols="6" md="2">
          <h3 class="display text-h6 mb-3">The firm</h3>
          <ul class="f-list">
            <li v-for="l in firmLinks" :key="l.to"><router-link :to="l.to" class="f-link">{{ l.title }}</router-link></li>
          </ul>
        </v-col>

        <v-col cols="6" md="3">
          <h3 class="display text-h6 mb-3">Practice areas</h3>
          <ul class="f-list">
            <li v-for="a in areas" :key="a"><router-link to="/practice-areas" class="f-link">{{ a }}</router-link></li>
          </ul>
        </v-col>

        <v-col cols="12" md="3">
          <h3 class="display text-h6 mb-3">Contact us</h3>
          <ul class="f-list">
            <li><v-icon icon="mdi-phone-outline" size="small" class="mr-2" /><a href="tel:+000000000000" class="f-link">+000 000 000 000</a></li>
            <li><v-icon icon="mdi-email-outline" size="small" class="mr-2" /><a href="mailto:info@williamlaw.example" class="f-link">info@williamlaw.example</a></li>
            <li><v-icon icon="mdi-map-marker-outline" size="small" class="mr-2" />Office address, City</li>
            <li><v-icon icon="mdi-clock-outline" size="small" class="mr-2" />Mon to Fri 8:00 to 17:00, Sat 9:00 to 13:00</li>
          </ul>
        </v-col>
      </v-row>

      <v-divider class="my-6" />

      <div class="d-flex flex-wrap align-center justify-space-between ga-4 text-body-2">
        <span class="f-muted">© {{ year }} William Law Advocates. All rights reserved.</span>
        <div class="d-flex flex-wrap align-center ga-5">
          <a v-for="l in legal" :key="l.title" :href="l.to" class="f-link">{{ l.title }}</a>
          <v-btn icon="mdi-chevron-up" size="small" variant="outlined" aria-label="Back to top" @click="toTop" />
        </div>
      </div>
      <p class="text-caption f-muted mt-4">
        Information on this website is general and is not legal advice. Contact us about your own situation.
      </p>
    </div>
  </v-footer>
</template>

<style scoped>
.f-list { list-style: none; margin: 0; padding: 0; }
.f-list li { margin-bottom: 10px; }
.f-muted { color: rgba(255, 255, 255, 0.7); }
.f-link { color: rgba(255, 255, 255, 0.78); text-decoration: none; }
.f-link:hover { color: #fff; text-decoration: underline; }
</style>