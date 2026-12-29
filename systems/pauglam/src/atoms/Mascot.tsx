const files = import.meta.glob<string>('../assets/mascots/*.svg', { eager: true, query: '?url', import: 'default' })

export const mascotExpressions = [
  'neutre', 'content', 'cool', 'emerveillee', 'hilare', 'amoureuse', 'bisou', 'sereine', 'dodo',
  'blasee', 'impassible', 'ko', 'genee', 'paniquee', 'enervee', 'triste', 'suppliante', 'en-larmes',
] as const

export type MascotExpression = (typeof mascotExpressions)[number]

export type MascotProps = {
  /** Une expression par moment du parcours : bisou pour un merci, ko pour une erreur... */
  expression?: MascotExpression
  /** Largeur en pixels. */
  size?: number
  className?: string
}

/** Mascotte Pauglam. Décorative : le texte à côté doit suffire à comprendre. */
export function Mascot({ expression = 'neutre', size = 96, className }: MascotProps) {
  return <img src={files[`../assets/mascots/${expression}.svg`]} alt="" width={size} height={Math.round(size * 1.0125)} className={className} />
}
