import type { ReactNode } from 'react'
import { cx } from '../cx'
import { Icon, type IconName } from '../atoms/Icon'

export type FieldLook = {
  /** Intitulé du champ. Il se place sur le contour dès que le champ est actif ou rempli. */
  label: string
  /** Message d'erreur. Sa présence passe le champ en rouge. */
  error?: string
  /** Contour vert d'eau : valeur vérifiée. */
  success?: boolean
  /** Bloque la saisie et estompe le champ. */
  disabled?: boolean
  /** Icône au début du champ. */
  leadingIcon?: IconName
  className?: string
}

type FieldShellProps = FieldLook & {
  id: string
  /** Élément avant la saisie, à la place d'une icône (indicatif téléphonique). */
  leading?: ReactNode
  /** Largeur de « leading » en pixels, pour aligner l'intitulé au repos. */
  leadingWidth?: number
  /** Élément après la saisie (unité, bouton, chevron). */
  trailing?: ReactNode
  /** Force la position de l'intitulé. Par défaut, le CSS la déduit de l'input. */
  floating?: boolean
  /** Contour de focus forcé (liste ouverte). */
  active?: boolean
  children: ReactNode
}

/** Cadre commun à tous les champs : contour, intitulé flottant, icônes, erreur. Usage interne. */
export function FieldShell({
  id, label, error, success, disabled, leadingIcon, leading, leadingWidth = 24, trailing, floating, active, className, children,
}: FieldShellProps) {
  const hasLeading = Boolean(leadingIcon || leading)
  const rest = 'top-[15px] left-(--label-x) type-body'
  const restAuto =
    'group-has-[:placeholder-shown:not(:focus)]/field:top-[15px] group-has-[:placeholder-shown:not(:focus)]/field:left-(--label-x) group-has-[:placeholder-shown:not(:focus)]/field:type-body'
  return (
    <div className={cx('w-full min-w-0', disabled && 'opacity-50', className)}>
      <div
        style={{ '--label-x': `${hasLeading ? leadingWidth + 26 : 16}px` } as React.CSSProperties}
        className={cx(
          'group/field relative flex min-h-[58px] items-start gap-md rounded-md border bg-surface p-[15px] text-primary',
          'has-[:is(input,textarea):focus]:border-focus has-[:is(input,textarea):focus]:ring-1 has-[:is(input,textarea):focus]:ring-pink-bubblegum',
          active ? 'border-focus ring-1 ring-pink-bubblegum' : error ? 'border-error' : success ? 'border-success' : 'border-default',
        )}
      >
        {leadingIcon ? <Icon name={leadingIcon} /> : leading}
        <label
          htmlFor={id}
          className={cx(
            'pointer-events-none absolute max-w-[calc(100%-20px)] truncate rounded-xs bg-surface px-[6px] transition-all duration-150',
            floating === false ? rest : '-top-[11px] left-[9px] type-small',
            floating === undefined && restAuto,
          )}
        >
          {label}
        </label>
        {children}
        {trailing}
      </div>
      {error && (
        <p id={`${id}-error`} className="type-small mt-[6px] px-[6px] text-error">
          {error}
        </p>
      )}
    </div>
  )
}

/** Classes communes à la zone de saisie. */
export const inputClasses =
  'type-body min-w-0 flex-1 bg-transparent outline-none placeholder:text-transparent focus:placeholder:text-primary/60'
