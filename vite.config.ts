import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  // Phaser build without the unused Matter physics engine.
  resolve: { alias: { phaser: 'phaser/dist/phaser-arcade-physics.min.js' } },
  build: { target: 'safari17' },
})
