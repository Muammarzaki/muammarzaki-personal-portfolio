<script setup lang="ts">
interface EducationDetail {
  label: string
  value: string
  note?: string
  strong?: boolean
}

defineProps<{
  period: string
  category: string
  degree: string
  institution: string
  logo?: string
  details?: EducationDetail[]
  isLast?: boolean
}>()
</script>

<template>
  <TimelineEntry :period="period" :category="category" :is-last="isLast" compact-bottom>
    <div class="edu-header">
      <NuxtPicture
        v-if="logo"
        :src="`/logos/${logo}`"
        format="avif,webp"
        preset="logo"
        width="64"
        height="64"
        sizes="64px"
        class="edu-logo-wrap"
        :img-attrs="{
          alt: `${institution} logo`,
          class: 'edu-logo',
          loading: 'lazy',
          decoding: 'async',
        }"
      />
      <div class="edu-title-group">
        <h3 class="edu-degree heading-balance">{{ degree }}</h3>
        <div class="edu-institution">{{ institution }}</div>
      </div>
    </div>

    <dl v-if="details && details.length > 0" class="edu-details">
      <div v-for="item in details" :key="item.label" class="edu-detail-row">
        <dt class="edu-detail-label">{{ item.label }}</dt>
        <dd class="edu-detail-value" :class="{ 'edu-detail-value--strong': item.strong }">
          {{ item.value }}
          <span v-if="item.note" class="edu-detail-note">{{ item.note }}</span>
        </dd>
      </div>
    </dl>
  </TimelineEntry>
</template>

<style scoped>
.edu-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.25rem;
}

.edu-logo-wrap {
  flex: 0 0 auto;
}

.edu-logo-wrap :deep(.edu-logo) {
  display: block;
  width: 4rem;
  height: 4rem;
  object-fit: contain;
}

.edu-title-group {
  flex: 1 1 17.5rem;
  min-inline-size: 0;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.edu-degree {
  margin: 0;
  font-size: clamp(1.375rem, 1.1rem + 1.1vw, 2.125rem);
  line-height: 1.2;
  font-weight: 700;
  color: #000000;
}

.edu-institution {
  font-size: 0.9375rem;
  font-weight: 600;
  color: #404040;
}

.edu-details {
  margin: 0;
  display: flex;
  flex-direction: column;
  max-inline-size: 62rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.14);
}

.edu-detail-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem 1.5rem;
  padding-block: 0.875rem;
  border-top: 1px solid rgba(0, 0, 0, 0.14);
}

.edu-detail-label {
  flex: 0 0 7.5rem;
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #525252;
}

.edu-detail-value {
  margin: 0;
  flex: 1 1 16.25rem;
  min-inline-size: 0;
  font-size: clamp(0.9375rem, 0.9rem + 0.25vw, 1.0625rem);
  line-height: 1.65;
  font-weight: 500;
  color: #262626;
  font-variant-numeric: tabular-nums;
}

.edu-detail-value--strong {
  font-weight: 700;
  color: #000000;
}

.edu-detail-note {
  font-weight: 500;
  color: #262626;
  margin-inline-start: 0.25rem;
}
</style>