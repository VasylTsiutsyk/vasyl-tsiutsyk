<template>
  <section id="work" class="section-projects" aria-labelledby="work-title">
    <div class="section-projects__container container">
      <div class="section-projects__wrap">
        <p class="section-projects__eyebrow eyebrow">Portfolio</p>

        <h2 id="work-title" class="section-projects__title">Selected work</h2>

        <p class="section-projects__intro">A selection of websites and interfaces I have worked on.</p>

        <ul v-if="projects.length" id="project-list" class="section-projects__grid">
          <li v-for="project in visibleProjects" :key="project.id" class="section-projects__item">
            <ProjectCard :project="project" />
          </li>
        </ul>

        <p v-else class="section-projects__empty" role="status">
          Project examples are temporarily unavailable. Please get in touch for relevant work.
        </p>

        <button
          v-if="projects.length > featuredCount"
          type="button"
          aria-controls="project-list"
          :aria-expanded="showAll"
          class="section-projects__more action-link"
          @click="showAll = !showAll"
        >
          {{ showAll ? 'Show selected work' : `View all ${projects.length} projects` }}
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { PortfolioProject } from '~/types/project';
import ProjectCard from '~/components/general/ProjectCard.vue';

const props = defineProps<{ projects: PortfolioProject[] }>();
const featuredCount = 6;
const showAll = ref(false);
const visibleProjects = computed(() => (showAll.value ? props.projects : props.projects.slice(0, featuredCount)));
</script>

<style lang="scss" scoped>
@use '@/assets/styles/base/mixins' as *;

.section-projects {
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

  &__intro,
  &__empty {
    max-width: 42rem;
    font-size: var(--text-lg);
    color: var(--color-fg-muted);

    &:not(:first-child) {
      margin-block-start: var(--space-4);
    }
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-12) var(--space-5);

    &:not(:first-child) {
      margin-block-start: var(--space-8);
    }

    @include respond-below(sm) {
      grid-template-columns: 1fr;
    }
  }

  &__more {
    &:not(:first-child) {
      margin-block-start: var(--space-8);
    }
  }
}
</style>
