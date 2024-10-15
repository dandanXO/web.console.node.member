import { createRouter, createWebHistory } from 'vue-router'

import LobbyView from '@/views/Lobby/LobbyView.vue'
import ApiLoginView from '@/views/ApiLogin/ApiLoginView.vue'
import LoginView from '@/views/Login/LoginView.vue'
import MobileLoginView from '@/views/MobileLogin/MobileLoginView.vue'

import { useAuthStore, useSocketStore, useGameStore } from '@/stores'
import { SpanStatus } from '@/types'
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
        mobile: LobbyView,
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
      path: '/game/:gameId/:spanId?',
      name: 'game',
      components: {
        pc: () => import('../views/Game/GameView.vue'),
        mobile: () => import('../views/Game/GameView.vue'),
      },
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/game/receipts/:gameId/:spanId',
      name: 'game-receipts',
      components: {
        pc: () => import('../views/GameReceipts/GameReceiptsView.vue'),
        mobile: () => import('../views/GameReceipts/GameReceiptsView.vue'),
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
    {
      path: '/game/results/:gameId/:spanId', // GameNav 需要 spanId
      name: 'game-results',
      components: {
        pc: () => import('../views/GameResults/GameResultsView.vue'),
        mobile: () => import('../views/GameResults/GameResultsView.vue'),
      },
      meta: {
        requiresAuth: true,
      },
    },
  ],
})

// Navigation guard
router.beforeEach(async (to) => {
  const authStore = useAuthStore()
  const socketStore = useSocketStore()
  const gameStore = useGameStore()

  if (to.meta.requiresAuth && !authStore.isLogin) {
    authStore.returnUrl = to.fullPath
    return '/login'
  } else if (to.meta.requiresAuth && authStore.isLogin && !socketStore.isConnected) {
    /**
     * 若導向之頁面 requiresAuth 且當前 WebSocket 處於斷線狀態，等候 WebSocket CONNECTED
     * 再進行跳轉，以確保每個頁面在 mounted 時都是 WebSocket 已連線狀態。
     */
    await socketStore.waitForWsConnection()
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

  if (to.name === 'game') {
    const gameInfo = gameStore.gameInfoList.find(({ id }) => id === to.params.gameId)
    if (!gameInfo) {
      return '/'
    }

    const isSpanClosed = gameInfo.span?.status !== SpanStatus.opened
    const isSpanExpired =
      !gameInfo.span?.closed_at || Date.now() > Date.parse(gameInfo.span.closed_at)

    if (isSpanClosed && isSpanExpired) {
      return '/'
    }
  }
})

export default router
