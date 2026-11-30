import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { NextResponse, type NextRequest } from "next/server";

const intlMiddleware = createMiddleware(routing);

const NOINDEX_QUERY_PATHS = new Set([
    '/ajanlatkeres',
    '/hu/ajanlatkeres',
    '/request-a-quote',
    '/en/request-a-quote',
    '/konzultacio',
    '/hu/konzultacio',
    '/consultation',
    '/en/consultation',
]);

function normalizeRedirectLocation(rawLocation: string): string {
    try {
        const url = new URL(rawLocation);
        if (url.port === '3000' || url.port === '8080') {
            url.port = '';
        }
        // Collapse double-hop redirects like backlineit.hu/en/foo -> backlineit.com/en/foo -> backlineit.com/foo
        if (url.hostname === 'backlineit.com' && (url.pathname === '/en' || url.pathname.startsWith('/en/'))) {
            url.pathname = url.pathname.slice(3) || '/';
        } else if (url.hostname === 'backlineit.hu' && (url.pathname === '/hu' || url.pathname.startsWith('/hu/'))) {
            url.pathname = url.pathname.slice(3) || '/';
        }
        return url.toString();
    } catch {
        return rawLocation.includes(':3000') ? rawLocation.replace(':3000', '') : rawLocation;
    }
}

export default function middleware(req: NextRequest) {
    const { pathname, search } = req.nextUrl;

    // 1. API útvonalak azonnali átengedése (auth végpontok és webhookok)
    if (pathname.startsWith('/api/')) {
        return NextResponse.next();
    }

    // 2. Query-paraméteres ajánlatkérés és konzultáció URL-ek: noindex (SEO)
    // Google ne indexelje a ?service=..., ?serviceInterest=..., ?subject=..., ?product=... variánsokat
    const isNoindexQueryUrl = NOINDEX_QUERY_PATHS.has(pathname) && Boolean(search && search.length > 1);

    let response = intlMiddleware(req);

    // 3. Belső konténer port (:3000/:8080) eltávolítása, kétlépcsős átirányítás összevonása,
    // és régi /hu/* vagy /en/* prefixelt URL-ek végleges (301) átirányítása
    const location = response.headers.get('location');
    if (location) {
        const cleanLocation = normalizeRedirectLocation(location);
        const isLegacyLocaleRedirect =
            pathname === '/hu' ||
            pathname.startsWith('/hu/') ||
            pathname === '/en' ||
            pathname.startsWith('/en/');

        if (isLegacyLocaleRedirect && (response.status === 307 || response.status === 302)) {
            response = NextResponse.redirect(cleanLocation, 301);
        } else if (cleanLocation !== location) {
            response.headers.set('location', cleanLocation);
        }
    }

    if (isNoindexQueryUrl) {
        response.headers.set('X-Robots-Tag', 'noindex, follow');
    }

    return response;
}

export const config = {
    // Optimalizált matcher - kihagyja az összes statikus fájlt
    matcher: [
        /*
         * Match all request paths except:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico, sitemap.xml, robots.txt (metadata files)
         * - assets folder
         * - All files with extensions (.js, .css, .png, .jpg, etc.)
         */
        '/((?!_next/static|_next/image|assets|favicon.ico|sitemap.xml|robots.txt|sw.js|.*\\..*).*)',
    ],
};

