// Lit un dossier de design system et en tire tout ce que la plateforme affiche.
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'

const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'))

/** Découpe un fichier d'exemples : chaque « /** Titre *\/ export function » devient un exemple. */
export function splitExamples(source) {
  const [head, ...parts] = source.split(/^\/\*\* (.+?) \*\/\n/m)
  const examples = []
  for (let i = 0; i < parts.length; i += 2) {
    const body = parts[i + 1].trim()
    const id = body.match(/^export function (\w+)/)?.[1]
    if (!id) throw new Error(`L'exemple « ${parts[i]} » doit être suivi de « export function Nom() ».`)
    examples.push({ id, title: parts[i], react: `${head.trim()}\n\n${body}` })
  }
  return examples
}

/** Variables CSS d'un fichier de tokens, rangées par collection (les commentaires du bloc :root). */
export function readTokens(css, json) {
  const [mobile, desktop = ''] = css.split('@media')
  const wide = Object.fromEntries([...desktop.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]))
  const groups = []
  for (const [, comment, name, value] of mobile.replace(/^.*?:root/s, '').matchAll(/\/\*\s*(.+?)\s*\*\/|(--[\w-]+):\s*([^;]+);/g)) {
    if (comment) groups.push({ name: comment, tokens: [] })
    else groups.at(-1).tokens.push({ name, value, ...(wide[name] && { desktop: wide[name] }) })
  }
  const all = Object.fromEntries(groups.flatMap((g) => g.tokens).map((t) => [t.name, t.value]))
  const colorOf = (value) => {
    const alias = value.match(/^var\((--[\w-]+)\)$/)
    return alias ? colorOf(all[alias[1]] ?? '') : /^(#|rgb|hsl|oklch)/.test(value) ? value : undefined
  }
  // Le CSS est généré dans l'ordre du JSON : on y reprend les descriptions écrites dans Figma.
  const notes = json ? Object.values(json).flatMap((group) => Object.values(group)) : []
  const tokens = groups.flatMap((g) => g.tokens)
  if (json && notes.length !== tokens.length) throw new Error(`${tokens.length} variables CSS pour ${notes.length} tokens : relancez la génération du CSS.`)
  tokens.forEach((token, i) => Object.assign(token, { color: colorOf(token.value), note: notes[i]?.description }))
  return groups.filter((g) => g.tokens.length)
}

/** Le fichier du composant, puis tous les fichiers locaux dont il a besoin. */
function sourceFiles(root, entry) {
  const files = []
  const visit = (path) => {
    const file = [path, `${path}.tsx`, `${path}.ts`].find((p) => /\.tsx?$/.test(p) && existsSync(p))
    if (!file || files.includes(file)) return
    files.push(file)
    for (const [, from] of readFileSync(file, 'utf8').matchAll(/from '(\.[^']+)'/g)) visit(resolve(dirname(file), from))
  }
  visit(entry)
  return files.map((f) => relative(root, f))
}

export function readSystem(root) {
  const config = readJson(join(root, 'system.json'))
  const optional = (path, read) => (path && existsSync(join(root, path)) ? read(join(root, path)) : undefined)
  // Pas encore de package.json tant que le développeur n'a pas commencé.
  const pkg = optional('package.json', readJson)
  const props = optional(config.props, readJson) ?? {}
  const sources = {}

  const components = config.components.map((entry) => {
    const example = join(root, config.examples ?? 'docs/examples', `${entry.name}.tsx`)
    const hasCode = existsSync(example)
    const files = hasCode ? sourceFiles(root, join(root, 'src', entry.level.toLowerCase(), entry.name)) : []
    for (const file of files) sources[file] ??= readFileSync(join(root, file), 'utf8')
    const hasDesign = Boolean(entry.node || entry.image)
    return {
      ...entry,
      status: hasCode ? (hasDesign ? 'ready' : 'code-only') : 'design-only',
      description: props[entry.name]?.[0]?.description,
      docs: props[entry.name] ?? [],
      examples: hasCode ? splitExamples(readFileSync(example, 'utf8')) : [],
      files,
    }
  })

  return {
    name: config.name,
    summary: config.summary,
    figma: config.figma,
    cover: config.cover,
    package: pkg?.name,
    version: pkg?.version ?? config.version ?? '0.0.0',
    guide: config.guide ?? [],
    tokens: config.tokensCss ? readTokens(readFileSync(join(root, config.tokensCss), 'utf8'), optional(config.tokens, readJson)) : [],
    components,
    sources,
  }
}
