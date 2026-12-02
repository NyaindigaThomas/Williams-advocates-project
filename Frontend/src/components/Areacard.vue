<script setup>
defineProps({ area: { type: Object, required: true } })
</script>

<template>
  <router-link :to="`/practice-areas/${area.slug}`" class="area-card" :style="{ '--img': `url(${area.img})` }">
    <h3 class="display text-h5">{{ area.t }}</h3>
    <p class="area-text">{{ area.d }}</p>
    <span class="area-go bg-white text-primary rounded-circle d-flex align-center justify-center"><v-icon icon="mdi-arrow-right" /></span>
  </router-link>
</template>

<style scoped>
.area-card {
  position: relative; display: flex; flex-direction: column; min-height: 340px; padding: 24px 20px;
  color: #fff; text-decoration: none; border-radius: 4px; overflow: hidden;
  background: linear-gradient(rgba(43, 43, 46, 0.55), rgba(43, 43, 46, 0.92)), var(--img) center / cover #2b2b2e;
}
.area-card::before { content: ''; position: absolute; inset: 0; background: rgba(109, 26, 43, 0.88); opacity: 0; transition: opacity 0.3s; }
.area-card > * { position: relative; }
.area-text { margin-top: 16px; opacity: 0; transform: translateY(8px); transition: 0.3s; }
.area-go { position: absolute; right: 16px; bottom: 16px; width: 40px; height: 40px; }
.area-card:hover::before, .area-card:focus-visible::before { opacity: 1; }
.area-card:hover .area-text, .area-card:focus-visible .area-text { opacity: 1; transform: none; }
@media (hover: none) { .area-text { opacity: 1; transform: none; } }
</style>