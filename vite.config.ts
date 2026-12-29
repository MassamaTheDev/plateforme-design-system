import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base relatif : le site marche à la racine d'un domaine comme dans un sous-dossier.
export default defineConfig({ base: './', plugins: [react(), tailwindcss()] })
