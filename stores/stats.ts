import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { CAREER_START_DATE, COMPLETED_PROJECTS, SATISFIED_CLIENTS } from '~/constants/stats';

export const useStatsStore = defineStore('stats', () => {
  const completedProjects = ref(COMPLETED_PROJECTS);
  const satisfiedClients = ref(SATISFIED_CLIENTS);

  const yearsOfExperience = computed(() => {
    const today = new Date();
    const years = today.getFullYear() - CAREER_START_DATE.year;
    const currentMonth = today.getMonth() + 1;
    const anniversaryHasPassed =
      currentMonth > CAREER_START_DATE.month || (currentMonth === CAREER_START_DATE.month && today.getDate() >= CAREER_START_DATE.day);

    return years - Number(!anniversaryHasPassed);
  });

  const statistics = computed(() => [
    {
      id: 'experience',
      value: yearsOfExperience.value,
      label: 'years of experience',
    },
    {
      id: 'projects',
      value: completedProjects.value,
      label: 'projects completed',
    },
    {
      id: 'clients',
      value: satisfiedClients.value,
      label: 'satisfied clients',
    },
  ]);

  return {
    completedProjects,
    satisfiedClients,
    yearsOfExperience,
    statistics,
  };
});
