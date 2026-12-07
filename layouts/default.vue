<template>
  <div class="wrapper">
    <a class="skip-link" href="#main-content">Skip to content</a>
    <AppHeader />
    <slot />
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import AppHeader from '~/components/partials/Header.vue';
import AppFooter from '~/components/partials/Footer.vue';
</script>
