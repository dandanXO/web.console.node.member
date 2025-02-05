<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'

import { useGameStore } from '@/stores'
import { QiuseColors, QiusePickType } from '@/types'
import NumberPickerTabs from '@/components/NumberPickerTabs'
import BetActions from '@/components/BetActions'
import QiuseBetConfirmModal from './QiuseBetConfirmModal.vue'
import QiuseBetErrorModal from './QiuseBetErrorModal.vue'
import QiuseGroupBox from './QiuseGroupBox.vue'

const { t } = useI18n()

const gameStore = useGameStore()

const betConfirmModal = ref<InstanceType<typeof QiuseBetConfirmModal> | null>(null)
const betErrorModal = ref<InstanceType<typeof QiuseBetErrorModal> | null>(null)

const tabIndex = defineModel<number>('tabIndex', { required: true })

const tabs: {
  id: number
  title: string
  value: number
  pickType: QiusePickType
}[] = [
  { id: 1, title: t('qiuse.tema'), value: 0, pickType: QiusePickType.special },
  ...Array.from({ length: 6 }, (_, i) => ({
    id: i + 2,
    title: t('qiuse.nthBall', { number: i + 1 }),
    value: i + 1,
    pickType: QiusePickType.general,
  })),
]

const { currentGameId, currentPlayId } = storeToRefs(gameStore)
const { clearQiuseBets } = gameStore

const handleClearQiuseBets = () => {
  clearQiuseBets()
}

const handleTestConfirmBet = () => {
  gameStore.postCurrentQiuseBetsToWs({ isTest: true, ballIndex: currentBallTab.value.value })
}

const currentBallTab = computed(() => tabs[tabIndex.value])

const handleConfirmBet = () => {
  gameStore.postCurrentQiuseBetsToWs({
    ballIndex: currentBallTab.value.value,
  })
}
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
            <QiuseGroupBox
              :color="QiuseColors.blue"
              :tabIndex="currentBallTab.value"
              :pickType="currentBallTab.pickType"
            />
            <QiuseGroupBox
              :color="QiuseColors.red"
              :tabIndex="currentBallTab.value"
              :pickType="currentBallTab.pickType"
            />
            <QiuseGroupBox
              :color="QiuseColors.green"
              :tabIndex="currentBallTab.value"
              :pickType="currentBallTab.pickType"
            />
          </div>
          <div
            class="flex h-[40px] items-center justify-end rounded-b-[20px] bg-bw-100 px-[15px] py-[8px]"
          >
            <BetActions @clearAll="handleClearQiuseBets" @placeBet="handleTestConfirmBet" />
          </div>
        </div>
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
