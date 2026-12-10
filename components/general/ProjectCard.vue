<template>
  <article class="project-card">
    <component
      :is="project.link ? 'a' : 'div'"
      class="project-card__link"
      :href="project.link ?? undefined"
      :target="external ? '_blank' : undefined"
      :rel="external ? 'noopener noreferrer' : undefined"
      :aria-label="project.link ? `View ${project.title}${external ? ' (opens in a new tab)' : ''}` : undefined"
    >
      <figure class="project-card__media">
        <img
          v-if="project.imageUrl"
          :src="project.imageUrl"
          :alt="`Screenshot of ${project.title}`"
          width="720"
          height="405"
          loading="lazy"
          decoding="async"
        />

        <span v-else class="project-card__placeholder" aria-hidden="true">{{ project.title }}</span>
      </figure>

      <div class="project-card__body">
        <h3>{{ project.title }}</h3>

        <p v-if="project.summary">{{ project.summary }}</p>

        <p v-if="project.role" class="project-card__detail">
          <strong>My role:</strong>
          <span>{{ project.role }}</span>
        </p>

        <p v-if="project.outcome" class="project-card__detail">
          <strong>Outcome:</strong>
          <span>{{ project.outcome }}</span>
        </p>

        <ul v-if="project.technologies.length" class="project-card__techs" aria-label="Technologies used">
          <li v-for="technology in project.technologies" :key="technology">
            <span>{{ technology }}</span>
          </li>
        </ul>

        <span v-if="project.link" class="project-card__view">View project <span aria-hidden="true">↗</span></span>
      </div>
    </component>
  </article>
</template>

<script setup lang="ts">
import type { PortfolioProject } from '~/types/project';

const props = defineProps<{ project: PortfolioProject }>();
const external = computed(() => /^https?:\/\//i.test(props.project.link ?? ''));
</script>

<style lang="scss" scoped>
@use '@/assets/styles/base/mixins' as *;
@use '@/assets/styles/base/functions' as *;

.project-card {
  display: block;
  height: 100%;

  &__link {
    display: block;
    height: 100%;
    color: inherit;
    text-decoration: none;
  }

  &__media {
    aspect-ratio: 16 / 9;
    overflow: hidden;
    background-color: var(--color-bg);

    img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top;
      filter: grayscale(60%);
      transition: filter var(--transition-duration);
    }
  }

  &__placeholder {
    display: grid;
    place-items: center;
    height: 100%;
    padding: var(--space-4);
    font-family: var(--display-font-family);
    font-size: 4rem;
    text-align: center;
  }

  &__body {
    padding-block: var(--space-4);

    h3 {
      &:not(:last-child) {
        margin-block-end: var(--space-2);
      }
    }

    p {
      color: var(--color-fg-muted);

      &:not(:last-child) {
        margin-block-end: var(--space-3);
      }
    }

    strong {
      color: var(--color-fg);
    }
  }

  &__techs {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);

    &:not(:first-child) {
      margin-block-start: var(--space-4);
    }

    > li {
      border: 1px solid var(--color-border);
      border-radius: var(--radius-32);
      padding: rem(6) var(--space-3) var(--space-1);
      font-size: var(--text-xs);
      line-height: 1.2;
    }
  }

  &__view {
    display: inline-block;
    text-decoration: underline;
    text-underline-offset: 0.2em;

    &:not(:first-child) {
      margin-block-start: var(--space-5);
    }
  }

  a.project-card__link {
    @include hover {
      img {
        filter: grayscale(0);
      }
    }

    &:focus-visible {
      outline: 1px solid var(--color-fg);
      outline-offset: var(--space-1);

      img {
        filter: grayscale(0);
      }
    }
  }
}
</style>
