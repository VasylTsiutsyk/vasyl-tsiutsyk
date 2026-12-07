<template>
  <section id="top" class="hero" aria-labelledby="hero-title">
    <div class="container hero__inner">
      <p class="eyebrow">Vasyl Tsiutsyk · Frontend developer</p>
      <h1 id="hero-title">Frontend for agencies &amp; product teams</h1>
      <p class="hero__lead">
        I specialize in professional, responsive, accessible, and semantic HTML/CSS implementation,
        alongside Vue and Nuxt frontend development.
      </p>
      <div class="hero__actions">
        <a class="action-link action-link--primary" href="#contact">Discuss a project</a>
        <a class="action-link" href="#work">View selected work</a>
      </div>
      <ul class="hero__capabilities" aria-label="Areas of work">
        <li>Accessible HTML / CSS</li>
        <li>Vue / Nuxt frontend</li>
        <li>Responsive layouts</li>
      </ul>
    </div>
  </section>
</template>

<style lang="scss">
.hero {
  padding-block: clamp(3.5rem, 6vw, 6rem) clamp(3.5rem, 6vw, 5rem);

  &__inner { max-width: 70rem; }
  h1 { max-width: 18ch; font-size: clamp(3rem, 6.2vw, 6.5rem); text-transform: uppercase; }
  &__lead { max-width: 42rem; margin-top: 2rem; font-size: clamp(1.125rem, 2vw, 1.5rem); }
  &__actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 2rem; }
  &__capabilities { display: flex; flex-wrap: wrap; gap: 0.75rem 1.5rem; margin-top: 3rem; color: var(--color-gray); font-size: 0.875rem; }
}
</style>
