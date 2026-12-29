import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { cx } from '../cx'
import { Icon } from '../atoms/Icon'
import { Field } from './Field'
import { FieldShell, type FieldLook } from './FieldShell'
import { nextActive } from './listKeys'

type DropdownBase = Omit<FieldLook, 'leadingIcon' | 'success'> & {
  /** Choix proposés. */
  options: string[]
  /** Affiche un champ de recherche en tête de liste. Utile au-delà de 8 options. */
  searchable?: boolean
  /** Texte affiché quand rien n'est choisi et que la liste est ouverte. */
  placeholder?: string
  /** Nom du champ envoyé avec le formulaire. */
  name?: string
}

export type DropdownProps = DropdownBase &
  (
    | {
        /** Autorise plusieurs choix, avec des cases à cocher. */
        multiple?: false
        /** Choix actuel : un texte, ou une liste si plusieurs choix sont possibles. */
        value: string
        /** Reçoit le nouveau choix. */
        onChange: (value: string) => void
      }
    | {
        /** Autorise plusieurs choix, avec des cases à cocher. */
        multiple: true
        /** Choix actuel : un texte, ou une liste si plusieurs choix sont possibles. */
        value: string[]
        /** Reçoit le nouveau choix. */
        onChange: (value: string[]) => void
      }
  )

/** Résumé d'un choix multiple : « Rose, Karité +2 ». */
const summary = (values: string[]) => values.slice(0, 2).join(', ') + (values.length > 2 ? ` +${values.length - 2}` : '')

const normalize = (text: string) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

/** Liste déroulante à choix simple ou multiple, avec recherche facultative. */
export function Dropdown(props: DropdownProps) {
  const { label, options, searchable, placeholder = 'Choisir', name, error, disabled, className } = props
  const id = useId()
  const trigger = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  const selected = props.multiple ? props.value : props.value ? [props.value] : []
  const visible = options.filter((option) => normalize(option).includes(normalize(query)))

  const show = () => {
    setQuery('')
    setActive(Math.max(0, options.indexOf(selected[0])))
    setOpen(true)
  }
  const close = () => {
    setOpen(false)
    trigger.current?.focus()
  }
  const choose = (option: string) => {
    if (props.multiple) {
      props.onChange(selected.includes(option) ? selected.filter((v) => v !== option) : [...selected, option])
    } else {
      props.onChange(option)
      close()
    }
  }
  const onListKeys = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.stopPropagation()
      return close()
    }
    if (event.key === 'Enter' || (event.key === ' ' && !searchable)) {
      event.preventDefault()
      if (visible[active]) choose(visible[active])
      return
    }
    const next = nextActive(event.key, active, visible.length)
    if (next !== null) {
      event.preventDefault()
      setActive(next)
    }
  }
  const listProps = {
    'aria-activedescendant': visible[active] ? `${id}-option-${active}` : undefined,
    'aria-controls': `${id}-list`,
  }

  return (
    <div
      className={cx('relative w-full', className)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <FieldShell
        id={id}
        {...{ label, error, disabled }}
        active={open}
        floating={open || selected.length > 0}
        trailing={<Icon name={open ? 'chevron-up' : 'chevron-down'} />}
      >
        <button
          ref={trigger}
          id={id}
          type="button"
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-describedby={error ? `${id}-error` : undefined}
          onClick={() => (open ? close() : show())}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown' && !open) {
              event.preventDefault()
              show()
            }
          }}
          // after:inset-0 étend la zone cliquable à tout le cadre.
          className="type-body min-w-0 flex-1 truncate text-left after:absolute after:inset-0 after:rounded-md focus-visible:shadow-none focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-night-blue"
        >
          {selected.length > 0 ? summary(selected) : open ? placeholder : <span className="sr-only">{placeholder}</span>}
        </button>
      </FieldShell>

      {name && selected.map((value) => <input key={value} type="hidden" name={name} value={value} />)}

      {open && (
        <div className="absolute inset-x-0 top-[62px] z-20 rounded-md border border-default bg-surface p-xs">
          {searchable && (
            <div className="mb-2xs border-b border-default pt-sm pb-2xs">
              <Field
                label="Rechercher"
                leadingIcon="search"
                autoFocus
                autoComplete="off"
                role="combobox"
                aria-expanded
                {...listProps}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setActive(0)
                }}
                onKeyDown={onListKeys}
              />
            </div>
          )}
          <ul
            id={`${id}-list`}
            role="listbox"
            aria-label={label}
            aria-multiselectable={props.multiple}
            tabIndex={searchable ? -1 : 0}
            // Sans recherche, la liste reçoit le focus dès son affichage.
            ref={searchable ? undefined : (node) => node?.focus()}
            aria-activedescendant={searchable ? undefined : listProps['aria-activedescendant']}
            onKeyDown={searchable ? undefined : onListKeys}
            className="flex max-h-64 flex-col gap-2xs overflow-y-auto focus-visible:shadow-none focus-visible:outline-none"
          >
            {visible.map((option, i) => {
              const isSelected = selected.includes(option)
              return (
                <li
                  key={option}
                  id={`${id}-option-${i}`}
                  role="option"
                  aria-selected={isSelected}
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => choose(option)}
                  className={cx(
                    'type-body flex items-center gap-sm rounded-xs px-md py-sm',
                    isSelected && !props.multiple && 'bg-pink-light',
                    i === active && 'outline-2 -outline-offset-2 outline-pink-bubblegum',
                  )}
                >
                  {props.multiple && (
                    <span aria-hidden className="inline-flex size-6 items-center justify-center rounded-xs border border-neutral-300 bg-white">
                      {isSelected && <Icon name="check" size={20} className="text-pink-bubblegum" />}
                    </span>
                  )}
                  <span className="flex-1">{option}</span>
                  {isSelected && !props.multiple && <Icon name="check-circle-fill" size={20} />}
                </li>
              )
            })}
          </ul>
          {visible.length === 0 && (
            <p role="status" className="type-small px-md py-lg text-center">
              Aucun résultat
            </p>
          )}
        </div>
      )}
    </div>
  )
}
