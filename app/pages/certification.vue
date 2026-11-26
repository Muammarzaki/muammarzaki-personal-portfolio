<script setup lang="ts">
import certs from '@/assets/json/certifications.json'

usePageSeo({
  title: 'Credentials & Certifications',
  description:
    'Explore Muammar Zaki’s certifications, including Dev Certification for Android (DCA), BNSP Junior Web Developer, Bangkit Academy, and Dicoding Android credentials.',
  imageAlt: 'Muammar Zaki — Credentials & Certifications',
  keywords: [
    'Muammar Zaki',
    'Android certifications',
    'Dev Certification for Android',
    'BNSP Junior Web Developer',
    'Bangkit Academy',
    'Dicoding',
    'software development credentials',
  ],
})
</script>

<template>
  <BlackContainer show-rings>
    <section class="page-hero" aria-labelledby="cert-page-title">
      <div class="page-hero-inner">
        <p class="eyebrow-mono page-hero-eyebrow">CERTIFICATIONS AND COURSES</p>
        <h1 id="cert-page-title" class="page-hero-title heading-display">
          MY<br>CERTIFICATION
        </h1>
        <p class="page-hero-subtitle prose-pretty">
          Professional certification in Android and web development.
        </p>
      </div>
    </section>
  </BlackContainer>

  <div class="credentials-body">
    <section aria-labelledby="dca-heading" class="cert-section">
      <div class="cert-header">
        <p class="eyebrow-mono eyebrow-muted">{{ certs.dca.eyebrow }}</p>
        <h2 id="dca-heading" class="cert-title heading-balance">
          {{ certs.dca.title }}
        </h2>
        <dl class="cert-meta-strip">
          <div v-for="item in certs.dca.meta" :key="item.label" class="cert-meta-item">
            <dt class="cert-meta-label">{{ item.label }}</dt>
            <dd
              class="cert-meta-val"
              :class="{
                'cert-meta-val--mono': item.mono,
                'cert-meta-val--tabular': item.tabular,
              }"
            >
              {{ item.value }}
            </dd>
          </div>
        </dl>
      </div>

      <div class="dca-grid">
        <div class="dca-image-col">
          <NuxtPicture
            :src="certs.dca.image"
            format="avif,webp"
            width="1262"
            height="892"
            sizes="xs:95vw sm:85vw md:60vw lg:640px"
            quality="75"
            :preload="{ fetchPriority: 'high' }"
            :img-attrs="{
              alt: certs.dca.imageAlt,
              class: 'dca-image',
              fetchpriority: 'high',
              decoding: 'async',
            }"
          />
        </div>

        <div class="dca-info-col">
          <div class="dca-badges">
            <div class="dca-badge">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
              International Validation
            </div>
            <div class="dca-badge">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
              Professional Competency
            </div>
          </div>

          <p class="dca-intro">
            This certification assesses in-depth knowledge and skills related to:
          </p>

          <dl class="hairline-list">
            <div v-for="area in certs.dca.areas" :key="area.label" class="hairline-row">
              <dt class="hairline-key hairline-key--wide">{{ area.label }}</dt>
              <dd class="hairline-val">{{ area.value }}</dd>
            </div>
          </dl>

          <div class="verify-row">
            <a
              :href="certs.dca.verifyUrl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Verify Dev Certification for Android certificate (opens in a new tab)"
              class="verify-button"
            >
              Verify certificate
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <span class="verify-url">{{ certs.dca.verifyDisplay }}</span>
          </div>
        </div>
      </div>
    </section>

    <section aria-labelledby="bnsp-heading" class="cert-section cert-section--divided">
      <div class="cert-header">
        <p class="eyebrow-mono eyebrow-muted">{{ certs.bnsp.eyebrow }}</p>
        <h2 id="bnsp-heading" class="cert-title heading-balance">
          {{ certs.bnsp.title }}
        </h2>
        <dl class="cert-meta-strip">
          <div v-for="item in certs.bnsp.meta" :key="item.label" class="cert-meta-item">
            <dt class="cert-meta-label">{{ item.label }}</dt>
            <dd
              class="cert-meta-val"
              :class="{
                'cert-meta-val--mono': item.mono,
                'cert-meta-val--tabular': item.tabular,
              }"
            >
              {{ item.value }}
            </dd>
          </div>
        </dl>
      </div>

      <div class="bnsp-details-grid">
        <dl class="hairline-list bnsp-meta-col">
          <div v-for="detail in certs.bnsp.details" :key="detail.label" class="hairline-row">
            <dt class="hairline-key">{{ detail.label }}</dt>
            <dd class="hairline-val" :class="{ 'hairline-val--strong': Boolean(detail.note) }">
              {{ detail.value }}
              <span v-if="detail.note" class="hairline-note">{{ detail.note }}</span>
            </dd>
          </div>
        </dl>

        <div class="bnsp-units-col">
          <p class="units-eyebrow">COMPETENCY UNITS</p>
          <dl class="hairline-list">
            <div v-for="unit in certs.bnsp.competencyUnits" :key="unit.code" class="unit-row">
              <dt class="unit-code">{{ unit.code }}</dt>
              <dd class="unit-title">{{ unit.title }}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div class="bnsp-figures">
        <figure v-for="img in certs.bnsp.images" :key="img.src" class="bnsp-figure">
          <NuxtPicture
            :src="img.src"
            format="avif,webp"
            preset="certificate"
            width="1400"
            height="1927"
            sizes="xs:95vw sm:90vw lg:600px"
            :img-attrs="{
              alt: img.alt,
              class: 'bnsp-image',
              loading: 'lazy',
              decoding: 'async',
            }"
          />
          <figcaption class="bnsp-caption">{{ img.caption }}</figcaption>
        </figure>
      </div>
    </section>

    <section aria-labelledby="more-certs-heading" class="cert-section cert-section--divided more-section">
      <div class="cert-header">
        <p class="eyebrow-mono eyebrow-muted">MORE CERTIFICATIONS</p>
        <h2 id="more-certs-heading" class="cert-title heading-balance">
          Android, AI and programming fundamentals
        </h2>
        <p class="more-subtitle prose-pretty">
          Eleven more certificates from Dicoding Indonesia, Bangkit and the IMPHNEN community, from first lines of code to Android Developer Expert.
        </p>
      </div>

      <div class="featured-certs">
        <article v-for="item in certs.featuredMore" :key="item.credentialId" class="featured-card">
          <p class="featured-issuer">{{ item.issuer }}</p>
          <h3 class="featured-title heading-balance">{{ item.title }}</h3>
          <dl class="featured-dates">
            <div v-for="d in item.dates" :key="d.label" class="featured-date-item">
              <dt class="cert-meta-label">{{ d.label }}</dt>
              <dd class="featured-date-val">{{ d.value }}</dd>
            </div>
          </dl>
          <div class="featured-id">{{ item.credentialId }}</div>
          <div>
            <span class="skill-pill">{{ item.tag }}</span>
          </div>
        </article>
      </div>

      <div class="cert-group">
        <div class="cert-group-header">
          <h3 class="cert-group-title">Android learning path</h3>
          <span class="cert-group-issuer">DICODING INDONESIA</span>
        </div>
        <ul class="cert-rows">
          <li v-for="item in certs.androidCerts" :key="item.id" class="cert-row">
            <time class="cert-row-date">{{ item.date }}</time>
            <div class="cert-row-main">
              <div class="cert-row-title">{{ item.title }}</div>
              <div class="cert-row-meta">{{ item.meta }}</div>
            </div>
            <div class="cert-row-id">{{ item.id }}</div>
          </li>
        </ul>
      </div>

      <div class="cert-group">
        <div class="cert-group-header">
          <h3 class="cert-group-title">Programming and AI foundations</h3>
          <span class="cert-group-issuer">DICODING INDONESIA</span>
        </div>
        <ul class="cert-rows">
          <li v-for="item in certs.foundationCerts" :key="item.id" class="cert-row">
            <time class="cert-row-date">{{ item.date }}</time>
            <div class="cert-row-main">
              <div class="cert-row-title">{{ item.title }}</div>
              <div class="cert-row-meta">{{ item.meta }}</div>
            </div>
            <div class="cert-row-id">{{ item.id }}</div>
          </li>
        </ul>
      </div>

      <div class="cert-group">
        <div class="cert-group-header">
          <h3 class="cert-group-title">Community</h3>
          <span class="cert-group-issuer">IMPHNEN</span>
        </div>
        <ul class="cert-rows">
          <li v-for="item in certs.communityCerts" :key="item.id" class="cert-row">
            <time class="cert-row-date">{{ item.date }}</time>
            <div class="cert-row-main">
              <div class="cert-row-title">{{ item.title }}</div>
              <div class="cert-row-meta">{{ item.meta }}</div>
            </div>
            <div class="cert-row-id">{{ item.id }}</div>
          </li>
        </ul>
      </div>
    </section>
  </div>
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
  font-size: clamp(1.75rem, 0.9rem + 4.2vw, 4.375rem);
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

