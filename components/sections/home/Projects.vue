<template>
  <section id="work" class="portfolio-section" aria-labelledby="work-title">
    <div class="container">
      <p class="eyebrow">Portfolio</p>
      <h2 id="work-title">Selected work</h2>
      <p class="section-intro">A selection of websites and interfaces I have worked on.</p>

      <ul v-if="projects.length" id="project-list" class="projects-grid">
        <li v-for="project in visibleProjects" :key="project.id">
          <ProjectCard :project="project" />
        </li>
      </ul>
      <p v-else class="section-intro" role="status">Project examples are temporarily unavailable. Please get in touch for relevant work.</p>

      <button v-if="projects.length > featuredCount" class="action-link projects-more" type="button" aria-controls="project-list" :aria-expanded="showAll" @click="showAll = !showAll">
        {{ showAll ? 'Show selected work' : `View all ${projects.length} projects` }}
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { PortfolioProject } from '~/types/project';
import ProjectCard from '~/components/general/ProjectCard.vue';

const props = defineProps<{ projects: PortfolioProject[] }>();
const featuredCount = 6;
const showAll = ref(false);
const visibleProjects = computed(() => showAll.value ? props.projects : props.projects.slice(0, featuredCount));
</script>

<style lang="scss">
.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2.5rem 1.25rem;
  margin-top: 2rem;

  @media (max-width: 48rem) { grid-template-columns: 1fr; }
}
.projects-more { margin-top: 2rem; cursor: pointer; }
</style>
