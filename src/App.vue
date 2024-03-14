<script setup lang="ts">
import { RouterView } from 'vue-router'

import NavBar from '@/components/NavBar'
import BaseFooter from '@/components/BaseFooter'

// TODO: Call init func in auth store
</script>

<template>
  <!-- TODO: Implement dynamic theme -->
  <div data-theme="light">
    <NavBar v-if="!$route.meta.hideNavbar" />
    <RouterView />
    <BaseFooter v-if="!$route.meta.hideFooter" />
  </div>
</template>

<!-- Global styles -->
<style lang="scss">
$base-font-size: 10px; // 1rem = 10px

html {
  font-size: $base-font-size;
}

#app {
  display: flex;
  flex-direction: column;
  font-weight: normal;
  min-height: 100vh;
}

a,
.green {
  text-decoration: none;
  color: hsla(160, 100%, 37%, 1);
  transition: 0.4s;
  padding: 3px;
}

a:hover {
  background-color: hsla(160, 100%, 37%, 0.2);
}

/* Toast global styles overrides start */
.Vue-Toastification__toast {
  border: 1px solid white;
  text-align: center;
  border-radius: 20px;
}

@media only screen and (min-width: 600px) {
  .Vue-Toastification__container .top-center {
    top: 2em;
  }
}
/* Toast global styles overrides end */
</style>
