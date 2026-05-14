// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Static build — outputs pure HTML/CSS/JS to dist/, which is what gets uploaded to Hostinger's public_html
  output: 'static',
  site: 'https://mysideenterprises.com',
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    // Inline small assets to reduce request count on shared hosting
    inlineStylesheets: 'auto',
  },
  image: {
    // Astro's built-in image optimization — generates WebP/AVIF with srcsets automatically
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
});
