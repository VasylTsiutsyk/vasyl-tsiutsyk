<template>
  <section id="services" class="portfolio-section" aria-labelledby="services-title">
    <div class="container">
      <p class="eyebrow">What I can help with</p>
      <h2 id="services-title">Frontend support for your projects</h2>
      <div class="services-grid">
        <article>
          <span aria-hidden="true">01</span>
          <h3>Design to HTML</h3>
          <p>Responsive pages and components built with semantic HTML, CSS, and JavaScript.</p>
        </article>
        <article>
          <span aria-hidden="true">02</span>
          <h3>Vue and Nuxt</h3>
          <p>Application interfaces and reusable components for Vue and Nuxt projects.</p>
        </article>
        <article>
          <span aria-hidden="true">03</span>
          <h3>Team collaboration</h3>
          <p>Remote frontend support for an agency or product team's existing workflow.</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style lang="scss">
.services-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 2rem;

  article { border: 1px solid var(--color-gray-blur); padding: clamp(1.25rem, 3vw, 2rem); }
  span { color: var(--color-gray); }
  h3 { margin-block: 2rem 0.75rem; }
  p { color: var(--color-gray); }
  @media (max-width: 48rem) { grid-template-columns: 1fr; }
}
</style>
