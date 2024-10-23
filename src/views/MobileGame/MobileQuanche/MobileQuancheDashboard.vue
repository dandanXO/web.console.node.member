<script setup lang="ts">
import { ref } from 'vue'

import { QuancheNavId } from '@/types'
import MobileQuancheNavbar from './MobileQuancheNavbar.vue'
import MobileQuancheNumberPickers from './MobileQuancheNumberPickers.vue'

const quancheNavId = ref(QuancheNavId.numbers)
</script>

<template>
  <MobileQuancheNavbar v-model="quancheNavId" />
  <MobileQuancheNumberPickers />
</template>
