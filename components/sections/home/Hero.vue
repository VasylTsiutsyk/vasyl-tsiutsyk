<template>
  <section id="top" class="hero" aria-labelledby="hero-title">
    <div class="hero__container container">
      <div class="hero__wrap">
        <p class="hero__eyebrow eyebrow">Vasyl Tsiutsyk · Frontend developer</p>

        <h1 id="hero-title" ref="titleRef" :aria-label="heading" class="hero__title">
          <span v-for="(word, wordIndex) in headingWords" :key="wordIndex" class="hero__word-clip" aria-hidden="true">
            <span v-for="(letter, letterIndex) in word" :key="letterIndex" class="hero__letter">{{ letter }}</span>
          </span>
        </h1>

        <p class="hero__lead">
          I specialize in professional, responsive, accessible, and semantic HTML/CSS implementation, alongside Vue and
          Nuxt frontend development.
        </p>

        <div class="hero__actions">
          <a href="#contact" class="action-link action-link--primary">Discuss a project</a>
          <a href="#work" class="action-link">View selected work</a>
        </div>

        <ul class="hero__capabilities" aria-label="Areas of work">
          <li>Accessible HTML / CSS</li>
          <li>Vue / Nuxt frontend</li>
          <li>Responsive layouts</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { gsap } from 'gsap';

const heading = 'Frontend for agencies & product teams';
const headingWords = heading.split(' ').map((word) => [...word]);
const introComplete = useState<boolean>('portfolio-intro-complete', () => false);
const titleRef = ref<HTMLElement | null>(null);
let animationMedia: ReturnType<typeof gsap.matchMedia> | undefined;
let stopIntroWatch: ReturnType<typeof watch> | undefined;

onMounted(() => {
  const letters = titleRef.value?.querySelectorAll<HTMLElement>('.hero__letter');
  if (!letters?.length) return;

  animationMedia = gsap.matchMedia();
  animationMedia.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.set(letters, { yPercent: 110, autoAlpha: 0 });
    let hasStarted = false;

    stopIntroWatch = watch(
      introComplete,
      (isComplete) => {
        if (!isComplete || hasStarted) return;
        hasStarted = true;

        gsap.to(letters, {
          yPercent: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.03,
          ease: 'power3.out',
          clearProps: 'transform,opacity,visibility',
        });
      },
      { immediate: true },
    );

    return () => {
      stopIntroWatch?.();
      gsap.set(letters, { clearProps: 'transform,opacity,visibility' });
    };
  });
});

onUnmounted(() => {
  stopIntroWatch?.();
  animationMedia?.revert();
});
</script>

<style lang="scss" scoped>
@use '@/assets/styles/base/mixins' as *;

.hero {
  position: relative;
  overflow: hidden;

  &__wrap {
    padding-block: var(--section-py);
  }

  &__eyebrow {
    &:not(:last-child) {
      margin-block-end: var(--space-2);
    }
  }

  &__title {
    display: flex;
    flex-wrap: wrap;
    column-gap: 0.2em;
    max-width: 18ch;
    font-size: clamp(3rem, 6.2vw, 6.5rem);
    text-transform: uppercase;
  }

  &__word-clip {
    display: inline-flex;
    overflow: hidden;
    padding-bottom: 0.08em;
    margin-bottom: -0.08em;
  }

  &__letter {
    display: inline-block;
  }

  &__lead {
    max-width: 42rem;
    font-size: clamp(1.125rem, 2vw, 1.5rem);

    &:not(:first-child) {
      margin-block-start: var(--space-8);

      @include respond-below(md) {
        margin-block-start: var(--space-6);
      }
    }
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-4);

    @include respond-below(sm) {
      flex-direction: column;
    }

    &:not(:first-child) {
      margin-block-start: var(--space-8);
    }

    &:not(:last-child) {
      margin-block-end: var(--space-12);
    }
  }

  &__capabilities {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3) var(--space-6);
    font-size: var(--text-sm);
    color: var(--color-fg-muted);
  }
}
</style>
