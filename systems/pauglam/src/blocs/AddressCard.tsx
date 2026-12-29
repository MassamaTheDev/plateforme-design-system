import { cx } from '../cx'
import { Badge } from '../atoms/Badge'
import { Icon } from '../atoms/Icon'
import { NavItem } from '../atoms/NavItem'

export type AddressCardProps = {
  /** Prénom et nom. */
  name: string
  /** Numéro et rue. */
  street: string
  /** Code postal et ville. */
  city: string
  /** Pays. */
  country: string
  /** Numéro de téléphone. */
  phone?: string
  /** Adresse par défaut : contour rose et badge. */
  isDefault?: boolean
  /** Clic sur « Modifier ». */
  onEdit: () => void
  /** Clic sur « Supprimer ». */
  onDelete: () => void
}

/** Adresse enregistrée. */
export function AddressCard({ name, street, city, country, phone, isDefault, onEdit, onDelete }: AddressCardProps) {
  return (
    <article className={cx('flex w-full max-w-[360px] flex-col gap-md rounded-xl bg-surface p-lg', isDefault ? 'border-2 border-strong' : 'border border-neutral-200')}>
      <div className="flex items-center justify-between gap-sm">
        <h3 className="type-strong">{name}</h3>
        {isDefault && <Badge>Par défaut</Badge>}
      </div>
      <address className="type-body flex flex-col gap-2xs not-italic">
        <span>{street}</span>
        <span>{city}</span>
        <span>{country}</span>
        {phone && <span className="type-small">{phone}</span>}
      </address>
      <div className="flex flex-wrap items-center gap-lg">
        <span className="flex items-center gap-xs">
          <Icon name="edit" size={20} />
          <NavItem onClick={onEdit}>Modifier</NavItem>
        </span>
        <span className="flex items-center gap-xs">
          <Icon name="trash" size={20} />
          <NavItem onClick={onDelete}>Supprimer</NavItem>
        </span>
      </div>
    </article>
  )
}

export type AddAddressCardProps = {
  /** Clic sur la carte. */
  onClick: () => void
  /** Texte de la carte. */
  label?: string
}

/** Carte vide pour ajouter une adresse. */
export function AddAddressCard({ onClick, label = 'Ajouter une adresse' }: AddAddressCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="type-strong flex min-h-[140px] w-full max-w-[360px] flex-col items-center justify-center gap-md rounded-xl border-2 border-dashed border-strong bg-surface p-lg transition-colors hover:bg-pink-50 desktop:min-h-[232px]"
    >
      <span className="inline-flex size-12 items-center justify-center rounded-full bg-pink-light">
        <Icon name="plus" />
      </span>
      {label}
    </button>
  )
}
