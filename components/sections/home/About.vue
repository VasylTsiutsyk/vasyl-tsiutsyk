<template>
  <section id="about" class="portfolio-section" aria-labelledby="about-title">
    <div class="container">
      <p class="eyebrow">About</p>
      <h2 id="about-title">A frontend partner for your team</h2>
      <div class="about-grid">
        <p>
          I have worked in frontend development since 2020. My focus is translating designs into
          responsive interfaces and developing websites with Vue and Nuxt.
        </p>
        <div>
          <h3>Core tools</h3>
          <p>HTML, CSS, SCSS, JavaScript, Vue, Nuxt, Git, Vite, and Webpack.</p>
          <h3>Languages</h3>
          <p>Ukrainian (native) and English (intermediate).</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss">
.about-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem 4rem;
  margin-top: 2rem;
  max-width: 62rem;
  font-size: 1.125rem;

  h3 { margin-bottom: 0.5rem; }
  h3:not(:first-child) { margin-top: 1.5rem; }
  @media (max-width: 48rem) { grid-template-columns: 1fr; }
}
</style>
