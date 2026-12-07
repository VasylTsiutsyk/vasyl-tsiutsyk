<template>
  <header class="site-header">
    <div class="container site-header__inner">
      <a class="site-header__brand" href="#top" aria-label="Vasyl Tsiutsyk, back to top">VT.</a>
      <nav aria-label="Main navigation">
        <ul class="site-header__links">
          <li><a href="#work">Work</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style lang="scss">
.site-header {
  position: sticky;
  z-index: 50;
  top: 0;
  border-bottom: 1px solid var(--color-gray-blur);
  background: var(--color-black-sinister);

  &__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    min-height: 4.5rem;
  }

  &__brand {
    font-family: var(--display-font-family);
    font-size: 1.75rem;
    line-height: 1;
  }

  &__links { display: flex; flex-wrap: wrap; align-items: center; gap: 0.25rem 1.5rem; }
  &__links a { padding-block: 0.75rem; color: var(--color-gray); transition: color 0.2s ease; }
  &__links a:hover, &__links a:focus-visible { color: var(--color-white); }
  &__links a:focus-visible, &__brand:focus-visible { outline: 2px solid var(--color-white); outline-offset: 3px; }

  @media (max-width: 37.5rem) {
    &__inner { flex-wrap: wrap; gap: 0; padding-block: 0.75rem; }
    nav { width: 100%; }
    &__links { justify-content: space-between; gap: 0.5rem; }
    &__links a { padding-block: 0.5rem; font-size: 0.875rem; }
  }
}

@media (prefers-reduced-motion: reduce) {
  .site-header__links a { transition: none; }
}
</style>
