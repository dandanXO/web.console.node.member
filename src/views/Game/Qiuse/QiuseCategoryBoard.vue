<script setup lang="ts">
import { ref, onBeforeUnmount, onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import { useI18n } from 'vue-i18n'

import { qiuseSets } from '@/utils/constants'
import { padLeadingZero } from '@/utils/numbers'
import {
  type ColorCategory,
  ErrorCode,
  type SocketResponseData,
  type Order,
  type QiusePickType,
} from '@/types'
import { useIsComponentActive } from '@/composables'
import BetActions from '@/components/BetActions'
import { useGameStore, useSocketStore } from '@/stores'
import { isErrorCodeWithinSeries } from '@/utils/error'
import QiuseTypeList from './QiuseTypeList.vue'
import QiuseBetConfirmModal from './QiuseBetConfirmModal.vue'
import QiuseBetErrorModal from './QiuseBetErrorModal.vue'

const props = defineProps<{
  currentBallTab: {
    id: number
    title: string
    value: number
    pickType: QiusePickType
  }
}>()

const gameStore = useGameStore()
const socketStore = useSocketStore()
const toast = useToast()
const { isComponentActive } = useIsComponentActive()
const { t } = useI18n()

const { clearQiuseBets } = gameStore
const betConfirmModal = ref<InstanceType<typeof QiuseBetConfirmModal> | null>(null)
const betErrorModal = ref<InstanceType<typeof QiuseBetErrorModal> | null>(null)

const colorCategories: Record<string, ColorCategory> = {
  blue: {
    all: Array.from(qiuseSets.blue),
    bigSmall: {
      big: Array.from(qiuseSets.blue).filter((ball) => ball >= 25),
      small: Array.from(qiuseSets.blue).filter((ball) => ball < 25),
    },
    oddEven: {
      odd: Array.from(qiuseSets.blue).filter((ball) => ball % 2 !== 0),
      even: Array.from(qiuseSets.blue).filter((ball) => ball % 2 === 0),
    },
    multiple: {
      bigOdd: Array.from(qiuseSets.blue).filter((ball) => ball >= 25 && ball % 2 !== 0),
      bigEven: Array.from(qiuseSets.blue).filter((ball) => ball >= 25 && ball % 2 === 0),
      smallOdd: Array.from(qiuseSets.blue).filter((ball) => ball < 25 && ball % 2 !== 0),
      smallEven: Array.from(qiuseSets.blue).filter((ball) => ball < 25 && ball % 2 === 0),
    },
  },
  red: {
    all: Array.from(qiuseSets.red),
    bigSmall: {
      big: Array.from(qiuseSets.red).filter((ball) => ball >= 25),
      small: Array.from(qiuseSets.red).filter((ball) => ball < 25),
    },
    oddEven: {
      odd: Array.from(qiuseSets.red).filter((ball) => ball % 2 !== 0),
      even: Array.from(qiuseSets.red).filter((ball) => ball % 2 === 0),
    },
    multiple: {
      bigOdd: Array.from(qiuseSets.red).filter((ball) => ball >= 25 && ball % 2 !== 0),
      bigEven: Array.from(qiuseSets.red).filter((ball) => ball >= 25 && ball % 2 === 0),
      smallOdd: Array.from(qiuseSets.red).filter((ball) => ball < 25 && ball % 2 !== 0),
      smallEven: Array.from(qiuseSets.red).filter((ball) => ball < 25 && ball % 2 === 0),
    },
  },

  green: {
    all: Array.from(qiuseSets.green),
    bigSmall: {
      big: Array.from(qiuseSets.green).filter((ball) => ball >= 25),
      small: Array.from(qiuseSets.green).filter((ball) => ball < 25),
    },
    oddEven: {
      odd: Array.from(qiuseSets.green).filter((ball) => ball % 2 !== 0),
      even: Array.from(qiuseSets.green).filter((ball) => ball % 2 === 0),
    },
    multiple: {
      bigOdd: Array.from(qiuseSets.green).filter((ball) => ball >= 25 && ball % 2 !== 0),
      bigEven: Array.from(qiuseSets.green).filter((ball) => ball >= 25 && ball % 2 === 0),
      smallOdd: Array.from(qiuseSets.green).filter((ball) => ball < 25 && ball % 2 !== 0),
      smallEven: Array.from(qiuseSets.green).filter((ball) => ball < 25 && ball % 2 === 0),
    },
  },
}

const handleClearQiuseBets = () => {
  clearQiuseBets()
}

const handleConfirmBet = () => {
  gameStore.postCurrentQiuseBetsToWs({ ballIndex: props.currentBallTab.value })
}

const handleTestConfirmBet = () => {
  gameStore.postCurrentQiuseBetsToWs({ isTest: true, ballIndex: props.currentBallTab.value })
}

const bindEvents = () => {
  socketStore.on('RSP.POST.bet', (data: SocketResponseData<{ test: boolean; orders: Order[] }>) => {
    if (!isComponentActive.value) return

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
  clearQiuseBets()
})

onMounted(() => {
  bindEvents()
})
</script>
<template>
  <div class="min-w-[250px] font-noto-sans-tc text-txt-base">
    <div class="flex items-center justify-start rounded-t-[20px] bg-bw-800 px-4 py-[8px]">
      <span class="text-[14px] font-[700] leading-[23px] text-white">
        {{ $t('qiuse.betTypeTitle') }}
      </span>
    </div>
    <div class="overflow-hidden rounded-b-[20px] bg-bw-100 shadow-md">
      <div class="base max-h-[607px] overflow-y-auto bg-white p-4">
        <div class="space-y-4">
          <div v-for="(color, colorKey) in colorCategories" :key="colorKey">
            <h2 class="mb-2 font-bold" :class="`text-wave-${colorKey}`">
              {{ $t(`qiuse.${colorKey}`) }}
            </h2>
            <div class="mb-8 grid grid-cols-8 gap-[10px]">
              <div
                v-for="ball in color.all"
                :key="ball"
                :class="`bg-wave-${colorKey}`"
                class="flex h-[24px] w-[24px] items-center justify-center rounded-full p-[3px] pb-[6px] text-sm font-bold text-white"
              >
                {{ padLeadingZero(ball, 2) }}
              </div>
            </div>
          </div>

          <QiuseTypeList :colorCategories="colorCategories" :betType="'bigSmall'" />
          <QiuseTypeList :colorCategories="colorCategories" :betType="'oddEven'" />
          <QiuseTypeList :colorCategories="colorCategories" :betType="'multiple'" />
        </div>
      </div>

      <!-- 按钮 -->
      <div class="flex items-center justify-center bg-bw-100 px-[10px] py-[8px]">
        <BetActions
          @clearAll="handleClearQiuseBets"
          @placeBet="handleTestConfirmBet"
          clearAllClass="w-[102px]"
          placeBetClass="w-[102px]"
        />
      </div>
    </div>
    <QiuseBetConfirmModal
      ref="betConfirmModal"
      :on-confirm="handleConfirmBet"
      :on-cancel="() => betConfirmModal?.close()"
    />
    <QiuseBetErrorModal ref="betErrorModal" />
  </div>
</template>
