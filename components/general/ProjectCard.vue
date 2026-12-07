<template>
  <article class="project-card">
    <a v-if="project.link" class="project-card__link" :href="project.link" :target="external ? '_blank' : undefined" :rel="external ? 'noopener noreferrer' : undefined" :aria-label="`View ${project.title}${external ? ' (opens in a new tab)' : ''}`">
      <ProjectCardContent :project="project" />
    </a>
    <div v-else class="project-card__link">
      <ProjectCardContent :project="project" />
    </div>
  </article>
</template>

<script setup lang="ts">
import type { PortfolioProject } from '~/types/project';
import ProjectCardContent from '~/components/general/ProjectCardContent.vue';

const props = defineProps<{ project: PortfolioProject }>();
const external = computed(() => /^https?:\/\//i.test(props.project.link ?? ''));
</script>

<style lang="scss">
.project-card {
  height: 100%;

  &__link { display: block; height: 100%; color: inherit; text-decoration: none; }
  a.project-card__link:hover img, a.project-card__link:focus-visible img { filter: grayscale(0); }
  a.project-card__link:focus-visible { outline: 2px solid var(--color-white); outline-offset: 4px; }
}
</style>
