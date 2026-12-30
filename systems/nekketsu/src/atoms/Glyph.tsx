import type { ComponentPropsWithoutRef } from 'react'
import clock from '../assets/cards/clock.svg'
import expand from '../assets/cards/expand.svg'
import location from '../assets/cards/location.svg'
import mail from '../assets/cards/mail.svg'
import spark from '../assets/cards/spark.svg'
import work from '../assets/cards/work.svg'

const glyphs = { clock, expand, location, mail, spark, work }

export type GlyphName = keyof typeof glyphs
export type GlyphProps = ComponentPropsWithoutRef<'span'> & { name: GlyphName }

/** Une icône au trait, peinte à la couleur du texte (le SVG sert de masque). */
export function Glyph({ name, className = 'size-4', style, ...props }: GlyphProps) {
  const mask = `url("${glyphs[name]}") center / contain no-repeat`
  return <span aria-hidden className={`inline-block shrink-0 bg-current ${className}`} style={{ mask, WebkitMask: mask, ...style }} {...props} />
}
