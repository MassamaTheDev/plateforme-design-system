const files = import.meta.glob<string>('../assets/logos/*.svg', { eager: true, query: '?url', import: 'default' })

export type LogoProps = {
  /** primary : logo complet. secondary : deux lignes. wordmark : une ligne. mark : la mascotte. */
  type?: 'primary' | 'secondary' | 'wordmark' | 'mark'
  /** Les tons white et pink n'existent que pour secondary et wordmark. */
  tone?: 'default' | 'white' | 'pink'
  /** Hauteur en pixels. La largeur suit. */
  height?: number
  /** Texte alternatif. Vide si un texte voisin nomme déjà la marque. */
  alt?: string
  className?: string
}

/** Logo Pauglam. */
export function Logo({ type = 'primary', tone = 'default', height = 56, alt = 'Pauglam', className }: LogoProps) {
  const src = files[`../assets/logos/${type}-${tone}.svg`] ?? files[`../assets/logos/${type}-default.svg`]
  return <img src={src} alt={alt} style={{ height, width: 'auto' }} className={className} />
}
