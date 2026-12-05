import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion', 'next-intl'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      // Tek dil (tr): kök adresi kalıcı olarak /tr'ye yönlendir
      { source: '/', destination: '/tr', permanent: true },
      // Eski ajans şablonundan kalan vaka sayfaları kaldırıldı
      { source: '/:locale(tr|en)/works/:slug*', destination: '/tr/references', permanent: true },
      // İngilizce dil kaldırıldı; olası eski bağlantıları Türkçe karşılığına yönlendir
      { source: '/en', destination: '/tr', permanent: true },
      { source: '/en/:path*', destination: '/tr/:path*', permanent: true },
      // Kısa / Türkçe yazımlar
      { source: '/tr/kvkk', destination: '/tr/kvkk-aydinlatma-metni', permanent: true },
      { source: '/tr/gizlilik', destination: '/tr/gizlilik-politikasi', permanent: true },
      { source: '/tr/cerez', destination: '/tr/cerez-politikasi', permanent: true },
      { source: '/tr/iletisim', destination: '/tr/contact', permanent: true },
      { source: '/tr/hakkimizda', destination: '/tr/about', permanent: true },
      { source: '/tr/programlar', destination: '/tr/services', permanent: true },
      { source: '/tr/basarilarimiz', destination: '/tr/references', permanent: true },
      { source: '/tr/services/mezun-vip', destination: '/tr/services/12-sinif-vip', permanent: true },
      { source: '/tr/services/acik-lise', destination: '/tr/services', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
        ],
      },
      {
        source: '/(logos|okul|okul2|slider)/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
