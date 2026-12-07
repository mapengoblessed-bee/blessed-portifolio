import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const publicUrl = process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL;

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-sharing-metadata',
      transformIndexHtml(html) {
        if (!publicUrl) return;
        const home = new URL('/', publicUrl).href;
        const preview = new URL('portfolio-preview.jpg', home).href;
        return {
          html: html.replace('content="/portfolio-preview.jpg"', `content="${preview}"`),
          tags: [
            { tag: 'link', attrs: { rel: 'canonical', href: home } },
            { tag: 'meta', attrs: { property: 'og:url', content: home } },
            { tag: 'meta', attrs: { name: 'twitter:image', content: preview } },
          ],
        };
      },
    },
  ],
  server: { port: 3000 },
});