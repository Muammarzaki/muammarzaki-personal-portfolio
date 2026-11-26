<script setup lang="ts">
import experience from '@/assets/json/experience.json'

usePageSeo({
  title: 'Experience',
  description:
    'Explore Muammar Zaki’s professional experience in backend engineering and Android development, from undergraduate gRPC research and hackathon awards to leading software projects.',
  imageAlt: 'Muammar Zaki — Software Engineering Experience',
  keywords: [
    'Muammar Zaki',
    'software engineering experience',
    'backend engineering',
    'Android development',
    'gRPC research',
    'Kotlin',
    'software projects',
  ],
})
</script>

<template>
  <BlackContainer show-rings>
    <section class="page-hero" aria-labelledby="experience-page-title">
      <div class="page-hero-inner">
        <p class="eyebrow-mono page-hero-eyebrow">EIGHT ENTRIES, 2024 - 2026</p>
        <h1 id="experience-page-title" class="page-hero-title heading-display">
          MY EXPERIENCE
        </h1>
        <p class="page-hero-subtitle prose-pretty">
          Research, competition, internship, campus and design work across Android and backend engineering.
        </p>
      </div>
    </section>
  </BlackContainer>

  <section class="experience-timeline" aria-label="Experience timeline">
    <ExperienceCard
      v-for="(exp, index) in experience"
      :key="exp.id"
      :period="exp.period"
      :category="exp.category"
      :title="exp.title"
      :subtitle="exp.subtitle"
      :badge="exp.badge"
      :description="exp.description"
      :details="exp.details"
      :tags="exp.tags"
      :github="exp.github"
      :website="exp.website"
      :is-last="index === experience.length - 1"
    />
  </section>
</template>

<style scoped>
.page-hero {
  position: relative;
  padding: 3rem var(--gutter-inline) 3.5rem;
}

.page-hero-inner {
  position: relative;
  max-inline-size: var(--container-max);
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.page-hero-eyebrow {
  margin: 0;
  color: #a3a3a3;
}

.page-hero-title {
  margin: 0;
  font-size: clamp(2rem, 1rem + 4.6vw, 5rem);
  line-height: 0.98;
  color: #ffffff;
}

.page-hero-subtitle {
  margin: 0;
  max-inline-size: 38rem;
  font-size: clamp(0.9375rem, 0.9rem + 0.3vw, 1.125rem);
  line-height: 1.7;
  font-weight: 500;
  color: #d4d4d4;
}

.experience-timeline {
  max-inline-size: var(--container-max);
  width: 100%;
  margin-inline: auto;
  padding: 3rem var(--gutter-inline) 4rem;
  display: flex;
  flex-direction: column;
}
</style>