interface PageSeoOptions {
  title: string
  description: string
  imageAlt: string
  type?: 'website' | 'article'
}

export function usePageSeo(options: PageSeoOptions) {
  const route = useRoute()
  const site = useSiteConfig()
  const ogImageUrl = new URL('/og-image.jpg', site.url).toString()
  const canonicalUrl = new URL(route.path, site.url).toString()

  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.title,
    ogDescription: options.description,
    ogUrl: canonicalUrl,
    ogType: options.type ?? 'website',
    ogImage: ogImageUrl,
    ogImageAlt: options.imageAlt,
    twitterCard: 'summary_large_image',
    twitterTitle: options.title,
    twitterDescription: options.description,
    twitterImage: ogImageUrl,
    twitterImageAlt: options.imageAlt,
  })

  useHead({
    link: [
      {
        rel: 'canonical',
        href: canonicalUrl,
      },
    ],
  })

  useSchemaOrg([
    defineWebPage({
      name: options.title,
      description: options.description,
      url: canonicalUrl,
      isPartOf: {
        '@id': `${site.url}/#website`,
      },
    }),
  ])
}
