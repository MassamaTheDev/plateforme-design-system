import { CopyButton } from './Code'
import { Download } from './Download'
import type { System } from './types'
import { PageHeader, Section } from './ui'

const titles: Record<string, string> = { colors: 'Couleurs', typography: 'Typographie', layout: 'Mise en page', spacing: 'Espacements', components: 'Composants' }

export function TokensPage({ system }: { system: System }) {
  return (
    <article className="flex flex-col gap-12">
      <PageHeader index="02" title="Tokens">
        <p>Les valeurs de base de la marque. Cliquez sur un nom pour copier sa variable CSS.</p>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {system.downloads.tokens.map((file) => (
            <Download key={file} url={`systems/${system.slug}/downloads/${file}`} className="text-link underline">{file}</Download>
          ))}
        </p>
      </PageHeader>
      {system.tokens.map((group) => {
        const colors = group.tokens.filter((t) => t.color)
        const values = group.tokens.filter((t) => !t.color)
        return (
          <Section key={group.name} title={titles[group.name] ?? group.name} note={`${group.tokens.length} variables`}>
            {colors.length > 0 && (
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4">
                {colors.map((token) => (
                  <li key={token.name} className="flex flex-col overflow-hidden rounded-lg border border-line bg-white">
                    <div className="h-20 border-b border-line" style={{ background: token.color }} />
                    <div className="flex flex-col gap-1 p-3 text-sm">
                      <CopyButton text={`var(${token.name})`} label={token.name.replace('--', '')} className="min-h-6 text-left font-mono text-[13px] break-words hover:text-link" />
                      <span className="font-mono text-[13px] text-muted">{token.color}</span>
                      {token.note && <span className="text-[13px] text-muted">{token.note}</span>}
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {values.length > 0 && (
              <ul className="border-t border-line">
                {values.map((token) => (
                  <li key={token.name} className="grid gap-x-8 gap-y-1 border-b border-line py-2.5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                    <CopyButton text={`var(${token.name})`} label={token.name.replace('--', '')} className="min-h-6 text-left font-mono text-[13px] break-words hover:text-link" />
                    <span className="text-sm">
                      <span className="font-mono text-[13px]">{token.value}{token.desktop && ` sur mobile, ${token.desktop} sur ordinateur`}</span>
                      {token.note && <span className="block text-[13px] text-muted">{token.note}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Section>
        )
      })}
    </article>
  )
}
