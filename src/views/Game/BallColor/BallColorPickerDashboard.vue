<script setup lang="ts">
import { ref, computed, onBeforeUnmount, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { useToast } from 'vue-toastification'

import { useGameStore, useSocketStore } from '@/stores'
import {
  BallColorType,
  BallColorPickType,
  type SocketResponseData,
  type Order,
  ErrorCode,
} from '@/types'
import { useIsComponentActive } from '@/composables'
import NumberPickerTabs from '@/components/NumberPickerTabs'
import BetActions from '@/components/BetActions'
import { isErrorCodeWithinSeries } from '@/utils/error'
import QiuseBetConfirmModal from './QiuseBetConfirmModal.vue'
import QiuseBetErrorModal from './QiuseBetErrorModal.vue'
import BallColorGroupBox from './BallColorGroupBox.vue'

const toast = useToast()
const { t } = useI18n()
const { isComponentActive } = useIsComponentActive()
const gameStore = useGameStore()
const socketStore = useSocketStore()

const betConfirmModal = ref<InstanceType<typeof QiuseBetConfirmModal> | null>(null)
const betErrorModal = ref<InstanceType<typeof QiuseBetErrorModal> | null>(null)
const tabIndex = ref(0)

const tabs: {
  id: number
  title: string
  value: number
  pickType: BallColorPickType
}[] = [
  { id: 1, title: t('ballColor.tema'), value: 0, pickType: BallColorPickType.special },
  ...Array.from({ length: 6 }, (_, i) => ({
    id: i + 2,
    title: t('ballColor.nthBall', { number: i + 1 }),
    value: i + 1,
    pickType: BallColorPickType.general,
  })),
]

const { currentGameId, currentPlayId } = storeToRefs(gameStore)
const { clearBallColorBets } = gameStore

const handleClearBallColorBets = () => {
  clearBallColorBets()
}

const handleTestConfirmBet = () => {
  gameStore.postCurrentQiuseBetsToWs({ isTest: true, ballIndex: currentBallTab.value.value })

  console.log('handleTestConfirmBet')
}

const currentBallTab = computed(() => tabs[tabIndex.value])

const handleConfirmBet = () => {
  gameStore.postCurrentQiuseBetsToWs({
    ballIndex: currentBallTab.value.value,
  })

  console.log('handleConfirmBet')
}

const bindEvents = () => {
  socketStore.on('RSP.POST.bet', (data: SocketResponseData<{ test: boolean; orders: Order[] }>) => {
    if (!isComponentActive.value) return
    console.log('RSP.POST.bet', data)

    if (data.msg.test) {
      if (data.err === ErrorCode.success) {
        betConfirmModal.value?.showModal()
      } else if (isErrorCodeWithinSeries(data.err, ErrorCode.bet)) {
        betErrorModal.value?.showModal()
      } else {
        toast.error(t('shuangmianDashboard.betFailed'))
      }
    } else {
      if (data.err === ErrorCode.success) {
        toast.success(t('shuangmianDashboard.betSuccess'))
        betConfirmModal.value?.close()
      } else {
        toast.error(t('shuangmianDashboard.betFailed'))
      }
    }
  })
}

onBeforeUnmount(() => {
  clearBallColorBets()
})

onMounted(() => {
  bindEvents()
})
</script>
<template>
  <div class="font-noto-sans-tc text-txt-base">
    <div class="flex items-center justify-start rounded-t-[20px] bg-bw-800 px-4 py-[8px]">
      <span class="text-[14px] font-[700] leading-[23px] text-white">
        {{ $t(`games.${currentGameId}`) }}
      </span>
      <span class="mx-1 text-[14px] font-[700] text-white">-</span>
      <span class="text-[14px] font-[700] text-main-700">{{ $t(`play.${currentPlayId}`) }} </span>
    </div>
    <div class="flex">
      <div class="flex flex-col">
        <NumberPickerTabs v-model="tabIndex" :tabList="tabs" />

        <div class="flex flex-col rounded-b-[20px] bg-white">
          <div class="flex gap-4 px-[20px] py-[22px]">
            <BallColorGroupBox
              :ballColor="BallColorType.blue"
              :ballIndex="currentBallTab.value"
              :pickType="currentBallTab.pickType"
            />
            <BallColorGroupBox
              :ballColor="BallColorType.red"
              :ballIndex="currentBallTab.value"
              :pickType="currentBallTab.pickType"
            />
            <BallColorGroupBox
              :ballColor="BallColorType.green"
              :ballIndex="currentBallTab.value"
              :pickType="currentBallTab.pickType"
            />
          </div>
          <div
            class="flex h-[40px] items-center justify-end rounded-b-[20px] bg-bw-100 px-[15px] py-[8px]"
          >
            <BetActions @clearAll="handleClearBallColorBets" @placeBet="handleTestConfirmBet" />
          </div>
        </div>
      </div>
    </div>
    <QiuseBetConfirmModal
      ref="betConfirmModal"
      :on-confirm="handleConfirmBet"
      :on-cancel="() => betConfirmModal?.close()"
    />
    <BetErrorModal ref="betErrorModal" />
  </div>
</template>

<style lang="scss" scoped>
.tab {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
  border-bottom: 2px solid theme('colors.bw-100') !important;
}

.tab-active {
  border-bottom: 4px solid theme('colors.main-700') !important;
}
</style>
