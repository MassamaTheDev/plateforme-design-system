import { useState } from 'react'
import { cx } from '../cx'
import { Icon } from '../atoms/Icon'
import { IndicatorDot } from '../atoms/IndicatorDot'
import { Logo } from '../atoms/Logo'
import { NavItem } from '../atoms/NavItem'
import { TextLink } from '../atoms/TextLink'
import { SearchField, type SearchFieldProps } from '../blocs/SearchField'

export type NavLink = { label: string; href: string }

export type HeaderProps = {
  /** Bandeau du haut. */
  announcement?: string
  /** Entrées du menu. */
  nav: NavLink[]
  /** Adresse de la page en cours, pour marquer l'entrée du menu. */
  currentHref?: string
  /** Réglages de la recherche (valeur, suggestions, actions). */
  search: SearchFieldProps
  /** Nombre d'articles au panier. Au-dessus de 0, le point devient actif. */
  cartCount?: number
  /** Adresses des icônes. */
  links?: { home: string; account: string; favorites: string; cart: string }
  /** Encart du menu mobile. */
  promo?: { title: string; text: string; image: string; href: string }
}

const iconLink = 'relative inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-pink-light desktop:size-10'

/** En-tête du site. Sur mobile, le menu s'ouvre sous la barre. */
export function Header({
  announcement, nav, currentHref, search, cartCount = 0, promo, links = { home: '/', account: '/compte', favorites: '/favoris', cart: '/panier' },
}: HeaderProps) {
  const [open, setOpen] = useState(false)
  const cart = (
    <a href={links.cart} className={iconLink} aria-label={`Panier, ${cartCount > 1 ? `${cartCount} articles` : `${cartCount} article`}`}>
      <Icon name="shop-bag" />
      <IndicatorDot active={cartCount > 0} className="absolute top-1 right-1" />
    </a>
  )
  return (
    <header className="relative border-b border-default bg-surface">
      {announcement && <p className="type-small bg-inverse px-page-x py-sm text-center text-inverse">{announcement}</p>}

      <div className="flex items-center gap-lg px-page-x py-sm desktop:px-[min(48px,3.333vw)] desktop:py-md min-[1360px]:gap-[50px]">
        <button type="button" className={cx(iconLink, 'desktop:hidden')} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <a href={links.home} className="mx-auto shrink-0 rounded-xs desktop:mx-0">
          <Logo type="wordmark" height={36} className="desktop:hidden" />
          <Logo height={56} className="hidden desktop:block" />
        </a>

        <nav aria-label="Menu principal" className="hidden flex-1 items-center justify-between gap-md desktop:flex">
          {nav.map((link) => (
            <NavItem key={link.href} href={link.href} current={link.href === currentHref} className="whitespace-nowrap">
              {link.label}
            </NavItem>
          ))}
        </nav>
        <SearchField {...search} className="hidden max-w-[320px] min-w-0 flex-1 desktop:block" />
        <div className="hidden gap-xs desktop:flex">
          <a href={links.account} className={iconLink} aria-label="Mon compte">
            <Icon name="user" />
          </a>
          <a href={links.favorites} className={iconLink} aria-label="Mes favoris">
            <Icon name="favorite" />
          </a>
          {cart}
        </div>
        <div className="flex desktop:hidden">
          <button type="button" className={iconLink} aria-label="Rechercher" onClick={() => setOpen(true)}>
            <Icon name="search" />
          </button>
          {cart}
        </div>
      </div>

      <div id="menu-mobile" className={cx('flex-col gap-lg px-page-x pt-md pb-xl desktop:hidden', open ? 'flex' : 'hidden')}>
        <SearchField {...search} />
        <nav aria-label="Menu mobile">
          <ul>
            {nav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={link.href === currentHref ? 'page' : undefined}
                  className="type-nav flex items-center justify-between border-b border-default py-md active:text-brand aria-[current=page]:text-brand"
                >
                  {link.label}
                  <Icon name="chevron-right" size={20} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-md">
          <a href={links.account} className="type-nav flex items-center gap-sm">
            <Icon name="user" /> Mon compte
          </a>
          <a href={links.favorites} className="type-nav flex items-center gap-sm">
            <Icon name="favorite" /> Mes favoris
          </a>
        </div>
        {promo && (
          <a href={promo.href} className="flex items-center gap-md rounded-md bg-page p-card">
            <img src={promo.image} alt="" className="size-[72px] rounded-sm object-cover" />
            <span className="flex flex-col gap-xs">
              <span className="type-strong">{promo.title}</span>
              <span className="type-small">{promo.text}</span>
            </span>
          </a>
        )}
      </div>
    </header>
  )
}

export type BackOfficeHeaderProps = {
  /** Entrées du menu. */
  nav: NavLink[]
  /** Adresse de la page en cours. */
  currentHref?: string
  /** Prénom de la personne connectée. */
  user: string
}

/** En-tête du back-office. */
export function BackOfficeHeader({ nav, currentHref, user }: BackOfficeHeaderProps) {
  return (
    <header className="flex flex-wrap items-center gap-x-2xl gap-y-md bg-inverse px-page-x py-lg text-inverse desktop:py-xl">
      <p className="flex items-end gap-sm">
        <Logo type="wordmark" height={36} />
        <span className="type-small text-pink-light">Back-office</span>
      </p>
      <nav aria-label="Back-office" className="flex basis-full flex-wrap gap-x-lg gap-y-sm desktop:flex-1">
        {nav.map((link) => (
          <TextLink
            key={link.href}
            href={link.href}
            aria-current={link.href === currentHref ? 'page' : undefined}
            className="hover:text-pink-light aria-[current=page]:text-pink-light"
          >
            {link.label}
          </TextLink>
        ))}
      </nav>
      <p className="type-body">{user}</p>
    </header>
  )
}
