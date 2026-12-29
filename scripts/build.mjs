// systems/<nom>/ -> public/systems/<nom>/ : aperçus, code, tokens et téléchargements.
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { zipSync } from 'fflate'
import { format } from 'prettier'
import { build } from 'vite'
import { readSystem } from './read-system.mjs'

const cache = resolve('.cache')
const output = resolve('public/systems')
rmSync(output, { recursive: true, force: true })

/** Tous les fichiers d'un dossier, prêts à mettre dans un zip. */
function folder(dir, prefix, skip = []) {
  const files = {}
  for (const name of readdirSync(dir)) {
    if (skip.includes(name)) continue
    const path = join(dir, name)
    if (statSync(path).isDirectory()) Object.assign(files, folder(path, `${prefix}/${name}`, skip))
    else files[`${prefix}/${name}`] = readFileSync(path)
  }
  return files
}

const readme = (s, tgz) =>
  `# ${s.name} ${s.version}\n\n` +
  (tgz
    ? `| Dossier | Pour qui |
|---|---|
| \`react/\` | Un développeur React : code source, exemples et tests |
| \`html/\` | Un site sans React (WordPress, par exemple) : \`exemples/\`, \`assets/styles.css\` et les images |
| \`tokens/\` | Couleurs, tailles et espacements, en CSS et en JSON |
| \`${tgz}\` | Le paquet à installer : \`npm install ./${tgz}\` |

Les exemples HTML sont des photos des composants : l'apparence et les survols fonctionnent, pas les menus, onglets et formulaires, qui demandent du JavaScript.
\`assets/styles.css\` remet à zéro les styles de base du navigateur. Sur un site existant, testez-le d'abord sur une page.
`
    : 'Le design est prêt, le code arrive. Les images des composants sont dans `design/`.\n')

/** Aperçus, version HTML et paquet npm d'un design system dont au moins un composant est codé. */
async function buildCode({ root, out, work, config, system, coded }) {
  writeFileSync(
    join(work, 'system.ts'),
    `import '${join(root, config.previewCss)}'\n` +
      coded.map((c) => `import * as ${c.name} from '${join(root, config.examples ?? 'docs/examples', c.name)}.tsx'\n`).join('') +
      `export default { ${coded.map((c) => c.name).join(', ')} }\n`,
  )
  const shared = {
    configFile: false,
    logLevel: 'warn',
    root: resolve('preview'),
    plugins: [react(), tailwindcss()],
    resolve: { alias: { 'virtual:system': join(work, 'system.ts'), [system.package]: join(root, 'src/index.ts') } },
  }
  const names = { assetFileNames: 'assets/[name][extname]', entryFileNames: 'assets/[name].js', chunkFileNames: 'assets/[name].js' }
  await build({ ...shared, base: './', build: { outDir: out, emptyOutDir: false, assetsInlineLimit: 0, rollupOptions: { input: { preview: resolve('preview/index.html') }, output: names } } })
  renameSync(join(out, 'index.html'), join(out, 'preview.html'))

  await build({ ...shared, base: '/@@/', build: { outDir: work, emptyOutDir: false, assetsInlineLimit: 0, ssr: resolve('preview/html.tsx'), rollupOptions: { output: { ...names, entryFileNames: 'html.mjs' } } }, ssr: { noExternal: [system.package] } })
  const { html } = await import(pathToFileURL(join(work, 'html.mjs')).href)

  const pages = {}
  for (const component of coded) {
    for (const example of component.examples) {
      const markup = html[component.name][example.id].replaceAll('/@@/', '').replace(/<link rel="preload"[^>]*>/g, '')
      example.html = (await format(markup, { parser: 'html', printWidth: 120, bracketSameLine: true })).trim()
    }
    const body = component.examples.map((e) => `<!-- ${e.title} -->\n${e.html}`).join('\n\n').replaceAll('assets/', '../assets/')
    pages[`html/exemples/${component.name}.html`] = Buffer.from(
      `<!doctype html>\n<html lang="fr">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${component.name}</title>\n<link rel="stylesheet" href="../assets/styles.css">\n</head>\n<body>\n${body}\n</body>\n</html>\n`,
    )
  }

  execFileSync('npm', ['run', 'build', '--silent'], { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] })
  const [{ filename: tgz }] = JSON.parse(execFileSync('npm', ['pack', '--json', '--silent', '--pack-destination', join(out, 'downloads')], { cwd: root }))
  return { pages, tgz }
}

const index = []
for (const slug of readdirSync('systems').filter((name) => existsSync(`systems/${name}/system.json`))) {
  // Le tiret sépare déjà les parties de l'adresse : #client-pauglam-button
  if (!/^[a-z0-9]+$/.test(slug)) throw new Error(`systems/${slug} : utilisez seulement des minuscules et des chiffres.`)
  const root = resolve('systems', slug)
  const config = JSON.parse(readFileSync(join(root, 'system.json'), 'utf8'))
  const system = readSystem(root)
  const out = join(output, slug)
  const work = join(cache, slug)
  rmSync(work, { recursive: true, force: true })
  mkdirSync(join(out, 'downloads'), { recursive: true })
  mkdirSync(work, { recursive: true })

  const coded = system.components.filter((c) => c.examples.length)
  const { pages, tgz } = coded.length ? await buildCode({ root, out, work, config, system, coded }) : { pages: {} }

  // Images des composants dessinés mais pas encore codés
  if (existsSync(join(root, 'design'))) cpSync(join(root, 'design'), join(out, 'design'), { recursive: true })

  const tokens = Object.fromEntries([config.tokens, config.tokensCss, config.themeCss].filter(Boolean).map((p) => [p.split('/').at(-1), readFileSync(join(root, p))]))
  for (const [name, content] of Object.entries(tokens)) writeFileSync(join(out, 'downloads', name), content)

  // preview.css devient styles.css, le JavaScript des aperçus reste ici.
  const assets = tgz ? folder(join(out, 'assets'), 'html/assets') : {}
  const htmlKit = Object.entries(assets).flatMap(([name, content]) => (name.endsWith('.js') ? [] : [[name.replace('preview.css', 'styles.css'), content]]))
  const kit = {
    'LISEZ-MOI.md': Buffer.from(readme(system, tgz)),
    ...(tgz && { ...folder(root, 'react', ['node_modules', 'dist', 'docs-dist', 'design']), [tgz]: readFileSync(join(out, 'downloads', tgz)) }),
    ...pages,
    ...Object.fromEntries(htmlKit),
    ...(existsSync(join(root, 'design')) && folder(join(root, 'design'), 'design')),
    ...Object.fromEntries(Object.entries(tokens).map(([name, content]) => [`tokens/${name}`, content])),
  }
  const zip = `${slug}-${system.version}.zip`
  writeFileSync(join(out, 'downloads', zip), zipSync(Object.fromEntries(Object.entries(kit).map(([name, content]) => [`${slug}/${name}`, new Uint8Array(content)]))))

  const downloads = { zip, tgz, tokens: Object.keys(tokens) }
  writeFileSync(join(out, 'data.json'), JSON.stringify({ slug, ...system, downloads }))
  index.push({ slug, name: system.name, summary: system.summary, version: system.version, cover: system.cover, components: system.components.length })
  console.log(`${system.name} : ${coded.length} composants codés sur ${system.components.length}, ${zip}`)
}
writeFileSync(join(output, 'index.json'), JSON.stringify(index))
