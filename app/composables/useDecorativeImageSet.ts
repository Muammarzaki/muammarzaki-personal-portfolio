interface DecorativeImageOptions {
  width: number
  quality?: number
}

/**
 * Generates CSS custom properties for `image-set()` decorative backgrounds
 * with AVIF (1x/2x), WebP (1x/2x), and a legacy fallback URL, and hints Nitro
 * to prerender each generated variant during static prerendering.
 */
export function useDecorativeImageSet(src: string, options: DecorativeImageOptions) {
  const img = useImage()
  const quality = options.quality ?? 60

  const webp1x = img(src, { width: options.width, quality, format: 'webp', fit: 'inside' })
  const webp2x = img(src, { width: options.width * 2, quality, format: 'webp', fit: 'inside' })
  const avif1x = img(src, { width: options.width, quality, format: 'avif', fit: 'inside' })
  const avif2x = img(src, { width: options.width * 2, quality, format: 'avif', fit: 'inside' })

  if (import.meta.server && import.meta.prerender) {
    const event = useRequestEvent()
    if (event) {
      const ipxPaths = [webp1x, webp2x, avif1x, avif2x].filter(p => p.includes('/_ipx/'))
      if (ipxPaths.length > 0) {
        const value = ipxPaths.map(p => encodeURIComponent(p)).join(', ')
        if ('headers' in event.res) {
          event.res.headers.append('x-nitro-prerender', value)
        } else if (event.node?.res) {
          event.node.res.appendHeader('x-nitro-prerender', value)
        }
      }
    }
  }

  return {
    '--bg-fallback': `url('${webp1x}')`,
    '--bg-avif-1x': `url('${avif1x}')`,
    '--bg-avif-2x': `url('${avif2x}')`,
    '--bg-webp-1x': `url('${webp1x}')`,
    '--bg-webp-2x': `url('${webp2x}')`,
  } as const
}
