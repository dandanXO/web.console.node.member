<script setup lang="ts">
import { ref } from 'vue'

import MobileQuancheNavbar from './MobileQuancheNavbar.vue'

const quancheNavId = ref('numbers') // TODO: add enum
</script>

<template>
  <MobileQuancheNavbar v-model="quancheNavId" />
</template>
