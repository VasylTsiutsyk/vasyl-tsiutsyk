<template>
  <Transition name="preloader-fade" @after-leave="completeIntro">
    <div v-if="isVisible" class="preloader" aria-hidden="true">
      <p class="preloader__text">{{ messages[currentMessageIndex] }}</p>
    </div>
  </Transition>
</template>

<script setup lang="ts">
const messageDuration = 125;
const messages = [
  'Frontend Developer',
  'Semantic HTML',
  'Responsive Layouts',
  'Accessible Interfaces',
  'Vue & Nuxt',
  'GSAP & Lenis',
  'Creative & Precise',
  'Problem Solver',
  'Ready to Build',
];

const introComplete = useState<boolean>('portfolio-intro-complete', () => false);
const isVisible = ref(true);
const currentMessageIndex = ref(0);
let messageTimeout: ReturnType<typeof setTimeout> | undefined;
let previousOverflow = '';
let scrollLocked = false;

function finish() {
  isVisible.value = false;
}

function completeIntro() {
  if (scrollLocked) {
    document.documentElement.style.overflow = previousOverflow;
    scrollLocked = false;
  }
  introComplete.value = true;
}

function showNextMessage() {
  if (currentMessageIndex.value === messages.length - 1) {
    finish();
    return;
  }

  currentMessageIndex.value += 1;
  messageTimeout = setTimeout(showNextMessage, messageDuration);
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finish();
    completeIntro();
    return;
  }

  previousOverflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = 'hidden';
  scrollLocked = true;
  messageTimeout = setTimeout(showNextMessage, messageDuration);
});

onUnmounted(() => {
  clearTimeout(messageTimeout);
  if (scrollLocked) document.documentElement.style.overflow = previousOverflow;
});
</script>

<style lang="scss">
.preloader {
  position: fixed;
  z-index: 999;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 1.5rem;
  background: var(--color-black);
  color: var(--color-white);
  text-align: center;

  &__text { font-size: clamp(1.5rem, 4vw, 3rem); line-height: 1.2; }
}

.preloader-fade-leave-active { transition: opacity 0.4s ease; }
.preloader-fade-leave-to { opacity: 0; }

@media (prefers-reduced-motion: reduce) {
  .preloader { display: none; }
  .preloader-fade-leave-active { transition: none; }
}
</style>
