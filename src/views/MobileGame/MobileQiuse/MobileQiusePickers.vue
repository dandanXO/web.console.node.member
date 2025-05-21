<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import BigNumber from 'bignumber.js'

import { useAuthStore, useQiusePlayStore } from '@/stores'
import { QiuseColors, QiuseTypes, QiusePickType } from '@/types'
import { getQiuseFullBetType } from '@/utils/play'

interface Props {
  color: string
  tabIndex: number
  pickType: QiusePickType
}

const props = defineProps<Props>()

const { t } = useI18n()

const selfPlayStore = useQiusePlayStore()
const authStore = useAuthStore()

const getOddsForBetType = (betType: QiuseTypes) =>
  selfPlayStore.getQiuseOddsObject({
    betType,
    isOddsMode: authStore.isOddsMode,
    color: props.color as QiuseColors,
    tabIndex: props.tabIndex,
    pickType: props.pickType,
  })

const handleToggleQiuseBetType = (betType: QiuseTypes) => {
  if (
    !selfPlayStore.checkQiuseSymbolEnabled({
      color: props.color as QiuseColors,
      betType,
      pickType: props.pickType,
      serial: props.tabIndex.toString(),
    })
  ) {
    return
  }

  selfPlayStore.toggleSelectedSymbol(
    getQiuseFullBetType({ color: props.color as QiuseColors, type: betType }),
  )
}

const groups = computed(() => [
  [
    {
      label: '',
      placeholder: '0',
      oddsObject: getOddsForBetType(QiuseTypes.single),
      betType: QiuseTypes.single,
    },
  ],
  [
    {
      label: t('qiuse.big'),
      placeholder: '0',
      oddsObject: getOddsForBetType(QiuseTypes.big),
      betType: QiuseTypes.big,
    },
    {
      label: t('qiuse.small'),
      placeholder: '0',
      oddsObject: getOddsForBetType(QiuseTypes.small),
      betType: QiuseTypes.small,
    },
  ],
  [
    {
      label: t('qiuse.odd'),
      placeholder: '0',
      oddsObject: getOddsForBetType(QiuseTypes.odd),
      betType: QiuseTypes.odd,
    },
    {
      label: t('qiuse.even'),
      placeholder: '0',
      oddsObject: getOddsForBetType(QiuseTypes.even),
      betType: QiuseTypes.even,
    },
  ],
  [
    {
      label: t('qiuse.bigOdd'),
      placeholder: '0',
      oddsObject: getOddsForBetType(QiuseTypes.bigOdd),
      betType: QiuseTypes.bigOdd,
    },
    {
      label: t('qiuse.bigEven'),
      placeholder: '0',
      oddsObject: getOddsForBetType(QiuseTypes.bigEven),
      betType: QiuseTypes.bigEven,
    },
    {
      label: t('qiuse.smallOdd'),
      placeholder: '0',
      oddsObject: getOddsForBetType(QiuseTypes.smallOdd),
      betType: QiuseTypes.smallOdd,
    },
    {
      label: t('qiuse.smallEven'),
      placeholder: '0',
      oddsObject: getOddsForBetType(QiuseTypes.smallEven),
      betType: QiuseTypes.smallEven,
    },
  ],
])

const isSelected = (betType: QiuseTypes) => {
  return selfPlayStore.selectedSymbolsSet.has(
    getQiuseFullBetType({ color: props.color as QiuseColors, type: betType }),
  )
}

const getOddsTextColorClass = (changeBn: BigNumber) => {
  if (!BigNumber.isBigNumber(changeBn)) {
    changeBn = new BigNumber(changeBn)
  }

  return changeBn.isZero()
    ? 'text-wave-blue'
    : changeBn.isPositive()
      ? 'text-wave-green'
      : 'text-wave-red'
}
</script>

<template>
  <div class="grid grid-cols-2 gap-[10px] p-[10px] font-noto-sans-tc">
    <template v-for="(group, groupIndex) in groups" :key="`group-${groupIndex}`">
      <div
        v-if="groupIndex === 0"
        @click="handleToggleQiuseBetType(QiuseTypes.single)"
        :class="[
          `border-wave-${color} col-span-2 flex h-[44px] items-center justify-start rounded-[8px] border px-[10px]`,
          isSelected(QiuseTypes.single)
            ? `bg-wave-${color} text-white border-wave-${color}`
            : 'bg-[#FFEAEA]',
          !selfPlayStore.checkQiuseSymbolEnabled({
            color: color as QiuseColors,
            betType: QiuseTypes.single,
            pickType: props.pickType,
            serial: props.tabIndex.toString(),
          }) && 'bg-gray-300', // TODO: 設計稿目前沒有 disabled 的狀態
        ]"
      >
        <span
          :class="[
            'mr-[10px] w-[60px] text-[15px] font-[700]',
            isSelected(QiuseTypes.single) ? 'text-white' : `text-wave-${color}`,
          ]"
        >
          {{ $t(`qiuse.${color}`) }}
        </span>
        <span
          :class="[
            'font-arial text-[15px] font-[700]',
            isSelected(QiuseTypes.single)
              ? 'text-white'
              : getOddsTextColorClass(groups[0][0].oddsObject.changeBn),
          ]"
        >
          {{ groups[0][0].oddsObject.odds }}
        </span>
      </div>

      <!-- 其他元素 -->
      <div
        v-else
        v-for="(betItem, betIndex) in group"
        @click="handleToggleQiuseBetType(betItem.betType)"
        :key="`${betItem.label}-${betIndex}`"
        :class="[
          'flex h-[44px] items-center justify-start rounded-[8px] border border-bw-300 px-[10px]',
          isSelected(betItem.betType)
            ? `bg-wave-${color} text-white border-wave-${color}`
            : 'bg-[#FFEAEA]',
          !selfPlayStore.checkQiuseSymbolEnabled({
            color: props.color as QiuseColors,
            betType: betItem.betType,
            pickType: props.pickType,
            serial: props.tabIndex.toString(),
          }) && 'bg-gray-300', // TODO: 設計稿目前沒有 disabled 的狀態
        ]"
      >
        <span
          :class="[
            'mr-[10px] w-[60px] text-[15px] font-[700]',
            isSelected(betItem.betType) ? 'text-white' : `text-wave-${color}`,
          ]"
        >
          {{ $t(`qiuse.${color}`) }}{{ betItem.label }}
        </span>
        <span
          :class="[
            'font-arial text-[15px] font-[700]',
            isSelected(betItem.betType)
              ? 'text-white'
              : getOddsTextColorClass(betItem.oddsObject.changeBn),
          ]"
        >
          {{ betItem.oddsObject.odds }}
        </span>
      </div>
    </template>
  </div>
</template>
