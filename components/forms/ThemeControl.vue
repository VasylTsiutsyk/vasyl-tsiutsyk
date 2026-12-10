<template>
  <label class="theme-control">
    <input v-model="isLightTheme" type="checkbox" class="theme-control__input" aria-label="Light theme" />

    <span class="theme-control__track" aria-hidden="true">
      <span class="theme-control__thumb"></span>

      <svg class="theme-control__icon theme-control__icon--sun" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="4" />
        <path
          d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
        />
      </svg>

      <svg class="theme-control__icon theme-control__icon--moon" viewBox="0 0 24 24" fill="none">
        <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z" />
      </svg>
    </span>
  </label>
</template>

<script setup lang="ts">
type Theme = 'dark' | 'light';

const theme = ref<Theme>('dark');
let systemThemeQuery: MediaQueryList | undefined;

const isLightTheme = computed({
  get: () => theme.value === 'light',
  set: (isLight: boolean) => {
    theme.value = isLight ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme.value;

    try {
      localStorage.setItem('theme', theme.value);
    } catch {
      // The theme remains active for this visit when storage is unavailable.
    }
  },
});

function syncSystemTheme() {
  const selectedTheme = document.documentElement.dataset.theme;
  theme.value = selectedTheme === 'light' || (!selectedTheme && systemThemeQuery?.matches) ? 'light' : 'dark';
}

onMounted(() => {
  systemThemeQuery = window.matchMedia('(prefers-color-scheme: light)');
  syncSystemTheme();
  systemThemeQuery.addEventListener('change', syncSystemTheme);
});

onUnmounted(() => {
  systemThemeQuery?.removeEventListener('change', syncSystemTheme);
});
</script>

<style lang="scss" scoped>
.theme-control {
  position: relative;
  display: grid;
  place-items: center;
  cursor: pointer;

  &__input {
    position: absolute;
    z-index: 1;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    cursor: pointer;

    &:checked + .theme-control__track .theme-control__thumb {
      transform: translateX(0);
    }

    &:checked + .theme-control__track .theme-control__icon--sun,
    &:not(:checked) + .theme-control__track .theme-control__icon--moon {
    }

    &:focus-visible {
      + .theme-control__track {
        outline: 2px dashed var(--color-fg);
        outline-offset: 3px;
      }
    }
  }

  &__track {
    position: relative;
    display: block;
    border-radius: var(--radius-32);
    width: var(--space-14);
    height: var(--space-8);
    background-color: var(--color-fg);
    color: var(--color-fg);
  }

  &__thumb {
    --size: var(--space-6);

    position: absolute;
    inset-block-start: var(--space-1);
    inset-inline-start: var(--space-1);
    border-radius: 50%;
    width: var(--space-6);
    height: var(--space-6);
    background-color: var(--color-bg);
    transform: translateX(var(--size));
    transition: transform var(--transition-duration-short);
  }

  &__icon {
    --size: var(--space-4);

    position: absolute;
    z-index: 1;
    inset-block-start: var(--space-2);
    width: var(--size);
    height: var(--size);
    fill: none;
    stroke: currentColor;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-width: 2;

    &--sun {
      inset-inline-start: var(--space-2);
    }

    &--moon {
      inset-inline-end: var(--space-2);
    }
  }
}
</style>
