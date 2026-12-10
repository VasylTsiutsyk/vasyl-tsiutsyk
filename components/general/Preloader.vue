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
let previousCompensation = '';
let scrollLocked = false;

function releaseScrollLock() {
  if (!scrollLocked) return;

  const root = document.documentElement;
  root.style.overflow = previousOverflow;
  root.classList.remove('is-preloading');
  if (previousCompensation) {
    root.style.setProperty('--scrollbar-compensation', previousCompensation);
  } else {
    root.style.removeProperty('--scrollbar-compensation');
  }
  scrollLocked = false;
}

function finish() {
  isVisible.value = false;
}

function completeIntro() {
  releaseScrollLock();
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

  const root = document.documentElement;
  previousOverflow = root.style.overflow;
  previousCompensation = root.style.getPropertyValue('--scrollbar-compensation');
  const scrollbarWidth = Math.max(0, window.innerWidth - root.clientWidth);
  root.style.setProperty('--scrollbar-compensation', `${scrollbarWidth}px`);
  root.classList.add('is-preloading');
  root.style.overflow = 'hidden';
  scrollLocked = true;
  messageTimeout = setTimeout(showNextMessage, messageDuration);
});

onUnmounted(() => {
  clearTimeout(messageTimeout);
  releaseScrollLock();
});
</script>

<style lang="scss">
.preloader {
  position: fixed;
  z-index: 999;
  inset: 0;
  display: grid;
  place-items: center;
  padding: var(--space-6);
  background: var(--color-preloader-bg);
  color: var(--color-fg);
  text-align: center;

  &__text {
    font-size: clamp(1.5rem, 4vw, 3rem);
    line-height: 1.2;
  }
}

.preloader-fade-leave-active {
  transition: opacity 0.4s ease;
}

.preloader-fade-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .preloader {
    display: none;
  }

  .preloader-fade-leave-active {
    transition: none;
  }
}
</style>
