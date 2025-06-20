import { createRouter, createWebHistory } from 'vue-router'

import LobbyView from '@/views/Lobby/LobbyView.vue'
import MobileLobbyView from '@/views/MobileLobby/MobileLobbyView.vue'
import LoginView from '@/views/Login/LoginView.vue'
import ApiLoginView from '@/views/ApiLogin/ApiLoginView.vue'
import MobileLoginView from '@/views/MobileLogin/MobileLoginView.vue'
import { createTimeoutPromise } from '@/utils/time'
import { useAuthStore, useSocketStore } from '@/stores'
import { MAX_RECONNECT_ATTEMPTS, RECONNECT_INTERVAL } from '@/utils/constants'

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
      components: {
        pc: LobbyView,
        mobile: MobileLobbyView,
      },
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/start',
      name: 'start',
      components: {
        pc: ApiLoginView,
        mobile: ApiLoginView,
      },
      meta: {
        requiresAuth: false,
        hideNavbar: true,
        hideFooter: true,
      },
    },
    {
      path: '/login',
      name: 'login',
      components: {
        pc: LoginView,
        mobile: MobileLoginView,
      },
      meta: {
        requiresAuth: false,
        hideNavbar: true,
        hideFooter: true,
      },
    },
    {
      path: '/lobby/rules',
      name: 'lobby-rules',
      components: {
        pc: () => import('../views/Rules/RulesView.vue'),
        mobile: () => import('../views/Rules/RulesView.vue'),
      },
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/lobby/orders',
      name: 'lobby-orders',
      components: {
        pc: () => import('../views/GameOrders/GameOrdersView.vue'),
        mobile: () => import('../views/MobileGameOrders/MobileGameOrdersView.vue'),
      },
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/lobby/game-results',
      name: 'lobby-game-results',
      components: {
        pc: () => import('../views/GameResults/GameResultsView.vue'),
        mobile: () => import('../views/MobileGameResults/MobileGameResultsView.vue'),
      },
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/lobby/personal-info',
      name: 'lobby-personal-info',
      components: {
        pc: () => import('../views/PersonalInfo/PersonalInfoView.vue'),
        mobile: () => import('../views/MobilePersonalInfo/MobilePersonalInfoView.vue'),
      },
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/game/:gameId/:playId',
      name: 'game',
      components: {
        pc: () => import('../views/Game/GameView.vue'),
        mobile: () => import('../views/MobileGame/MobileGameView.vue'),
      },
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/game/:gameId',
      name: 'game-without-play',
      redirect: (to) => ({
        name: 'game',
        params: {
          gameId: to.params.gameId,
          playId: 'QUANCHE', // Default playId from app.store.ts
        },
      }),
      meta: {
        requiresAuth: true,
      },
    },

    {
      path: '/game/orders/:gameId',
      name: 'game-orders',
      components: {
        pc: () => import('../views/GameOrders/GameOrdersView.vue'),
        mobile: () => import('../views/MobileGameOrders/MobileGameOrdersView.vue'),
      },
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/game/results/:gameId',
      name: 'game-results',
      components: {
        pc: () => import('../views/GameResults/GameResultsView.vue'),
        mobile: () => import('../views/MobileGameResults/MobileGameResultsView.vue'),
      },
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/game/rules/:gameId',
      name: 'game-rules',
      components: {
        pc: () => import('../views/Rules/RulesView.vue'),
        mobile: () => import('../views/MobileGameRules/MobileGameRules.vue'),
      },
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/personal-info/:gameId',
      name: 'personal-info',
      components: {
        pc: () => import('../views/PersonalInfo/PersonalInfoView.vue'),
        mobile: () => import('../views/MobilePersonalInfo/MobilePersonalInfoView.vue'),
      },
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      redirect: {
        name: 'login',
      },
    },
  ],
})

// Navigation guard
router.beforeEach(async (to, from) => {
  const authStore = useAuthStore()
  const socketStore = useSocketStore()

  if (to.meta.requiresAuth && !authStore.isLogin) {
    authStore.returnUrl = to.fullPath
    return '/login'
  } else if (to.meta.requiresAuth && authStore.isLogin && !socketStore.isConnected) {
    /**
     * 若導向之頁面 requiresAuth 且當前 WebSocket 處於斷線狀態，等候 WebSocket CONNECTED
     * 再進行跳轉，以確保每個頁面在 mounted 時都是 WebSocket 已連線狀態。
     *
     * 若等候逾時，則登出，並導向登入頁面。
     */
    try {
      await Promise.race([
        socketStore.waitForWsConnection(),
        createTimeoutPromise(
          MAX_RECONNECT_ATTEMPTS * RECONNECT_INTERVAL,
          'WebSocket connection timeout',
        ),
      ])
    } catch (error) {
      // authStore.logout() // FIXME: Temp debug purpose, remove later. (SL-672)
      console.log('Logout due to connection timeout.') // FIXME: Temp debug purpose, remove later. (SL-672)
    }
  }

  /**
   * API 模式登入流程
   */
  if (to.name === 'start') {
    const token = to.query.token
    if (token) {
      await authStore.apiModeLogin(token as string)
    } else {
      return '/login'
    }
  }
})

export default router
