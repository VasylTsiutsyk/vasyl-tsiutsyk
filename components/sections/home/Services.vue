<template>
  <section id="services" class="services" aria-labelledby="services-title">
    <div class="services__container container">
      <div class="services__wrap">
        <p class="services__eyebrow eyebrow">What I can help with</p>
        <h2 id="services-title" class="services__title">Frontend support for your projects</h2>

        <div class="services__grid">
          <article class="services__card">
            <span class="services__number" aria-hidden="true">01</span>
            <h3 class="services__card-title">Semantic HTML & CSS</h3>
            <p class="services__description">Responsive, accessible pages and components built from designs.</p>
          </article>
          <article class="services__card">
            <span class="services__number" aria-hidden="true">02</span>
            <h3 class="services__card-title">Vue and Nuxt</h3>
            <p class="services__description">Application interfaces and reusable components for Vue and Nuxt projects.</p>
          </article>
          <article class="services__card">
            <span class="services__number" aria-hidden="true">03</span>
            <h3 class="services__card-title">Team collaboration</h3>
            <p class="services__description">Remote frontend support for an agency or product team's existing workflow.</p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/base/mixins' as *;

.services {
  &__wrap {
    padding-block: clamp(3.5rem, 6vw, 6rem);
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

  &__card {
    border: 1px solid var(--color-gray-blur);
    padding: clamp(var(--space-5), 3vw, var(--space-8));
  }

  &__number,
  &__description {
    color: var(--color-gray);
  }

  &__card-title {
    margin-block: var(--space-8) var(--space-3);
  }
}
</style>
