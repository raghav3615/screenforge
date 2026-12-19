import type { NextConfig } from "next";

const CANONICAL_HOST = 'https://screenforge.ragzus.tech'

const nextConfig: NextConfig = {
  turbopack: { root: '.' },
  images: { remotePatterns: [{ protocol: 'https', hostname: '**' }] },
  // One canonical host only. If the old domains are ever pointed at this
  // deployment, they 301 here instead of competing in search results.
  async redirects() {
    const hostRedirect = (value: string) => ({
      source: '/:path*',
      has: [{ type: 'host' as const, value }],
      destination: `${CANONICAL_HOST}/:path*`,
      permanent: true,
    })
    return [
      hostRedirect('www.screenforge.ragzus.tech'),
      hostRedirect('screenforge.app'),
      hostRedirect('www.screenforge.app'),
      hostRedirect('screenforge.me'),
      hostRedirect('www.screenforge.me'),
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
        ],
      },
    ]
  },
};

export default nextConfig;
