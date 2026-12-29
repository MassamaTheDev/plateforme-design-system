import type { FormEvent, ReactNode } from 'react'
import { Button } from '../atoms/Button'
import { Icon, type IconName } from '../atoms/Icon'
import { Logo } from '../atoms/Logo'
import { NavItem } from '../atoms/NavItem'
import { PaymentMethod, type PaymentProvider } from '../atoms/PaymentMethod'
import { Field } from '../blocs/Field'
import type { NavLink } from './Header'

export type FooterProps = {
  /** Phrase sous le logo. */
  tagline: string
  /** Réseaux sociaux. */
  socials: { name: string; icon: Extract<IconName, 'instagram' | 'facebook' | 'tiktok'>; href: string }[]
  /** Colonnes de liens. Sur mobile, elles deviennent des volets. */
  columns: { title: string; links: NavLink[] }[]
  /** Adresse, téléphone et e-mail. */
  contact: { address: string; phone: string; email: string }
  /** Une ligne par plage horaire. */
  hours: string[]
  /** Moyens de paiement acceptés. */
  payments: PaymentProvider[]
  /** Liens légaux. */
  legal: NavLink[]
  /** Mention de droits. */
  copyright: string
  /** Reçoit l'adresse e-mail saisie. */
  onSubscribe: (email: string) => void
  /** Bandeau au-dessus du pied de page (voir CtaBanner). */
  banner?: ReactNode
  /** Sélecteur de pays ou de langue. */
  country?: ReactNode
}

const links = (items: NavLink[]) => (
  <ul className="flex flex-col gap-sm">
    {items.map((link) => (
      <li key={link.label}>
        <NavItem href={link.href} className="active:text-pink-light">
          {link.label}
        </NavItem>
      </li>
    ))}
  </ul>
)

/** Pied de page. */
export function Footer({ tagline, socials, columns, contact, hours, payments, legal, copyright, onSubscribe, banner, country }: FooterProps) {
  const contactList = (
    <ul className="type-small flex flex-col gap-md">
      <li className="flex items-center gap-sm">
        <Icon name="pin" size={20} /> {contact.address}
      </li>
      <li>
        <a href={`tel:${contact.phone.replaceAll(' ', '')}`} className="flex w-fit items-center gap-sm hover:underline">
          <Icon name="phone" size={20} /> {contact.phone}
        </a>
      </li>
      <li>
        <a href={`mailto:${contact.email}`} className="flex w-fit items-center gap-sm hover:underline">
          <Icon name="email" size={20} /> {contact.email}
        </a>
      </li>
    </ul>
  )
  const hoursList = (
    <div className="flex flex-col gap-xs">
      <h3 className="type-strong">Horaires</h3>
      {hours.map((line) => (
        <p key={line} className="type-small">
          {line}
        </p>
      ))}
    </div>
  )
  const panels = [...columns.map((c) => ({ title: c.title, content: links(c.links) })), { title: 'Contact', content: <div className="flex flex-col gap-md">{contactList}{hoursList}</div> }]

  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubscribe(String(new FormData(event.currentTarget).get('email')))
  }

  return (
    <footer className="bg-inverse text-inverse">
      {banner && <div className="hidden text-primary desktop:block">{banner}</div>}
      <div className="flex flex-col gap-xl px-page-x py-xl desktop:gap-lg desktop:px-panel desktop:pt-2xl">
        <div className="flex flex-col gap-xl desktop:flex-row">
          <div className="flex flex-col gap-lg desktop:w-[390px]">
            <Logo type="wordmark" tone="white" height={64} className="self-start" />
            <p className="type-small">{tagline}</p>
            <ul className="flex flex-wrap gap-x-lg gap-y-sm">
              {socials.map((social) => (
                <li key={social.name}>
                  <a href={social.href} className="type-nav flex items-center gap-sm underline-offset-4 hover:underline">
                    <span aria-hidden className="inline-flex size-[25px] items-center justify-center rounded-xs border border-default bg-white text-primary shadow-offset">
                      <Icon name={social.icon} size={13} />
                    </span>
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
            <form onSubmit={subscribe} className="flex flex-col items-start gap-lg">
              <h3 className="type-strong">Abonnez-vous à notre newsletter</h3>
              <Field label="E-mail" name="email" type="email" autoComplete="email" required leadingIcon="email" />
              <Button type="submit" className="w-full desktop:w-auto">
                Je m'abonne
              </Button>
            </form>
          </div>

          {/* Desktop : colonnes */}
          <div className="hidden flex-1 flex-col gap-xl desktop:flex">
            <div className="grid grid-cols-3 gap-xl">
              {columns.map((column) => (
                <nav key={column.title} aria-label={column.title} className="flex flex-col gap-md">
                  <h3 className="type-strong">{column.title}</h3>
                  {links(column.links)}
                </nav>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-xl">
              <div className="col-span-2 flex flex-col gap-md">
                <h3 className="type-strong">Contact</h3>
                {contactList}
              </div>
              {hoursList}
            </div>
          </div>

          {/* Mobile : volets */}
          <div className="desktop:hidden">
            {panels.map((panel) => (
              <details key={panel.title} name="pied-de-page" className="group border-b border-white">
                <summary className="type-strong flex list-none items-center justify-between py-md [&::-webkit-details-marker]:hidden">
                  {panel.title}
                  <Icon name="chevron-down" className="transition-transform group-open:rotate-180" />
                </summary>
                <div className="pb-md">{panel.content}</div>
              </details>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-xl desktop:flex-row desktop:items-center desktop:justify-between desktop:border-y desktop:border-white desktop:py-lg">
          {country && <div className="w-full max-w-[360px]">{country}</div>}
          <ul aria-label="Moyens de paiement" className="flex flex-wrap gap-sm">
            {payments.map((provider) => (
              <li key={provider}>
                <PaymentMethod provider={provider} />
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col-reverse gap-xl desktop:flex-row desktop:items-center desktop:justify-between">
          <p className="type-note">{copyright}</p>
          <ul className="flex flex-wrap gap-x-lg gap-y-sm desktop:max-w-[490px] desktop:justify-end">
            {legal.map((link) => (
              <li key={link.label}>
                <NavItem href={link.href} className="active:text-pink-light">
                  {link.label}
                </NavItem>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
