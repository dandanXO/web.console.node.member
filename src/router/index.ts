import { createRouter, createWebHistory } from 'vue-router'

import LobbyView from '@/views/Lobby/LobbyView.vue'
import LoginView from '@/views/Login/LoginView.vue'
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
      path: '/game/:gameId/:spanId?',
      name: 'game',
      component: () => import('../views/Game/GameView.vue'),
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/game/receipts/:gameId/:spanId',
      name: 'game-receipts',
      component: () => import('../views/GameReceipts/GameReceiptsView.vue'),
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

  // TODO: 必須判斷當前時間是否在開盤時間內，若是 Date.now() 在 opened_at & closed_at 之間，則允許進入，否則導向 lobby
  // if (to.name === 'game') {
  //   const { gameInfoList } = useGameStore()
  //   const gameInfo = gameInfoList.find(({ id }) => id === to.params.gameId)
  // if (gameInfo?.span?.status !== SpanStatus.opened) {
  //   return '/'
  // }
  // }
})

export default router
