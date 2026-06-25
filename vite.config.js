import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

export default defineConfig({
  plugins: [svelte()],
  base: '/tickets/',
  server: {
    watch: {
      usePolling: true,
      interval: 500,
    },
  },
})
