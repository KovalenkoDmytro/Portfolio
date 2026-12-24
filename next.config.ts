import type { NextConfig } from 'next';

// Files in public/ are served with `max-age=0` by default. These images rarely change,
// so let browsers and Cloudflare keep them for a year. Rename a file when replacing it.
const longCache = [{ key: 'Cache-Control', value: 'public, max-age=31536000, stale-while-revalidate=86400' }];

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: 'security',
  },
  async headers() {
    return ['/logos/:path*', '/work/:path*', '/works/:path*', '/developer.webp', '/favicon.svg'].map(source => ({ source, headers: longCache }));
  },
};

export default nextConfig;
