import { reactive } from 'vue'
import { api } from '../api'

const KEY = 'wla_token'

// Shared sign-in state: import { auth } from '../stores/auth'
export const auth = reactive({
  token: localStorage.getItem(KEY) || '',
  user: null,
  get isAdmin() { return !!this.user?.is_admin },

  setSession({ token, user }) {
    this.token = token
    this.user = user
    localStorage.setItem(KEY, token)
  },
  clear() {
    this.token = ''
    this.user = null
    localStorage.removeItem(KEY)
  },
  // Restore the session after a page reload
  async load() {
    if (!this.token || this.user) return
    try { this.user = await api('/me', { token: this.token }) } catch { this.clear() }
  },
  async signIn(email, password) {
    this.setSession(await api('/login', { method: 'POST', body: { email, password } }))
  },
  async signOut() {
    try { await api('/logout', { method: 'POST', token: this.token }) } catch { /* token already invalid */ }
    this.clear()
  }
})