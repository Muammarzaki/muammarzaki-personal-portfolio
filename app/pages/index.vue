<script setup lang="ts">
import socialMedia from '@/data/social_media.json'
import education from '@/data/education.json'
import resumePdf from '@/assets/cv/resume-2026-08-21.pdf?url'

usePageSeo({
  title: 'Muammar Zaki | Backend & Android Engineer',
  description:
    'Muammar Zaki is a software engineer who builds backend systems and Android apps with Spring Boot, NestJS, Kotlin, and Jetpack Compose.',
  imageAlt: 'Muammar Zaki — Backend & Android Engineer',
  keywords: [
    'Muammar Zaki',
    'backend engineer',
    'Android developer',
    'Spring Boot',
    'NestJS',
    'Kotlin',
    'Jetpack Compose',
    'gRPC',
    'REST APIs',
  ],
})

useHead({
  titleTemplate: '%s',
})

const metrics = [
  { value: '3.78', label: 'GPA OF 4.00, CUM LAUDE' },
  { value: '13', label: 'CERTIFICATIONS' },
  { value: '3rd', label: 'MINIHACKATHON 2025' },
  { value: '8', label: 'EXPERIENCES' },
] as const

const focusAreas = [
  'Backend development',
  'Android engineering',
  'gRPC & REST APIs',
  'Clean architecture',
  'Scalable systems',
] as const

const skillGroups = [
  {
    label: 'BACKEND',
    items: ['Spring Boot (Java)', 'NestJS (TypeScript)', 'RESTful APIs', 'gRPC'],
  },
  {
    label: 'MOBILE',
    items: ['Kotlin', 'Jetpack Compose', 'Java', 'Android Studio', 'Material Design'],
  },
  {
    label: 'FRONTEND',
    items: ['Nuxt.js (TypeScript)', 'Vue'],
  },
  {
    label: 'DATA & TOOLS',
    items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Docker', 'Git', 'JetBrains IDEs'],
  },
] as const
</script>

