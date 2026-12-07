<template>
  <div class="project-card__media">
    <img v-if="project.imageUrl" :src="project.imageUrl" :alt="`Screenshot of ${project.title}`" width="720" height="405" loading="lazy" decoding="async" />
    <span v-else class="project-card__placeholder" aria-hidden="true">{{ project.title }}</span>
  </div>
  <div class="project-card__body">
    <h3>{{ project.title }}</h3>
    <p v-if="project.summary">{{ project.summary }}</p>
    <p v-if="project.role" class="project-card__detail"><strong>My role:</strong> {{ project.role }}</p>
    <p v-if="project.outcome" class="project-card__detail"><strong>Outcome:</strong> {{ project.outcome }}</p>
    <ul v-if="project.technologies.length" class="project-card__techs" aria-label="Technologies used">
      <li v-for="technology in project.technologies" :key="technology">{{ technology }}</li>
    </ul>
    <span v-if="project.link" class="project-card__view">View project <span aria-hidden="true">↗</span></span>
  </div>
</template>

<script setup lang="ts">
import type { PortfolioProject } from '~/types/project';
defineProps<{ project: PortfolioProject }>();
</script>

<style lang="scss">
.project-card {
  &__media { aspect-ratio: 16 / 9; overflow: hidden; background: #292b25; }
  &__media img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: top; filter: grayscale(60%); transition: filter 0.25s ease; }
  &__placeholder { display: grid; height: 100%; place-items: center; padding: 1rem; text-align: center; }
  &__body { padding-block: 1rem; }
  &__body h3 { margin-bottom: 0.5rem; }
  &__body p { margin-bottom: 0.75rem; color: var(--color-gray); }
  &__detail strong { color: var(--color-white); }
  &__techs { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1rem; }
  &__techs li { border: 1px solid var(--color-gray-blur); border-radius: 2rem; padding: 0.25rem 0.75rem; font-size: 0.75rem; }
  &__view { display: inline-block; margin-top: 1rem; text-decoration: underline; text-underline-offset: 0.2em; }
}
@media (prefers-reduced-motion: reduce) { .project-card__media img { transition: none; } }
</style>
