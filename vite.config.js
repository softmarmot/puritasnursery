import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { business, jsonLd, allowIndexing } from './src/lib/site.js';

// Injects the schema.org LocalBusiness data into the built HTML, so Google
// reads hours, phone and address without running any JavaScript.
const seo = {
  name: 'puritas-seo',
  transformIndexHtml(html, ctx) {
    let out = html.replaceAll('%SITE_URL%', business.siteUrl);
    // Keep the site out of search results until launch (see allowIndexing).
    if (!allowIndexing) out = out.replace('</head>', '<meta name="robots" content="noindex, nofollow" />\n</head>');
    // The business data only goes on the home page.
    if (ctx.path !== '/index.html') return out;
    return out
      .replace(
        '</head>',
        `<script type="application/ld+json">${JSON.stringify(jsonLd())}</script>\n</head>`
      );
  }
};

export default defineConfig({
  // Relative asset paths work on username.github.io/repo-name/ and on a custom domain.
  base: './',
  plugins: [svelte(), tailwindcss(), seo],
  build: {
    // Two pages: the home page and the plant catalog (served at /catalog/).
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        catalog: fileURLToPath(new URL('./catalog/index.html', import.meta.url))
      }
    }
  }
});
