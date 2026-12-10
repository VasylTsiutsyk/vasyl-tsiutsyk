<template>
  <article class="service-card">
    <span class="service-card__number" aria-hidden="true">{{ number }}</span>

    <h3 class="service-card__title">{{ title }}</h3>

    <div class="service-card__desc-text">
      <p>{{ description }}</p>
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  number: string;
  title: string;
  description: string;
}>();
</script>

<style lang="scss" scoped>
@use '@/assets/styles/base/mixins' as *;
@use '@/assets/styles/base/functions' as *;

.service-card {
  display: block;
  border: 1px solid var(--color-border);
  padding: clamp(var(--space-5), 3vw, var(--space-8));
  overflow: hidden;
  transition: border-color var(--transition-duration);

  @include hover {
    border-color: var(--color-border-hover);
  }

  &__number {
    color: var(--color-fg-muted);
  }

  &__title {
    margin-block: var(--space-8) var(--space-3);
  }

  &__desc-text {
    color: var(--color-fg-muted);
  }
}
</style>
