import { computed, readonly, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import BigNumber from 'bignumber.js'

import { usePlayStore, useAuthStore, useGameStore, useBetStore } from '@/stores'
import {
  type DuoxuanPlayType,
  type DuoxuanStepPlayData,
  type DuoxuanBuzhongPlayType,
} from '@/types'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'
import { DUOXUAN_MIN_NUMS } from '@/utils/constants'
import { getLianpengCount } from '@/utils/peng'

export const useDuoxuanPlayStore = defineStore('duoxuan-play', () => {
  const authStore = useAuthStore()
  const gameStore = useGameStore()
  const playStore = usePlayStore()
  const betStore = useBetStore()

  const duozuSelectedSets = ref<number[][]>([[]])
  const currentDuozuNumberSetIndex = ref(0)

  const toggleDuozuSelectedNumber = (number: number) => {
    const currentSet = duozuSelectedSets.value[currentDuozuNumberSetIndex.value]
    const hasNumber = currentSet.includes(number)
    if (hasNumber) {
      duozuSelectedSets.value[currentDuozuNumberSetIndex.value] = currentSet.filter(
        (num) => num !== number,
      )
    } else {
      duozuSelectedSets.value[currentDuozuNumberSetIndex.value].push(number)
    }
  }

  const removeDuozuNumberSetByIndex = (index: number) => {
    duozuSelectedSets.value.splice(index, 1)

    if (duozuSelectedSets.value.length === 0) {
      duozuSelectedSets.value = [[]]
    }

    currentDuozuNumberSetIndex.value = Math.max(currentDuozuNumberSetIndex.value - 1, 0)
  }

  const getCurrentDuozuNumberSet = () => {
    return duozuSelectedSets.value[currentDuozuNumberSetIndex.value]
  }

  const addDuoxuanDuozuNumberSet = (numbers: number[]) => {
    duozuSelectedSets.value[currentDuozuNumberSetIndex.value] = [...numbers]
  }

  const currentDuoxuanId = ref<DuoxuanBuzhongPlayType>('DUOXUANBUZHONG05')

  const isDuoxuanFuxuan = computed(() =>
    ['DUOXUANBUZHONG_FUXUAN', 'DUOXUANZHONG_FUXUAN'].includes(playStore.currentMainPlayId),
  )
  const isDuoxuanDuozu = computed(() =>
    ['DUOXUANBUZHONG_DUOZU', 'DUOXUANZHONG_DUOZU'].includes(playStore.currentMainPlayId),
  )

  /**
   * 目前只會一次取一個多選玩法盤面, 所以通常只會啟動一個多選玩法
   */
  const activeDuoxuanPlays = computed(() => {
    return Object.keys(playStore.currentStepData?.data.option.play ?? {}) as DuoxuanPlayType[]
  })

  const duoxuanControlModeDataMap = computed(() => {
    const [mode, type, group] = [
      authStore.userControlMode,
      authStore.userControlType,
      authStore.userControlGroup,
    ]

    if (!mode || !type || !group) return undefined

    return activeDuoxuanPlays.value.reduce<{
      [key in DuoxuanPlayType]?: DuoxuanStepPlayData[typeof mode][typeof type][typeof group]
    }>((acc, play) => {
      return {
        ...acc,
        [play]: playStore.currentStepData?.data.option.play?.[play]?.[mode][type][group],
      }
    }, {})
  })

  const duoxuanBetCount = computed(() => {
    const total = gameStore.selectedNumbersSet.size
    const selection = DUOXUAN_MIN_NUMS[currentDuoxuanId.value]
    return getLianpengCount(total, selection)
  })

  const getDuoxuanNumberRewardOptionMap = (play: DuoxuanPlayType, number: string) => {
    const numberData = duoxuanControlModeDataMap.value?.[play]?.number[number]
    const hasRewardRate = numberData && 'reward_rate' in numberData
    const rewardRate = hasRewardRate ? numberData.reward_rate : undefined
    return rewardRate
  }

  const getDuoxuanNumberRetainOptionMap = (play: DuoxuanPlayType, number: string) => {
    const numberData = duoxuanControlModeDataMap.value?.[play]?.number[number]
    const hasRetainRate = numberData && 'retain_rate' in numberData
    const retainRate = hasRetainRate ? numberData.retain_rate : undefined
    return retainRate
  }

  const isDuoxuanNumberEnabled = (play: DuoxuanPlayType, number: string) => {
    return duoxuanControlModeDataMap.value?.[play]?.number[number].enabled
  }

  const getNumberRateChange = (paddedNumber: string) => {
    const rewardRateOpt = getDuoxuanNumberRewardOptionMap(currentDuoxuanId.value, paddedNumber)
    const retainRateOpt = getDuoxuanNumberRetainOptionMap(currentDuoxuanId.value, paddedNumber)

    const oddsGameAndNoRewardRateOpt = authStore.isOddsMode && !rewardRateOpt
    const costGameAndNoRetainRateOpt = !authStore.isOddsMode && !retainRateOpt
    if (oddsGameAndNoRewardRateOpt || costGameAndNoRetainRateOpt) return new BigNumber('0')

    return new BigNumber(
      authStore.isOddsMode ? rewardRateOpt?.change0 || '0' : retainRateOpt?.change0 || '0',
    )
  }

  const getNumberDisplayRate = (paddedNumber: string) => {
    const rewardRateOpt = getDuoxuanNumberRewardOptionMap(currentDuoxuanId.value, paddedNumber)
    const retainRateOpt = getDuoxuanNumberRetainOptionMap(currentDuoxuanId.value, paddedNumber)

    const calculateRate = (rateOpt?: { base: string; change0: string; change1: string }) => {
      if (!rateOpt) return ''
      const baseBn = new BigNumber(rateOpt.base)
      const changeBn0 = new BigNumber(rateOpt.change0)
      const changeBn1 = new BigNumber(rateOpt.change1)
      const changeBn = changeBn0.plus(changeBn1)

      return baseBn.plus(changeBn).toString()
    }

    const rate = authStore.isOddsMode ? calculateRate(rewardRateOpt) : calculateRate(retainRateOpt)

    return toFixedWithoutTrailingZero(rate, 2)
  }

  const isNumberDisabled = (paddedNumber: string) => {
    const rewardRateOpt = getDuoxuanNumberRewardOptionMap(currentDuoxuanId.value, paddedNumber)
    const retainRateOpt = getDuoxuanNumberRetainOptionMap(currentDuoxuanId.value, paddedNumber)

    const oddsGameAndNoRewardRateOpt = authStore.isOddsMode && !rewardRateOpt
    const costGameAndNoRetainRateOpt = !authStore.isOddsMode && !retainRateOpt
    return oddsGameAndNoRewardRateOpt || costGameAndNoRetainRateOpt
  }

  const updateDuoxuanPlayId = (id: DuoxuanBuzhongPlayType) => {
    currentDuoxuanId.value = id
    resetNumberPickers()
  }

  const resetNumberPickers = ({ isMobile = false } = {}) => {
    /* 重置複選 */
    gameStore.clearSelectedNumbers()
    gameStore.clearAllPillarsNumbers()
    isMobile ? gameStore.resetCurrentPillarIndex() : gameStore.setCurrentPillarIndex(0)
    betStore.clearDuoxuanBetsMap()
    /* 重置多組 */
    duozuSelectedSets.value = [[]]
    currentDuozuNumberSetIndex.value = 0
  }

  watch(
    () => playStore.currentMainPlayId,
    () => {
      updateDuoxuanPlayId('DUOXUANBUZHONG05')
    },
  )

  watch(
    () => gameStore.selectedNumbersSet?.size,
    (size) => {
      if (size < DUOXUAN_MIN_NUMS[currentDuoxuanId.value]) {
        betStore.duoxuanBetsMap.clear()
      }
    },
  )

  watch(
    () => duozuSelectedSets.value,
    (newValue) => {
      const lengthOfLastSet = newValue[newValue.length - 1].length
      const duozuSetsNum = DUOXUAN_DUOZU_CORRECT_NUMS[currentDuoxuanId.value]
      if (lengthOfLastSet === duozuSetsNum) {
        duozuSelectedSets.value.push([])
        currentDuozuNumberSetIndex.value++
      }
    },
    { deep: true },
  )

  return {
    currentDuoxuanId: readonly(currentDuoxuanId),
    duoxuanBetCount,
    isDuoxuanFuxuan,
    isDuoxuanDuozu,
    getDuoxuanNumberRewardOptionMap,
    getDuoxuanNumberRetainOptionMap,
    isDuoxuanNumberEnabled,
    getNumberRateChange,
    getNumberDisplayRate,
    isNumberDisabled,
    updateDuoxuanPlayId,
    resetNumberPickers,
    duozuSelectedSets,
    currentDuozuNumberSetIndex,
    toggleDuozuSelectedNumber,
    removeDuozuNumberSetByIndex,
    getCurrentDuozuNumberSet,
    addDuoxuanDuozuNumberSet,
  }
})
