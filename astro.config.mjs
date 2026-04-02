import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://boringhex-top.github.io',
  base: '/',
  output: 'static',
  outDir: './dist',
  build: {
    format: 'directory'
  }
});
