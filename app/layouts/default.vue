<script setup lang="ts">
import socialMedia from '@/assets/json/social_media.json'

const site = useSiteConfig()

useSchemaOrg([
  defineWebSite({
    '@id': `${site.url}/#website`,
    name: site.name,
    description: site.description,
    url: site.url,
    inLanguage: 'en',
    publisher: { '@id': `${site.url}/#person` },
  }),
  definePerson({
    '@id': `${site.url}/#person`,
    name: site.name,
    image: `${site.url}/profile-photo.png`,
    url: site.url,
    jobTitle: 'Backend Software Engineer & Android Developer',
    description: site.description,
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Universitas Islam Negeri Ar-Raniry Banda Aceh',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Aceh Besar',
      addressRegion: 'Aceh',
      addressCountry: 'ID',
    },
    sameAs: socialMedia.map(item => item.url),
    knowsAbout: [
      'Spring Boot',
      'NestJS',
      'Kotlin',
      'Jetpack Compose',
      'Java',
      'Nuxt.js',
      'Vue',
      'RESTful API',
      'gRPC',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Docker',
      'Android Development',
      'Backend Development',
      'Microservices Architecture',
    ],
  }),
])
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white text-[#0a0a0a]">
    <a href="#main-content" class="skip-link visually-hidden">Skip to main content</a>
    <header>
      <Navbar />
    </header>
    <main id="main-content" tabindex="-1" class="flex-1 focus:outline-none">
      <slot />
    </main>
    <Footer />
  </div>
</template>
