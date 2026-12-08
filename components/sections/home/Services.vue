<template>
  <section id="services" class="section-services" aria-labelledby="services-title">
    <div class="section-services__container container">
      <div class="section-services__wrap">
        <p class="section-services__eyebrow eyebrow">What I can help with</p>

        <h2 id="services-title" class="section-services__title">Frontend support for your projects</h2>

        <div class="section-services__grid">
          <ServiceCard
            v-for="card in serviceCards"
            :key="card.number"
            :number="card.number"
            :title="card.title"
            :description="card.description"
          />
        </div>

        <div class="section-services__collaboration">
          <h3 class="section-services__collaboration-title">Ways to work together</h3>

          <div class="section-services__collaboration-copy">
            <p>
              I'm open to <strong>full-time</strong> and <strong>part-time</strong> roles,
              <strong>standalone projects</strong>, <br />
              and <strong>joining an existing team</strong>.
            </p>

            <p>I work from Figma and Adobe XD designs to build responsive, accessible frontend interfaces.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import ServiceCard from '~/components/general/ServiceCard.vue';

const serviceCards = [
  {
    number: '01',
    title: 'Semantic HTML & CSS',
    description: 'Responsive, accessible pages and components built from designs.',
  },
  {
    number: '02',
    title: 'Vue and Nuxt',
    description: 'Application interfaces and reusable components for Vue and Nuxt projects.',
  },
  {
    number: '03',
    title: 'Team collaboration',
    description: "Remote frontend support for an agency or product team's existing workflow.",
  },
] as const;
</script>

<style lang="scss" scoped>
@use '@/assets/styles/base/mixins' as *;

.section-services {
  position: relative;
  overflow: hidden;

  &__wrap {
    padding-block: var(--section-py);
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--space-4);

    &:not(:first-child) {
      margin-block-start: var(--space-8);
    }

    @include respond-below(sm) {
      grid-template-columns: 1fr;
    }
  }

  &__collaboration {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
    gap: var(--space-6);
    border-top: 1px solid var(--color-gray-blur);
    padding-block-start: var(--space-8);

    &:not(:first-child) {
      margin-block-start: var(--space-12);
    }

    @include respond-below(sm) {
      grid-template-columns: 1fr;
    }
  }

  &__collaboration-title {
    font-size: clamp(var(--text-2xl), 3vw, 2rem);
  }

  &__collaboration-copy {
    max-width: 42rem;
    font-size: var(--text-lg);
    color: var(--color-fg-muted);

    > p {
      &:not(:last-child) {
        margin-block-end: var(--space-4);
      }

      strong {
        color: var(--color-fg);
      }
    }
  }
}
</style>
