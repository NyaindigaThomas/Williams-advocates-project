<script setup>
import { ref } from 'vue'
import { areas } from '../data/practiceAreas'
import AreaCard from '../components/Areacard.vue'

const featured = areas.slice(0, 5) // the rest are on the Practice Areas page

// Add photos to /public/images/ with these names (or edit the paths)
const articles = [
  { t: 'What to check before you buy land', img: '/images/article-1.jpg', d: 'Searches, ownership records and agreements that protect your purchase.' },
  { t: 'Writing a will that stands up', img: '/images/article-2.jpg', d: 'The mistakes that cause wills to be challenged, and how to avoid them.' },
  { t: 'Mediation or court: choosing a path', img: '/images/article-3.jpg', d: 'How cost, speed and control compare for different kinds of dispute.' },
  { t: 'Your rights when stopped by police', img: '/images/article-4.jpg', d: 'What you can ask for, and what to say or not say.' }
]

const email = ref('')
const emailError = ref('')
const subscribed = ref(false)
function subscribe() {
  if (!/.+@.+\..+/.test(email.value)) { emailError.value = 'Enter a valid email address'; return }
  // TODO: send email.value to your mailing list service
  subscribed.value = true
  email.value = ''
}
</script>

<template>
  <!-- About -->
  <section class="section">
    <div class="wrap">
      <v-row>
        <v-col cols="12" md="5">
          <h1 class="display page-title text-primary">A trusted firm of advocates and legal consultants.</h1>
          <v-btn to="/consultation" color="secondary" variant="flat" size="large" class="mt-8">Get in touch</v-btn>
        </v-col>
        <v-col cols="12" md="7" class="about-text">
          <p><strong>Our firm</strong> is built on integrity, preparation and results. We combine sound legal technique with clear communication, so you always know where your matter stands.</p>
          <p class="mt-4"><strong>Our people</strong> are advocates and consultants with deep experience in property, family, corporate and criminal law, working together on every file.</p>
          <p class="mt-4"><strong>Our clients</strong> are individuals, families and businesses. We give each the same confidentiality, honest advice and steady representation.</p>
        </v-col>
      </v-row>
    </div>
  </section>

  <!-- Practice areas -->
  <section class="bg-tint section">
    <div class="wrap">
      <h2 class="display page-title text-center mb-10">Our practice areas</h2>
      <div class="area-grid">
        <AreaCard v-for="a in featured" :key="a.slug" :area="a" />
      </div>
      <div class="text-center mt-10">
        <v-btn to="/practice-areas" color="secondary" variant="flat" size="large" class="ma-1" append-icon="mdi-arrow-right">View all practice areas</v-btn>
        <v-btn to="/consultation" color="secondary" variant="outlined" size="large" class="ma-1" append-icon="mdi-arrow-top-right">Discuss your matter</v-btn>
      </div>
    </div>
  </section>

  <!-- Articles -->
  <section class="section">
    <div class="wrap">
      <h2 class="display page-title text-center mb-10">We keep you informed and updated</h2>
      <v-row>
        <v-col v-for="a in articles" :key="a.t" cols="12" sm="6" md="3">
          <v-card flat border class="h-100 d-flex flex-column">
            <v-img :src="a.img" alt="" height="180" cover class="bg-secondary" />
            <v-card-title class="display text-wrap text-h6 pt-4">{{ a.t }}</v-card-title>
            <v-card-text class="text-medium-emphasis">{{ a.d }}</v-card-text>
            <v-spacer />
            <v-card-actions class="px-4 pb-4">
              <v-btn to="/resources" icon="mdi-arrow-right" color="primary" variant="flat" size="small" :aria-label="`Read: ${a.t}`" />
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
      <div class="text-center mt-10">
        <v-btn to="/resources" color="primary" variant="flat" size="large" append-icon="mdi-arrow-right">View more articles</v-btn>
      </div>
    </div>
  </section>

  <!-- Featured guide -->
  <section class="bg-tint section">
    <div class="wrap">
      <h2 class="display page-title text-center mb-10">Stay ahead with expert legal insights</h2>
      <v-card flat class="elevation-4 overflow-hidden">
        <v-row no-gutters>
          <v-col cols="12" md="5" class="feat-art d-flex align-end pa-8">
            <div class="display text-h4">A practical guide to buying property</div>
          </v-col>
          <v-col cols="12" md="7" class="pa-8 pa-md-12">
            <div class="text-primary font-weight-medium"><v-icon icon="mdi-star" size="small" class="mr-1" />Featured guide</div>
            <h3 class="display text-h4 mt-3">Buying property with confidence</h3>
            <p class="mt-4 text-medium-emphasis">From the first offer to registration, this guide explains the searches, agreements and costs involved, and the checks that protect you at each stage.</p>
            <v-btn to="/resources" color="primary" variant="flat" size="large" class="mt-8" append-icon="mdi-arrow-right">View all resources</v-btn>
          </v-col>
        </v-row>
      </v-card>
    </div>
  </section>

  <!-- Mailing list and contact -->
  <section class="mail-band">
    <div class="wrap py-16">
      <v-card flat rounded="xl" max-width="720" class="mx-auto pa-8 text-center">
        <h2 class="display text-h4 text-primary">Subscribe to our mailing list</h2>
        <p class="mt-2 text-medium-emphasis">Enter your email address to receive legal alerts, articles and newsletters.</p>
        <v-text-field v-model="email" label="Email address" type="email" variant="outlined" class="mt-6"
          :error-messages="emailError" @update:model-value="emailError = ''" @keyup.enter="subscribe" />
        <v-btn color="secondary" variant="flat" size="large" rounded="pill" @click="subscribe">Subscribe</v-btn>
      </v-card>
      <div class="text-center text-white mt-10">
        <p class="text-h6 font-weight-regular">Let us take it from here.</p>
        <p class="display text-h4 mt-2"><a href="tel:+254740241416" class="text-white text-decoration-none">+254740241416</a></p>
        <p class="mt-2"><a href="mailto:info@williamlaw.example" class="text-white">info@williamlaw.example</a></p>
      </div>
    </div>
  </section>

  <!-- Floating help menu -->
  <v-menu location="top">
    <template #activator="{ props }">
      <v-btn v-bind="props" class="help-btn" color="white" elevation="4" append-icon="mdi-chevron-up">Need some help?</v-btn>
    </template>
    <v-list>
      <v-list-item href="tel:+254740241416" prepend-icon="mdi-phone-outline" title="Call us" />
      <v-list-item href="mailto:info@williamlaw.example" prepend-icon="mdi-email-outline" title="Email us" />
      <v-list-item to="/consultation" prepend-icon="mdi-calendar-check-outline" title="Book a consultation" />
    </v-list>
  </v-menu>

  <v-snackbar v-model="subscribed" color="primary" timeout="5000">Thank you for subscribing.</v-snackbar>
</template>

<style scoped>
.about-text { font-size: 1.05rem; line-height: 1.7; }
@media (min-width: 960px) { .about-text { border-left: 2px solid rgb(var(--v-theme-primary)); padding-left: 40px !important; } }

.area-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }

.feat-art { min-height: 320px; color: #fff; background: linear-gradient(rgba(109, 26, 43, 0.85), rgba(43, 43, 46, 0.9)), url(/images/featured.jpg) center / cover #6d1a2b; }
.mail-band { background: linear-gradient(rgba(43, 43, 46, 0.88), rgba(43, 43, 46, 0.88)), url(/images/contact-bg.jpg) center / cover #2b2b2e; }
.help-btn { position: fixed; left: 16px; bottom: 16px; z-index: 5; }
</style>