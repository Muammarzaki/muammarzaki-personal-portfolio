<script setup lang="ts">
const props = defineProps<{
  link: string
  name: string
  imagePath: string
}>()
</script>

<template>
  <div>
    <a
      :href="props.link"
      :aria-label="`${props.name} profile (opens in a new tab)`"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-block rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
    >
      <NuxtPicture
        :src="props.imagePath"
        format="avif,webp"
        preset="logo"
        width="72"
        height="72"
        sizes="72px"
        :img-attrs="{
          alt: '',
          class: 'w-18 h-18 object-contain border-4 border-gray-800 rounded-full p-2',
          decoding: 'async',
        }"
      />
    </a>
  </div>
</template>