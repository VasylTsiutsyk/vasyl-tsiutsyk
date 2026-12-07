<template>
  <div class="wrapper">
    <a class="skip-link" href="#main-content">Skip to content</a>

    <AppPreloader />

    <AppHeader />

    <slot />

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import 'lenis/dist/lenis.css';
import AppPreloader from '~/components/general/Preloader.vue';
import AppHeader from '~/components/partials/Header.vue';
import AppFooter from '~/components/partials/Footer.vue';

let lenis: import('lenis').default | undefined;
let disposed = false;

onMounted(async () => {
  const { default: Lenis } = await import('lenis');
  if (disposed) return;

  lenis = new Lenis({ autoRaf: true, anchors: true });
});

onUnmounted(() => {
  disposed = true;
  lenis?.destroy();
});
</script>
