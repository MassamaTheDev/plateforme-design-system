import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { readSystem, readTokens, splitExamples } from '../scripts/read-system.mjs'
import { summary } from '../src/feedback.ts'
import { navigation, pageId } from '../src/nav.ts'
import { href, parseRoute } from '../src/route.ts'

test('chaque exemple garde les imports du fichier', () => {
  const [a, b] = splitExamples("import { B } from 'x'\n\n/** Un */\nexport function One() {}\n\n/** Deux */\nexport function Two() {}\n")
  assert.deepEqual([a.id, a.title, b.id], ['One', 'Un', 'Two'])
  assert.equal(b.react, "import { B } from 'x'\n\nexport function Two() {}")
  assert.throws(() => splitExamples('/** Un */\nconst x = 1\n'), /Un/)
})

test('les tokens suivent leurs alias, leur valeur ordinateur et leur description', () => {
  const css = ':root {\n  /* colors */\n  --a: #fff;\n  --b: var(--a);\n  --s: 10px;\n}\n/* Desktop */\n@media (min-width: 1px) {\n  :root {\n    --s: 20px;\n  }\n}\n'
  const [group, ...rest] = readTokens(css, { colors: { a: { description: 'Fond' }, b: {}, s: {} } })
  assert.equal(rest.length, 0)
  assert.deepEqual(group.tokens.map((t) => [t.color, t.desktop, t.note]), [['#fff', undefined, 'Fond'], ['#fff', undefined, undefined], [undefined, '20px', undefined]])
  assert.throws(() => readTokens(css, { colors: { a: {} } }), /3 variables/)
})

test('un composant peut arriver par le design ou par le code', () => {
  const root = mkdtempSync(join(tmpdir(), 'ds-'))
  for (const dir of ['src/atoms', 'examples']) mkdirSync(join(root, dir), { recursive: true })
  const files = {
    'package.json': '{"name":"@x/ui","version":"1.0.0"}',
    'system.json': JSON.stringify({ name: 'X', examples: 'examples', components: [{ name: 'Tag', level: 'Atoms', image: 'Tag.png' }, { name: 'Pill', level: 'Atoms' }, { name: 'Chip', level: 'Atoms', node: '1:2' }] }),
    'src/cx.ts': 'export const cx = 1\n',
    'src/atoms/Pill.tsx': "import { cx } from '../cx'\n",
    'src/atoms/Chip.tsx': 'export {}\n',
    'examples/Pill.tsx': '/** A */\nexport function A() {}\n',
    'examples/Chip.tsx': '/** A */\nexport function A() {}\n',
  }
  for (const [name, content] of Object.entries(files)) writeFileSync(join(root, name), content)
  const { components } = readSystem(root)
  assert.deepEqual(components.map((c) => c.status), ['design-only', 'code-only', 'ready'])
  assert.deepEqual(components[1].files, ['src/atoms/Pill.tsx', 'src/cx.ts'])
})

test('les adresses font un aller-retour', () => {
  for (const hash of ['#pauglam', '#client-pauglam', '#pauglam-button', '#client-pauglam-tokens']) assert.equal(href(parseRoute(hash)), hash)
})

test('le retour du client liste les changements puis les validations', () => {
  const text = summary({ name: 'X', version: '1' }, ['A', 'B', 'C', 'D'], { A: { ok: true, note: '' }, B: { ok: false, note: ' Plus grand ' }, C: { ok: false, note: '' } })
  assert.match(text, /To change \(2\):\n- B: Plus grand\n- C: to be detailed/)
  assert.match(text, /Approved \(1\): A\n\nNo answer: 1 of 4/)
})

test('le menu range pages et composants, sans les groupes vides', () => {
  const groups = navigation({ guide: [{ group: 'Introduction', title: 'Introduction' }, { group: 'Patterns', title: 'Menu Bar' }], tokens: [], components: [{ level: 'Atoms', name: 'Button' }] })
  assert.deepEqual(groups.map((g) => [g.index, g.name, g.pages.map((p) => p.id), g.components.length]), [['02', 'Components', [], 1], ['03', 'Patterns', ['menubar'], 0]])
  assert.equal(pageId('Radius, Borders and Glass'), 'radiusbordersandglass')
})
