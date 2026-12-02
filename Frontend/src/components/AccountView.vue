<script setup>
import { useRouter } from 'vue-router'
import { auth } from '../stores/auth'

const router = useRouter()
async function signOut() {
  await auth.signOut()
  router.push('/home')
}
</script>

<template>
  <section class="bg-tint section">
    <div class="wrap">
      <v-card v-if="auth.user" flat class="elevation-4 mx-auto pa-8" max-width="640">
        <h1 class="display text-h4">Welcome, {{ auth.user.name.split(' ')[0] }}</h1>
        <v-list class="mt-4">
          <v-list-item prepend-icon="mdi-account-outline" :title="auth.user.name" subtitle="Name" />
          <v-list-item prepend-icon="mdi-email-outline" :title="auth.user.email" subtitle="Email" />
          <v-list-item prepend-icon="mdi-phone-outline" :title="auth.user.phone || 'Not provided'" subtitle="Phone" />
          <v-list-item v-if="auth.user.company" prepend-icon="mdi-domain" :title="auth.user.company" subtitle="Company" />
        </v-list>
        <div class="d-flex flex-wrap ga-3 mt-6">
          <v-btn to="/consultation" color="primary" variant="flat" size="large" prepend-icon="mdi-calendar-check">Book a consultation</v-btn>
          <v-btn v-if="auth.isAdmin" to="/admin/consultations" color="primary" variant="outlined" size="large" prepend-icon="mdi-view-list-outline">Admin: requests</v-btn>
          <v-btn variant="text" size="large" prepend-icon="mdi-logout" @click="signOut">Sign out</v-btn>
        </div>
      </v-card>
    </div>
  </section>
</template>