import { computed } from 'vue'
import { ControlMode, type MainPlayType } from '@/types'
import { useAvailablePlays } from './useAvailablePlays'

export const useAvailablePlayIds = (params?: { controlMode?: ControlMode }) => {
  const { controlMode = ControlMode.cost } = params ?? {}

  const { isAvailablePlay } = useAvailablePlays()

  const availablePlayIds = computed(() => {
    const playTabs: Record<string, boolean> = {
      QUANCHE: isAvailablePlay({ detailPlayType: 'QUANCHE', controlMode }),
      TEMA: isAvailablePlay({ detailPlayType: 'TEMA', controlMode }),
      ZHENGMA: isAvailablePlay({ detailPlayType: 'ZHENGMA', controlMode }),
      XINGPENG:
        isAvailablePlay({ detailPlayType: 'XINGPENG2', controlMode }) ||
        isAvailablePlay({ detailPlayType: 'XINGPENG3', controlMode }) ||
        isAvailablePlay({ detailPlayType: 'XINGPENG4', controlMode }) ||
        isAvailablePlay({ detailPlayType: 'XINGPENG5', controlMode }),
      QIUSE: isAvailablePlay({ detailPlayType: 'QIUSE', controlMode }),
      TAIHAO: isAvailablePlay({ detailPlayType: 'TAIHAO', controlMode }),
      TEWEI3: isAvailablePlay({ detailPlayType: 'TEWEI3', controlMode }),
      TIANDIPENG:
        isAvailablePlay({ detailPlayType: 'TIANDIPENG2', controlMode }) ||
        isAvailablePlay({ detailPlayType: 'TIANDIPENG3', controlMode }),
      DUOXUANBUZHONG:
        isAvailablePlay({ detailPlayType: 'DUOXUANBUZHONG05', controlMode }) ||
        isAvailablePlay({ detailPlayType: 'DUOXUANBUZHONG06', controlMode }) ||
        isAvailablePlay({ detailPlayType: 'DUOXUANBUZHONG07', controlMode }) ||
        isAvailablePlay({ detailPlayType: 'DUOXUANBUZHONG08', controlMode }) ||
        isAvailablePlay({ detailPlayType: 'DUOXUANBUZHONG09', controlMode }) ||
        isAvailablePlay({ detailPlayType: 'DUOXUANBUZHONG10', controlMode }) ||
        isAvailablePlay({ detailPlayType: 'DUOXUANBUZHONG11', controlMode }) ||
        isAvailablePlay({ detailPlayType: 'DUOXUANBUZHONG12', controlMode }),
      DUOXUANZHONG:
        isAvailablePlay({ detailPlayType: 'DUOXUANZHONG05', controlMode }) ||
        isAvailablePlay({ detailPlayType: 'DUOXUANZHONG06', controlMode }) ||
        isAvailablePlay({ detailPlayType: 'DUOXUANZHONG07', controlMode }) ||
        isAvailablePlay({ detailPlayType: 'DUOXUANZHONG08', controlMode }) ||
        isAvailablePlay({ detailPlayType: 'DUOXUANZHONG09', controlMode }) ||
        isAvailablePlay({ detailPlayType: 'DUOXUANZHONG10', controlMode }) ||
        isAvailablePlay({ detailPlayType: 'DUOXUANZHONG11', controlMode }) ||
        isAvailablePlay({ detailPlayType: 'DUOXUANZHONG12', controlMode }),
      // TODO: 還沒有這些玩法
      // ZHONG_1: isAvailablePlay({ detailPlayType: 'ZHONG_1', controlMode }),
      // SHENGXIAO: isAvailablePlay({ detailPlayType: 'SHENGXIAO', controlMode }),
      // GUOGUAN: isAvailablePlay({ detailPlayType: 'GUOGUAN', controlMode }),
    }

    return Object.keys(playTabs).filter((id) => playTabs[id])
  })

  /**
   * 檢查 game 中是否支援某個 play
   */
  const checkAvailablePlay = (playId: MainPlayType) => {
    if (['DUOXUANBUZHONG_FUXUAN', 'DUOXUANBUZHONG_DUOZU'].includes(playId)) {
      return availablePlayIds.value.includes('DUOXUANBUZHONG')
    } else if (['DUOXUANZHONG_FUXUAN', 'DUOXUANZHONG_DUOZU'].includes(playId)) {
      return availablePlayIds.value.includes('DUOXUANZHONG')
    }

    return availablePlayIds.value.includes(playId)
  }

  return { availablePlayIds, checkAvailablePlay }
}
