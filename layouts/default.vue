<template>
  <div class="wrapper">
    <a class="skip-link" href="#main-content">Skip to content</a>
    <slot />
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import AppFooter from '~/components/partials/Footer.vue';
</script>
