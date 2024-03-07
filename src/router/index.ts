import { createRouter, createWebHistory } from 'vue-router'

import LandingView from '@/views/LandingView.vue'
import LoginView from '@/views/LoginView.vue'
import { useAuthStore } from '@/stores'

/**
 * Use route level code-splitting when a route is not necessary visited.
 *
 * (This generates a separate chunk as 'Profile.[hash].js' for the route
 * which is lazy-loaded when the route is visited.)
 */
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'landing',
      component: LandingView,
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/game-1',
      name: 'game-1',
      component: () => import('../views/Game1View.vue'),
    },
    {
      path: '/game-2',
      name: 'game-2',
      component: () => import('../views/Game2View.vue'),
    },
    {
      path: '/game-3',
      name: 'game-3',
      component: () => import('../views/Game3View.vue'),
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('../views/UserProfileView.vue'),
    },
    // TODO: login route
  ],
})

// Navigation guard
router.beforeEach((to) => {
  const publicPages = ['/login']
  const authRequired = !publicPages.includes(to.path)
  const authStore = useAuthStore()

  if (authRequired && !authStore.user) {
    authStore.returnUrl = to.fullPath
    return '/login'
  }

  return
})

export default router
