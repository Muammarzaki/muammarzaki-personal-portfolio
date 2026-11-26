<script setup lang="ts">
defineProps<{
  showRings?: boolean
}>()
</script>

<template>
  <div class="hero-band surface-dark">
    <div v-if="showRings" aria-hidden="true" class="hero-rings">
      <div class="hero-ring hero-ring--outer" />
      <div class="hero-ring hero-ring--middle" />
      <div class="hero-ring hero-ring--inner" />
    </div>
    <slot />
  </div>
</template>

<style scoped>
.hero-band {
  position: relative;
  overflow: clip;
  background-color: #000000;
  color: #ffffff;
}

.hero-rings {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.hero-ring {
  position: absolute;
  border-radius: 9999px;
}

.hero-ring--outer {
  top: -13.75rem;
  right: -10rem;
  width: 38.75rem;
  height: 38.75rem;
  border: 1px solid rgba(255, 255, 255, 0.18);
}

.hero-ring--middle {
  top: -8.125rem;
  right: -4.375rem;
  width: 27.5rem;
  height: 27.5rem;
  border: 1px dashed rgba(255, 255, 255, 0.18);
}

.hero-ring--inner {
  top: -2.5rem;
  right: 1.25rem;
  width: 16.25rem;
  height: 16.25rem;
  border: 2px solid rgba(255, 255, 255, 0.55);
}
</style>