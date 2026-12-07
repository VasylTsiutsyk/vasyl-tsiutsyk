<template>
  <section class="portfolio-section stats-section" aria-label="Experience at a glance">
    <div class="container">
      <ul class="stats-section__grid">
        <li v-for="stat in statistics" :key="stat.label">
          <strong>{{ stat.value }}+</strong>
          <span>{{ stat.label }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { CAREER_START_DATE, COMPLETED_PROJECTS, SATISFIED_CLIENTS } from '~/constants/stats';

const today = new Date();
const anniversaryPassed = today.getMonth() + 1 > CAREER_START_DATE.month
  || (today.getMonth() + 1 === CAREER_START_DATE.month && today.getDate() >= CAREER_START_DATE.day);
const experienceYears = today.getFullYear() - CAREER_START_DATE.year - Number(!anniversaryPassed);
const statistics = [
  { value: experienceYears, label: 'years of experience' },
  { value: COMPLETED_PROJECTS, label: 'projects completed' },
  { value: SATISFIED_CLIENTS, label: 'clients worked with' },
];
</script>

<style lang="scss">
.stats-section {
  border-block: 1px solid var(--color-gray-blur);
  &__grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 2rem; }
  li { display: flex; flex-direction: column; gap: 0.5rem; }
  strong { font-family: var(--display-font-family); font-size: clamp(3rem, 7vw, 6rem); font-weight: 400; line-height: 1; }
  span { color: var(--color-gray); }
  @media (max-width: 37.5rem) { &__grid { grid-template-columns: 1fr; } }
}
</style>
