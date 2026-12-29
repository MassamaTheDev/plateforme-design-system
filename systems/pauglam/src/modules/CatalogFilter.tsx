import type { ReactNode } from 'react'
import { cx } from '../cx'
import { Button } from '../atoms/Button'
import { Icon } from '../atoms/Icon'
import { NavItem } from '../atoms/NavItem'
import { TagFilter } from '../atoms/TagFilter'

type FilterTagsProps = {
  /** Filtres proposés, sans « Tous ». */
  filters: string[]
  /** Filtres appliqués. Une liste vide équivaut à « Tous ». */
  selected: string[]
  /** Reçoit la nouvelle valeur. */
  onChange: (selected: string[]) => void
}

function FilterTags({ filters, selected, onChange }: FilterTagsProps) {
  return (
    <>
      <TagFilter active={selected.length === 0} onClick={() => onChange([])}>
        Tous
      </TagFilter>
      {filters.map((filter) => {
        const active = selected.includes(filter)
        return (
          <TagFilter key={filter} active={active} onClick={() => onChange(active ? selected.filter((f) => f !== filter) : [...selected, filter])}>
            {filter}
          </TagFilter>
        )
      })}
    </>
  )
}

const products = (count: number) => (count > 1 ? `${count} produits` : `${count} produit`)

export type CatalogFilterBarProps = FilterTagsProps & {
  /** Nombre de produits trouvés. */
  resultCount: number
  /** Liste de tri (voir Dropdown). */
  sort?: ReactNode
}

/** Barre de filtres au-dessus du catalogue. */
export function CatalogFilterBar({ resultCount, sort, ...tags }: CatalogFilterBarProps) {
  return (
    <div className="flex flex-col gap-lg desktop:flex-row desktop:items-center desktop:justify-between">
      <div role="group" aria-label="Filtres" className="flex flex-wrap items-center gap-sm">
        <FilterTags {...tags} />
        {tags.selected.length > 0 && <NavItem onClick={() => tags.onChange([])}>Tout effacer</NavItem>}
      </div>
      <div className="flex flex-col gap-md desktop:flex-row desktop:items-center">
        <p role="status" className="type-small whitespace-nowrap">
          {products(resultCount)}
        </p>
        {sort && <div className="w-60">{sort}</div>}
      </div>
    </div>
  )
}

export type CatalogFilterSheetProps = FilterTagsProps & {
  /** Nombre de produits trouvés. */
  resultCount: number
  /** Titre. */
  title?: string
  /** Titre du groupe de pastilles. */
  tagsTitle?: string
  /** Autres groupes : parfums (ChoiceGroup), prix (PriceRange). */
  children?: ReactNode
  /** Fermeture. */
  onClose: () => void
  /** Clic sur « Voir les produits ». */
  onApply: () => void
  /** Remise à zéro. */
  onReset: () => void
  className?: string
}

/** Panneau complet de filtres, surtout pour mobile. */
export function CatalogFilterSheet({ resultCount, title = 'Filtres', tagsTitle = 'Pour qui', children, onClose, onApply, onReset, className, ...tags }: CatalogFilterSheetProps) {
  return (
    <section aria-label={title} className={cx('flex w-full max-w-[390px] flex-col gap-lg rounded-xl border border-neutral-200 bg-surface p-lg', className)}>
      <div className="flex items-center justify-between">
        <h2 className="type-h3">{title}</h2>
        <button type="button" aria-label="Fermer les filtres" onClick={onClose} className="-m-[10px] rounded-full p-[10px]">
          <Icon name="close-circle" />
        </button>
      </div>
      <div role="group" aria-label={tagsTitle} className="flex flex-col gap-sm">
        <p className="type-strong">{tagsTitle}</p>
        <div className="flex flex-wrap gap-sm">
          <FilterTags {...tags} />
        </div>
      </div>
      {children}
      <Button fullWidth onClick={onApply}>
        Voir {products(resultCount)}
      </Button>
      <NavItem onClick={onReset} className="self-center">
        Tout effacer
      </NavItem>
    </section>
  )
}
