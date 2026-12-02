<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { auth } from '../stores/auth.'

const drawer = ref(false)
// Bound with :src so Vite does not look for the file at build time: a missing logo falls back to the icon
const logo = '/images/logo.png'
const logoOk = ref(true)
const scrolled = ref(false)
const links = [
  { title: 'Home', to: '/home', icon: 'mdi-home-outline' },
  { title: 'Practice areas', to: '/practice-areas', icon: 'mdi-gavel' },
  { title: 'Resources', to: '/resources', icon: 'mdi-book-open-page-variant-outline' },
  
]

const onScroll = () => { scrolled.value = window.scrollY > 8 }
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <v-app-bar color="secondary" :elevation="scrolled ? 6 : 0" height="72">
    <div class="wrap d-flex align-center w-100">
      <router-link to="/" class="brand display text-white text-decoration-none d-flex align-center">
        <img v-if="logoOk" :src="logo" alt="" height="40" class="mr-3" @error="logoOk = false" />
        <v-icon v-else icon="mdi-scale-balance" class="mr-2" />William Law Advocates
      </router-link>
      <v-spacer />

      <!-- Desktop -->
      <nav class="d-none d-lg-flex align-center ga-1" aria-label="Main navigation">
        <v-btn v-for="l in links" :key="l.to" :to="l.to" variant="text" class="nav-link">
          {{ l.title }}
        </v-btn>
        <v-btn :to="auth.user ? '/account' : '/signin'" variant="outlined" class="ml-3">{{ auth.user ? 'Account' : 'Sign in' }}</v-btn>
        <v-btn to="/consultation" color="primary" variant="flat" class="ml-1">
          Book a consultation
        </v-btn>
      </nav>

      <!-- Mobile -->
      <v-app-bar-nav-icon class="d-lg-none" aria-label="Open menu" @click="drawer = true" />
    </div>
  </v-app-bar>

  <v-navigation-drawer v-model="drawer" temporary location="right" color="secondary" width="288">
    <div class="d-flex align-center justify-space-between pa-4">
      <span class="display text-h6">Menu</span>
      <v-btn icon="mdi-close" variant="text" aria-label="Close menu" @click="drawer = false" />
    </div>
    <v-divider />
    <v-list nav>
      <v-list-item v-for="l in links" :key="l.to" :to="l.to" :prepend-icon="l.icon" :title="l.title" @click="drawer = false" />
      <v-list-item v-if="auth.user" to="/account" prepend-icon="mdi-account-outline" title="Account" @click="drawer = false" />
      <template v-else>
        <v-list-item to="/signin" prepend-icon="mdi-login" title="Sign in" @click="drawer = false" />
        <v-list-item to="/signup" prepend-icon="mdi-account-plus-outline" title="Sign up" @click="drawer = false" />
      </template>
    </v-list>
    <template #append>
      <div class="pa-4">
        <v-btn block to="/consultation" color="primary" size="large" prepend-icon="mdi-calendar-check" @click="drawer = false">
          Book a consultation
        </v-btn>
      </div>
    </template>
  </v-navigation-drawer>
</template>

<style scoped>
.brand { font-size: 1.35rem; font-weight: 600; white-space: nowrap; }
.nav-link { border-radius: 0; opacity: 0.85; }
.nav-link.v-btn--active { opacity: 1; box-shadow: inset 0 -3px 0 #fff; }
@media (max-width: 400px) { .brand { font-size: 1.1rem; } }
</style>