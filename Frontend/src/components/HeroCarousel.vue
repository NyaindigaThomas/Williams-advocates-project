<script setup>
import { ref, computed } from 'vue'
import { useDisplay } from 'vuetify'

// Pass your own slides: [{ img, title, text, cta, to }]. Without any, the landing page slides are used.
const props = defineProps({
  slides: { type: Array, default: () => [] },
  label: { type: String, default: 'Featured legal services' }
})

const { xs } = useDisplay()
const slide = ref(0)
// Respect visitors who prefer reduced motion: no auto-advance
const autoplay = !window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Add your photos to /public/images/ using these file names (or change the paths)
const defaultSlides = [
  { img: '/images/slide-1.jpg', title: 'Buy, sell and hold property with confidence', text: 'Searches, agreements and transfers handled from offer to registration.', cta: 'Book a property consultation' },
  { img: '/images/slide-2.jpg', title: 'Legal footing for growing businesses', text: 'Company formation, contracts and compliance, set up correctly the first time.', cta: 'Book a business consultation' },
  { img: '/images/slide-3.jpg', title: 'Protect your family and what you leave behind', text: 'Wills, probate and family matters handled with care and discretion.', cta: 'Book a family law consultation' },
  { img: '/images/slide-4.jpg', title: 'A strong advocate when it matters most', text: 'Representation in court, in mediation and in criminal defence.', cta: 'Speak to a litigation advocate' }
]
const items = computed(() => (props.slides.length ? props.slides : defaultSlides))
</script>

<template>
  <v-carousel
    v-model="slide"
    :cycle="autoplay"
    :interval="6000"
    :height="xs ? 460 : 580"
    :show-arrows="xs ? false : 'hover'"
    hide-delimiter-background
    progress="white"
    color="white"
    :aria-label="label"
  >
    <v-carousel-item
      v-for="s in items"
      :key="s.title"
      :src="s.img"
      cover
      gradient="to right, rgba(43, 43, 46, 0.92) 30%, rgba(43, 43, 46, 0.35)"
      class="bg-secondary"
    >
      <div class="wrap w-100 d-flex fill-height align-center">
        <div class="caption-box">
          <h2 class="display slide-title">{{ s.title }}</h2>
          <p class="text-h6 font-weight-regular mt-4 slide-text">{{ s.text }}</p>
          <v-btn :to="s.to || '/consultation'" color="primary" variant="flat" size="x-large" class="mt-8" prepend-icon="mdi-arrow-right-circle-outline">
            {{ s.cta }}
          </v-btn>
        </div>
      </div>
    </v-carousel-item>
  </v-carousel>
</template>

<style scoped>
.caption-box { max-width: 560px; color: #fff; }
.slide-title { font-size: clamp(2rem, 4.5vw, 3.4rem); line-height: 1.08; font-weight: 500; }
.slide-text { color: rgba(255, 255, 255, 0.85); }
</style>