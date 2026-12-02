<script setup>
import { ref, computed, onMounted } from 'vue'
import { api } from '../api'
import { auth } from '../stores/auth'

const rows = ref([])
const loading = ref(true)
const error = ref('')
const status = ref('all')
const q = ref('')
const selected = ref(null) // request open in the dialog
const statuses = ['new', 'confirmed', 'closed']
const colors = { new: 'primary', confirmed: 'success', closed: 'grey' }

onMounted(async () => {
  try {
    rows.value = await api('/admin/consultations', { token: auth.token })
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
})

const count = s => rows.value.filter(r => r.status === s).length
const shown = computed(() => {
  const t = (q.value || '').trim().toLowerCase()
  return rows.value.filter(r =>
    (status.value === 'all' || r.status === status.value) && [r.name, r.email, r.phone, r.area].join(' ').toLowerCase().includes(t)
  )
})
const when = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

async function setStatus(row, s) {
  try {
    Object.assign(row, await api(`/admin/consultations/${row.id}`, { method: 'PATCH', token: auth.token, body: { status: s } }))
  } catch (e) {
    error.value = e.message
  }
}
</script>

<template>
  <section class="bg-tint section">
    <div class="wrap">
      <h1 class="display page-title">Consultation requests</h1>
      <v-alert v-if="error" type="error" variant="tonal" class="mt-4" closable @click:close="error = ''">{{ error }}</v-alert>

      <div class="d-flex flex-wrap align-center ga-4 mt-6">
        <v-chip-group v-model="status" mandatory selected-class="bg-primary">
          <v-chip value="all" variant="outlined" class="text-capitalize">All ({{ rows.length }})</v-chip>
          <v-chip v-for="s in statuses" :key="s" :value="s" variant="outlined" class="text-capitalize">{{ s }} ({{ count(s) }})</v-chip>
        </v-chip-group>
        <v-text-field v-model="q" placeholder="Search name, email, phone or area" prepend-inner-icon="mdi-magnify" variant="solo" flat hide-details clearable density="comfortable" style="max-width: 360px" />
      </div>

      <v-progress-linear v-if="loading" indeterminate color="primary" class="mt-6" />
      <v-card v-else-if="shown.length" flat class="mt-6 overflow-x-auto">
        <v-table hover>
          <thead><tr><th>Received</th><th>Name</th><th>Area</th><th>Preferred date</th><th>Status</th><th /></tr></thead>
          <tbody>
            <tr v-for="r in shown" :key="r.id">
              <td>{{ when(r.created_at) }}</td>
              <td>{{ r.name }}</td>
              <td>{{ r.area }}</td>
              <td>{{ when(r.preferred_date) }} ({{ r.mode }})</td>
              <td><v-chip :color="colors[r.status]" size="small" variant="flat" class="text-capitalize">{{ r.status }}</v-chip></td>
              <td><v-btn icon="mdi-eye-outline" variant="text" size="small" aria-label="View request" @click="selected = r" /></td>
            </tr>
          </tbody>
        </v-table>
      </v-card>
      <p v-else class="mt-8 text-medium-emphasis">No requests match.</p>
    </div>

    <v-dialog :model-value="!!selected" max-width="560" @update:model-value="selected = null">
      <v-card v-if="selected" class="pa-6">
        <h2 class="display text-h5">{{ selected.name }}</h2>
        <p class="text-medium-emphasis">Received {{ when(selected.created_at) }}</p>
        <v-list density="compact" class="mt-2">
          <v-list-item prepend-icon="mdi-email-outline"><a :href="`mailto:${selected.email}`">{{ selected.email }}</a></v-list-item>
          <v-list-item prepend-icon="mdi-phone-outline"><a :href="`tel:${selected.phone}`">{{ selected.phone }}</a></v-list-item>
          <v-list-item prepend-icon="mdi-gavel" :title="selected.area" />
          <v-list-item prepend-icon="mdi-calendar-outline" :title="`${when(selected.preferred_date)} (${selected.mode})`" />
        </v-list>
        <p class="mt-4 font-weight-medium">Message</p>
        <p class="msg">{{ selected.message }}</p>
        <v-btn-toggle :model-value="selected.status" mandatory color="primary" variant="outlined" divided class="mt-6" @update:model-value="s => s && setStatus(selected, s)">
          <v-btn v-for="s in statuses" :key="s" :value="s" class="text-capitalize">{{ s }}</v-btn>
        </v-btn-toggle>
        <div class="text-right mt-4"><v-btn variant="text" @click="selected = null">Close</v-btn></div>
      </v-card>
    </v-dialog>
  </section>
</template>

<style scoped>
.msg { white-space: pre-wrap; }
</style>