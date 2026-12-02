<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PageHero from '../components/PageHero.vue'
import { articles, fmtDate } from '../data/articles'

const route = useRoute()
const article = computed(() => articles.find(a => a.slug === route.params.slug))
// Related: same category first, then the rest
const related = computed(() =>
  articles.filter(a => a.slug !== route.params.slug)
    .sort((a, b) => (b.category === article.value?.category) - (a.category === article.value?.category)).slice(0, 3)
)
</script>

<template>
  <template v-if="article">
    <PageHero :title="article.t" :img="article.img"
      :crumbs="[{ title: 'Home', to: '/home' }, { title: 'Resources', to: '/resources' }, { title: 'Article', disabled: true }]" />

    <section class="section">
      <div class="wrap">
        <v-row>
          <v-col cols="12" md="8">
            <div class="d-flex flex-wrap align-center ga-3 text-body-2 text-medium-emphasis">
              <v-chip size="small" variant="tonal" color="primary">{{ article.category }}</v-chip>
              <span>{{ fmtDate(article.date) }}</span>
              <span>{{ article.mins }} min read</span>
              <span>By {{ article.author }}</span>
            </div>
            <p v-for="(p, i) in article.body" :key="i" class="body mt-6" :class="{ lead: i === 0 }">{{ p }}</p>
            <v-alert variant="tonal" color="primary" icon="mdi-information-outline" class="mt-8">
              This article is general information and not legal advice. Contact us about your own situation.
            </v-alert>
            <v-btn to="/resources" variant="text" color="primary" class="mt-6" prepend-icon="mdi-arrow-left">Back to all articles</v-btn>
          </v-col>

          <v-col cols="12" md="4">
            <div class="side">
              <v-card variant="outlined" class="pa-6">
                <div class="display text-h5">Speak to an advocate</div>
                <p class="mt-2 text-medium-emphasis">Tell us about your matter and we will confirm a time within one working day.</p>
                <v-btn to="/consultation" color="primary" variant="flat" size="large" block class="mt-4" prepend-icon="mdi-calendar-check">Book a consultation</v-btn>
              </v-card>
              <v-card flat class="bg-tint mt-4 pa-4">
                <div class="display text-h6 px-2">Related articles</div>
                <v-list nav bg-color="transparent">
                  <v-list-item v-for="r in related" :key="r.slug" :to="`/resources/${r.slug}`">
                    <v-list-item-title class="text-wrap">{{ r.t }}</v-list-item-title>
                  </v-list-item>
                </v-list>
              </v-card>
            </div>
          </v-col>
        </v-row>
      </div>
    </section>
  </template>

  <section v-else class="section">
    <div class="wrap text-center">
      <h1 class="display page-title">Article not found</h1>
      <p class="mt-4 text-medium-emphasis">That article does not exist or has moved.</p>
      <v-btn to="/resources" color="primary" variant="flat" size="large" class="mt-6">View all articles</v-btn>
    </div>
  </section>
</template>

<style scoped>
.body { font-size: 1.1rem; line-height: 1.8; max-width: 68ch; }
.lead { font-size: 1.25rem; }
@media (min-width: 960px) { .side { position: sticky; top: 96px; } }
</style>