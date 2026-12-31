import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://datasense.example',
  vite: {
    optimizeDeps: {
      exclude: ['gsap', 'gsap/ScrollTrigger'],
    },
  },
});
