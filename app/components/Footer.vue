<script setup lang="ts">
const currentIso = useState('footer-aceh-time', () => new Date().toISOString())
let minuteTimeout: ReturnType<typeof setTimeout> | undefined
let minuteInterval: ReturnType<typeof setInterval> | undefined

function updateClock() {
  currentIso.value = new Date().toISOString()
}

function clearTimers() {
  if (minuteTimeout) {
    clearTimeout(minuteTimeout)
    minuteTimeout = undefined
  }
  if (minuteInterval) {
    clearInterval(minuteInterval)
    minuteInterval = undefined
  }
}

function startMinuteAlignedClock() {
  clearTimers()
  updateClock()
  const now = new Date()
  const msUntilNextMinute = (60 - now.getSeconds()) * 1000 - now.getMilliseconds()
  minuteTimeout = setTimeout(() => {
    updateClock()
    minuteInterval = setInterval(updateClock, 60_000)
  }, Math.max(msUntilNextMinute, 0))
}

function handleVisibilityChange() {
  if (document.hidden) {
    clearTimers()
  } else {
    startMinuteAlignedClock()
  }
}

onMounted(() => {
  startMinuteAlignedClock()
  document.addEventListener('visibilitychange', handleVisibilityChange)
})

onUnmounted(() => {
  clearTimers()
  document.removeEventListener('visibilitychange', handleVisibilityChange)
})
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer-inner">
      <div class="site-footer-time">
        <span>Aceh,</span>
        <NuxtTime
          :datetime="currentIso"
          locale="en-US"
          time-zone="Asia/Jakarta"
          hour="2-digit"
          minute="2-digit"
          hour12
        />
      </div>

      <div class="site-footer-copy">
        © 2026, All rights reserved.
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  width: 100%;
  margin-top: auto;
  padding: 0 var(--gutter-inline);
}

.site-footer-inner {
  max-inline-size: var(--container-max);
  margin-inline: auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
  padding-block: 1.25rem;
  border-top: 1px solid rgba(0, 0, 0, 0.14);
  font-size: 0.875rem;
  font-weight: 500;
  color: #525252;
}

.site-footer-time {
  display: flex;
  gap: 0.375rem;
  font-variant-numeric: tabular-nums;
}
</style>
