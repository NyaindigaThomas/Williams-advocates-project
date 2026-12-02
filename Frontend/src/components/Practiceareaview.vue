<script setup>
import { ref, computed } from 'vue'
import HeroCarousel from '../components/HeroCarousel.vue'
import AreaCard from '../components/Areacard.vue'
import SiteFooter from '../components/SiteFooter.vue'
import { areas } from '../data/practiceAreas'

// One carousel slide per practice area, each opening that area's detail page
const slides = areas.map(a => ({ img: a.img, title: a.t, text: a.intro, cta: 'Learn more', to: `/practice-areas/${a.slug}` }))

const q = ref('')
const term = ref('') // applied when the user presses Search or Enter
const search = () => { term.value = q.value.trim().toLowerCase() }
const shown = computed(() =>
  areas.filter(a => [a.t, a.d, ...a.services].join(' ').toLowerCase().includes(term.value))
)
</script>

<template>
  <HeroCarousel :slides="slides" label="Practice areas overview" />

  <section class="bg-tint section">
    <div class="wrap">
      <v-breadcrumbs :items="[{ title: 'Home', to: '/home' }, { title: 'Practice areas', disabled: true }]" class="pa-0 mb-4" />
      <h1 class="display page-title text-center">Practice areas</h1>
      <p class="intro text-body-1 text-center mx-auto mt-4">
        Our advocates give practical advice across several areas of law, and every matter is led by a partner who stays involved from the first meeting to the final outcome.
      </p>

      <v-text-field
        v-model="q" placeholder="Search practice areas..." variant="solo" flat rounded="pill" hide-details clearable
        class="search mx-auto mt-8" prepend-inner-icon="mdi-magnify"
        @keyup.enter="search" @click:clear="term = ''"
      >
        <template #append-inner><v-btn color="secondary" variant="flat" rounded="pill" @click="search">Search</v-btn></template>
      </v-text-field>

      <div v-if="shown.length" class="area-grid mt-8">
        <AreaCard v-for="a in shown" :key="a.slug" :area="a" />
      </div>
      <div v-else class="text-center mt-10">
        <p>No practice areas match your search.</p>
        <v-btn variant="outlined" color="primary" class="mt-3" @click="q = ''; term = ''">Clear search</v-btn>
      </div>
    </div>
  </section>

  <section class="bg-primary section">
    <div class="wrap d-flex flex-wrap align-center justify-space-between ga-6">
      <h2 class="display page-title">Not sure which area covers your matter?</h2>
      <v-btn to="/consultation" color="white" size="x-large" variant="flat">Talk to us</v-btn>
    </div>
  </section>

  <SiteFooter />
</template>

<style scoped>
.intro { max-width: 760px; line-height: 1.7; }
.search { max-width: 640px; }
.area-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 16px; }
</style>