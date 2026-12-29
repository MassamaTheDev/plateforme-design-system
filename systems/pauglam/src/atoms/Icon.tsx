import { cx } from '../cx'
import { iconData, type IconName } from './iconData'

export type { IconName }

export type IconProps = {
  /** Nom du pictogramme (liste complète dans la page Icônes). */
  name: IconName
  /** Taille en pixels. */
  size?: number
  /** Texte lu par les lecteurs d'écran. Sans texte, l'icône est décorative et ignorée. */
  label?: string
  className?: string
}

/** Pictogramme SVG. Il prend la couleur du texte qui l'entoure. */
export function Icon({ name, size = 24, label, className }: IconProps) {
  const { viewBox, body } = iconData[name]
  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      fill="none"
      className={cx('shrink-0', className)}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      // Contenu généré à partir de nos propres fichiers SVG, jamais de données utilisateur.
      dangerouslySetInnerHTML={{ __html: body }}
    />
  )
}
