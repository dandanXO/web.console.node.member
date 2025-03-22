<script setup lang="ts">
import { ref } from 'vue'
import { Vue3Marquee } from 'vue3-marquee'

const announcementTitle = ref('A24044 期')
const announcementText = ref(
  '樂刮尋寶接鈔趣！刮刮樂「海底大尋寶」頭獎300萬元、「鈔票滿天飛」頭獎200萬元',
)
</script>

<template>
  <Vue3Marquee>
    <div class="flex h-[35px] w-full items-center justify-start bg-main-900 px-6 text-[13px]">
      <div class="font-arial text-[13px] font-bold text-[#FDFFAB]">
        {{ announcementTitle }}
      </div>

      <div class="mx-[10px] h-[15px] border-r border-[#FFEC87]"></div>

      <div class="font-arial text-[13px] font-bold text-white">{{ announcementText }}</div>
    </div>
  </Vue3Marquee>
</template>
