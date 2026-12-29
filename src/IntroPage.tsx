import { Code, CopyButton } from './Code'
import { claudeHost, Download } from './Download'
import { summary, type Opinions } from './feedback'
import { Preview } from './Preview'
import { href } from './route'
import type { System, View } from './types'
import { Section, Status } from './ui'

export function Cover({ system }: { system: { slug: string; cover?: string } }) {
  if (!system.cover) return null
  const [name, id] = system.cover.split('/')
  return <Preview slug={system.slug} component={{ name, wide: true, bleed: true }} example={{ id, title: 'aperçu de la marque' }} />
}

export function IntroPage({ system, view, opinions }: { system: System; view: View; opinions: Opinions }) {
  const files = `systems/${system.slug}/downloads/`
  const names = system.components.map((c) => c.name)
  const approved = names.filter((n) => opinions[n]?.ok).length
  const changes = names.filter((n) => opinions[n]?.ok === false).length
  const ready = system.components.filter((c) => c.status === 'ready').length
  const local = claudeHost || location.hostname === 'localhost'
  const { tgz } = system.downloads
  const levels = [...new Set(system.components.map((c) => c.level))]

  return (
    <article className="flex flex-col gap-14">
      <header className={`grid overflow-hidden rounded-xl bg-ink text-paper ${system.cover ? 'lg:grid-cols-2' : ''}`}>
        <div className="flex flex-col items-start justify-between gap-10 p-6 sm:p-10">
          <div>
            <h1 className="title text-[clamp(56px,8vw,104px)] leading-[0.9]">{system.name}</h1>
            <p className="mt-4 max-w-[46ch] text-line">{system.summary}</p>
          </div>
          <div className="flex flex-col gap-4">
            <p className="font-mono text-[13px] text-line">Version {system.version}, {names.length} composants, {system.tokens.reduce((n, g) => n + g.tokens.length, 0)} tokens</p>
            <Download url={files + system.downloads.zip} className="btn bg-brand text-ink hover:bg-white">Tout télécharger</Download>
          </div>
        </div>
        {system.cover && <div className="flex items-center bg-mist p-4 sm:p-6"><Cover system={system} /></div>}
      </header>

      {view === 'client' && (
        <Section title="Votre retour" note="Ouvrez un composant, puis validez-le ou demandez un changement.">
          <div className="flex flex-wrap items-center gap-x-10 gap-y-4 rounded-xl bg-white p-6 ring-1 ring-line">
            {[[approved, 'validés'], [changes, 'à modifier'], [names.length - approved - changes, 'sans avis']].map(([n, label]) => (
              <p key={label}><span className="title mr-2 text-[40px]">{n}</span>{label}</p>
            ))}
            <CopyButton text={summary(system, names, opinions)} label="Copier mon retour" className="btn bg-ink text-white hover:bg-brand hover:text-ink sm:ml-auto" />
          </div>
          <p className="text-sm text-muted">Collez-le ensuite dans un e-mail à votre designer.</p>
        </Section>
      )}

      {view === 'dev' && tgz && (
        <Section title="Installer" note="React 19. Pour un site sans React, prenez le dossier html du téléchargement.">
          <Code tabs={[{ label: 'Terminal', code: `npm install ${local ? `./${tgz}` : new URL(files + tgz, location.href).href}` }, { label: 'React', code: `import '${system.package}/styles.css' // une fois, à la racine du site\nimport { ${system.components.find((c) => c.examples.length)?.name} } from '${system.package}'` }, { label: 'HTML', code: '<link rel="stylesheet" href="assets/styles.css">' }]} />
          {local && <p className="text-sm text-muted">Téléchargez d'abord <Download url={files + tgz} className="text-link underline">{tgz}</Download> dans le dossier du site. Une fois la plateforme en ligne, une adresse directe remplacera ce fichier.</p>}
        </Section>
      )}

      {levels.map((level) => {
        const list = system.components.filter((c) => c.level === level)
        return (
          <Section key={level} title={level} note={`${list.length} composants`}>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-3">
              {list.map((c) => (
                <li key={c.name}>
                  <a href={href({ view, system: system.slug, page: c.name.toLowerCase() })} className="flex min-h-14 flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-white px-4 py-3 font-medium hover:border-ink">
                    {c.name}
                    {c.status !== 'ready' && <Status of={c.status} />}
                    {view === 'client' && opinions[c.name] && (
                      <span className={`rounded-full px-2.5 py-0.5 text-xs ${opinions[c.name].ok ? 'bg-ok-soft' : 'bg-brand-soft'}`}>{opinions[c.name].ok ? 'Validé' : 'À modifier'}</span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </Section>
        )
      })}
      {ready < names.length && <p className="text-sm text-muted">{ready} composants prêts sur {names.length}.</p>}
    </article>
  )
}
