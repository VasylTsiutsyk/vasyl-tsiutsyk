<template>
  <header class="site-header">
    <div class="site-header__container container">
      <div class="site-header__wrap">
        <div class="site-header__row">
          <a class="site-header__brand" href="#top" aria-label="Vasyl Tsiutsyk, back to top">VT.</a>

          <nav class="site-header__nav" aria-label="Main navigation">
            <ul class="site-header__links">
              <li v-for="link in navigationLinks" :key="link.href">
                <a :href="link.href">{{ link.label }}</a>
              </li>
            </ul>
          </nav>

          <ThemeControl />
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import ThemeControl from '~/components/forms/ThemeControl.vue';

const navigationLinks = [
  {
    href: '#work',
    label: 'Work',
  },
  {
    href: '#services',
    label: 'Services',
  },
  {
    href: '#about',
    label: 'About',
  },
  {
    href: '#contact',
    label: 'Contact',
  },
] as const;
</script>

<style lang="scss" scoped>
@use '@/assets/styles/base/mixins' as *;

.site-header {
  position: sticky;
  z-index: 99;
  top: 0;
  border-bottom: 1px solid var(--color-border);
  background-color: var(--color-bg);
  color: var(--color-fg);
  overflow: hidden;
  transition:
    background-color var(--transition-duration),
    color var(--transition-duration);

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

    @include respond-below(md) {
      flex-wrap: wrap;
      gap: var(--space-4);
    }
  }

  &__nav {
    @include respond-below(md) {
      order: 3;
      width: 100%;
    }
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
      gap: var(--space-3);
      justify-content: space-between;
    }
  }
}
</style>
