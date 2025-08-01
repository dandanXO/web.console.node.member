<script setup lang="ts">
import { watch, ref, onMounted } from 'vue'
import dayjs from 'dayjs'
import { useRoute } from 'vue-router'

import { useGameStore, useSpanStore } from '@/stores'
import { useGameResults } from '@/composables/useGameResults'
import MobileGameResultBall from './MobileGameResultBall.vue'

const gameStore = useGameStore()
const spanStore = useSpanStore()

const route = useRoute()

const gameFilterIdRef = ref(
  (!gameStore.currentGameId || gameStore.currentGameId == 'ALL'
    ? 'LOTTOSIX'
    : gameStore.currentGameId) || 'LOTTOSIX',
)

const { formattedGameResults, getMobileEvenSmallClass, getGameResultColumnHeaders } =
  useGameResults(gameFilterIdRef)

watch(
  () => gameStore.currentGameId,
  (newVal) => {
    let _newVal = newVal || 'LOTTOSIX'
    if (route.name === 'lobby-game-results' && newVal === 'ALL') {
      _newVal = 'LOTTOSIX'
    }

    spanStore.getGameResultsFromWs({
      gameId: _newVal || 'LOTTOSIX',
    })
  },
  {
    immediate: true,
  },
)

onMounted(() => {
  spanStore.bindEvents()
})
</script>

