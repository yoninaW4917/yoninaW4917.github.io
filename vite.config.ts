import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// yoninaw4917.github.io is a GitHub Pages *user* site, so it is served from the domain root.
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    sourcemap: false,
    rolldownOptions: {
      output: {
        // Libraries change far less often than the site: keep them in their own
        // long-cached chunks so a content edit does not re-download them.
        codeSplitting: {
          groups: [
            // Vite's preload helper rides with React, which every page loads; left
            // alone it lands in the motion chunk and drags motion into every page.
            {
              name: 'react',
              test: /node_modules[\\/](react|react-dom|react-router|scheduler)[\\/]|vite[\\/]preload-helper/,
              priority: 3,
            },
            { name: 'gsap', test: /node_modules[\\/]gsap[\\/]/, priority: 2 },
            { name: 'motion', test: /node_modules[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/, priority: 2 },
          ],
        },
      },
    },
  },
});