.credentials-body {
  max-inline-size: var(--container-max);
  width: 100%;
  margin-inline: auto;
  padding: 3rem var(--gutter-inline) 4rem;
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
}

.cert-section {
  display: flex;
  flex-direction: column;
  gap: 2.25rem;
}

.cert-section--divided {
  padding-top: 3rem;
  border-top: 1px solid rgba(0, 0, 0, 0.14);
}

.more-section {
  gap: 2.75rem;
}

.cert-header {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.eyebrow-muted {
  margin: 0;
  color: #525252;
}

.cert-title {
  margin: 0;
  font-size: clamp(1.75rem, 1.2rem + 2.1vw, 3rem);
  line-height: 1.1;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: #000000;
}

.cert-meta-strip {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 3rem;
  padding-top: 0.375rem;
}

.cert-meta-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.cert-meta-label {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #525252;
}

.cert-meta-val {
  margin: 0;
  font-size: 1.0625rem;
  font-weight: 700;
  color: #000000;
}

.cert-meta-val--tabular {
  font-variant-numeric: tabular-nums;
}

.cert-meta-val--mono {
  font-family: var(--font-mono);
  font-size: 1.1875rem;
  letter-spacing: 0.04em;
}

.dca-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 2.25rem 3rem;
  align-items: flex-start;
}

