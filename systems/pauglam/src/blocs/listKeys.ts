/** Calcule la nouvelle ligne active d'une liste selon la touche. Renvoie null si la touche ne concerne pas la liste. */
export function nextActive(key: string, active: number, count: number): number | null {
  if (count === 0) return null
  if (key === 'ArrowDown') return (active + 1) % count
  if (key === 'ArrowUp') return (active <= 0 ? count : active) - 1
  if (key === 'Home') return 0
  if (key === 'End') return count - 1
  return null
}
