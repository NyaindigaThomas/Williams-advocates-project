<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PageHero from '../components/PageHero.vue'
import SiteFooter from '../components/SiteFooter.vue'
import { areas } from '../data/practiceAreas'

const route = useRoute()
const area = computed(() => areas.find(a => a.slug === route.params.slug))
const others = computed(() => areas.filter(a => a.slug !== route.params.slug))

const steps = [
  { t: 'Consultation', d: 'A confidential conversation about what has happened and what you need.' },
  { t: 'Case review', d: 'We read your documents and confirm the legal position in writing.' },
  { t: 'Strategy', d: 'You choose the route that fits, with costs set out.' },
  { t: 'Representation', d: 'We act for you and report at every stage.' }
]
</script>

<template>
  <template v-if="area">
    <PageHero
      :title="area.t" :img="area.img"
      :crumbs="[{ title: 'Home', to: '/home' }, { title: 'Practice areas', to: '/practice-areas' }, { title: area.t, disabled: true }]"
    />

    <section class="section">
      <div class="wrap">
        <v-row>
          <v-col cols="12" md="8">
            <p class="text-h6 font-weight-regular lead">{{ area.intro }}</p>
            <h2 class="display text-h4 mt-10">What we handle</h2>
            <v-row class="mt-2">
              <v-col v-for="s in area.services" :key="s" cols="12" sm="6">
                <div class="d-flex"><v-icon icon="mdi-check-circle-outline" color="primary" class="mr-3 mt-1" />{{ s }}</div>
              </v-col>
            </v-row>
          </v-col>

          <v-col cols="12" md="4">
            <div class="side">
              <v-card variant="outlined" class="pa-6">
                <div class="display text-h5">Speak to an advocate</div>
                <p class="mt-2 text-medium-emphasis">Tell us about your matter and we will confirm a time within one working day.</p>
                <v-btn :to="{ path: '/consultation', query: { area: area.slug } }" color="primary" variant="flat" size="large" block class="mt-4" prepend-icon="mdi-calendar-check">Book a consultation</v-btn>
                <v-btn href="tel:+254740241416" variant="text" block class="mt-2" prepend-icon="mdi-phone-outline">+254740241416</v-btn>
              </v-card>
              <v-card flat class="bg-tint mt-4 pa-4">
                <div class="display text-h6 px-2">Other practice areas</div>
                <v-list nav bg-color="transparent">
                  <v-list-item v-for="o in others" :key="o.slug" :to="`/practice-areas/${o.slug}`" :prepend-icon="o.icon" :title="o.t" />
                </v-list>
              </v-card>
            </div>
          </v-col>
        </v-row>
      </div>
    </section>

    <section class="bg-tint section">
      <div class="wrap">
        <h2 class="display page-title mb-8">How we work with you</h2>
        <v-row>
          <v-col v-for="(s, i) in steps" :key="s.t" cols="12" sm="6" md="3">
            <div class="display text-primary" style="font-size: 3rem; line-height: 1">{{ i + 1 }}</div>
            <div class="text-h6 mt-2">{{ s.t }}</div>
            <p class="mt-2 text-medium-emphasis">{{ s.d }}</p>
          </v-col>
        </v-row>
      </div>
    </section>

    <section class="bg-primary section">
      <div class="wrap d-flex flex-wrap align-center justify-space-between ga-6">
        <h2 class="display page-title">Talk to us about {{ area.t.toLowerCase() }}</h2>
        <v-btn :to="{ path: '/consultation', query: { area: area.slug } }" color="white" size="x-large" variant="flat">Book a consultation</v-btn>
      </div>
    </section>
  </template>

  <section v-else class="section">
    <div class="wrap text-center">
      <h1 class="display page-title">Practice area not found</h1>
      <p class="mt-4 text-medium-emphasis">That page does not exist or has moved.</p>
      <v-btn to="/practice-areas" color="primary" variant="flat" size="large" class="mt-6">View all practice areas</v-btn>
    </div>
  </section>

  <SiteFooter />
</template>

<style scoped>
.lead { line-height: 1.7; }
@media (min-width: 960px) { .side { position: sticky; top: 96px; } }
</style>