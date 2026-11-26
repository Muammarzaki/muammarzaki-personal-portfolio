<script setup lang="ts">
interface ExperienceDetail {
  label: string
  value: string
  strong?: boolean
}

defineProps<{
  period: string
  category: string
  title: string
  subtitle?: string
  badge?: string
  description?: string
  details?: ExperienceDetail[]
  tags?: string[]
  github?: string
  website?: string
  isLast?: boolean
}>()
</script>

<template>
  <TimelineEntry
    :period="period"
    :category="category"
    :is-last="isLast"
    :compact-bottom="!description && (!details || details.length === 0)"
  >
    <article class="exp-article">
      <div class="exp-heading-group">
        <h2 class="exp-title heading-balance">{{ title }}</h2>
        <div v-if="subtitle" class="exp-subtitle">{{ subtitle }}</div>
      </div>

      <div v-if="badge">
        <span class="exp-badge">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          {{ badge }}
        </span>
      </div>

      <p v-if="description" class="exp-description prose-pretty">
        {{ description }}
      </p>

      <dl v-if="details && details.length > 0" class="exp-details">
        <div v-for="item in details" :key="item.label" class="exp-detail-row">
          <dt class="exp-detail-label">{{ item.label }}</dt>
          <dd class="exp-detail-value" :class="{ 'exp-detail-value--strong': item.strong }">
            {{ item.value }}
          </dd>
        </div>
      </dl>

      <div v-if="(tags && tags.length > 0) || github || website" class="exp-footer">
        <ul v-if="tags && tags.length > 0" class="skill-pill-list">
          <li v-for="tag in tags" :key="tag" class="skill-pill">
            {{ tag }}
          </li>
        </ul>

        <div v-if="github || website" class="exp-links">
          <a
            v-if="github"
            :href="github"
            :aria-label="`${title} source code on GitHub (opens in a new tab)`"
            target="_blank"
            rel="noopener noreferrer"
            class="exp-icon-link"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
          </a>
          <a
            v-if="website"
            :href="website"
            :aria-label="`${title} related website (opens in a new tab)`"
            target="_blank"
            rel="noopener noreferrer"
            class="exp-icon-link"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  </TimelineEntry>
</template>

<style scoped>
.exp-article {
  display: flex;
  flex-direction: column;
  gap: 1.125rem;
  max-inline-size: 62rem;
}

.exp-heading-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.exp-title {
  margin: 0;
  font-size: clamp(1.375rem, 1.1rem + 1.1vw, 2.125rem);
  line-height: 1.2;
  font-weight: 700;
  color: #000000;
}

.exp-subtitle {
  font-size: 0.9375rem;
  font-weight: 600;
  color: #404040;
}

.exp-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-block-size: 2.25rem;
  padding: 0.375rem 1rem 0.375rem 0.75rem;
  border-radius: 9999px;
  background-color: #000000;
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 700;
}

.exp-description {
  margin: 0;
  max-inline-size: 48rem;
  font-size: clamp(0.9375rem, 0.9rem + 0.3vw, 1.125rem);
  line-height: 1.7;
  font-weight: 500;
  color: #262626;
}

.exp-details {
  margin: 0;
  display: flex;
  flex-direction: column;
  width: 100%;
  border-bottom: 1px solid rgba(0, 0, 0, 0.14);
}

.exp-detail-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem 1.5rem;
  padding-block: 0.875rem;
  border-top: 1px solid rgba(0, 0, 0, 0.14);
}

.exp-detail-label {
  flex: 0 0 8.5rem;
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #525252;
}

.exp-detail-value {
  margin: 0;
  flex: 1 1 18.75rem;
  min-inline-size: 0;
  font-size: clamp(0.9375rem, 0.9rem + 0.25vw, 1.0625rem);
  line-height: 1.65;
  font-weight: 500;
  color: #262626;
}

.exp-detail-value--strong {
  font-weight: 700;
  color: #000000;
}

.exp-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.exp-links {
  display: flex;
  gap: 0.5rem;
}

.exp-icon-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-inline-size: 2.75rem;
  min-block-size: 2.75rem;
  border-radius: 9999px;
  background-color: #000000;
  color: #ffffff;
  text-decoration: none;
  transition: background-color 180ms ease;
}

.exp-icon-link:hover {
  background-color: #404040;
}
</style>