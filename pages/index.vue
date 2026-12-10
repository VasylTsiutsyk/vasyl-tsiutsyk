<template>
  <main id="main-content">
    <HeroSection />

    <StatsSection />

    <ProjectsSection :projects="sortedProjects" />

    <ServicesSection />

    <TechnologiesSection />

    <AboutSection />

    <CtaSection />
  </main>
</template>

<script setup lang="ts">
import type { PortfolioProject } from '~/types/project';

import HeroSection from '~/components/sections/home/Hero.vue';
import ProjectsSection from '~/components/sections/home/Projects.vue';
import StatsSection from '~/components/sections/home/Stats.vue';
import ServicesSection from '~/components/sections/home/Services.vue';
import TechnologiesSection from '~/components/sections/home/Technologies.vue';
import AboutSection from '~/components/sections/home/About.vue';
import CtaSection from '~/components/sections/home/Cta.vue';

const { data: projects } = await useFetch<PortfolioProject[]>('/api/projects', {
  default: () => [],
});

const sortedProjects = computed(() =>
  [...projects.value].sort((a, b) => (a.priority ?? Number.MAX_SAFE_INTEGER) - (b.priority ?? Number.MAX_SAFE_INTEGER)),
);
</script>
