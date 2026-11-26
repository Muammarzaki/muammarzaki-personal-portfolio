<script setup lang="ts">
defineProps<{
  period: string
  category: string
  isLast?: boolean
  compactBottom?: boolean
}>()
</script>

<template>
  <div class="timeline-row">
    <div class="timeline-meta">
      <time class="timeline-period">{{ period }}</time>
      <div class="timeline-category">{{ category }}</div>
    </div>

    <div class="timeline-track-col">
      <div class="timeline-rail" aria-hidden="true">
        <div v-if="!isLast" class="timeline-line" />
        <div class="timeline-dot" />
      </div>

      <div
        class="timeline-content"
        :class="{
          'timeline-content--last': isLast,
          'timeline-content--compact': compactBottom && !isLast,
        }"
      >
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.timeline-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0 1.5rem;
}

.timeline-meta {
  flex: 1 1 10rem;
  max-inline-size: 13rem;
  padding-bottom: 1rem;
}

.timeline-period {
  display: block;
  font-size: clamp(1.25rem, 1rem + 0.8vw, 1.625rem);
  line-height: 1.2;
  font-weight: 700;
  color: #000000;
  font-variant-numeric: tabular-nums;
}

.timeline-category {
  margin-top: 0.375rem;
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #525252;
  text-transform: uppercase;
}

.timeline-track-col {
  flex: 999 1 26.25rem;
  min-inline-size: 0;
  display: grid;
  grid-template-columns: 1.75rem minmax(0, 1fr);
  gap: 0 1rem;
}

.timeline-rail {
  position: relative;
}

.timeline-line {
  position: absolute;
  top: 1.625rem;
  bottom: 0;
  left: 50%;
  width: 1px;
  margin-left: -0.5px;
  background-color: rgba(0, 0, 0, 0.25);
}

.timeline-dot {
  position: absolute;
  top: 0.75rem;
  left: 50%;
  width: 0.875rem;
  height: 0.875rem;
  margin-left: -0.4375rem;
  border-radius: 9999px;
  background-color: #000000;
  box-shadow: 0 0 0 5px rgba(0, 0, 0, 0.1);
}

.timeline-content {
  display: flex;
  flex-direction: column;
  gap: 1.125rem;
  padding-bottom: 3.25rem;
  min-inline-size: 0;
}

.timeline-content--compact {
  padding-bottom: 2.5rem;
}

.timeline-content--last {
  padding-bottom: 0;
}
</style>
