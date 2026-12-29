import { useId, useState } from 'react'
import { cx } from '../cx'
import { Icon } from '../atoms/Icon'
import { NavItem } from '../atoms/NavItem'
import { Field } from './Field'
import { nextActive } from './listKeys'

export type SearchFieldProps = {
  /** Texte saisi. */
  value: string
  /** Reçoit le texte à chaque frappe. */
  onChange: (value: string) => void
  /** Lancée avec Entrée ou au clic sur une suggestion. */
  onSearch: (query: string) => void
  /** Propositions affichées pendant la saisie. Le parent les filtre. */
  suggestions?: string[]
  /** Affiche « Voir tous les résultats » au bas de la liste. */
  onSeeAll?: () => void
  /** Intitulé du champ. */
  label?: string
  className?: string
}

/** Recherche avec suggestions. Flèches pour parcourir, Entrée pour choisir, Échap pour fermer. */
export function SearchField({ value, onChange, onSearch, suggestions = [], onSeeAll, label = 'Rechercher vos produits', className }: SearchFieldProps) {
  const listId = useId()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const expanded = open && value !== '' && suggestions.length > 0

  const choose = (query: string) => {
    onChange(query)
    onSearch(query)
    setOpen(false)
  }

  return (
    <div
      role="search"
      className={cx('relative w-full', className)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <Field
        label={label}
        type="text"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        leadingIcon="search"
        value={value}
        role="combobox"
        aria-expanded={expanded}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={expanded && active >= 0 ? `${listId}-${active}` : undefined}
        onFocus={() => setOpen(true)}
        onChange={(event) => {
          onChange(event.target.value)
          setOpen(true)
          setActive(-1)
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setOpen(false)
          if (event.key === 'Enter') choose(expanded && active >= 0 ? suggestions[active] : value)
          const next = expanded ? nextActive(event.key, active, suggestions.length) : null
          if (next !== null) {
            event.preventDefault()
            setActive(next)
          }
        }}
        trailing={
          value && (
            <button type="button" aria-label="Effacer la recherche" className="-m-[10px] rounded-full p-[10px]" onClick={() => onChange('')}>
              <Icon name="close" />
            </button>
          )
        }
      />
      <div className={cx('absolute inset-x-0 top-full z-20 mt-xs rounded-md border border-default bg-surface p-sm', !expanded && 'hidden')}>
        <ul id={listId} role="listbox" aria-label="Suggestions" className="flex flex-col gap-2xs">
          {suggestions.map((suggestion, i) => (
            <li
              key={suggestion}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              // mousedown plutôt que click : il passe avant la perte de focus du champ.
              onMouseDown={(event) => {
                event.preventDefault()
                choose(suggestion)
              }}
              className={cx('type-body flex items-center gap-sm rounded-sm p-sm hover:bg-pink-light', i === active && 'bg-pink-light')}
            >
              <Icon name="search" size={20} />
              {suggestion}
            </li>
          ))}
        </ul>
        {onSeeAll && (
          <div className="p-sm">
            <NavItem onClick={onSeeAll}>Voir tous les résultats</NavItem>
          </div>
        )}
      </div>
    </div>
  )
}
