// src/assets/icons/*.svg -> src/atoms/iconData.ts
// Ajouter une icône : déposer le SVG exporté de Figma (24 x 24), puis lancer npm run icons.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

const dir = 'src/assets/icons'
const lines = readdirSync(dir)
  .filter((file) => file.endsWith('.svg'))
  .sort()
  .map((file) => {
    const svg = readFileSync(`${dir}/${file}`, 'utf8')
    const viewBox = svg.match(/viewBox="([^"]+)"/)[1]
    const body = svg
      .replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, '')
      // La couleur vient du texte parent. Le blanc reste : il sert aux masques.
      .replace(/(fill|stroke)="(#[0-9a-fA-F]{3,8}|black)"/g, '$1="currentColor"')
      .replace(/\s*\n\s*/g, '')
    return `  '${file.replace('.svg', '')}': { viewBox: '${viewBox}', body: ${JSON.stringify(body)} },`
  })

writeFileSync(
  'src/atoms/iconData.ts',
  `// Fichier généré par scripts/build-icons.mjs. Ne pas modifier à la main.
export const iconData = {
${lines.join('\n')}
} as const

export type IconName = keyof typeof iconData
`,
)
console.log(`iconData.ts : ${lines.length} icônes`)
