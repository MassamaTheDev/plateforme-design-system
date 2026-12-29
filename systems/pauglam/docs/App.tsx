import { useEffect, useState, type ComponentType } from 'react'
import { Icon, Logo } from '@pauglam/ui'
import { cx } from '../src/cx'
import { catalog } from './catalog'
import { ComponentPage } from './ComponentPage'
import { Colors, Icons, Shapes, Spacing, Typography } from './pages/Foundations'
import { Accessibility, Conventions, Gaps, Start, Tokens } from './pages/Guides'
import { Home } from './pages/Home'

type Link = { slug: string; label: string; Page?: ComponentType }

const guides: Link[] = [
  { slug: 'accueil', label: 'Accueil', Page: Home },
  { slug: 'demarrer', label: 'Démarrer', Page: Start },
  { slug: 'tokens', label: 'Tokens', Page: Tokens },
  { slug: 'conventions', label: 'Conventions React', Page: Conventions },
  { slug: 'accessibilite', label: 'Accessibilité', Page: Accessibility },
  { slug: 'ecarts', label: 'Écarts avec Figma', Page: Gaps },
]
const foundations: Link[] = [
  { slug: 'couleurs', label: 'Couleurs', Page: Colors },
  { slug: 'typographie', label: 'Typographie', Page: Typography },
  { slug: 'espacement', label: 'Espacement et grille', Page: Spacing },
  { slug: 'formes', label: 'Rayons, contours, ombres', Page: Shapes },
  { slug: 'icones', label: 'Icônes', Page: Icons },
]
const level = (name: string): Link[] => catalog.filter((e) => e.level === name).map((e) => ({ slug: e.slug, label: e.name }))

const groups: { title: string; links: Link[] }[] = [
  { title: 'Guides', links: guides },
  { title: 'Fondations', links: foundations },
  { title: 'Atoms', links: level('Atoms') },
  { title: 'Blocs', links: level('Blocs') },
  { title: 'Modules', links: level('Modules') },
]
const pages = groups.flatMap((group) => group.links)

const fromHash = () => {
  const slug = location.hash.slice(1)
  return pages.some((page) => page.slug === slug) ? slug : null
}

export function App() {
  const [slug, setSlug] = useState(() => fromHash() ?? 'accueil')
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onHash = () => {
      // Une ancre inconnue (lien d'exemple dans un aperçu) ne change pas de page.
      const next = fromHash()
      if (!next) return
      setSlug(next)
      setMenuOpen(false)
      window.scrollTo(0, 0)
    }
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])

  const page = pages.find((p) => p.slug === slug)!
  const entry = catalog.find((e) => e.slug === slug)
  const search = query.trim().toLowerCase()

  return (
    <div className="desktop:grid desktop:grid-cols-[272px_minmax(0,1fr)]">
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-neutral-200 bg-white px-md py-sm desktop:hidden">
        <a href="#accueil" className="rounded-xs"><Logo type="wordmark" height={40} /></a>
        <button type="button" aria-expanded={menuOpen} aria-controls="sommaire" onClick={() => setMenuOpen(!menuOpen)} className="type-strong flex min-h-11 items-center gap-sm rounded-xs px-sm">
          <Icon name={menuOpen ? 'close' : 'menu'} /> Menu
        </button>
      </header>

      <aside
        id="sommaire"
        className={cx(
          'fixed inset-x-0 top-[61px] bottom-0 z-20 flex-col gap-lg overflow-y-auto bg-cream-soft p-lg desktop:sticky desktop:top-0 desktop:flex desktop:h-dvh',
          menuOpen ? 'flex' : 'hidden',
        )}
      >
        <a href="#accueil" className="hidden rounded-xs desktop:block"><Logo type="wordmark" height={56} /></a>
        <label className="type-small flex flex-col gap-xs">
          Chercher une page
          <input id="page-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} className="type-body min-h-11 w-full rounded-sm border border-default bg-white px-3" />
        </label>
        <nav aria-label="Documentation" className="flex flex-col gap-lg">
          {groups.map((group) => {
            const links = group.links.filter((link) => link.label.toLowerCase().includes(search))
            return (
              links.length > 0 && (
                <div key={group.title} className="flex flex-col gap-xs">
                  <h2 className="type-strong">{group.title}</h2>
                  <ul>
                    {links.map((link) => (
                      <li key={link.slug}>
                        <a
                          href={`#${link.slug}`}
                          aria-current={link.slug === slug ? 'page' : undefined}
                          className={cx('type-small flex min-h-8 items-center rounded-xs px-sm', link.slug === slug ? 'bg-brand' : 'hover:bg-pink-light')}
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            )
          })}
        </nav>
      </aside>

      <main key={slug} className="mx-auto w-full max-w-[1240px] min-w-0 px-md py-xl desktop:px-2xl desktop:py-2xl">
        {entry ? <ComponentPage entry={entry} /> : page.Page && <page.Page />}
      </main>
    </div>
  )
}
