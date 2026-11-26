import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/** Discovers optional numbered project screenshots (e.g. public/work/chahat-1.jpg, chahat-2.jpg). */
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

export default defineConfig({
  plugins: [react()],
  define: {
    __WORK_SCREENS__: JSON.stringify(discoverWorkScreens()),
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  build: {
    sourcemap: false,
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: (id) => (id.includes('node_modules/react') ? 'react' : undefined),
      },
    },
  },
});
