<script setup>
import { ref, computed } from 'vue'
import PageHero from '../components/PageHero.vue'
import ArticleCard from '../components/ArticleCard.vue'
import { articles, categories, fmtDate } from '../data/articles'

const cats = ['All', ...categories]
const cat = ref('All')
const q = ref('')
const term = computed(() => (q.value || '').trim().toLowerCase())
const filtered = computed(() =>
  articles.filter(a => (cat.value === 'All' || a.category === cat.value) && [a.t, a.d, a.category].join(' ').toLowerCase().includes(term.value))
)
const browsing = computed(() => cat.value === 'All' && !term.value) // no filter: show the featured article
const featured = articles[0]
const list = computed(() => (browsing.value ? articles.slice(1) : filtered.value))
const clear = () => { q.value = ''; cat.value = 'All' }
</script>

<template>
  <PageHero title="Resources" img="/images/resources-hero.jpg" :crumbs="[{ title: 'Home', to: '/home' }, { title: 'Resources', disabled: true }]" />

  <section class="bg-tint section">
    <div class="wrap">
      <p class="intro text-body-1 text-center mx-auto">
        Plain-language articles on the legal questions clients ask most. They are general information and not advice on your own matter.
      </p>

      <v-text-field v-model="q" placeholder="Search articles..." variant="solo" flat rounded="pill" hide-details clearable
        prepend-inner-icon="mdi-magnify" class="search mx-auto mt-6" />
      <v-chip-group v-model="cat" mandatory column selected-class="bg-primary" class="justify-center mt-4">
        <v-chip v-for="c in cats" :key="c" :value="c" variant="outlined" size="large">{{ c }}</v-chip>
      </v-chip-group>

      <v-card v-if="browsing" :to="`/resources/${featured.slug}`" flat hover class="mt-8 overflow-hidden elevation-2">
        <v-row no-gutters>
          <v-col cols="12" md="6"><div class="feat-img" :style="{ '--img': `url(${featured.img})` }" /></v-col>
          <v-col cols="12" md="6" class="pa-8 pa-md-10 d-flex flex-column justify-center">
            <v-chip size="small" color="primary" variant="flat" class="align-self-start">Featured article</v-chip>
            <h2 class="display text-h4 mt-4">{{ featured.t }}</h2>
            <p class="mt-3 text-medium-emphasis">{{ featured.d }}</p>
            <p class="mt-3 text-body-2 text-medium-emphasis">{{ featured.category }} · {{ fmtDate(featured.date) }} · {{ featured.mins }} min read</p>
            <span class="mt-6 text-primary font-weight-medium">Read article <v-icon icon="mdi-arrow-right" size="small" /></span>
          </v-col>
        </v-row>
      </v-card>

      <div v-if="list.length" class="grid mt-8">
        <ArticleCard v-for="a in list" :key="a.slug" :article="a" />
      </div>
      <div v-else class="text-center mt-10">
        <p>No articles match your search.</p>
        <v-btn variant="outlined" color="primary" class="mt-3" @click="clear">Clear search and filters</v-btn>
      </div>
    </div>
  </section>

  <section class="bg-primary section">
    <div class="wrap d-flex flex-wrap align-center justify-space-between ga-6">
      <h2 class="display page-title">Need advice on your own matter?</h2>
      <v-btn to="/consultation" color="white" size="x-large" variant="flat">Book a consultation</v-btn>
    </div>
  </section>
</template>

<style scoped>
.intro { max-width: 760px; line-height: 1.7; }
.search { max-width: 640px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
.feat-img { height: 100%; min-height: 300px; background: linear-gradient(rgba(43, 43, 46, 0.2), rgba(43, 43, 46, 0.2)), var(--img) center / cover #2b2b2e; }
</style>