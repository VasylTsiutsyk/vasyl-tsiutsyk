<template>
  <section id="about" class="portfolio-section" aria-labelledby="about-title">
    <div class="container">
      <p class="eyebrow">About</p>
      <h2 id="about-title">Experience</h2>
      <p class="section-intro">
        I focus on responsive, accessible, semantic HTML/CSS implementation and Vue/Nuxt frontend development.
        Since September 2020, I have also worked independently with selected clients alongside my team roles.
      </p>

      <ol class="experience-list">
        <li>
          <div class="experience-list__period"><time datetime="2024-10">Oct 2024</time> — Present</div>
          <div>
            <h3>EasyBase</h3>
            <p>Frontend Lead · Vue 2, Nuxt 2, Nuxt 4</p>
          </div>
        </li>
        <li>
          <div class="experience-list__period"><time datetime="2020-09">Sep 2020</time> — Present</div>
          <div>
            <h3>Freelance</h3>
            <p>Frontend development for selected clients, including companies.</p>
          </div>
        </li>
        <li>
          <div class="experience-list__period"><time datetime="2021-05">May 2021</time> — <time datetime="2023-09">Sep 2023</time></div>
          <div>
            <h3>Dedicated Lab</h3>
            <p>HTML coder / Frontend Developer · Vue 2</p>
          </div>
        </li>
        <li>
          <div class="experience-list__period"><time datetime="2020-11">Nov 2020</time> — <time datetime="2021-05">May 2021</time></div>
          <div>
            <h3>Sphere Partners</h3>
            <p>HTML coder</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style lang="scss">
.experience-list {
  max-width: 68rem;
  margin-top: 2.5rem;

  li {
    display: grid;
    grid-template-columns: minmax(11rem, 1fr) minmax(0, 2fr);
    gap: 0.75rem 2rem;
    border-top: 1px solid var(--color-gray-blur);
    padding-block: 1.5rem;
  }

  li:last-child { border-bottom: 1px solid var(--color-gray-blur); }
  &__period, p { color: var(--color-gray); }
  h3 { margin-bottom: 0.5rem; }

  @media (max-width: 37.5rem) {
    li { grid-template-columns: 1fr; }
  }
}
</style>
