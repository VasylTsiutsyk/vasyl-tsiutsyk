<template>
  <header class="site-header">
    <div class="site-header__container container">
      <div class="site-header__wrap">
        <div class="site-header__row">
          <a class="site-header__brand" href="#top" aria-label="Vasyl Tsiutsyk, back to top">VT.</a>

          <nav aria-label="Main navigation">
            <ul class="site-header__links">
              <li>
                <a href="#work">Work</a>
              </li>

              <li>
                <a href="#services">Services</a>
              </li>

              <li>
                <a href="#about">About</a>
              </li>

              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  </header>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/base/mixins' as *;

.site-header {
  position: sticky;
  z-index: 99;
  top: 0;
  border-bottom: 1px solid var(--color-gray-blur);
  background-color: var(--color-black-sinister);
  color: var(--color-white);
  overflow: hidden;

  &__wrap {
    padding-block: var(--space-6);

    @include respond-below(md) {
      padding-block: var(--space-3);
    }
  }

  &__row {
    display: flex;
    align-items: center;
    gap: var(--space-6);
    justify-content: space-between;
  }

  &__brand {
    font-family: var(--display-font-family);
    font-size: 1.75rem;
    line-height: 1;
  }

  &__links {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-6);

    @include respond-below(sm) {
      gap: var(--space-5);
    }
  }
}
</style>
