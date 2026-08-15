// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://monreal.lviv.ua',
  // Превью на GitHub Pages живёт в подпапке. При переезде на свой домен — убрать base
  // и удалить u() из src/consts.ts вместе с вызовами.
  base: '/monreal',
  trailingSlash: 'always',
  build: { format: 'directory' },
  vite: { plugins: [tailwindcss()] },
});