.dca-image-col {
  flex: 1 1 23.75rem;
  min-inline-size: 0;
  max-inline-size: 40rem;
}

.dca-image-col :deep(.dca-image) {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 0.875rem;
  box-shadow: 0 28px 48px -28px rgba(0, 0, 0, 0.45);
}

.dca-info-col {
  flex: 1 1 25rem;
  min-inline-size: 0;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.dca-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 2rem;
}

.dca-badge {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  font-family: var(--font-mono);
  font-size: 1rem;
  font-weight: 700;
  color: #000000;
}

.dca-intro {
  margin: 0;
  font-size: clamp(1rem, 0.95rem + 0.3vw, 1.1875rem);
  line-height: 1.65;
  font-weight: 600;
  color: #000000;
}

.hairline-list {
  margin: 0;
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid rgba(0, 0, 0, 0.14);
}

.hairline-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem 1.5rem;
  padding-block: 0.875rem;
  border-top: 1px solid rgba(0, 0, 0, 0.14);
}

.hairline-key {
  flex: 0 0 8.75rem;
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #525252;
}

.hairline-key--wide {
  flex-basis: 10rem;
}

.hairline-val {
  margin: 0;
  flex: 1 1 13.75rem;
  min-inline-size: 0;
  font-size: clamp(0.9375rem, 0.9rem + 0.2vw, 1.0625rem);
  line-height: 1.65;
  font-weight: 500;
  color: #262626;
}

.hairline-val--strong {
  font-weight: 600;
  color: #000000;
}

.hairline-note {
  font-weight: 500;
  color: #525252;
  margin-inline-start: 0.25rem;
}

