import { useEffect, useState } from 'react'
import { CopyButton } from './Code'
import { ComponentPage } from './ComponentPage'
import { claudeHost, Download } from './Download'
import { useOpinions } from './feedback'
import { Cover, IntroPage } from './IntroPage'
import { href, useRoute, type Route } from './route'
import { TokensPage } from './TokensPage'
import type { System, SystemCard } from './types'

const number = (n: number) => String(n).padStart(2, '0')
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
    <main className="mx-auto flex max-w-[1240px] flex-col gap-10 px-4 py-10 sm:px-8 sm:py-16">
      <header className="flex flex-col gap-4">
        <h1 className="title text-[clamp(56px,9vw,120px)] leading-[0.9]">Design systems</h1>
        <p className="max-w-[60ch] text-lg text-muted">Un espace par client : voir les composants, copier leur code, tout télécharger.</p>
      </header>
      <ul className={`grid gap-6 ${single ? '' : 'md:grid-cols-2'}`}>
        {systems.map((s) => (
          <li key={s.slug} className={`flex flex-col overflow-hidden rounded-xl border border-line bg-white ${single && s.cover ? 'lg:grid lg:grid-cols-[3fr_2fr]' : ''}`}>
            {s.cover && <div className="flex items-center bg-mist p-4"><Cover system={s} /></div>}
            <div className="flex grow flex-col gap-3 p-6">
              <h2 className="title text-[40px]">{s.name}</h2>
              <p className="grow text-muted">{s.summary}</p>
              <p className="font-mono text-[13px] text-muted">Version {s.version}, {s.components} composants</p>
              <div className="mt-2 flex flex-wrap gap-3">
                <a href={href({ view: 'dev', system: s.slug })} className="btn bg-ink text-white hover:bg-brand hover:text-ink">Ouvrir</a>
                <a href={href({ view: 'client', system: s.slug })} className="btn border border-line hover:border-ink">Vue client</a>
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
  const row = 'flex min-h-10 items-center gap-4 rounded-md px-3 hover:bg-paper aria-[current=page]:font-bold'
  const levels = [...new Set(system.components.map((c) => c.level))]
  const current = system.components.find((c) => c.name.toLowerCase() === route.page)
  return (
    <nav aria-label="Design system" className={`${open ? 'flex' : 'hidden'} fixed inset-x-0 top-16 bottom-0 z-10 flex-col border-r border-line bg-white lg:sticky lg:top-0 lg:flex lg:h-dvh`}>
      <div className="hidden px-6 pt-8 pb-2 lg:block">
        <a href="#" className="text-sm text-muted hover:text-ink">Tous les design systems</a>
        <p className="title mt-3 text-[34px]">{system.name}</p>
      </div>
      <div className="px-4 py-3">
        <input id="recherche" type="search" aria-label="Rechercher un composant" placeholder="Rechercher" value={query} onChange={(e) => setQuery(e.target.value)}
          className="min-h-11 w-full rounded-md border border-line px-3 text-base placeholder:text-muted" />
      </div>
      <div className="flex grow flex-col overflow-y-auto px-3 pb-4">
        {!query && (
          <>
            <a {...link()} className={row}><span className="font-mono text-xs text-muted">01</span>Présentation</a>
            <a {...link('tokens')} className={row}><span className="font-mono text-xs text-muted">02</span>Tokens</a>
          </>
        )}
        {levels.map((level, i) => {
          const list = system.components.filter((c) => c.level === level && normalize(c.name).includes(normalize(query)))
          if (list.length === 0) return null
          return (
            // key : le groupe s'ouvre quand on arrive sur l'un de ses composants ou qu'on cherche.
            <details key={`${level}-${current?.level === level}-${Boolean(query)}`} open={Boolean(query) || current?.level === level} className="group">
              <summary className={`${row} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
                <span className="font-mono text-xs text-muted">{number(i + 3)}</span>
                <span className="grow">{level}</span>
                <span aria-hidden="true" className="text-muted group-open:hidden">+</span>
                <span aria-hidden="true" className="hidden text-muted group-open:inline">-</span>
              </summary>
              {list.map((c) => <a key={c.name} {...link(c.name.toLowerCase())} className={`${row} min-h-9 pl-12 text-sm`}>{c.name}</a>)}
            </details>
          )
        })}
        {query && !system.components.some((c) => normalize(c.name).includes(normalize(query))) && <p className="px-3 text-sm text-muted">Aucun composant à ce nom.</p>}
      </div>
      <div className="border-t border-line p-4">
        <Download url={`systems/${system.slug}/downloads/${system.downloads.zip}`} className="btn w-full bg-ink text-white hover:bg-brand hover:text-ink">Tout télécharger</Download>
      </div>
    </nav>
  )
}

function SystemView({ route }: { route: Route }) {
  const system = useJson<System>(`systems/${route.system}/data.json`)
  const { opinions, save } = useOpinions(system ?? undefined)
  const [menu, setMenu] = useState(false)
  const component = system?.components.find((c) => c.name.toLowerCase() === route.page)

  useEffect(() => {
    scrollTo(0, 0)
    if (system) document.title = [component?.name ?? (route.page === 'tokens' ? 'Tokens' : undefined), system.name].filter(Boolean).join(', ')
  }, [system, component, route.page])

  if (system === undefined) return <p className="p-8 text-muted">Chargement du design system…</p>
  if (system === null) return <p className="p-8">Ce design system n'existe pas. <a href="#" className="text-link underline">Voir la liste</a></p>

  const clientLink = new URL(href({ view: 'client', system: system.slug }), location.href).href
  const levels = [...new Set(system.components.map((c) => c.level))]
  return (
    <div className="lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-line bg-white px-4 lg:hidden">
        <a href="#" className="title text-[26px]">{system.name}</a>
        <button type="button" aria-expanded={menu} onClick={() => setMenu(!menu)} className="btn border border-line">{menu ? 'Fermer' : 'Menu'}</button>
      </header>
      <Sidebar system={system} route={route} open={menu} onClose={() => setMenu(false)} />
      <main className="mx-auto w-full max-w-[1160px] px-4 pt-4 pb-24 sm:px-8 lg:px-12">
        <div className="mb-6 flex flex-wrap items-center justify-end gap-3 text-sm">
          {route.view === 'dev' && !claudeHost && <CopyButton text={clientLink} label="Copier le lien client" className="min-h-11 px-3 text-link underline" />}
          <div role="group" aria-label="Vue" className="flex rounded-lg bg-mist p-1">
            {(['client', 'dev'] as const).map((view) => (
              <a key={view} href={href({ ...route, view })} aria-current={route.view === view ? 'true' : undefined}
                className="flex min-h-9 items-center rounded-md px-4 aria-[current=true]:bg-white aria-[current=true]:font-medium">
                {view === 'client' ? 'Client' : 'Développeur'}
              </a>
            ))}
          </div>
        </div>
        {component ? (
          <ComponentPage key={component.name} system={system} component={component} index={number(levels.indexOf(component.level) + 3)} view={route.view}
            opinion={opinions[component.name]} onOpinion={(opinion) => save(component.name, opinion)} />
        ) : route.page === 'tokens' ? (
          <TokensPage system={system} />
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
  if (systems === null) return <p className="p-8">La liste n'a pas pu être chargée. Rechargez la page.</p>
  return systems ? <Home systems={systems} /> : null
}
