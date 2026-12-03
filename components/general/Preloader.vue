<template>
  <transition name="preloader-fade">
    <div v-if="isVisible" class="preloader">
      <h2 class="preloader__text">{{ currentText }}</h2>
    </div>
  </transition>
</template>

<script setup>
import { useStatsStore } from '~/stores/stats';

const MESSAGE_DISPLAY_DURATION_MS = 100;

const statsStore = useStatsStore();
const isVisible = ref(true);

const messages = computed(() => [
  'Frontend Developer',
  `${statsStore.yearsOfExperience}+ years`,
  'HTML5/CSS/SCSS/SASS/LESS',
  'TailwindCSS & Bootstrap',
  'JS/ES6+',
  'Vue 2/3, Nuxt 2/3/4',
  'Options API, Composition API',
  'CSS/JS Animations',
  'Lenis & GSAP Effects',
  'Swiper & Fancybox',
  'Creativity & Precision',
  'Problem Solver',
  'Party Maker',
]);

const currentMessageIndex = ref(0);
const currentText = computed(() => messages.value[currentMessageIndex.value]);
let messageTimeout;

function showNextMessage() {
  messageTimeout = setTimeout(() => {
    if (currentMessageIndex.value === messages.value.length - 1) {
      isVisible.value = false;
      return;
    }

    currentMessageIndex.value += 1;
    showNextMessage();
  }, MESSAGE_DISPLAY_DURATION_MS);
}

onMounted(() => {
  showNextMessage();
});

onUnmounted(() => {
  clearTimeout(messageTimeout);
});
</script>

<style lang="scss">
@use 'assets/styles/base/functions' as *;
@use 'assets/styles/base/mixins' as *;

.preloader {
  position: fixed;
  z-index: 999;
  top: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100vw;
  height: 100vh;
  background-color: var(--color-black);
  color: var(--color-white);

  &__text {
    font-family: var(--font-family-body);
    font-size: rem(48);
    font-weight: var(--body-font-weight);
    line-height: var(--body-line-height);

    @include respond-below(md) {
      font-size: rem(36);
    }

    @include respond-below(sm) {
      font-size: rem(24);
    }
  }
}

.preloader-fade-enter-active,
.preloader-fade-leave-active {
  transition: opacity 0.5s ease-in-out;
}

.preloader-fade-enter,
.preloader-fade-leave-to {
  opacity: 0;
}
</style>
