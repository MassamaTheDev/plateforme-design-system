import { useState } from 'react'
import type { System } from './types'

export type Opinion = { ok: boolean; note: string }
export type Opinions = Record<string, Opinion>

/** Le message que le client envoie au designer. */
export function summary(system: Pick<System, 'name' | 'version'>, names: string[], opinions: Opinions) {
  const changes = names.filter((n) => opinions[n]?.ok === false)
  const approved = names.filter((n) => opinions[n]?.ok)
  return [
    `Retour sur le design system ${system.name}, version ${system.version}`,
    changes.length ? `\nÀ modifier (${changes.length}) :\n${changes.map((n) => `- ${n} : ${opinions[n].note.trim() || 'à préciser'}`).join('\n')}` : '',
    approved.length ? `\nValidés (${approved.length}) : ${approved.join(', ')}` : '',
    `\nSans avis : ${names.length - changes.length - approved.length} sur ${names.length}`,
  ]
    .filter(Boolean)
    .join('\n')
}

/**
 * Avis du client, gardés dans son navigateur.
 * shortcut: aucun serveur, donc le client envoie son retour en le copiant. À remplacer par une base si plusieurs personnes valident.
 */
export function useOpinions(system?: System) {
  const key = system && `retour-${system.slug}-${system.version}`
  const read = (): Opinions => {
    try {
      return JSON.parse((key && localStorage.getItem(key)) || '{}')
    } catch {
      return {}
    }
  }
  const [state, setState] = useState<{ key?: string; opinions: Opinions }>({ opinions: {} })
  if (state.key !== key) setState({ key, opinions: read() })

  const save = (name: string, opinion?: Opinion) => {
    const opinions = { ...state.opinions }
    if (opinion) opinions[name] = opinion
    else delete opinions[name]
    setState({ key, opinions })
    try {
      localStorage.setItem(key!, JSON.stringify(opinions))
    } catch {
      // Navigation privée : les avis restent le temps de la visite.
    }
  }
  return { opinions: state.opinions, save }
}
