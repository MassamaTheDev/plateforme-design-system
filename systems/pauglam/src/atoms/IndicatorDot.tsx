import { cx } from '../cx'

export type IndicatorDotProps = {
  /** Actif : rose franc, 16 px. Inactif : rose clair, 12 px. */
  active?: boolean
  className?: string
}

/** Point de notification, posé sur une icône. Décoratif : le sens est donné par le texte de l'icône. */
export function IndicatorDot({ active = false, className }: IndicatorDotProps) {
  return <span aria-hidden className={cx('block rounded-full', active ? 'size-4 bg-brand' : 'size-3 bg-pink-light opacity-50', className)} />
}
