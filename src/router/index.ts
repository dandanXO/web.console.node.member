import { createRouter, createWebHistory } from 'vue-router'

import LobbyView from '@/views/LobbyView.vue'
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
      name: 'lobby',
      component: LobbyView,
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      meta: {
        requiresAuth: false,
        hideNavbar: true,
        hideFooter: true,
      },
    },
    {
      path: '/game-1',
      name: 'game-1',
      component: () => import('../views/Game1View.vue'),
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/game-2',
      name: 'game-2',
      component: () => import('../views/Game2View.vue'),
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/game-3',
      name: 'game-3',
      component: () => import('../views/Game3View.vue'),
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('../views/UserProfileView.vue'),
      meta: {
        requiresAuth: true,
      },
    },
  ],
})

// Navigation guard
router.beforeEach((to) => {
  const authStore = useAuthStore()

  // FIXME: Bypass login check for lobby dev before login API is ready
  // if (to.meta.requiresAuth && !authStore.isLogin) {
  //   authStore.returnUrl = to.fullPath
  //   return '/login'
  // }

  return
})

export default router
