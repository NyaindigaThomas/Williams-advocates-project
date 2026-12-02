import { createRouter, createWebHistory } from 'vue-router'
import { auth } from '../stores/auth.'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 88, behavior: 'smooth' }
    return { top: 0 }
  },
  routes: [
    { path: '/', name: 'landing', component: () => import('../components/landingPage.vue'), meta: { ownFooter: true } },
    { path: '/home', name: 'home', component: () => import('../components/Homepage.vue') },
    { path: '/practice-areas', name: 'practice-areas', component: () => import('../components/Practiceareaview.vue'), meta: { ownFooter: true } },
    { path: '/practice-areas/:slug', name: 'practice-area', component: () => import('../components/PracticeAreaDetailView.vue'), meta: { ownFooter: true } },
    { path: '/signup', name: 'signup', component: () => import('../components/Signup.vue') },
    { path: '/signin', name: 'signin', component: () => import('../components/Signin.vue') },
    { path: '/account', name: 'account', component: () => import('../components/AccountView.vue'), meta: { requiresAuth: true } },
    { path: '/admin/consultations', name: 'admin-consultations', component: () => import('../components/AdminConsultationsView.vue'), meta: { requiresAdmin: true } },
    { path: '/consultation', name: 'consultation', component: () => import('../components/consultation.vue') },
    { path: '/resources', name: 'resources', component: () => import('../components/ResourcesView.vue') },
    { path: '/resources/:slug', name: 'article', component: () => import('../components/ArticleDetailView.vue') },
    
  ]
})

// Pages that need an account send visitors to the sign-in page first
router.beforeEach(async (to) => {
  if (!to.meta.requiresAuth && !to.meta.requiresAdmin) return
  await auth.load()
  if (!auth.user) return { path: '/signin', query: { redirect: to.fullPath } }
  if (to.meta.requiresAdmin && !auth.isAdmin) return '/account'
})

export default router