<template>
  <BlackContainer>
    <section class="home-hero" aria-labelledby="home-hero-title">
      <div class="home-hero-copy">
        <h1 id="home-hero-title" class="home-hero-title heading-display">
          MUAMMAR<br>ZAKI
        </h1>
        <p class="home-hero-lead prose-pretty">
          I build backend systems and Android apps with Spring Boot, NestJS, Kotlin, and Jetpack Compose.
        </p>

        <div class="home-hero-actions">
          <NuxtLink to="/experience" class="cta-primary">
            View experience
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </NuxtLink>
          <NuxtLink to="/certification" class="cta-secondary">
            See credentials
          </NuxtLink>

          <ul class="social-list" aria-label="Social links">
            <li v-for="soc in socialMedia" :key="soc.id">
              <a
                :href="soc.url"
                target="_blank"
                rel="noopener noreferrer"
                :aria-label="`${soc.name} profile (opens in a new tab)`"
                class="social-circle"
              >
                <svg v-if="soc.id === 'github'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
                <svg v-else-if="soc.id === 'linkedin'" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="home-hero-visual">
        <div class="orbital-frame">
          <div aria-hidden="true" class="orbital-ring orbital-ring--outer" />
          <div aria-hidden="true" class="orbital-ring orbital-ring--middle" />
          <div aria-hidden="true" class="orbital-ring orbital-ring--inner" />
          <NuxtPicture
            src="/images/illustrations/robot-arm-background.png"
            format="avif,webp"
            width="500"
            height="500"
            sizes="xs:280px sm:380px md:440px lg:500px"
            quality="75"
            :preload="{ fetchPriority: 'high' }"
            :img-attrs="{
              alt: 'Sketch of a robotic arm placing a puzzle-piece block',
              class: 'orbital-illustration',
              fetchpriority: 'high',
              decoding: 'async',
            }"
          />
        </div>
      </div>
    </section>

    <div class="metrics-wrap">
      <ul class="metrics-grid" aria-label="Highlights">
        <li v-for="metric in metrics" :key="metric.label" class="metric-item">
          <div class="metric-value heading-display">{{ metric.value }}</div>
          <div class="metric-label">{{ metric.label }}</div>
        </li>
      </ul>
    </div>
  </BlackContainer>

  <section aria-labelledby="about-title" class="about-section">
    <div class="about-column">
      <p class="eyebrow-mono eyebrow-muted">ABOUT</p>
      <h2 id="about-title" class="section-heading heading-balance">
        Practical, reliable, and always learning
      </h2>
      <p class="about-body prose-pretty">
        Graduating Cum Laude (GPA 3.78/4.00) in Information Technology from UIN Ar-Raniry Banda Aceh, I adapt quickly across backend services, Android engineering, and full-stack web delivery to ship clean, dependable software.
      </p>
      <p class="about-body prose-pretty">
        From designing RESTful APIs and high-throughput gRPC streaming pipelines to building Material Design Android apps with Jetpack Compose, I thrive in collaborative, fast-paced teams focused on solving real problems.
      </p>
      <ul class="skill-pill-list">
        <li v-for="area in focusAreas" :key="area" class="skill-pill">
          {{ area }}
        </li>
      </ul>
    </div>

    <div class="glance-column">
      <p class="eyebrow-mono eyebrow-muted">AT A GLANCE</p>
      <dl class="glance-list">
        <div class="glance-row">
          <dt class="glance-key">BASED IN</dt>
          <dd class="glance-val">Aceh Besar, Aceh, Indonesia</dd>
        </div>

        <div v-for="group in skillGroups" :key="group.label" class="glance-row">
          <dt class="glance-key">{{ group.label }}</dt>
          <dd class="glance-val">
            <ul class="skill-pill-list">
              <li v-for="skill in group.items" :key="skill" class="skill-pill skill-pill--strong">
                {{ skill }}
              </li>
            </ul>
          </dd>
        </div>

        <div class="glance-row">
          <dt class="glance-key">LANGUAGES</dt>
          <dd class="glance-val">Bahasa Indonesia (professional working), Bahasa Aceh (native)</dd>
        </div>

        <div class="glance-row">
          <dt class="glance-key">EMAIL</dt>
          <dd class="glance-val glance-val--email">
            <a href="mailto:muammarzaki2004@gmail.com" class="email-link">
              muammarzaki2004@gmail.com
            </a>
          </dd>
        </div>

        <div class="glance-row">
          <dt class="glance-key">RESUME</dt>
          <dd class="glance-val glance-val--resume">
            <a :href="resumePdf" download="Muammar-Zaki-Resume.pdf" class="resume-download">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <line x1="12" y1="3" x2="12" y2="15" />
                <polyline points="7 10 12 15 17 10" />
              </svg>
              Download PDF
            </a>
          </dd>
        </div>
      </dl>
    </div>
  </section>

  <section aria-labelledby="edu-title" class="education-section">
    <div class="education-inner">
      <div class="education-header">
        <p class="eyebrow-mono eyebrow-muted">EDUCATION</p>
        <h2 id="edu-title" class="section-heading heading-balance">
          Degree and learning path
        </h2>
      </div>

      <div class="education-timeline">
        <EducationCard
          v-for="(edu, index) in education"
          :key="edu.degree"
          :period="edu.period"
          :category="edu.category"
          :degree="edu.degree"
          :institution="edu.institution"
          :logo="edu.logo"
          :details="edu.details"
          :is-last="index === education.length - 1"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.home-hero {
  position: relative;
  max-inline-size: var(--container-max);
  margin-inline: auto;
  padding: 2.5rem var(--gutter-inline) 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2.5rem 3rem;
}

.home-hero-copy {
  flex: 1 1 30rem;
  min-inline-size: 0;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.home-hero-title {
  margin: 0;
  font-size: clamp(2.5rem, 1.2rem + 5vw, 6.25rem);
  line-height: 0.94;
  color: #ffffff;
}

.home-hero-lead {
  margin: 0;
  max-inline-size: 36rem;
  font-size: clamp(1.0625rem, 0.95rem + 0.45vw, 1.3125rem);
  line-height: 1.6;
  font-weight: 500;
  color: #e5e5e5;
}

.home-hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.cta-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  min-block-size: 3.125rem;
  padding: 0.75rem 1.5rem;
  border-radius: 9999px;
  background-color: #ffffff;
  color: #000000;
  font-size: 0.9375rem;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 180ms ease;
}

.cta-primary:hover {
  background-color: #d4d4d4;
}

.cta-secondary {
  display: inline-flex;
  align-items: center;
  min-block-size: 3.125rem;
  padding: 0.75rem 1.5rem;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.45);
  color: #ffffff;
  font-size: 0.9375rem;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 180ms ease;
}

.cta-secondary:hover {
  background-color: rgba(255, 255, 255, 0.14);
}

