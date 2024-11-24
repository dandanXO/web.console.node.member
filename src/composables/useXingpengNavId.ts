import { computed, ref } from 'vue'
import type { XingpengSubPlayType } from '@/types'

export const useXingpengNavId = () => {
  const currentXingpengNavId = ref<XingpengSubPlayType>('LIANPENG')

  const isLianpeng = computed(() => currentXingpengNavId.value === 'LIANPENG')

  const isThreeHitTwo = computed(() => currentXingpengNavId.value === 'THREE_HIT_TWO')

  const isTwoHitTe = computed(() => currentXingpengNavId.value === 'TWO_HIT_TE')

  // 如同連碰一樣需要只選球的類型
  const isLianpengLike = computed(() => isLianpeng.value || isThreeHitTwo.value || isTwoHitTe.value)

  const isZhupeng = computed(() => currentXingpengNavId.value === 'ZHUPENG')

  const isLianzhupeng = computed(() => currentXingpengNavId.value === 'LIANZHUPENG')

  const isShuangxingLianzhupeng = computed(
    () => currentXingpengNavId.value === 'SHUANGXINGLIANZHUPENG',
  )

  const isShuanglianpeng = computed(() => currentXingpengNavId.value === 'SHUANGLIANPENG')

  // 如同柱碰一樣需要選柱的類型
  const isZhupengLike = computed(
    () =>
      isZhupeng.value ||
      isLianzhupeng.value ||
      isShuangxingLianzhupeng.value ||
      isShuanglianpeng.value,
  )

  return {
    currentXingpengNavId,
    isLianpeng,
    isThreeHitTwo,
    isTwoHitTe,
    isLianpengLike,
    isZhupeng,
    isLianzhupeng,
    isShuangxingLianzhupeng,
    isShuanglianpeng,
    isZhupengLike,
  }
}
