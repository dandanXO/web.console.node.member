import { createRouter, createWebHistory } from 'vue-router'
import LandingView from '@/views/LandingView.vue'
import UserProfileView from '@/views/UserProfileView.vue'
import Game1View from '@/views/Game1View.vue'
import Game2View from '@/views/Game2View.vue'
import Game3View from '@/views/Game3View.vue'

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
      component: Game1View,
    },
    {
      path: '/game-2',
      name: 'game-2',
      component: Game2View,
    },
    {
      path: '/game-3',
      name: 'game-3',
      component: Game3View,
    },
    {
      path: '/profile',
      name: 'user-profile',
      component: UserProfileView,
    },
    // TODO: login route

    // TODO: remove this route
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
  ],
})

export default router
