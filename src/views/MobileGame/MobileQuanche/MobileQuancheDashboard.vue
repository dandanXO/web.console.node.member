<script setup lang="ts">
import { ref } from 'vue'

import MobileQuancheNavbar from './MobileQuancheNavbar.vue'
import MobileQuancheNumbersPicker from './MobileQuancheNumbersPicker.vue'

const quancheNavId = ref('numbers') // TODO: add enum
</script>

<template>
  <MobileQuancheNavbar v-model="quancheNavId" />
  <MobileQuancheNumbersPicker />
</template>
