<template>
  <section id="contact" class="section-cta" aria-labelledby="contact-title">
    <div class="section-cta__container container">
      <div class="section-cta__wrap">
        <p class="section-cta__eyebrow eyebrow">Contact</p>

        <h2 id="contact-title" class="section-cta__title">Have a frontend project in mind?</h2>

        <p class="section-cta__intro">Tell me about the scope, timeline, and the team you are working with.</p>

        <div class="section-cta__actions">
          <a
            :href="SOCIAL_LINKS.telegram"
            target="_blank"
            rel="noopener noreferrer"
            class="action-link action-link--primary"
          >
            <span>Message me on Telegram</span>
            <span class="sr-only">(opens in a new tab)</span>
          </a>

          <a :href="SOCIAL_LINKS.linkedin" target="_blank" rel="noopener noreferrer" class="action-link">
            <span>Connect on LinkedIn</span>
            <span class="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        <p class="section-cta__secondary">
          You can also review my code on
          <a :href="SOCIAL_LINKS.github" target="_blank" rel="noopener noreferrer">
            <span>GitHub</span>
            <span class="sr-only">(opens in a new tab)</span>
          </a>
          .
        </p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { SOCIAL_LINKS } from '~/constants/social';
</script>

<style lang="scss" scoped>
@use '@/assets/styles/base/mixins' as *;

.section-cta {
  position: relative;
  border-top: 1px solid var(--color-border);
  overflow: hidden;

  &__wrap {
    padding-block: var(--section-py);
  }

  &__eyebrow {
    &:not(:last-child) {
      margin-block-end: var(--space-2);
    }
  }

  &__title {
    max-width: 17ch;
  }

  &__intro {
    max-width: 42rem;
    font-size: var(--text-lg);
    color: var(--color-fg-muted);

    &:not(:first-child) {
      margin-block-start: var(--space-4);
    }
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-4);

    @include respond-below(sm) {
      flex-direction: column;
    }

    &:not(:first-child) {
      margin-block-start: var(--space-8);
    }
  }

  &__secondary {
    color: var(--color-fg-muted);

    &:not(:first-child) {
      margin-block-start: var(--space-8);
    }

    > a {
      text-decoration: underline;
      text-underline-offset: 0.2em;
      color: var(--color-fg);

      @include hover {
        text-decoration: none;
      }
    }
  }
}
</style>