<template>
  <div class="w-full flex-1 overflow-y-auto pt-[14px]">
    <div class="flex w-full flex-col items-center justify-center">
      <div class="pb-[5px] font-poppins text-[17px] font-[600] text-[#ffec87]">
        {{ $t('gameNav.gameResults') }}
      </div>
      <div class="max-h-[calc(100vh-112px)] w-full overflow-x-auto">
        <table class="table table-xs relative w-[calc(100vw+432px)]">
          <thead class="relative z-[2]">
            <tr
              class="sticky top-0 z-[2] h-[30px] border-b-[3px] border-b-[#FFEC87] bg-[#646464] font-noto-sans-tc text-[12px] font-[500] text-white"
            >
              <th
                class="sticky left-0 top-0 z-[2] w-[92px] min-w-[92px] bg-[#646464] py-[6px] pl-[8px] pr-[8px]"
              >
                <div class="relative flex items-center">
                  {{ $t('gameResults.spans') }}
                  <img
                    class="ml-auto h-[14px] w-[14px]"
                    src="@/assets/images/mobile/arrow-right-active-icon.svg"
                  />
                  <div class="absolute right-[-8px] top-[-6px] h-[30px] w-[2px] bg-[#909090]"></div>
                </div>
              </th>
              <th class="sticky top-0 z-[1] w-[69px] min-w-[69px] text-center">
                {{ $t('gameResults.openTime') }}
              </th>
              <th
                class="sticky top-0 z-[1] min-w-[221px] text-center"
                style="width: calc(100vw - 161px); min-width: calc(100vw - 161px)"
              >
                {{ $t('gameResults.openResult') }}
              </th>
              <th
                v-for="title in getGameResultColumnHeaders"
                :key="title"
                class="sticky top-0 z-[1] w-[63px] min-w-[63px] bg-[#646464] px-0 text-center text-[13px] font-[500]"
              >
                {{ $t(title) }}
              </th>
            </tr>
          </thead>
          <tbody
            class="relative z-[1]"
            v-if="formattedGameResults && formattedGameResults.length > 0"
          >
            <tr v-for="spanInfo in formattedGameResults" :key="spanInfo.id">
              <td
                class="sticky left-0 z-[1] w-[92px] min-w-[92px] border-r-2 border-r-[#494949] bg-bw-800 px-[5px]"
              >
                <div class="flex flex-col items-center">
                  <span class="text-[12px] font-[500]">{{
                    $t(`games.${gameStore.currentGameId}`)
                  }}</span>
                  <div class="font-roboto text-[11px] font-[700] text-[#FDFFAB]">
                    {{ spanInfo.code }}
                    <span class="text-[11px] font-[500] text-white">{{
                      $t('gameResults.span')
                    }}</span>
                  </div>
                </div>
                <div class="absolute right-[0px] top-[0] h-[58px] w-[2px] bg-[#909090]"></div>
              </td>
              <td class="border-r-2 border-r-[#494949] px-[5px]">
                <div
                  v-if="spanInfo.claimed_at_1"
                  class="flex flex-col items-center justify-center font-roboto text-[11px] text-bw-300"
                >
                  <span>{{ dayjs(spanInfo?.claimed_at_1).format('YYYY-MM-DD') }}</span>
                  <span>{{ dayjs(spanInfo?.claimed_at_1).format('HH:mm:ss') }}</span>
                </div>
              </td>
              <td class="px-0">
                <div class="flex items-center justify-center">
                  <div
                    v-for="(ball, index) in spanInfo?.result?.general"
                    :key="index"
                    class="px-[5px]"
                  >
                    <MobileGameResultBall
                      :ball="ball"
                      :show-bottom-margin="
                        spanInfo.result?.general.filter((item) => item?.length > 0).length !== 0
                      "
                    />
                  </div>
                  <div class="mx-[5px] h-[35px] w-[1px] bg-[#E8E8E8] opacity-30"></div>
                  <div
                    v-for="(ball, index) in spanInfo.result?.special"
                    :key="index"
                    class="px-[5px]"
                  >
                    <MobileGameResultBall :ball="ball" />
                  </div>
                </div>
              </td>
              <td>
                <div
                  :class="[
                    'text-center text-[12px] font-[500]',
                    getMobileEvenSmallClass(spanInfo.result?.TEMA_OE?.[0] as string),
                  ]"
                >
                  {{
                    spanInfo.result?.TEMA_OE?.[0]
                      ? $t(`gameResults.${spanInfo.result?.TEMA_OE?.[0]}`)
                      : ''
                  }}
                </div>
              </td>
              <td>
                <div
                  :class="[
                    'text-center text-[12px] font-[500]',
                    getMobileEvenSmallClass(spanInfo.result?.TEMA_LS?.[0] as string),
                  ]"
                >
                  {{
                    spanInfo.result?.TEMA_LS?.[0]
                      ? $t(`gameResults.${spanInfo.result?.TEMA_LS?.[0]}`)
                      : ''
                  }}
                </div>
              </td>
              <td v-for="(item, index) in spanInfo.result?.ZHENGMA_OE" :key="index">
                <div class="flex items-center justify-center text-[12px] font-[500]">
                  <div :class="getMobileEvenSmallClass(item)">
                    {{ item ? $t(`gameResults.${item}`) : '' }}
                  </div>
                  <div v-if="spanInfo.result?.ZHENGMA_OE?.[0]" class="text-bw-300">
                    &nbsp;/&nbsp;
                  </div>
                  <div
                    :class="getMobileEvenSmallClass(spanInfo.result?.ZHENGMA_LS?.[index] as string)"
                  >
                    {{
                      spanInfo.result?.ZHENGMA_LS?.[0]
                        ? $t(`gameResults.${spanInfo.result?.ZHENGMA_LS?.[index]}`)
                        : ''
                    }}
                  </div>
                </div>
              </td>
              <td v-for="(taihaoNumber, index) in spanInfo.result?.TAIHAO" :key="index">
                <div class="flex justify-center text-[12px] font-[400] text-white">
                  {{ taihaoNumber }}
                </div>
              </td>
              <td>
                <div class="flex justify-center text-[12px] font-[400] text-white">
                  {{ spanInfo.result?.TEWEI3 }}
                </div>
              </td>
              <td>
                <div class="flex justify-center text-[12px] font-[400] text-white">
                  {{ spanInfo.result?.TOTAL }}
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.table tbody tr {
  color: #fff;
  border-bottom: 1px solid #494949;
  @apply bg-bw-800;
  td {
    padding-top: 12px;
    border-right: 1px solid #494949;
  }
}
</style>
