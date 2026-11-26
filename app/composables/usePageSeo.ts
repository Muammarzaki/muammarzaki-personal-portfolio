interface PageSeoOptions {
  title: string
  description: string
  imageAlt: string
  keywords: string[]
  type?: 'website' | 'article'
}

export function usePageSeo(options: PageSeoOptions) {
  const route = useRoute()
  const site = useSiteConfig()
  const ogImageUrl = new URL('/og-image.png', site.url).toString()
  const canonicalUrl = new URL(route.path, site.url).toString()

  useSeoMeta({
    title: options.title,
    description: options.description,
    applicationName: site.name,
    author: site.name,
    creator: site.name,
    publisher: site.name,
    keywords: options.keywords.join(', '),
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    googlebot: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogTitle: options.title,
    ogDescription: options.description,
    ogUrl: canonicalUrl,
    ogType: options.type ?? 'website',
    ogSiteName: site.name,
    ogLocale: 'en_US',
    ogImage: ogImageUrl,
    ogImageAlt: options.imageAlt,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: 'image/png',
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
      '@type': route.path === '/' ? 'ProfilePage' : 'WebPage',
      name: options.title,
      description: options.description,
      url: canonicalUrl,
      ...(route.path === '/' ? { mainEntity: { '@id': `${site.url}/#person` } } : {}),
      author: { '@id': `${site.url}/#person` },
      inLanguage: site.defaultLocale,
      isAccessibleForFree: true,
      keywords: options.keywords,
      primaryImageOfPage: ogImageUrl,
      isPartOf: {
        '@id': `${site.url}/#website`,
      },
    }),
  ])
}
