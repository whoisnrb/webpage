import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  serverExternalPackages: ["pdfkit"],
  trailingSlash: false,
  // Disable streaming metadata so Googlebot (including inspection/first-pass HTML parser)
  // always receives <link rel="canonical">, <title>, and meta tags inside <head>, never in <body>.
  htmlLimitedBots: /.*/,
  experimental: {
    serverActions: {
      allowedOrigins: [
        "backlineit.hu",
        "*.backlineit.hu",
        "backlineit.com",
        "*.backlineit.com",
        "backlineit-web.prouddune-402fd7f7.spaincentral.azurecontainerapps.io",
        "*.azurecontainerapps.io",
        "localhost:3000"
      ],
      bodySizeLimit: "100mb",
    },
  },
  allowedDevOrigins: ["localhost:3000"],
  async redirects() {
    return [
      // Redirects for unused landing pages to homepage
      { source: '/lp', destination: '/', permanent: true },
      { source: '/hu/lp', destination: '/', permanent: true },
      { source: '/en/lp', destination: '/en', permanent: true },
      { source: '/lp/:slug', destination: '/', permanent: true },
      { source: '/hu/lp/:slug', destination: '/', permanent: true },
      { source: '/en/lp/:slug', destination: '/en', permanent: true },
      // Redirects for legacy /termekek URLs to /megoldasok
      { source: '/termekek', destination: '/megoldasok', permanent: true },
      { source: '/hu/termekek', destination: '/megoldasok', permanent: true },
      { source: '/en/termekek', destination: '/en/solutions', permanent: true },
      { source: '/termekek/:slug', destination: '/megoldasok/:slug', permanent: true },
      { source: '/hu/termekek/:slug', destination: '/megoldasok/:slug', permanent: true },
      { source: '/en/termekek/:slug', destination: '/en/solutions/:slug', permanent: true },

      { source: '/en/rolunk', destination: '/en/about-us', permanent: true },
      { source: '/en/referenciak', destination: '/en/references', permanent: true },
      { source: '/en/arak', destination: '/en/pricing', permanent: true },
      { source: '/en/kapcsolat', destination: '/en/contact', permanent: true },
      { source: '/en/szolgaltatasok', destination: '/en/services', permanent: true },
      { source: '/en/szolgaltatasok/biztonsag', destination: '/en/services/security', permanent: true },
      { source: '/en/szolgaltatasok/halozat', destination: '/en/services/network', permanent: true },
      { source: '/en/szolgaltatasok/integraciok', destination: '/en/services/integrations', permanent: true },
      { source: '/en/szolgaltatasok/rendszeruzemeltetes', destination: '/en/services/system-administration', permanent: true },
      { source: '/en/szolgaltatasok/scriptek', destination: '/en/services/scripts', permanent: true },
      { source: '/en/szolgaltatasok/webfejlesztes', destination: '/en/services/web-development', permanent: true },
      { source: '/en/megoldasok', destination: '/en/solutions', permanent: true },
      { source: '/en/velemeny', destination: '/en/testimonials', permanent: true },
      { source: '/en/konzultacio', destination: '/en/consultation', permanent: true },
      { source: '/en/karrier', destination: '/en/careers', permanent: true },
      { source: '/en/karrier/jelentkezes', destination: '/en/careers/apply', permanent: true },
      { source: '/en/impresszum', destination: '/en/imprint', permanent: true },
      { source: '/en/adatvedelem', destination: '/en/privacy-policy', permanent: true },
      { source: '/en/aszf', destination: '/en/terms-and-conditions', permanent: true },
      { source: '/en/ajanlatkeres', destination: '/en/request-a-quote', permanent: true },
      { source: '/en/referenciak/:slug', destination: '/en/references/:slug', permanent: true },
      { source: '/en/megoldasok/:slug', destination: '/en/solutions/:slug', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Content-Security-Policy",
            value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.googletagmanager.com https://*.google-analytics.com https://*.clarity.ms https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https:; media-src 'self' https: data: blob:; connect-src 'self' https: wss:; frame-src 'self' https://challenges.cloudflare.com https://www.google.com https://www.youtube.com https://www.youtube-nocookie.com https://youtube.com https://player.vimeo.com; object-src 'none'; base-uri 'self';",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
