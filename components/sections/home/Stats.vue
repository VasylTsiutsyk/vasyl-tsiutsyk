<template>
  <section ref="sectionRef" class="section-stats" aria-label="Experience at a glance">
    <div class="section-stats__container container">
      <div class="section-stats__wrap">
        <ul class="section-stats__grid">
          <li v-for="(stat, index) in statistics" :key="stat.label" class="section-stats__item">
            <strong class="section-stats__value" aria-hidden="true">{{ displayedValues[index] }}+</strong>

            <span class="sr-only">{{ stat.value }}+ </span>

            <span class="section-stats__label">{{ stat.label }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { gsap } from 'gsap';
import { CAREER_START_DATE, COMPLETED_PROJECTS, SATISFIED_CLIENTS } from '~/constants/stats';

const today = new Date();
const anniversaryPassed = today.getMonth() + 1 >= CAREER_START_DATE.month;
const experienceYears = today.getFullYear() - CAREER_START_DATE.year - Number(!anniversaryPassed);
const statistics = [
  { value: experienceYears, label: 'years of experience' },
  { value: COMPLETED_PROJECTS, label: 'projects completed' },
  { value: SATISFIED_CLIENTS, label: 'clients worked with' },
];

const introComplete = useState<boolean>('portfolio-intro-complete', () => false);
const sectionRef = ref<HTMLElement | null>(null);
const isInView = ref(false);
const displayedValues = ref(statistics.map((stat) => stat.value));
let observer: IntersectionObserver | undefined;
let animation: gsap.core.Timeline | undefined;
let stopVisibilityWatch: ReturnType<typeof watch> | undefined;
let motionQuery: MediaQueryList | undefined;
let hasAnimated = false;

function showFinalValues() {
  displayedValues.value = statistics.map((stat) => stat.value);
}

function handleMotionChange(event: MediaQueryListEvent) {
  if (!event.matches) return;
  animation?.kill();
  observer?.disconnect();
  hasAnimated = true;
  showFinalValues();
}

function animateStatistics() {
  if (hasAnimated || !introComplete.value || !isInView.value) return;
  hasAnimated = true;
  observer?.disconnect();
  animation = gsap.timeline({ onComplete: showFinalValues });

  statistics.forEach((stat, index) => {
    const counter = { value: 0 };
    animation?.to(
      counter,
      {
        value: stat.value,
        duration: 1.4,
        ease: 'power2.out',
        onUpdate: () => {
          displayedValues.value[index] = Math.round(counter.value);
        },
      },
      index * 0.12,
    );
  });
}

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  motionQuery.addEventListener('change', handleMotionChange);
  if (motionQuery.matches) return;

  displayedValues.value = statistics.map(() => 0);
  if (sectionRef.value && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      ([entry]) => {
        isInView.value = entry.isIntersecting;
      },
      { threshold: 0.25 },
    );
    observer.observe(sectionRef.value);
  } else {
    isInView.value = true;
  }

  stopVisibilityWatch = watch([introComplete, isInView], animateStatistics, { immediate: true });
});

onUnmounted(() => {
  stopVisibilityWatch?.();
  observer?.disconnect();
  motionQuery?.removeEventListener('change', handleMotionChange);
  animation?.kill();
});
</script>

<style lang="scss" scoped>
@use '@/assets/styles/base/mixins' as *;

.section-stats {
  position: relative;
  border-block: 1px solid var(--color-gray-blur);
  overflow: hidden;

  &__wrap {
    padding-block: var(--section-py);
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--space-8);

    @include respond-below(sm) {
      grid-template-columns: 1fr;
    }
  }

  &__item {
    display: flex;
    flex-direction: column;
    gap: var(--space-2);
  }

  &__value {
    font-family: var(--display-font-family);
    font-size: clamp(3rem, 7vw, 6rem);
    font-weight: 400;
    line-height: 1;
  }

  &__label {
    color: var(--color-fg-muted);
  }
}
</style>
