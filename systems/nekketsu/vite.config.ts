import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    lib: { entry: { index: 'src/index.ts', styles: 'src/styles/index.css' }, formats: ['es'] },
    cssCodeSplit: true,
    rollupOptions: { external: ['react', 'react/jsx-runtime'], output: { entryFileNames: '[name].js' } },
  },
})
