import { cx } from '../cx'
import { Badge } from '../atoms/Badge'
import { Icon } from '../atoms/Icon'
import { NavItem } from '../atoms/NavItem'

export type ImageThumbProps = {
  /** Adresse de l'image, une fois envoyée. */
  src?: string
  /** Nom du fichier. */
  name: string
  /** Image principale du produit. */
  main?: boolean
  /** Avancement de l'envoi, de 0 à 100. */
  progress?: number
  /** L'envoi a échoué. */
  error?: boolean
  /** Suppression de l'élément. */
  onRemove?: () => void
  /** Clic sur « Réessayer ». */
  onRetry?: () => void
}

/** Vignette d'une image envoyée (back-office). */
export function ImageThumb({ src, name, main, progress, error, onRemove, onRetry }: ImageThumbProps) {
  if (error) {
    return (
      <div className="flex size-[120px] flex-col items-center justify-center gap-xs rounded-sm border border-error bg-neutral-50 p-sm text-center">
        <Icon name="danger-circle" />
        <span className="type-note text-error">Échec de l'envoi</span>
        {onRetry && <NavItem onClick={onRetry}>Réessayer</NavItem>}
      </div>
    )
  }
  const loading = progress !== undefined && progress < 100
  return (
    <div className="relative flex size-[120px] items-center justify-center overflow-hidden rounded-sm bg-page">
      {src && <img src={src} alt={name} className={cx('size-full object-cover', loading && 'opacity-50')} />}
      {loading && (
        <span role="progressbar" aria-label={`Envoi de ${name}`} aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} className="absolute inset-x-sm bottom-sm h-1 overflow-hidden rounded-full bg-neutral-200">
          <span className="block h-full bg-brand" style={{ width: `${progress}%` }} />
        </span>
      )}
      {!loading && onRemove && (
        <button
          type="button"
          aria-label={`Supprimer ${name}`}
          onClick={onRemove}
          className="absolute top-[6px] right-[6px] inline-flex size-7 items-center justify-center rounded-full border border-default bg-surface hover:bg-pink-light"
        >
          <Icon name="close-circle-fill" size={16} />
        </button>
      )}
      {main && <Badge className="absolute bottom-[6px] left-[6px]">Principale</Badge>}
    </div>
  )
}
