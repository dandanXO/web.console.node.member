import { createRouter, createWebHistory } from 'vue-router'
import LandingView from '@/views/LandingView.vue'

/**
 * Use route level code-splitting when a route is not necessary visited.
 *
 * (This generates a separate chunk as 'User-Profile.[hash].js' for the route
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
      name: 'user-profile',
      component: () => import('../views/UserProfileView.vue'),
    },
    // TODO: login route
  ],
})

export default router
