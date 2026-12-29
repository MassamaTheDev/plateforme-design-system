// src/**/*.tsx -> docs/props.json : le tableau des props est lu dans le code.
import { readdirSync, writeFileSync } from 'node:fs'
import { withCustomConfig } from 'react-docgen-typescript'

const parser = withCustomConfig('./tsconfig.json', {
  savePropValueAsString: true,
  shouldExtractLiteralValuesFromEnum: true,
  shouldRemoveUndefinedFromOptional: true,
  // On garde nos props, pas les centaines d'attributs HTML hérités.
  propFilter: (prop) => !prop.parent?.fileName.includes('node_modules') && prop.name !== 'className',
})

const typeName = ({ name, raw, value }) => {
  if (name !== 'enum' || !value) return name
  const values = value.map((v) => v.value)
  if (raw === 'ReactNode') return raw
  if (values.includes('"arrow-right"') && values.includes('"heart"')) return 'IconName'
  return values.join(' | ')
}

const output = {}
for (const dir of ['atoms', 'blocs', 'modules']) {
  for (const file of readdirSync(`src/${dir}`).filter((f) => f.endsWith('.tsx') && f !== 'FieldShell.tsx')) {
    const name = file.replace('.tsx', '')
    const seen = new Set()
    output[name] = parser
      .parse(`src/${dir}/${file}`)
      .filter((c) => /^[A-Z]/.test(c.displayName) && !seen.has(c.displayName) && seen.add(c.displayName))
      // Le composant qui porte le nom du fichier passe en premier.
      .sort((a, b) => Number(b.displayName === name) - Number(a.displayName === name))
      .map((c) => ({
        name: c.displayName,
        description: c.description,
        props: Object.values(c.props)
          .map((p) => ({ name: p.name, type: typeName(p.type), required: p.required, defaultValue: p.defaultValue?.value ?? null, description: p.description }))
          .sort((a, b) => Number(b.required) - Number(a.required)),
      }))
  }
}
writeFileSync('docs/props.json', JSON.stringify(output, null, 1))
console.log(`props.json : ${Object.values(output).flat().length} composants`)
