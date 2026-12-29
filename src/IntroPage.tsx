import { Code, CopyButton } from './Code'
import { claudeHost, Download } from './Download'
import { summary, type Opinions } from './feedback'
import { Blocks } from './GuidePage'
import { navigation } from './nav'
import { Preview } from './Preview'
import { href } from './route'
import type { System, View } from './types'
import { PageHeader, Section, Status } from './ui'

export function Cover({ system }: { system: { slug: string; cover?: string } }) {
  if (!system.cover) return null
  const [name, id] = system.cover.split('/')
  return <Preview slug={system.slug} component={{ name, wide: true, bleed: true }} example={{ id, title: 'brand preview' }} />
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
  const intro = system.guide.find((p) => p.group === 'Introduction')
  const tokens = system.tokens.reduce((n, g) => n + g.tokens.length, 0)
  const inside = navigation(system).map((g) => ({
    title: g.name,
    text: g.components.length ? `${g.components.length} components.` : g.name === 'Foundations' ? `${tokens} tokens.` : g.pages.map((p) => p.title).join(', ') + '.',
  }))

  return (
    <article className="flex flex-col gap-12">
      <header className="relative flex min-h-[220px] items-center overflow-hidden rounded-2xl bg-inverse p-6 text-paper sm:min-h-[340px] sm:p-12">
        {/* Les trois formes de la maquette */}
        <span aria-hidden="true" className="absolute -top-20 right-8 size-[300px] rounded-full bg-brand max-md:hidden" />
        <span aria-hidden="true" className="absolute right-[312px] bottom-0 h-[140px] w-40 rounded-t-xl bg-edge max-md:hidden" />
        <span aria-hidden="true" className="absolute right-[72px] bottom-2.5 size-[100px] rounded-full bg-paper max-md:hidden" />
        <p className="title relative text-[clamp(40px,6vw,80px)] leading-[0.95] font-black">Design System<br />Guidelines</p>
      </header>

      <PageHeader index="01" title="Introduction">
        <p>{intro?.lead ?? system.summary}</p>
        <p className="mt-3 font-mono text-[13px] text-subtle">Version {system.version}</p>
      </PageHeader>

      {intro ? <Blocks system={system} blocks={intro.blocks} /> : <Blocks system={system} blocks={[{ type: 'cards', title: 'What is inside', items: inside }]} />}

      {system.cover && (
        <Section title="Brand preview">
          <div className="rounded-xl bg-mist p-4"><Cover system={system} /></div>
        </Section>
      )}

      {view === 'client' && names.length > 0 && (
        <Section title="Your feedback" note="Open a component, then approve it or ask for a change.">
          <div className="flex flex-wrap items-center gap-x-10 gap-y-4 rounded-xl border border-line bg-white p-6">
            {[[approved, 'approved'], [changes, 'to change'], [names.length - approved - changes, 'no answer']].map(([n, label]) => (
              <p key={label}><span className="title mr-2 text-[32px]">{n}</span>{label}</p>
            ))}
            <CopyButton text={summary(system, names, opinions)} label="Copy my feedback" className="btn bg-inverse text-white hover:bg-brand hover:text-ink sm:ml-auto" />
          </div>
          <p className="text-sm text-muted">Then paste it in an email to your designer.</p>
        </Section>
      )}

      {view === 'dev' && tgz && (
        <Section title="Install" note="React 19. For a site without React, use the html folder of the download.">
          <Code tabs={[{ label: 'Terminal', code: `npm install ${local ? `./${tgz}` : new URL(files + tgz, location.href).href}` }, { label: 'React', code: `import '${system.package}/styles.css' // once, at the root of the site\nimport { ${system.components.find((c) => c.examples.length)?.name} } from '${system.package}'` }, { label: 'HTML', code: '<link rel="stylesheet" href="assets/styles.css">' }]} />
          {local && <p className="text-sm text-muted">First download <Download url={files + tgz} className="text-link underline">{tgz}</Download> into your site's folder. Once the platform is online, a direct address replaces this file.</p>}
        </Section>
      )}

      {levels.map((level) => {
        const list = system.components.filter((c) => c.level === level)
        return (
          <Section key={level} title={level} note={`${list.length} components`}>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-3">
              {list.map((c) => (
                <li key={c.name}>
                  <a href={href({ view, system: system.slug, page: c.name.toLowerCase() })} className="flex min-h-14 flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-white px-4 py-3 font-medium hover:border-ink">
                    {c.name}
                    {c.status !== 'ready' && <Status of={c.status} />}
                    {view === 'client' && opinions[c.name] && (
                      <span className={`rounded-full px-2.5 py-0.5 text-xs ${opinions[c.name].ok ? 'bg-ok-soft' : 'bg-brand-soft'}`}>{opinions[c.name].ok ? 'Approved' : 'To change'}</span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </Section>
        )
      })}
      {ready < names.length && <p className="text-sm text-muted">{ready} of {names.length} components ready.</p>}
    </article>
  )
}
