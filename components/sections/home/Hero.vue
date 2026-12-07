<template>
  <section id="top" class="hero" aria-labelledby="hero-title">
    <div class="container hero__inner">
      <p class="eyebrow">Vasyl Tsiutsyk · Frontend developer</p>
      <h1 id="hero-title" ref="titleRef" :aria-label="heading" class="hero__title">
        <span v-for="(word, wordIndex) in headingWords" :key="wordIndex" class="hero__word-clip" aria-hidden="true">
          <span v-for="(letter, letterIndex) in word" :key="letterIndex" class="hero__letter">{{ letter }}</span>
        </span>
      </h1>
      <p class="hero__lead">
        I specialize in professional, responsive, accessible, and semantic HTML/CSS implementation,
        alongside Vue and Nuxt frontend development.
      </p>
      <div class="hero__actions">
        <a class="action-link action-link--primary" href="#contact">Discuss a project</a>
        <a class="action-link" href="#work">View selected work</a>
      </div>
      <ul class="hero__capabilities" aria-label="Areas of work">
        <li>Accessible HTML / CSS</li>
        <li>Vue / Nuxt frontend</li>
        <li>Responsive layouts</li>
      </ul>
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
  stopIntroWatch = watch(introComplete, (isComplete) => {
    if (!isComplete || animationMedia) return;

    animationMedia = gsap.matchMedia();
    animationMedia.add('(prefers-reduced-motion: no-preference)', () => {
      const letters = titleRef.value?.querySelectorAll<HTMLElement>('.hero__letter');
      if (!letters?.length) return;

      gsap.from(letters, {
        yPercent: 110,
        opacity: 0,
        duration: 0.8,
        stagger: 0.03,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    });
  }, { immediate: true });
});

onUnmounted(() => {
  stopIntroWatch?.();
  animationMedia?.revert();
});
</script>

<style lang="scss">
.hero {
  padding-block: clamp(3.5rem, 6vw, 6rem) clamp(3.5rem, 6vw, 5rem);

  &__inner { max-width: 70rem; }
  &__title { display: flex; flex-wrap: wrap; column-gap: 0.2em; max-width: 18ch; font-size: clamp(3rem, 6.2vw, 6.5rem); text-transform: uppercase; }
  &__word-clip { display: inline-flex; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em; }
  &__letter { display: inline-block; }
  &__lead { max-width: 42rem; margin-top: 2rem; font-size: clamp(1.125rem, 2vw, 1.5rem); }
  &__actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 2rem; }
  &__capabilities { display: flex; flex-wrap: wrap; gap: 0.75rem 1.5rem; margin-top: 3rem; color: var(--color-gray); font-size: 0.875rem; }
}
</style>
