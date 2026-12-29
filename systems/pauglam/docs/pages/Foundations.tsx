import { useState, type ReactNode } from 'react'
import { Icon, type IconName } from '@pauglam/ui'
import { cx } from '../../src/cx'
import { iconData } from '../../src/atoms/iconData'
import tokens from '../../tokens/tokens.json'
import { Code } from '../Code'

type Token = { value: string | number | { mobile: string | number; desktop: string | number }; description?: string }
const colors = tokens.colors as Record<string, Token>
const layout = tokens.layout as Record<string, Token>
const spacing = tokens.spacing as Record<string, Token>

const Page = ({ title, intro, children }: { title: string; intro: string; children: ReactNode }) => (
  <article className="flex flex-col gap-2xl">
    <header className="flex flex-col gap-sm">
      <h1 className="type-h2">{title}</h1>
      <p className="type-body max-w-[720px]">{intro}</p>
    </header>
    {children}
  </article>
)
const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="flex flex-col gap-md">
    <h2 className="type-h3">{title}</h2>
    {children}
  </section>
)

const cssVar = (name: string) => '--' + name.replace('pink-bubblegum-shades/', '').replaceAll('/', '-')
const hex = (name: string): string => {
  const { value } = colors[name]
  const alias = String(value).match(/^\{(.+)\}$/)
  return alias ? hex(alias[1]) : String(value)
}
const luminance = (color: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(color.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string) => {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y)
  return (high + 0.05) / (low + 0.05)
}

function Swatches({ names }: { names: string[] }) {
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,210px),1fr))] gap-lg">
      {names.map((name) => {
        const color = hex(name)
        const text = contrast(color, '#191d2d') >= 4.5 ? ['Night Blue', '#191d2d'] : ['White', '#ffffff']
        return (
          <li key={name} className="flex flex-col gap-xs">
            <span className="type-small flex h-24 items-end rounded-md border border-neutral-200 p-3" style={{ background: color, color: text[1] }}>
              {text[0]} : {contrast(color, text[1]).toFixed(1).replace('.', ',')}
            </span>
            <span className="type-strong break-words">{name.split('/').pop()}</span>
            <span className="type-small">{color.toUpperCase()}</span>
            <span><code>{cssVar(name)}</code></span>
            {colors[name].description && <span className="type-small">{colors[name].description}</span>}
          </li>
        )
      })}
    </ul>
  )
}

