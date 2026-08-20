import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  clean: true,
  external: ['react', 'react-dom', 'framer-motion'],
  sourcemap: true,
  minify: true,
  target: 'es2022',
  esbuildOptions(options) {
    options.banner = {
      js: '"use client";',
    }
  }
})
