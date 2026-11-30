import { MetadataRoute } from 'next'
import { headers } from 'next/headers'

export const dynamic = 'force-dynamic'

export default async function robots(): Promise<MetadataRoute.Robots> {
    const reqHeaders = await headers()
    const host = (reqHeaders.get('x-forwarded-host') || reqHeaders.get('host') || '').toLowerCase()

    const sitemaps = host.includes('backlineit.com')
        ? ['https://backlineit.com/sitemap.xml']
        : host.includes('backlineit.hu')
            ? ['https://backlineit.hu/sitemap.xml']
            : [
                'https://backlineit.hu/sitemap.xml',
                'https://backlineit.com/sitemap.xml',
            ]

    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: [
                    '/dashboard/',
                    '/admin/',
                    '/checkout/',
                    '/api/',
                    '/login',
                    '/register',
                ],
            },
            {
                userAgent: 'GPTBot',
                disallow: '/',
            },
            {
                userAgent: 'CCBot',
                disallow: '/',
            },
        ],
        sitemap: sitemaps,
    }
}
