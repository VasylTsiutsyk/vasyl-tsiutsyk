<template>
  <article class="project-card" :class="{ _clickable: projectLink }" @click.prevent="navigateToProject">
    <img
      :src="project.imgUrl"
      :alt="project.data.title"
      width="348"
      height="196"
      loading="lazy"
      decoding="async"
      class="project-card__img"
    />

    <div class="project-card__overlay">
      <h3 class="project-card__title">{{ project.data.title }}</h3>

      <ul class="project-card__techs">
        <li v-for="technology in project.data.technologies">
          {{ technology.technology }}
        </li>
      </ul>
    </div>
  </article>
</template>

<script setup>
const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
});

const router = useRouter();

const projectLink = computed(() => props.project?.data?.link);

function navigateToProject() {
  const link = projectLink.value;
  if (link) {
    if (link.startsWith('http://') || link.startsWith('https://')) {
      window.open(link, '_blank');
    } else {
      router.push(link);
    }
  }
}
</script>

<style lang="scss">
@use 'assets/styles/base/functions' as *;
@use 'assets/styles/base/mixins' as *;

.project-card {
  position: relative;
  display: block;
  padding-bottom: 56.25%;
  overflow: hidden;

  &._clickable {
    cursor: pointer;
  }

  &:hover {
    .project-card__img {
      filter: none;
    }

    .project-card__overlay {
      visibility: visible;
      opacity: 1;
    }
  }

  &__img {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    filter: grayscale(80%);
    transition: filter var(--transition-duration-primary);
  }

  &__overlay {
    position: absolute;
    z-index: 9;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    padding: var(--space-3);
    background-color: rgba(0, 0, 0, 0.75);
    backdrop-filter: blur(var(--space-1));
    visibility: hidden;
    opacity: 0;
    transition:
      visibility var(--transition-duration-primary),
      opacity var(--transition-duration-primary);
  }

  &__title {
    font-size: var(--text-lg);

    &:not(:last-child) {
      margin-block-end: var(--space-3);
    }
  }

  &__techs {
    list-style: disc outside;
    padding-inline-start: var(--space-4);
    font-size: var(--text-sm);
  }
}
</style>
