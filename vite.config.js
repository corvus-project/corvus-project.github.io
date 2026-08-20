import { defineConfig } from 'vite';
import handlebars from 'vite-plugin-handlebars';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        installation: resolve(import.meta.dirname, 'installation.html'),
      }
    }
  },
  plugins: [
    handlebars({
      partialDirectory: resolve(import.meta.dirname, 'partials'),
    }),
  ],
});