.social-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.625rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.social-circle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-inline-size: 3rem;
  min-block-size: 3rem;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 9999px;
  color: #ffffff;
  text-decoration: none;
  transition: background-color 180ms ease, color 180ms ease;
}

.social-circle:hover {
  background-color: #ffffff;
  color: #000000;
}

.home-hero-visual {
  flex: 1 1 21.25rem;
  min-inline-size: 0;
  display: flex;
  justify-content: center;
}

.orbital-frame {
  position: relative;
  width: 100%;
  max-inline-size: 30rem;
  aspect-ratio: 1 / 1;
}

.orbital-ring {
  position: absolute;
  border-radius: 9999px;
}

.orbital-ring--outer {
  inset: 0;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.orbital-ring--middle {
  inset: 9%;
  border: 1px dashed rgba(255, 255, 255, 0.22);
}

.orbital-ring--inner {
  inset: 18%;
  border: 2px solid rgba(255, 255, 255, 0.5);
}

.orbital-frame :deep(.orbital-illustration) {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 88%;
  height: auto;
  transform: translate(-50%, -50%);
  filter: invert(1) grayscale(1);
  mix-blend-mode: screen;
}

.metrics-wrap {
  position: relative;
  max-inline-size: var(--container-max);
  margin: 2.5rem auto 0;
  padding: 0 var(--gutter-inline);
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(9rem, 1fr));
  gap: 0 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.22);
  list-style: none;
  margin: 0;
  padding: 0;
}

.metric-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.25rem 0 1.75rem;
}

.metric-value {
  font-size: clamp(1.875rem, 1.4rem + 2vw, 3rem);
  line-height: 1;
  color: #ffffff;
  font-variant-numeric: tabular-nums;
}

.metric-label {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #a3a3a3;
}

.about-section {
  max-inline-size: var(--container-max);
  width: 100%;
  margin-inline: auto;
  padding: 3.5rem var(--gutter-inline);
  display: flex;
  flex-wrap: wrap;
  gap: 2.5rem 4rem;
}

.about-column {
  flex: 1 1 27.5rem;
  min-inline-size: 0;
  max-inline-size: 42.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.glance-column {
  flex: 1 1 24rem;
  min-inline-size: 0;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.eyebrow-muted {
  margin: 0;
  color: #525252;
}

.section-heading {
  margin: 0;
  font-size: clamp(1.75rem, 1.2rem + 2.1vw, 3rem);
  line-height: 1.12;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: #000000;
}

.about-body {
  margin: 0;
  font-size: clamp(1rem, 0.95rem + 0.25vw, 1.125rem);
  line-height: 1.7;
  font-weight: 500;
  color: #262626;
}

.glance-list {
  margin: 0;
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid rgba(0, 0, 0, 0.14);
}

.glance-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem 1.5rem;
  padding-block: 0.875rem;
  border-top: 1px solid rgba(0, 0, 0, 0.14);
}

.glance-key {
  flex: 0 0 7.5rem;
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #525252;
}

.glance-val {
  margin: 0;
  flex: 1 1 12.5rem;
  min-inline-size: 0;
  font-size: clamp(0.9375rem, 0.9rem + 0.2vw, 1.0625rem);
  line-height: 1.65;
  font-weight: 500;
  color: #262626;
}

.glance-val--email {
  font-weight: 600;
  color: #000000;
  overflow-wrap: anywhere;
}

.email-link {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 0.2em;
  text-decoration-color: rgba(0, 0, 0, 0.35);
}

.email-link:hover {
  text-decoration-color: #000000;
}

.glance-val--resume {
  display: flex;
  align-items: center;
}

.resume-download {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-block-size: 2.5rem;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  background: #000000;
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 600;
  line-height: 1;
  text-decoration: none;
}

.resume-download:hover {
  background: #262626;
}

.resume-download:focus-visible {
  outline: 3px solid #525252;
  outline-offset: 3px;
}

.education-section {
  max-inline-size: var(--container-max);
  width: 100%;
  margin-inline: auto;
  padding: 0 var(--gutter-inline) 3.5rem;
}

.education-inner {
  display: flex;
  flex-direction: column;
  gap: 2.25rem;
  padding-top: 3rem;
  border-top: 1px solid rgba(0, 0, 0, 0.14);
}

.education-header {
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
}

.education-timeline {
  display: flex;
  flex-direction: column;
}
</style>