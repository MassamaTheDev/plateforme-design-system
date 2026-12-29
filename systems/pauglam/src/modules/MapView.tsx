import type { ReactNode } from 'react'
import { cx } from '../cx'

const files = import.meta.glob<string>('../assets/maps/*.webp', { eager: true, query: '?url', import: 'default' })

export const mapThemes = ['standard', 'silver', 'retro', 'night', 'dark', 'aubergine'] as const

export type MapViewProps = {
  /** Style du fond de carte. */
  theme?: (typeof mapThemes)[number]
  /** Description du lieu, pour la lecture d'écran. */
  label: string
  /** Repère posé au centre. */
  children?: ReactNode
  className?: string
}

/** Fond de carte statique. À remplacer par un vrai service de carte en production. */
export function MapView({ theme = 'standard', label, children, className }: MapViewProps) {
  // shortcut: image fixe exportée de Figma, passer à Leaflet ou Google Maps pour situer une vraie adresse.
  return (
    <div role="img" aria-label={label} className={cx('relative flex items-center justify-center overflow-hidden rounded-xl bg-neutral-200', className)}>
      <img src={files[`../assets/maps/${theme}.webp`]} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <span className="relative">{children}</span>
    </div>
  )
}