export function Colors() {
  const names = Object.keys(colors)
  const group = (test: RegExp) => names.filter((name) => test.test(name))
  return (
    <Page title="Couleurs" intro="Cinq couleurs de marque, Night Blue et White. Le texte est toujours en Night Blue, jamais en blanc sur le rose, l'orange ou le vert d'eau. Dans chaque carré, le contraste du texte recommandé.">
      <Section title="Marque">
        <Swatches names={['brand/pink-bubblegum', 'brand/pink-light', 'brand/orange-soft', 'brand/cream-soft', 'brand/teal-mint', 'neutral/night-blue', 'neutral/white']} />
      </Section>
      <Section title="Dégradés">
        <div className="grid gap-lg desktop:grid-cols-2">
          <div><div className="bg-bonbon h-32 rounded-lg" /><p className="type-small mt-xs"><code>bg-bonbon</code> Doux, pour les cartes et les sections.</p></div>
          <div><div className="bg-glossy h-32 rounded-lg" /><p className="type-small mt-xs"><code>bg-glossy</code> Signature, pour les bandeaux.</p></div>
        </div>
      </Section>
      <Section title="Usages (à utiliser en premier)">
        <Swatches names={group(/^(background|text|border|feedback)\//)} />
      </Section>
      <Section title="Rampe Pink Bubblegum">
        <Swatches names={group(/shades/)} />
      </Section>
      <Section title="Neutres hors palette, à valider">
        <Swatches names={['neutral/black', 'neutral/grey-dark', 'neutral/grey', 'neutral/300', 'neutral/200', 'neutral/50']} />
      </Section>
    </Page>
  )
}

const typeStyles: [string, string, string, string][] = [
  ['type-h1', 'heading/h1', 'Bulles de douceur', 'Fredoka SemiBold, 64/68 desktop, 40/44 mobile'],
  ['type-h2', 'heading/h2', 'Des bulles de douceur, livrées chez toi', 'Fredoka SemiBold, 40/46 desktop, 30/36 mobile'],
  ['type-h3', 'heading/h3', 'Nos best-sellers du moment', 'Fredoka Medium, 28/34 desktop, 22/28 mobile'],
  ['type-nav', 'legacy/heading/h4', 'Catalogue', 'Fredoka SemiBold, 20 desktop, 18 mobile'],
  ['type-body', 'body/base', 'Une mousse légère qui sent la barbe à papa. Glisse-la dans ton bain et regarde-la pétiller.', 'Nunito Regular, 17/26 desktop, 16/24 mobile'],
  ['type-strong', 'body/strong', 'Livraison offerte dès 50 €', 'Nunito Bold, 17/26 desktop, 16/24 mobile'],
  ['type-small', 'body/small', 'Livraison rapide, retours faciles', 'Nunito SemiBold, 14/20, la plus petite taille autorisée'],
  ['type-note', 'body/note', 'Savon à la rose, fait main', 'Nunito Italic, 14/20'],
  ['type-button', 'button/label', 'Ajouter au panier', 'Nunito ExtraBold, 16/20'],
]

export function Typography() {
  return (
    <Page title="Typographie" intro="Fredoka pour la voix (titres, prix), Nunito pour tout ce qui se lit. Une classe porte la famille, la taille, l'interligne et la graisse, et s'adapte à l'écran.">
      <ul className="border-t border-neutral-200">
        {typeStyles.map(([className, figma, sample, spec]) => (
          <li key={className} className="grid items-center gap-x-xl gap-y-sm border-b border-neutral-200 py-lg desktop:grid-cols-[280px_1fr]">
            <div className="flex flex-col items-start gap-xs">
              <code>{className}</code>
              <span className="type-small">{figma}</span>
              <span className="type-small">{spec}</span>
            </div>
            <p className={className}>{sample}</p>
          </li>
        ))}
      </ul>
    </Page>
  )
}

const both = (token: Token) => (typeof token.value === 'object' ? `${token.value.desktop} px desktop, ${token.value.mobile} px mobile` : `${token.value} px`)

export function Spacing() {
  const gaps = Object.entries(spacing).filter(([name]) => /gap\/(2xs|xs|sm|md|lg|xl|2xl|3xl)$/.test(name))
  const others: [string, string][] = [
    ['padding/card', 'p-card'], ['padding/block', 'p-panel'], ['padding/page-x', 'px-page-x'], ['margin/section-y', 'py-section-y'],
  ]
  return (
    <Page title="Espacement et grille" intro="Une échelle de 2 à 64 px. Les noms de Figma deviennent des classes : gap/md donne gap-md, p-md ou mt-md.">
      <Section title="Échelle">
        <ul className="flex flex-col gap-sm">
          {gaps.map(([name, token]) => (
            <li key={name} className="grid grid-cols-[80px_64px_1fr] items-center gap-md">
              <code>{name.replace('/', '-')}</code>
              <span className="type-small">{String(token.value)} px</span>
              <span className="h-5 rounded-xs bg-brand" style={{ width: Number(token.value) }} />
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Marges qui changent selon l'écran">
        <ul className="flex flex-col gap-sm">
          {others.map(([name, className]) => (
            <li key={name} className="grid gap-x-md gap-y-2xs desktop:grid-cols-[180px_1fr]">
              <span><code>{className}</code></span>
              <span className="type-body">{both(spacing[name])}</span>
            </li>
          ))}
        </ul>
        <p className="prose">Entre 1024 et 1440 px, px-page-x reste proportionnelle à la largeur (un douzième) au lieu de passer d'un coup à 120 px.</p>
      </Section>
      <Section title="Grille">
        <div className="grid items-end gap-lg desktop:grid-cols-[2fr_1fr]">
          {[['Desktop : 12 colonnes, gouttière 24 px, contenu 1200 px', 12, 'gap-2'], ['Mobile : 4 colonnes, gouttière 16 px, contenu 358 px', 4, 'gap-2']].map(([label, n, gap]) => (
            <figure key={String(label)}>
              <div className={cx('grid h-40 rounded-md bg-cream-soft px-md', String(gap))} style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
                {Array.from({ length: Number(n) }, (_, i) => <span key={i} className="bg-pink-light" />)}
              </div>
              <figcaption className="type-small mt-xs">{label}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </Page>
  )
}

export function Shapes() {
  const box = 'flex h-28 items-center justify-center bg-white'
  const shadows = [['shadow-sm', 'Cartes et champs au repos'], ['shadow-md', 'Survol, barres flottantes'], ['shadow-lg', 'Fenêtres, panier'], ['shadow-offset', 'Badges et boutons ludiques'], ['shadow-inner', 'Volume, boutons survolés']]
  const borders = [['border/thin', 'border', 'Séparateurs, champ au repos'], ['border/thick', 'border-2', 'Champ actif, carte en contour'], ['border/draw', 'border-3', 'Pictogrammes, curseurs'], ['border/sticker', 'border-8', 'Mascotte et stickers, toujours blanc']]
  const radii = ['xs', 'sm', 'md', 'lg', 'xl', 'full']
  return (
    <Page title="Rayons, contours et ombres" intro="Aucun angle vif : 8 px au minimum. Une seule ombre par élément, toujours rosée, jamais grise.">
      <Section title="Rayons">
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,180px),1fr))] gap-lg">
          {radii.map((name) => (
            <li key={name} className="flex flex-col items-start gap-xs">
              <span className="h-28 w-full border border-strong bg-pink-light" style={{ borderRadius: `var(--radius-${name})` }} />
              <code>rounded-{name}</code>
              <span className="type-small">{layout[`radius/${name}`].description}</span>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Contours">
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,200px),1fr))] gap-lg">
          {borders.map(([name, className, use]) => (
            <li key={name} className="flex flex-col items-start gap-xs">
              <span className={cx('h-28 w-full rounded-md bg-pink-light', className, name === 'border/sticker' ? 'border-white shadow-md' : 'border-default')} />
              <code>{className}</code>
              <span className="type-small">{use}</span>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Ombres">
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,200px),1fr))] gap-lg rounded-xl bg-cream-soft p-lg">
          {shadows.map(([className, use]) => (
            <li key={className} className="flex flex-col items-start gap-sm">
              <span className={cx(box, 'w-full rounded-lg', className, className === 'shadow-inner' && 'bg-pink-light')} />
              <code>{className}</code>
              <span className="type-small">{use}</span>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Motifs">
        <div className="grid gap-lg desktop:grid-cols-2">
          <div><div className="bg-pattern-bubbles h-80 rounded-xl border border-neutral-200" /><p className="type-small mt-xs"><code>bg-pattern-bubbles</code></p></div>
          <div><div className="bg-pattern-mascot h-80 rounded-xl border border-neutral-200" /><p className="type-small mt-xs"><code>bg-pattern-mascot</code></p></div>
        </div>
      </Section>
    </Page>
  )
}

export function Icons() {
  const [query, setQuery] = useState('')
  const [copied, setCopied] = useState('')
  const names = (Object.keys(iconData) as IconName[]).filter((name) => name.includes(query.trim().toLowerCase()))
  const copy = (name: string) => navigator.clipboard.writeText(`<Icon name="${name}" />`).then(() => setCopied(name), () => setCopied(''))
  return (
    <Page title="Icônes" intro="Les icônes utilisées par les composants. Elles prennent la couleur du texte. Cliquez sur l'une d'elles pour copier son code.">
      <label className="type-strong flex max-w-[360px] flex-col gap-xs">
        Chercher une icône
        <input id="icon-search" value={query} onChange={(event) => setQuery(event.target.value)} className="type-body min-h-12 rounded-md border border-default px-md" />
      </label>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(130px,1fr))] gap-sm">
        {names.map((name) => (
          <li key={name}>
            <button type="button" onClick={() => copy(name)} className="flex min-h-28 w-full flex-col items-center justify-center gap-sm rounded-md bg-pink-50 p-sm hover:bg-pink-light">
              <Icon name={name} size={28} />
              <span className="type-small break-all">{copied === name ? 'Copié' : name}</span>
            </button>
          </li>
        ))}
      </ul>
      {names.length === 0 && <p className="type-body">Aucune icône ne porte ce nom.</p>}
      <Section title="Ajouter une icône">
        <div className="prose">
          <p>Dans Figma, sélectionnez l'icône de 24 px et exportez-la en SVG. Déposez le fichier dans <code>src/assets/icons</code>, puis :</p>
        </div>
        <Code>{`npm run icons`}</Code>
      </Section>
    </Page>
  )
}
