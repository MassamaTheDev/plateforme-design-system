import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { defineConfig } from 'vitest/config'

// mode docs : la documentation en une seule page HTML. Sinon : la librairie.
export default defineConfig(({ mode, command }) => {
  const docs = mode === 'docs' || command === 'serve'
  return {
    root: docs && mode !== 'test' ? 'docs' : '.',
    plugins: [react(), tailwindcss(), mode === 'docs' && viteSingleFile()],
    resolve: { alias: { '@pauglam/ui': fileURLToPath(new URL('./src/index.ts', import.meta.url)) } },
    build:
      mode === 'docs'
        ? { outDir: '../docs-dist', emptyOutDir: true }
        : {
            lib: { entry: { index: 'src/index.ts', styles: 'src/styles/index.css' }, formats: ['es' as const] },
            cssCodeSplit: true,
            rollupOptions: {
              external: ['react', 'react-dom', 'react/jsx-runtime'],
              output: { banner: "'use client';", preserveModules: true, preserveModulesRoot: 'src', entryFileNames: '[name].js' },
            },
          },
    test: { environment: 'jsdom', globals: false, css: false, include: ['tests/**/*.test.tsx'] },
  }
})
