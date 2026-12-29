import type { ComponentPropsWithRef } from 'react'
import { cx } from '../cx'
import { Icon, type IconName } from './Icon'
import { Loader } from './Loader'

export type ButtonVariant = 'primary' | 'secondary' | 'secondary-alt' | 'mono'
export type ButtonSize = 'xs' | 'l' | 'xl'

type ButtonStyle = {
  /** Niveau d'importance. Un seul « primary » par écran. */
  variant?: ButtonVariant
  /** xs : 36 px, l : 50 px, xl : 64 px de haut. */
  size?: ButtonSize
  /** Occupe toute la largeur disponible. */
  fullWidth?: boolean
}

export type ButtonProps = ButtonStyle &
  ComponentPropsWithRef<'button'> & {
    /** Transforme le bouton en lien : même apparence, balise <a>. */
    href?: string
    /** Remplace le texte par un indicateur d'attente et bloque le clic. */
    loading?: boolean
    /** Icône avant le texte. */
    leadingIcon?: IconName
    /** Icône après le texte. */
    trailingIcon?: IconName
  }

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-brand text-primary lip [--lip-color:var(--border-default)] hover:lip-soft active:lip-none',
  secondary:
    'bg-inverse text-inverse lip [--lip-color:var(--brand-pink-bubblegum)] hover:bg-brand hover:text-primary hover:lip-frame hover:[--lip-color:var(--border-default)] active:bg-brand active:text-primary active:lip-none',
  'secondary-alt':
    'bg-cream-soft text-primary lip-outline [--lip-color:var(--brand-teal-mint)] hover:bg-teal-mint active:bg-page active:lip-none',
  mono: 'bg-inverse text-inverse lip-none [--lip-color:var(--border-strong)] hover:bg-surface hover:text-brand hover:lip-ring active:bg-brand active:text-primary active:lip active:[--lip-color:var(--border-default)]',
}

const sizes: Record<ButtonSize, string> = {
  xs: 'min-h-9 rounded-xs [--button-size:var(--font-size-small)] [--lip:3px]',
  l: 'min-h-[50px] rounded-sm [--button-size:var(--font-size-body)] [--lip:4px]',
  xl: 'min-h-16 rounded-md [--button-size:var(--font-size-body-lg)] [--lip:4px]',
}

const iconSizes: Record<ButtonSize, number> = { xs: 16, l: 22, xl: 28 }

const disabledLook = 'bg-neutral-200 text-neutral-500 lip-none'
const disabledOutline = 'bg-transparent text-neutral-500 lip-none border border-neutral-300'

/** Classes du bouton, à poser sur un autre composant (exemple : le Link de Next.js). */
export function buttonClasses({ variant = 'primary', size = 'l', fullWidth }: ButtonStyle = {}, disabled = false) {
  return cx(
    'type-button inline-flex items-center justify-center gap-sm px-md py-xs text-center transition-colors',
    sizes[size],
    disabled ? (variant === 'secondary-alt' ? disabledOutline : disabledLook) : variants[variant],
    fullWidth && 'w-full',
  )
}

/** Bouton d'action. */
export function Button({
  variant = 'primary',
  size = 'l',
  fullWidth,
  href,
  loading = false,
  leadingIcon,
  trailingIcon,
  disabled,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const classes = cx(buttonClasses({ variant, size, fullWidth }, disabled), loading && 'pointer-events-none', loading && variant === 'secondary' && '[--lip-color:var(--brand-teal-mint)]!', className)
  const content = (
    <>
      {leadingIcon && <Icon name={leadingIcon} size={iconSizes[size]} className={cx(loading && 'opacity-0')} />}
      <span className={cx(loading && 'opacity-0')}>{children}</span>
      {trailingIcon && <Icon name={trailingIcon} size={iconSizes[size]} className={cx(loading && 'opacity-0')} />}
      {/* opacity-0 et non invisible : le texte reste lu par les lecteurs d'écran. */}
      {loading && <Loader type="pill" size={iconSizes[size]} className="absolute" />}
    </>
  )

  if (href && !disabled) {
    return (
      <a href={href} className={cx(classes, loading && 'relative')} {...(rest as ComponentPropsWithRef<'a'>)}>
        {content}
      </a>
    )
  }
  return (
    <button
      type={type}
      disabled={disabled}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      className={cx(classes, loading && 'relative')}
      {...rest}
      onClick={loading ? (event) => event.preventDefault() : rest.onClick}
    >
      {content}
    </button>
  )
}
