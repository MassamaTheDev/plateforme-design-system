import { useEffect, useState } from 'react'
import { CopyButton } from './Code'
import { ComponentPage } from './ComponentPage'
import { claudeHost, Download } from './Download'
import { useOpinions } from './feedback'
import { GuidePage } from './GuidePage'
import { Cover, IntroPage } from './IntroPage'
import { navigation, pageId } from './nav'
import { href, useRoute, type Route } from './route'
import { TokensPage } from './TokensPage'
import type { System, SystemCard } from './types'

const normalize = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

/** Charge un fichier JSON de la plateforme. undefined : en cours, null : introuvable. */
function useJson<T>(url?: string) {
  const [state, setState] = useState<{ url?: string; data?: T | null }>({})
  useEffect(() => {
    if (!url) return
    let active = true
    fetch(url)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null)
      .then((data) => active && setState({ url, data }))
    return () => {
      active = false
    }
  }, [url])
  return state.url === url ? state.data : undefined
}

function Home({ systems }: { systems: SystemCard[] }) {
  const single = systems.length === 1
  return (
    <main className="mx-auto flex max-w-[1160px] flex-col gap-10 px-4 py-10 sm:px-8 sm:py-16">
      <header className="flex flex-col gap-4">
        <h1 className="title text-[clamp(40px,7vw,80px)]">Design systems</h1>
        <p className="max-w-[60ch] text-lg text-muted">One space per client: browse the components, copy their code, download everything.</p>
      </header>
      <ul className={`grid gap-6 ${single ? '' : 'md:grid-cols-2'}`}>
        {systems.map((s) => (
          <li key={s.slug} className="flex flex-col overflow-hidden rounded-xl border border-line bg-white">
            {s.cover && <div className="flex items-center bg-mist p-4"><Cover system={s} /></div>}
            <div className="flex grow flex-col gap-3 p-6">
              <h2 className="title text-[28px]">{s.name}</h2>
              <p className="grow text-muted">{s.summary}</p>
              <p className="font-mono text-[13px] text-subtle">Version {s.version}, {s.components ? `${s.components} components` : `${s.pages} guideline pages`}</p>
              <div className="mt-2 flex flex-wrap gap-3">
                <a href={href({ view: 'dev', system: s.slug })} className="btn bg-inverse text-white hover:bg-brand hover:text-ink">Open</a>
                <a href={href({ view: 'client', system: s.slug })} className="btn border border-line hover:border-ink">Client view</a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}

function Sidebar({ system, route, open, onClose }: { system: System; route: Route; open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const link = (page?: string) => ({ href: href({ ...route, page }), 'aria-current': route.page === page ? ('page' as const) : undefined, onClick: onClose })
  const row = 'flex min-h-10 items-center gap-4 rounded-md px-3 font-medium hover:bg-paper aria-[current=page]:font-bold'
  const sub = `${row} min-h-9 pl-12 text-sm`
  const matches = (text: string) => normalize(text).includes(normalize(query))
  const groups = navigation(system)
    .map((group) => ({ ...group, shown: [...group.pages, ...group.components.map((c) => ({ id: c.name.toLowerCase(), title: c.name }))].filter((p) => matches(p.title)) }))
  const found = groups.filter((group) => group.shown.length)
  return (
    <nav aria-label="Design system" className={`${open ? 'flex' : 'hidden'} fixed inset-x-0 top-16 bottom-0 z-10 flex-col border-r border-line bg-white lg:sticky lg:top-0 lg:flex lg:h-dvh`}>
      <div className="hidden px-4 pt-10 pb-3 lg:block">
        <a href="#" className="text-xs text-subtle hover:text-ink">All design systems</a>
        <p className="title mt-3 text-[22px]">{system.name}</p>
        <p className="text-xs text-subtle">Design System Guidelines</p>
      </div>
      <div className="px-4 py-3">
        <input id="search" type="search" aria-label="Search" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)}
          className="min-h-11 w-full rounded-md border border-line px-3 text-base placeholder:text-subtle" />
      </div>
      <div className="flex grow flex-col overflow-y-auto px-2 pb-4">
        {!query && <a {...link()} className={row}><span className="font-mono text-xs font-normal text-subtle">01</span>Introduction</a>}
        {found.map((group) => {
          const current = group.shown.some((p) => p.id === route.page)
          return (
            // key : le groupe s'ouvre quand on arrive sur l'une de ses pages ou qu'on cherche.
            <details key={`${group.name}-${current}-${Boolean(query)}`} open={Boolean(query) || current} className="group">
              <summary className={`${row} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
                <span className="font-mono text-xs font-normal text-subtle">{group.index}</span>
                <span className="grow">{group.name}</span>
                <span aria-hidden="true" className="text-subtle group-open:hidden">+</span>
                <span aria-hidden="true" className="hidden text-subtle group-open:inline">-</span>
              </summary>
              {group.shown.map((p) => <a key={p.id} {...link(p.id)} className={sub}>{p.title}</a>)}
            </details>
          )
        })}
        {query && !found.length && <p className="px-3 text-sm text-muted">Nothing by that name.</p>}
      </div>
      <div className="border-t border-line p-4">
        <Download url={`systems/${system.slug}/downloads/${system.downloads.zip}`} className="btn w-full bg-inverse text-sm text-white hover:bg-brand hover:text-ink">Download Assets</Download>
      </div>
    </nav>
  )
}

function SystemView({ route }: { route: Route }) {
  const system = useJson<System>(`systems/${route.system}/data.json`)
  const { opinions, save } = useOpinions(system ?? undefined)
  const [menu, setMenu] = useState(false)
  const component = system?.components.find((c) => c.name.toLowerCase() === route.page)
  const page = system?.guide.find((p) => p.group !== 'Introduction' && pageId(p.title) === route.page)

  useEffect(() => {
    scrollTo(0, 0)
    if (system) document.title = [component?.name ?? page?.title ?? (route.page === 'tokens' ? 'Tokens' : undefined), system.name].filter(Boolean).join(', ')
  }, [system, component, page, route.page])

  if (system === undefined) return <p className="p-8 text-muted">Loading the design system…</p>
  if (system === null) return <p className="p-8">This design system does not exist. <a href="#" className="text-link underline">See the list</a></p>

  const clientLink = new URL(href({ view: 'client', system: system.slug }), location.href).href
  const groups = navigation(system)
  /** « 02 - 3 » : le groupe, puis le rang de la page dans le groupe. */
  const indexOf = (id: string) => {
    const group = groups.find((g) => g.pages.some((p) => p.id === id))
    return group ? `${group.index} - ${group.pages.findIndex((p) => p.id === id) + 1}` : ''
  }
  return (
    <div className="lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-line bg-white px-4 lg:hidden">
        <a href="#" className="title text-[22px]">{system.name}</a>
        <button type="button" aria-expanded={menu} onClick={() => setMenu(!menu)} className="btn border border-line">{menu ? 'Close' : 'Menu'}</button>
      </header>
      <Sidebar system={system} route={route} open={menu} onClose={() => setMenu(false)} />
      <main className="mx-auto w-full max-w-[1160px] px-4 pt-4 pb-24 sm:px-8 lg:px-16">
        <div className="mb-4 flex flex-wrap items-center justify-end gap-3 text-sm">
          {route.view === 'dev' && !claudeHost && <CopyButton text={clientLink} label="Copy client link" className="min-h-11 px-3 text-link underline" />}
          <div role="group" aria-label="View" className="flex rounded-lg bg-mist p-1">
            {(['client', 'dev'] as const).map((view) => (
              <a key={view} href={href({ ...route, view })} aria-current={route.view === view ? 'true' : undefined}
                className="flex min-h-9 items-center rounded-md px-4 aria-[current=true]:bg-white aria-[current=true]:font-medium">
                {view === 'client' ? 'Client' : 'Developer'}
              </a>
            ))}
          </div>
        </div>
        {component ? (
          <ComponentPage key={component.name} system={system} component={component} index={groups.find((g) => g.components.includes(component))!.index} view={route.view}
            opinion={opinions[component.name]} onOpinion={(opinion) => save(component.name, opinion)} />
        ) : page ? (
          <GuidePage key={page.title} system={system} page={page} index={indexOf(route.page!)} />
        ) : route.page === 'tokens' ? (
          <TokensPage system={system} index={indexOf('tokens')} />
        ) : (
          <IntroPage system={system} view={route.view} opinions={opinions} />
        )}
      </main>
    </div>
  )
}

export function App() {
  const route = useRoute()
  const systems = useJson<SystemCard[]>('systems/index.json')
  if (route.system) return <SystemView key={route.system} route={route} />
  if (systems === null) return <p className="p-8">The list could not be loaded. Reload the page.</p>
  return systems ? <Home systems={systems} /> : null
}
