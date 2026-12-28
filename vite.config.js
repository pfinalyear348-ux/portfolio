import { readdir } from 'node:fs/promises';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import sharp from 'sharp';
import { WIDTHS } from './photo-widths.js';

// Makes smaller WebP copies of every photo in public/ when the site is built.
const smallerPhotos = {
  name: 'smaller-photos',
  apply: (config, { command }) => command === 'build' && !config.build?.ssr,
  async closeBundle() {
    const files = await readdir('dist', { recursive: true });
    await Promise.all(files.filter((f) => /\.(jpe?g|png)$/i.test(f)).flatMap((f) => (
      WIDTHS.map((w) => sharp(`dist/${f}`).rotate()
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(`dist/${f.replace(/\.\w+$/, '')}-${w}.webp`))
    )));
  },
};

export default defineConfig({ plugins: [react(), smallerPhotos] });
