<template>
  <section id="contact" class="portfolio-section contact-section" aria-labelledby="contact-title">
    <div class="container">
      <p class="eyebrow">Contact</p>
      <h2 id="contact-title">Have a frontend project in mind?</h2>
      <p class="section-intro">Tell me about the scope, timeline, and the team you are working with.</p>
      <div class="contact-section__actions">
        <a class="action-link action-link--primary" href="https://telegram.me/tsiutsyk" target="_blank" rel="noopener noreferrer">Message me on Telegram <span class="sr-only">(opens in a new tab)</span></a>
        <a class="action-link" href="https://www.linkedin.com/in/vasyl-tsiutsyk-85147317b/" target="_blank" rel="noopener noreferrer">Connect on LinkedIn <span class="sr-only">(opens in a new tab)</span></a>
      </div>
      <p class="contact-section__secondary">You can also review my code on <a href="https://github.com/VasylTsiutsyk" target="_blank" rel="noopener noreferrer">GitHub <span class="sr-only">(opens in a new tab)</span></a>.</p>
    </div>
  </section>
</template>

<style lang="scss">
.contact-section {
  border-top: 1px solid var(--color-gray-blur);
  h2 { max-width: 17ch; }
  &__actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 2rem; }
  &__secondary { margin-top: 2rem; color: var(--color-gray); }
  &__secondary a { color: var(--color-white); text-underline-offset: 0.2em; }
}
</style>
