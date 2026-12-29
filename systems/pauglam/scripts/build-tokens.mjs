// tokens/tokens.json (export des variables Figma) -> src/styles/tokens.css
// Lancer : npm run tokens
import { readFileSync, writeFileSync } from 'node:fs'

const collections = JSON.parse(readFileSync('tokens/tokens.json', 'utf8'))
const UNITLESS = /weight|columns|density/
const REM = /font\/(size|line-height)/

const cssName = (name) =>
  '--' + name.replace('pink-bubblegum-shades/', '').replaceAll('/', '-').replace(/[^\w-]/g, '')

const cssValue = (name, value) => {
  if (typeof value === 'number') {
    if (UNITLESS.test(name)) return String(value)
    return REM.test(name) ? `${value / 16}rem` : `${value}px`
  }
  const alias = value.match(/^\{(.+)\}$/)
  if (alias) return `var(${cssName(alias[1])})`
  if (name.startsWith('font/family')) return `'${value} Variable', '${value}', system-ui, sans-serif`
  return value
}

const base = []
const desktop = []
for (const [collection, tokens] of Object.entries(collections)) {
  base.push(`\n  /* ${collection} */`)
  for (const [name, { value }] of Object.entries(tokens)) {
    const byDevice = typeof value === 'object'
    base.push(`  ${cssName(name)}: ${cssValue(name, byDevice ? value.mobile : value)};`)
    if (byDevice) desktop.push(`    ${cssName(name)}: ${cssValue(name, value.desktop)};`)
  }
}

writeFileSync(
  'src/styles/tokens.css',
  `/* Fichier généré par scripts/build-tokens.mjs. Ne pas modifier à la main : éditer tokens/tokens.json. */
:root {${base.join('\n')}
}

/* Mode « Desktop » des variables Figma */
@media (min-width: 64rem) {
  :root {
${desktop.join('\n')}
  }
}
`,
)
console.log(`tokens.css : ${base.filter((l) => l.includes('--')).length} variables, ${desktop.length} valeurs desktop`)
