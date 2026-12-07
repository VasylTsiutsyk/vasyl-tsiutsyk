<template>
  <section id="about" class="section-about" aria-labelledby="about-title">
    <div class="section-about__container container">
      <div class="section-about__wrap">
        <p class="section-about__eyebrow eyebrow">About</p>

        <h2 id="about-title" class="section-about__title">Experience</h2>

        <p class="section-about__intro">
          I focus on responsive, accessible, semantic HTML/CSS implementation and Vue/Nuxt frontend development. Since
          September 2020, I have also worked independently with selected clients alongside my team roles.
        </p>

        <ol class="section-about__list">
          <li class="section-about__item">
            <div class="section-about__period"><time datetime="2024-10">Oct 2024</time> — Present</div>
            <div class="section-about__details">
              <h3 class="section-about__company">EasyBase</h3>
              <p class="section-about__role">Frontend Lead · Vue 2, Nuxt 2, Nuxt 4</p>
            </div>
          </li>

          <li class="section-about__item">
            <div class="section-about__period"><time datetime="2020-09">Sep 2020</time> — Present</div>
            <div class="section-about__details">
              <h3 class="section-about__company">Freelance</h3>
              <p class="section-about__role">Frontend development for selected clients, including companies.</p>
            </div>
          </li>

          <li class="section-about__item">
            <div class="section-about__period">
              <time datetime="2023-12">Dec 2023</time> — <time datetime="2024-05">May 2024</time>
            </div>
            <div class="section-about__details">
              <h3 class="section-about__company">DOPOMOGA</h3>
              <p class="section-about__role">Charity project · Vue 3, Nuxt 3</p>
            </div>
          </li>

          <li class="section-about__item">
            <div class="section-about__period">
              <time datetime="2021-05">May 2021</time> — <time datetime="2023-09">Sep 2023</time>
            </div>
            <div class="section-about__details">
              <h3 class="section-about__company">DEDICATED LAB</h3>
              <p class="section-about__role">HTML coder / Frontend Developer · Vue 2</p>
            </div>
          </li>

          <li class="section-about__item">
            <div class="section-about__period">
              <time datetime="2020-11">Nov 2020</time> — <time datetime="2021-05">May 2021</time>
            </div>
            <div class="section-about__details">
              <h3 class="section-about__company">Sphere Partners</h3>
              <p class="section-about__role">HTML coder</p>
            </div>
          </li>
        </ol>

        <a :href="resumeUrl" target="_blank" rel="noopener noreferrer" class="section-about__resume action-link">
          <span>View CV (PDF)</span>
          <span class="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const resumeUrl = `${useRuntimeConfig().app.baseURL}vasyl-tsiutsyk-resume.pdf`;
</script>

<style lang="scss" scoped>
@use '@/assets/styles/base/mixins' as *;

.section-about {
  position: relative;
  overflow: hidden;

  &__wrap {
    padding-block: clamp(3.5rem, 6vw, 6rem);
  }

  &__intro {
    max-width: 42rem;
    font-size: var(--text-lg);
    color: var(--color-fg-muted);

    &:not(:first-child) {
      margin-block-start: var(--space-4);
    }
  }

  &__list {
    max-width: 68rem;

    &:not(:first-child) {
      margin-block-start: var(--space-8);
    }
  }

  &__item {
    display: grid;
    grid-template-columns: minmax(11rem, 1fr) minmax(0, 2fr);
    gap: var(--space-3) var(--space-8);
    border-top: 1px solid var(--color-gray-blur);
    padding-block: var(--space-6);

    &:last-child {
      border-bottom: 1px solid var(--color-gray-blur);
    }

    @include respond-below(sm) {
      grid-template-columns: 1fr;
    }
  }

  &__period,
  &__role {
    color: var(--color-fg-muted);
  }

  &__company {
    &:not(:last-child) {
      margin-block-end: var(--space-2);
    }
  }

  &__resume {
    &:not(:first-child) {
      margin-block-start: var(--space-8);
    }
  }
}
</style>
