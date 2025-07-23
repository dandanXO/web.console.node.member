import { get } from 'lodash-es'

import { useGameStore } from '@/stores'
import type {
  ControlMode,
  DetailPlayType,
  ShuangmianPlayType,
  XingpengSubPlayType,
  TianDiPengSetType,
  QiuSeSetType,
} from '@/types'

type IsAvailablePlayArgs = {
  controlMode?: ControlMode
  detailPlayType: DetailPlayType
  subPlayType?: 'PEIBIBAOPAI' | 'SHUANGMIANBAOPAI' | 'SHUANGMIAN' | XingpengSubPlayType
  setType?: ShuangmianPlayType | QiuSeSetType | TianDiPengSetType
}

/**
 * 判斷目前 game 支援的 play
 *
 * @example
 * 1. 確認全車玩法是否存在
 * isAvailablePlay({ detailPlayType: 'QUANCHE' })
 *
 * 2. 確認子玩法是否存在
 * isAvailablePlay({
 *   detailPlayType: 'QUANCHE',
 *   controlMode: ControlMode.cost,
 *   subPlayType: 'PEIBIBAOPAI',
 * })
 *
 * 3. 確認 set 玩法是否存在
 * isAvailablePlay({
 *   detailPlayType: 'QUANCHE',
 *   controlMode: ControlMode.cost,
 *   subPlayType: 'PEIBIBAOPAI',
 *   setType: ShuangMianType.nsBig
 * })
 *
 * 4. 確認球色玩法是否存在
 * isAvailablePlay({
 *   detailPlayType: 'QIUSE',
 *   controlMode: ControlMode.cost,
 *   setType: 'R'
 * })
 */
export const useAvailablePlays = () => {
  const gameStore = useGameStore()

  const getPlayKey = ({
    detailPlayType,
    controlMode,
    subPlayType,
    setType,
  }: IsAvailablePlayArgs) => {
    if (!controlMode) {
      throw new Error('You should provider controlMode in the args of isAvailablePlay().')
    }

    const basePath = `${detailPlayType}.${controlMode}.CTA.CGM`

    if (detailPlayType === 'QIUSE' && setType) {
      return `${basePath}.set.${setType}`
    }

    if (subPlayType && setType) {
      return `${basePath}.play.${subPlayType}.set.${setType}`
    }

    if (subPlayType) {
      return `${basePath}.play.${subPlayType}`
    }

    return `${detailPlayType}.${controlMode}`
  }

  const isAvailablePlay = ({
    detailPlayType,
    controlMode,
    subPlayType,
    setType,
  }: IsAvailablePlayArgs) => {
    const key = getPlayKey({ detailPlayType, controlMode, subPlayType, setType })

    return !!get(gameStore.currentGameSetting?.data?.option?.play, key)
  }

  return { isAvailablePlay }
}
