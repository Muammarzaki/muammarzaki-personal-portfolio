<script setup lang="ts">
const links = [
  { to: '/', label: 'HOME' },
  { to: '/experience', label: 'EXPERIENCES' },
  { to: '/certification', label: 'CREDENTIALS' },
] as const

const route = useRoute()
</script>

<template>
  <div class="site-header-shell surface-dark">
    <div class="site-header-inner">
      <nav aria-label="Primary" class="pill-nav">
        <ul class="pill-nav-list">
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              :aria-current="route.path === link.to ? 'page' : undefined"
              class="pill-nav-link"
              :class="{ 'pill-nav-link--active': route.path === link.to }"
            >
              {{ link.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<style scoped>
.site-header-shell {
  background-color: #000000;
  padding: 1.25rem var(--gutter-inline) 0;
}

.site-header-inner {
  max-inline-size: var(--container-max);
  margin-inline: auto;
  display: flex;
  justify-content: flex-end;
}

.pill-nav {
  padding: 0.375rem;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.22);
  font-family: var(--font-mono);
}

.pill-nav-list {
  display: flex;
  flex-wrap: wrap;
  flex-wrap: balance;
  align-items: center;
  gap: 0.25rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.pill-nav-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-block-size: 2.75rem;
  padding: 0.5rem 1.25rem;
  border-radius: 9999px;
  font-size: 0.9375rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #d4d4d4;
  text-decoration: none;
  transition: color 180ms ease, background-color 180ms ease;
}

.pill-nav-link:hover {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.16);
}

.pill-nav-link--active,
.pill-nav-link--active:hover {
  background-color: #ffffff;
  color: #000000;
}

@media (max-width: 30rem) {
  .site-header-inner {
    justify-content: center;
  }

  .pill-nav {
    max-inline-size: 100%;
    padding: 0.25rem;
  }

  .pill-nav-list {
    justify-content: center;
    gap: 0.125rem;
  }

  .pill-nav-link {
    padding: 0.5rem 0.6875rem;
    font-size: 0.75rem;
  }
}

@media (forced-colors: active) {
  .pill-nav-link--active {
    outline: 2px solid ButtonText;
  }
}
</style>