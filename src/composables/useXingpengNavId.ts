import { computed, ref } from 'vue'
import type { XingpengPengType } from '@/types'

export const useXingpengNavId = () => {
  const currentXingpengNavId = ref<XingpengPengType>('LIANPENG')

  const isLianpeng = computed(() => currentXingpengNavId.value === 'LIANPENG')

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

  const isThreeHitTwo = computed(() => currentXingpengNavId.value === 'THREE_HIT_TWO')

  return {
    currentXingpengNavId,
    isLianpeng,
    isZhupeng,
    isLianzhupeng,
    isShuangxingLianzhupeng,
    isShuanglianpeng,
    isZhupengLike,
    isThreeHitTwo,
  }
}
