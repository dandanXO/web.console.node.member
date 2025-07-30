import { computed, readonly, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import BigNumber from 'bignumber.js'

import { usePlayStore, useAuthStore, useBetStore } from '@/stores'
import {
  type DuoxuanPlayType,
  type DuoxuanStepPlayData,
  type DuoxuanBuzhongPlayType,
} from '@/types'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'
import { DUOXUAN_MIN_NUMS, DUOXUAN_DUOZU_NUMS } from '@/utils/constants'
import { getLianpengCount } from '@/utils/peng'
import { getValidRateChangeBn } from '@/utils/rate'
import { useSelectedNumbers } from '@/composables'

export const useDuoxuanPlayStore = defineStore('duoxuan-play', () => {
  const authStore = useAuthStore()
  const playStore = usePlayStore()
  const betStore = useBetStore()

  const {
    sortedSelectedNumbers,
    selectedNumbersSet,
    toggleSelectedNumber,
    clearSelectedNumbers,
    addSelectedNumbers,
    isSameSelectedNumbers,
    // hasSelectedNumbers,
  } = useSelectedNumbers()

  const duozuSelectedSets = ref<number[][]>([[]])
  const currentDuozuNumberSetIndex = ref(0)

  const toggleDuozuSelectedNumber = (number: number) => {
    const hasNumber = getCurrentDuozuNumberSet().includes(number)
    if (hasNumber) {
      duozuSelectedSets.value[currentDuozuNumberSetIndex.value] = duozuSelectedSets.value[
        currentDuozuNumberSetIndex.value
      ].filter((num) => num !== number)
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

  const displayingDuozuSets = computed(() => {
    const duozuSetNum = DUOXUAN_DUOZU_NUMS[currentDuoxuanId.value]

    return duozuSelectedSets.value
      .filter((sets) => sets.length === duozuSetNum)
      .map((sets) => sets.sort((a, b) => Number(a) - Number(b)))
  })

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
    const total = selectedNumbersSet.value.size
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

    const changeBn = getValidRateChangeBn(authStore.isOddsMode ? rewardRateOpt : retainRateOpt)
    return changeBn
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
    return !isDuoxuanNumberEnabled(currentDuoxuanId.value, paddedNumber)
  }

  const updateDuoxuanPlayId = (id: DuoxuanBuzhongPlayType) => {
    currentDuoxuanId.value = id
    resetNumberPickers()
  }

  const resetNumberPickers = () => {
    /* 重置複選 */
    clearSelectedNumbers()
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
    () => selectedNumbersSet.value.size,
    (size) => {
      if (size < DUOXUAN_MIN_NUMS[currentDuoxuanId.value]) {
        betStore.duoxuanBetsMap.clear()
      }
    },
  )
  /**
   * 檢查號碼是否可以選擇
   * @param number - 要檢查的號碼
   * @returns {boolean} - 如果號碼可以選擇則返回 true，否則返回 false
   */
  const checkCanSelectNumber = (number: number) => {
    const _numString = number < 10 ? `0${number}` : number.toString()
    return !isNumberDisabled(_numString)
  }
  return {
    checkCanSelectNumber,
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
    displayingDuozuSets,
    sortedSelectedNumbers,
    selectedNumbersSet,
    toggleSelectedNumber,
    isSameSelectedNumbers,
    addSelectedNumbers,
    clearSelectedNumbers,
  }
})
