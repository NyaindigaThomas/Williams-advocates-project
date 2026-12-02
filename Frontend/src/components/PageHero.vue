<script setup>
defineProps({
  title: { type: String, required: true },
  img: { type: String, default: '' },
  crumbs: { type: Array, default: () => [] } // [{ title, to }]
})
</script>

<template>
  <section class="page-hero" :style="{ '--img': img ? `url(${img})` : 'none' }">
    <div class="wrap w-100">
      <v-breadcrumbs :items="crumbs" class="pa-0 mb-3 text-white" />
      <h1 class="display page-title">{{ title }}</h1>
    </div>
  </section>
</template>

<style scoped>
.page-hero {
  display: flex; align-items: center; min-height: 280px; padding: 64px 0; color: #fff;
  background: linear-gradient(rgba(43, 43, 46, 0.82), rgba(43, 43, 46, 0.7)), var(--img) center / cover #2b2b2e;
}
.page-title { max-width: 22ch; }
</style>