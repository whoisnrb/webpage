import { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { getBlogPosts, getBlogSeries } from '@/app/actions/blog'
import { getProducts } from '@/app/actions/product'
import { routing, getPathname } from '@/i18n/routing'
import { getReferenceSlugs } from '@/app/actions/reference'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const reqHeaders = await headers()
    const host = (reqHeaders.get('x-forwarded-host') || reqHeaders.get('host') || '').toLowerCase()

    const domainMap: Record<'hu' | 'en', string> = {
        hu: 'https://backlineit.hu',
        en: 'https://backlineit.com',
    }
    const allLocales = routing.locales as readonly ('hu' | 'en')[]
    const locales: readonly ('hu' | 'en')[] = host.includes('backlineit.com')
        ? ['en']
        : host.includes('backlineit.hu')
            ? ['hu']
            : allLocales

    let products: Awaited<ReturnType<typeof getProducts>> = []
    let posts: Awaited<ReturnType<typeof getBlogPosts>> = []
    let series: Awaited<ReturnType<typeof getBlogSeries>> = []
    let dbReferences: Awaited<ReturnType<typeof getReferenceSlugs>> = []

    try {
        dbReferences = await getReferenceSlugs()
    } catch (error) {
        console.warn('Could not fetch references for sitemap generation:', error)
    }

    try {
        products = await getProducts()
    } catch (error) {
        console.warn('Could not fetch products for sitemap generation:', error)
    }

    try {
        posts = await getBlogPosts()
    } catch (error) {
        console.warn('Could not fetch blog posts for sitemap generation:', error)
    }

    try {
        series = await getBlogSeries()
    } catch (error) {
        console.warn('Could not fetch blog series for sitemap generation:', error)
    }

    // All static routes with their priorities and change frequency
    const staticRoutes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[0]['changeFrequency'] }[] = [
        { path: '/', priority: 1.0, changeFrequency: 'weekly' },
        // Services (All 13 localized services)
        { path: '/szolgaltatasok', priority: 0.9, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/scriptek', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/webfejlesztes', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/rendszeruzemeltetes', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/biztonsag', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/halozat', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/integraciok', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/wordpress-woocommerce-karbantartas', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/kkv-it-audit', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/webshop-automatizacio', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/ai-asszisztensek', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/microsoft-365-google-workspace', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/backup-adatmentes', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/havidijas-rendszergazda', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/felho-migracio-koltsegoptimalizalas', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/ai-ugyfelszolgalat-weboldalra', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/crm-lead-automatizacio', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/webshop-meres-konverzio-noveles', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/uzleti-dashboardok-riportok', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/remote-it-helpdesk-ticketing', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/folyamatos-kibervedelmi-monitoring-nis2', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/adathalaszat-szimulacio-biztonsagi-oktatas', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/menedzselt-enterprise-waf-vedelem', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/privat-vallalati-ai-tudasbazis-rag', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/ai-dokumentum-es-szamlafeldolgozo-ocr', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/ai-hivas-es-targyalaselemzo-asszisztens', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/automatizalt-palyazat-es-kozbeszerzes-figyelo', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/zsarolovirus-vedett-katasztrofa-helyreallitas-draas', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/szintetikus-webshop-es-fizetes-monitoring', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/kampany-elotti-terhelesteszteles-load-testing', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/felhos-virtualis-munkaallomasok-vdi', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/white-label-titkositott-ugyfelportal', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/gdpr-kompatibilis-cookie-mentes-webanalitika', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/szolgaltatasok/magyar-adoszam-ceginformacio-validalo-api', priority: 0.8, changeFrequency: 'monthly' },
        // Main pages
        { path: '/megoldasok', priority: 0.9, changeFrequency: 'weekly' },
        { path: '/referenciak', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/blog', priority: 0.8, changeFrequency: 'daily' },
        { path: '/kapcsolat', priority: 0.7, changeFrequency: 'monthly' },
        { path: '/arak', priority: 0.9, changeFrequency: 'monthly' },
        { path: '/rolunk', priority: 0.6, changeFrequency: 'monthly' },
        { path: '/demo', priority: 0.7, changeFrequency: 'monthly' },
        { path: '/konzultacio', priority: 0.7, changeFrequency: 'monthly' },
        { path: '/ajanlatkeres', priority: 0.7, changeFrequency: 'monthly' },
        { path: '/karrier', priority: 0.5, changeFrequency: 'monthly' },
        { path: '/karrier/jelentkezes', priority: 0.4, changeFrequency: 'monthly' },
        { path: '/velemeny', priority: 0.7, changeFrequency: 'monthly' },
        // Legal
        { path: '/impresszum', priority: 0.3, changeFrequency: 'yearly' },
        { path: '/aszf', priority: 0.3, changeFrequency: 'yearly' },
        { path: '/adatvedelem', priority: 0.3, changeFrequency: 'yearly' },
    ]

    const routes: MetadataRoute.Sitemap = []

    // Helper to get localized pathname using next-intl getPathname
    function resolvePathname(
        locale: 'hu' | 'en',
        href: string | { pathname: string; params?: Record<string, string | number> }
    ): string {
        try {
            const path = getPathname({ locale, href: href as Parameters<typeof getPathname>[0]['href'] })
            return path === '/' ? '' : path
        } catch {
            let path = ''
            if (typeof href === 'string') {
                path = href
            } else if (href && href.pathname) {
                path = href.pathname
                if (href.params) {
                    for (const [key, val] of Object.entries(href.params)) {
                        path = path.replace(`[${key}]`, String(val))
                    }
                }
            }
            return path ? (locale === 'hu' ? path : `/${locale}${path}`) : ''
        }
    }

    // Helper: generate hreflang alternates for a given path including x-default
    function getAlternates(href: string | { pathname: string; params?: Record<string, string | number> }) {
        const languages: Record<string, string> = {}
        for (const locale of allLocales) {
            const path = resolvePathname(locale, href)
            languages[locale] = `${domainMap[locale]}${path}`
        }
        // Set Hungarian as default locale for international search engines
        const defaultPath = resolvePathname('hu', href)
        languages['x-default'] = `${domainMap.hu}${defaultPath}`
        return { languages }
    }

    // Static routes for each locale
    for (const locale of locales) {
        const domain = domainMap[locale]
        for (const route of staticRoutes) {
            const path = resolvePathname(locale, route.path)
            routes.push({
                url: `${domain}${path}`,
                lastModified: new Date(),
                changeFrequency: route.changeFrequency,
                priority: route.priority,
                alternates: getAlternates(route.path),
            })
        }
    }

    // Blog posts
    for (const locale of locales) {
        const domain = domainMap[locale]
        for (const post of posts.filter(p => p.published)) {
            const hrefObj = { pathname: '/blog/[slug]', params: { slug: post.slug } }
            const path = resolvePathname(locale, hrefObj)
            routes.push({
                url: `${domain}${path}`,
                lastModified: post.updatedAt ? new Date(post.updatedAt) : new Date(post.createdAt),
                changeFrequency: 'monthly',
                priority: 0.6,
                alternates: getAlternates(hrefObj),
            })
        }
    }

    // Blog series
    for (const locale of locales) {
        const domain = domainMap[locale]
        for (const s of series) {
            const hrefObj = { pathname: '/blog/series/[slug]', params: { slug: s.slug } }
            const path = resolvePathname(locale, hrefObj)
            routes.push({
                url: `${domain}${path}`,
                lastModified: new Date(),
                changeFrequency: 'monthly',
                priority: 0.5,
                alternates: getAlternates(hrefObj),
            })
        }
    }

    // Products (solutions)
    for (const locale of locales) {
        const domain = domainMap[locale]
        for (const product of products) {
            const hrefObj = { pathname: '/megoldasok/[slug]', params: { slug: product.slug } }
            const path = resolvePathname(locale, hrefObj)
            routes.push({
                url: `${domain}${path}`,
                lastModified: product.updatedAt ? new Date(product.updatedAt) : new Date(),
                changeFrequency: 'weekly',
                priority: 0.9,
                alternates: getAlternates(hrefObj),
            })
        }
    }

    // Case studies (references — DB only so removed/inactive slugs never emit 404 URLs)
    const allReferences = dbReferences
        .filter(r => r.active)
        .map(r => ({ slug: r.slug, updatedAt: r.updatedAt }))

    for (const locale of locales) {
        const domain = domainMap[locale]
        for (const study of allReferences) {
            const hrefObj = { pathname: '/referenciak/[slug]', params: { slug: study.slug } }
            const path = resolvePathname(locale, hrefObj)
            routes.push({
                url: `${domain}${path}`,
                lastModified: study.updatedAt,
                changeFrequency: 'monthly',
                priority: 0.6,
                alternates: getAlternates(hrefObj),
            })
        }
    }

    // Filter out any URLs with unresolved dynamic route segments (e.g. [slug])
    const filteredRoutes = routes.filter(route => !route.url.includes('[') && !route.url.includes(']'));

    // Deduplicate URLs, keeping the first occurrence
    const seen = new Set<string>();
    const deduplicatedRoutes = filteredRoutes.filter(route => {
        if (seen.has(route.url)) return false;
        seen.add(route.url);
        return true;
    });

    return deduplicatedRoutes;
}
