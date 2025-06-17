<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

import BoundedContentCard from '@/components/BoundedContentCard'
import TablePagination from '@/components/TablePagination'
import { useGameStore, useSpanStore } from '@/stores'
import type { GameTypeId } from '@/types'
import GameResultList from './GameResultList.vue'

const { t } = useI18n()
const route = useRoute()
const gameStore = useGameStore()
const spanStore = useSpanStore()
const currentPage = ref(1)
const pageSize = ref(20)
const total = ref(0)
const orderFilterType = ref('newest')
const gameFilterId = ref<GameTypeId>((route.params.gameId as GameTypeId) ?? 'LOTTOSIX')
const spanCode = ref('')

const orderFilterList = [
  {
    label: t('gameResults.newest'),
    value: 'newest',
  },
  {
    label: t('gameResults.oldest'),
    value: 'oldest',
  },
]

const handleClickFilter = () => {
  currentPage.value = 1
  spanStore.getGameResultsFromWs({
    page: currentPage.value,
    size: pageSize.value,
    gameId: gameFilterId.value || gameStore.currentGameId,
    spanCode: spanCode.value,
  })
}

const updateOrderFilter = (value: string) => {
  orderFilterType.value = value
  currentPage.value = 1
  const elm = document.activeElement as HTMLElement
  elm?.blur()
}

const updateGameFilter = (gameId: string) => {
  gameFilterId.value = gameId as GameTypeId
  currentPage.value = 1
  const elm = document.activeElement as HTMLElement
  elm?.blur()
}

const handleChangePageSize = (size: number) => {
  pageSize.value = size
  currentPage.value = 1 // 換頁後回到第一頁
  const elm = document.activeElement as HTMLElement
  elm?.blur()
}

const handlePageChange = (page: number) => {
  currentPage.value = page
}

watch(currentPage, (newVal: number) => {
  handlePageChange(newVal)
})

const pageSizeOptions = [20, 30, 50]

watch(
  [pageSize, currentPage, gameFilterId],
  ([newPageSize, newCurrentPage, newGameFilterId]) => {
    spanStore.getGameResultsFromWs({
      page: newCurrentPage,
      size: newPageSize,
      gameId: newGameFilterId || gameStore.currentGameId,
      spanCode: spanCode.value,
    })
  },
  {
    immediate: true,
  },
)

watch(
  () => spanStore.gameResultPageInfo,
  (newVal) => {
    if (newVal) {
      total.value = newVal.total
    }
  },
  { immediate: true, deep: true },
)

onMounted(() => {
  gameStore.getGamesFromWs()
  spanStore.bindEvents()
})
</script>

<template>
  <div class="max-h-full w-full flex-1 overflow-auto p-[20px]">
    <BoundedContentCard class="mx-auto max-w-[1360px]">
      <template #header>
        <div class="font-[Montserrat] text-[14px] text-white">
          {{ t('gameResults.results') }} -
          <span class="font-700 text-[14px] text-main-700">{{ $t(`games.${gameFilterId}`) }}</span>
        </div>

        <div class="flex items-center gap-[8px]">
          <div class="font-noto-sans-tc text-[13px] font-[500] text-white">
            {{ $t('gameOrders.game') }}
          </div>
          <div class="dropdown dropdown-end h-[30px]">
            <label
              tabindex="0"
              role="button"
              class="btn h-full min-h-0 min-w-[80px] rounded-[3px] border-none bg-bw-100 pl-[10px] pr-[5px] text-txt-base hover:bg-bw-100"
            >
              <span class="font-normal">
                {{ $t(`games.${gameFilterId}`) }}
              </span>
              <div class="arrow-down-icon h-[13px] w-[13px]"></div>
            </label>
            <ul
              tabindex="0"
              class="menu dropdown-content z-10 w-full min-w-[80px] rounded-[3px] bg-base-100 px-0 shadow"
            >
              <li v-for="game in gameStore.availableGames" :key="game.id">
                <a @click="updateGameFilter(game.id)"> {{ game.name }} </a>
              </li>
            </ul>
          </div>
          <div class="h-[17px] w-[2px] bg-[#C0C0C0]"></div>
          <div class="font-[Montserrat] text-[14px] text-white">
            {{ t('gameResults.orderBy') }}
          </div>
          <div class="dropdown dropdown-end h-[30px]">
            <label
              tabindex="0"
              role="button"
              class="btn h-full min-h-0 rounded-[3px] border-none bg-bw-100 pl-[10px] pr-[5px] text-txt-base hover:bg-bw-100"
            >
              <span class="text-left font-normal">
                {{ orderFilterList.find((option) => option.value === orderFilterType)?.label }}
              </span>
              <div class="arrow-down-icon ml-[5px] h-[13px] w-[13px]"></div>
            </label>
            <ul
              tabindex="0"
              class="menu dropdown-content z-10 w-full rounded-[3px] bg-base-100 px-0 shadow"
            >
              <li v-for="option in orderFilterList" :key="option.value">
                <a @click="updateOrderFilter(option.value)">
                  {{ option.label }}
                </a>
              </li>
            </ul>
          </div>
          <div class="h-[17px] w-[2px] bg-[#C0C0C0]"></div>
          <div class="dropdown dropdown-end h-[30px]">
            <label
              tabindex="0"
              role="button"
              class="btn h-full min-h-0 rounded-[3px] border-none bg-bw-100 pl-[10px] pr-[5px] text-txt-base hover:bg-bw-100"
            >
              <span class="text-left font-normal">
                {{ pageSize }}{{ t('gameOrders.pageSize') }}
              </span>
              <div class="arrow-down-icon ml-[5px] h-[13px] w-[13px]"></div>
            </label>
            <ul
              tabindex="0"
              class="menu dropdown-content z-10 w-full rounded-[3px] bg-base-100 px-0 shadow"
            >
              <li v-for="option in pageSizeOptions" :key="option">
                <a @click="handleChangePageSize(option)">
                  {{ option }}{{ t('gameOrders.pageSize') }}
                </a>
              </li>
            </ul>
          </div>

          <label
            class="input input-sm flex h-[30px] w-[163px] items-center rounded-[3px] bg-bw-100 px-[10px] py-[2px] text-[13px]"
          >
            <input
              v-model="spanCode"
              :placeholder="t('gameResults.inputSpan')"
              class="flex-1 bg-transparent font-noto-sans-tc font-[400] focus:border-none focus:outline-none focus:placeholder:text-transparent"
            />
            <div
              @click="handleClickFilter"
              class="query-icon ml-[-10px] h-[16px] w-[16px] shrink-0 cursor-pointer"
            ></div>
          </label>
        </div>
      </template>

      <div class="bg-white">
        <GameResultList :game-filter-id="gameFilterId" />
      </div>

      <template #footer>
        <TablePagination
          v-model:currentPage="currentPage"
          dark
          :pageSize="pageSize"
          :totalCount="total"
        />
      </template>
    </BoundedContentCard>
  </div>
</template>

<style lang="scss" scoped>
.arrow-down-icon {
  mask: url('@/assets/images/arrow-down-icon.svg');
  mask-size: cover;
  mask-position: center;
  background-color: #848484;
}

.query-icon {
  mask: url('@/assets/images/query-icon.svg');
  mask-size: cover;
  mask-position: center;
  background-color: #848484;
}
</style>