.verify-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.25rem;
}

.verify-button {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  min-block-size: 3rem;
  padding: 0.625rem 1.5rem;
  border-radius: 9999px;
  background-color: #000000;
  color: #ffffff;
  font-size: 0.9375rem;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 180ms ease;
}

.verify-button:hover {
  background-color: #404040;
}

.verify-url {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 500;
  color: #525252;
}

.bnsp-details-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem 3rem;
  align-items: flex-start;
}

.bnsp-meta-col {
  flex: 1 1 23.75rem;
  min-inline-size: 0;
}

.bnsp-units-col {
  flex: 1 1 27.5rem;
  min-inline-size: 0;
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
}

.units-eyebrow {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #525252;
}

.unit-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.25rem;
  padding-block: 0.75rem;
  border-top: 1px solid rgba(0, 0, 0, 0.14);
}

.unit-code {
  flex: 0 0 9.375rem;
  font-family: var(--font-mono);
  font-size: 0.9375rem;
  font-weight: 700;
  color: #000000;
}

.unit-title {
  margin: 0;
  flex: 1 1 12.5rem;
  min-inline-size: 0;
  font-size: clamp(0.875rem, 0.85rem + 0.18vw, 1rem);
  line-height: 1.55;
  font-weight: 500;
  color: #262626;
}

.bnsp-figures {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  align-items: flex-start;
}

.bnsp-figure {
  margin: 0;
  flex: 1 1 20rem;
  min-inline-size: 0;
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
}

.bnsp-figure :deep(.bnsp-image) {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 0.875rem;
  border: 1px solid rgba(0, 0, 0, 0.14);
  box-shadow: 0 28px 48px -28px rgba(0, 0, 0, 0.35);
}

.bnsp-caption {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #525252;
}

.more-subtitle {
  margin: 0;
  max-inline-size: 38.75rem;
  font-size: clamp(0.9375rem, 0.9rem + 0.3vw, 1.125rem);
  line-height: 1.7;
  font-weight: 500;
  color: #262626;
}

.featured-certs {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem 3rem;
}

.featured-card {
  flex: 1 1 23.75rem;
  min-inline-size: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-top: 1.25rem;
  border-top: 2px solid #000000;
}

.featured-issuer {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #525252;
}

.featured-title {
  margin: 0;
  font-size: clamp(1.5rem, 1.2rem + 1.3vw, 2.375rem);
  line-height: 1.15;
  font-weight: 700;
  color: #000000;
}

.featured-dates {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 2.5rem;
}

.featured-date-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.featured-date-val {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: #000000;
}

.featured-id {
  font-family: var(--font-mono);
  font-size: 0.9375rem;
  font-weight: 500;
  color: #404040;
  overflow-wrap: anywhere;
}

.cert-group {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cert-group-header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
}

.cert-group-title {
  margin: 0;
  font-size: clamp(1.25rem, 1.1rem + 0.8vw, 1.75rem);
  line-height: 1.2;
  font-weight: 700;
  color: #000000;
}

.cert-group-issuer {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #525252;
}

.cert-rows {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid rgba(0, 0, 0, 0.14);
}

.cert-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem 1.5rem;
  padding-block: 0.875rem;
  border-top: 1px solid rgba(0, 0, 0, 0.14);
}

.cert-row-date {
  flex: 0 0 8.125rem;
  font-family: var(--font-mono);
  font-size: 0.9375rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #000000;
}

.cert-row-main {
  flex: 1 1 20rem;
  min-inline-size: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.cert-row-title {
  font-size: clamp(1rem, 0.92rem + 0.35vw, 1.1875rem);
  line-height: 1.4;
  font-weight: 700;
  color: #000000;
}

.cert-row-meta {
  font-size: 0.875rem;
  line-height: 1.5;
  font-weight: 500;
  color: #525252;
}

.cert-row-id {
  flex: 0 1 13.75rem;
  min-inline-size: 0;
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 500;
  color: #404040;
  overflow-wrap: anywhere;
}
</style>