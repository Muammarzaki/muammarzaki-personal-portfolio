// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: {enabled: true},
    css: ['~/assets/css/main.css'],
    vite: {
        devtools: {enabled: true},
        plugins: [
            tailwindcss()
        ]
    },
    features: {
        inlineStyles: true
    },
    experimental: {
        payloadExtraction: true
    },
    routeRules: {
        '/': {prerender: true},
        '/experience': {prerender: true},
        '/certification': {prerender: true}
    },
    nitro: {
        prerender: {
            crawlLinks: true
        }
    },
    modules: [['@nuxtjs/google-fonts', {
        display: 'swap',
        preload: true,
        prefetch: false,
        preconnect: false,
        subsets: ['latin'],
        families: {
            'Archivo Black': [400],
            Inconsolata: [500, 700],
            Montserrat: [400, 500, 600, 700]
        }
    }], '@nuxt/image', '@nuxtjs/seo'],
    sitemap: {
        zeroRuntime: true
    },
    ogImage: {
        enabled: false
    },
    image: {
        quality: 70,
        format: ['avif', 'webp'],
        densities: [1, 2],
        screens: {
            xs: 320,
            sm: 640,
            md: 768,
            lg: 1024,
            xl: 1280,
            xxl: 1536
        },
        presets: {
            logo: {
                modifiers: {format: 'webp', quality: 80, width: 144, height: 144, fit: 'inside'}
            },
            certificate: {
                modifiers: {format: 'webp', quality: 68, width: 1400, fit: 'inside'}
            },
            texture: {
                modifiers: {format: 'webp', quality: 55, width: 800, fit: 'inside'}
            }
        }
    },
    site: {
        url: 'https://muammarzaki.tech',
        name: 'Muammar Zaki',
        description:
            'Portfolio of Muammar Zaki, a backend software engineer and Android developer working with Spring Boot, NestJS, Kotlin, and Jetpack Compose.',
        defaultLocale: 'en',
        indexable: true,
        trailingSlash: false
    },
    app: {
        head: {
            titleTemplate: '%s | Muammar Zaki',
            htmlAttrs: {
                lang: 'en'
            },
            meta: [
                {
                    name: 'theme-color',
                    content: '#000000'
                },
                {
                    name: 'format-detection',
                    content: 'telephone=no, date=no, email=no, address=no'
                }
            ],
            link: [
                {
                    rel: 'icon',
                    type: 'image/x-icon',
                    href: '/favicon.ico'
                },
                {
                    rel: 'icon',
                    type: 'image/png',
                    sizes: '16x16',
                    href: '/favicon-16x16.png'
                },
                {
                    rel: 'icon',
                    type: 'image/png',
                    sizes: '32x32',
                    href: '/favicon-32x32.png'
                },
                {
                    rel: 'apple-touch-icon',
                    sizes: '180x180',
                    href: '/apple-touch-icon.png'
                },
                {
                    rel: 'manifest',
                    href: '/site.webmanifest'
                }
            ]
        }
    }
})