<template>
  <section class="section-tech" aria-labelledby="technologies-title">
    <div class="section-tech__container container">
      <div class="section-tech__wrap">
        <p class="section-tech__eyebrow eyebrow">Technical stack</p>

        <h2 id="technologies-title" class="section-tech__title">Technologies I work with</h2>

        <div class="section-tech__grid">
          <div v-for="group in technologyGroups" :key="group.title" class="section-tech__group">
            <h3 class="section-tech__group-title">{{ group.title }}</h3>

            <ul class="section-tech__list">
              <li v-for="technology in group.items" :key="technology" class="section-tech__item">
                {{ technology }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const technologyGroups = [
  {
    title: 'Markup & styling',
    items: ['HTML5', 'CSS3', 'SCSS/SASS/LESS', 'BEM', 'Bootstrap', 'TailwindCSS'],
  },
  {
    title: 'Frontend',
    items: ['JavaScript (ES6+)', 'Vue 2/3', 'Nuxt 2/3/4'],
  },
  {
    title: 'Tooling & collaboration',
    items: ['Gulp', 'Webpack', 'Vite', 'npm', 'yarn', 'nvm', 'Git', 'GitHub', 'GitLab', 'Figma', 'Adobe XD'],
  },
] as const;
</script>

<style lang="scss" scoped>
@use '@/assets/styles/base/mixins' as *;
@use '@/assets/styles/base/functions' as *;

.section-tech {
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

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--space-8);

    &:not(:first-child) {
      margin-block-start: var(--space-8);
    }

    @include respond-below(sm) {
      grid-template-columns: 1fr;
    }
  }

  &__group {
    border-top: 1px solid var(--color-border);
    padding-block-start: var(--space-6);
  }

  &__group-title {
    font-size: var(--text-xl);

    &:not(:last-child) {
      margin-block-end: var(--space-5);
    }
  }

  &__list {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
  }

  &__item {
    border: rem(1) solid var(--color-border);
    border-radius: var(--radius-4);
    padding: rem(7) var(--space-3) rem(3);
    font-size: var(--text-sm);
    line-height: 1.2;
    color: var(--color-fg-muted);
    overflow: hidden;
  }
}
</style>
