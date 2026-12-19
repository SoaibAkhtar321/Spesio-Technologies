import fs from 'node:fs';
import path from 'node:path';
import type { NextConfig } from 'next';

function discoverWorkScreens(): Record<string, string[]> {
  const workDir = path.resolve(process.cwd(), 'public', 'work');
  const map: Record<string, { n: number; url: string }[]> = {};
  if (!fs.existsSync(workDir)) return {};
  for (const file of fs.readdirSync(workDir)) {
    const m = file.match(/^([a-z0-9-]+)-(\d+)\.(?:jpe?g|png|webp)$/i);
    if (!m) continue;
    const slug = m[1].toLowerCase();
    const n = Number(m[2]);
    if (!map[slug]) map[slug] = [];
    map[slug].push({ n, url: `/work/${file}` });
  }
  const result: Record<string, string[]> = {};
  for (const [slug, items] of Object.entries(map)) {
    items.sort((a, b) => a.n - b.n);
    result[slug] = items.map((x) => x.url);
  }
  return result;
}

const nextConfig: NextConfig = {
  output: 'standalone',
  trailingSlash: false,
  allowedDevOrigins: [
    'localhost',
    '127.0.0.1',
    '**.run.app',
    '**.googleusercontent.com',
    '**.aistudio.google.com',
  ],
  images: {
    formats: ['image/webp'],
  },
  env: {
    NEXT_PUBLIC_WORK_SCREENS: JSON.stringify(discoverWorkScreens()),
  },
  async redirects() {
    return [
      { source: '/work', destination: '/#work', permanent: true },
      { source: '/projects/mk-traders', destination: '/work/mk-traders', permanent: true },
      { source: '/services/web-development', destination: '/services/website-development', permanent: true },
      { source: '/services/custom-software', destination: '/services/web-app-development', permanent: true },
      { source: '/privacy', destination: '/privacy-policy', permanent: true },
      { source: '/terms', destination: '/terms-and-conditions', permanent: true },
      { source: '/guides', destination: '/', permanent: true },
      { source: '/guides/how-to-choose-a-website-developer-in-india', destination: '/#faq', permanent: true },
      { source: '/guides/website-vs-web-app-vs-android-app', destination: '/#services', permanent: true },
      { source: '/guides/ai-chatbot-for-business-website', destination: '/services/ai-integration', permanent: true },
      { source: '/guides/website-seo-and-ai-search-checklist', destination: '/services/website-development', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
      {
        source: '/(llms.txt|llms-full.txt|humans.txt)',
        headers: [{ key: 'Content-Type', value: 'text/plain; charset=utf-8' }],
      },
    ];
  },
};

export default nextConfig;
