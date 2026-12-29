import { useSyncExternalStore } from 'react'
import type { View } from './types'

export type Route = { view: View; system?: string; page?: string }

/** #pauglam-button (vue dev) ou #client-pauglam-button (vue client) */
export function parseRoute(hash: string): Route {
  const parts = decodeURIComponent(hash.replace('#', '')).split('-').filter(Boolean)
  const view = parts[0] === 'client' ? 'client' : 'dev'
  if (view === 'client') parts.shift()
  return { view, system: parts[0], page: parts[1] }
}

export const href = ({ view, system, page }: Route) => '#' + [view === 'client' && 'client', system, page].filter(Boolean).join('-')

const subscribe = (notify: () => void) => {
  addEventListener('hashchange', notify)
  return () => removeEventListener('hashchange', notify)
}

export const useRoute = () => parseRoute(useSyncExternalStore(subscribe, () => location.hash))
