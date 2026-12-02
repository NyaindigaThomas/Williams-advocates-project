<script setup>
import { fmtDate } from '../data/articles'
defineProps({ article: { type: Object, required: true } })
</script>

<template>
  <v-card :to="`/resources/${article.slug}`" flat border hover class="h-100 d-flex flex-column">
    <v-img :src="article.img" alt="" height="180" cover style="background: #2b2b2e" />
    <div class="px-4 pt-4"><v-chip size="small" variant="tonal" color="primary">{{ article.category }}</v-chip></div>
    <v-card-title class="display text-wrap text-h6 pt-2">{{ article.t }}</v-card-title>
    <v-card-text class="clamp text-medium-emphasis">{{ article.d }}</v-card-text>
    <v-spacer />
    <div class="px-4 pb-4 d-flex align-center justify-space-between text-body-2">
      <span class="text-medium-emphasis">{{ fmtDate(article.date) }} · {{ article.mins }} min read</span>
      <v-icon icon="mdi-arrow-right" color="primary" />
    </div>
  </v-card>
</template>

<style scoped>

</style>