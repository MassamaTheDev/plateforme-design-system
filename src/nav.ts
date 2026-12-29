import type { Group, System } from './types'

export const pageId = (title: string) => title.toLowerCase().replace(/[^a-z0-9]/g, '')

const groupOf = (level: string): Group => (level === 'Modules' ? 'Patterns' : level === 'Templates' || level === 'Pages' ? 'Templates' : 'Components')

/** Les entrées 02 à 05 du menu, sans les groupes vides. L'introduction est la 01. */
export function navigation(system: Pick<System, 'guide' | 'components' | 'tokens'>) {
  return (['Foundations', 'Components', 'Patterns', 'Templates'] as const)
    .map((name) => {
      const pages = system.guide.filter((p) => p.group === name).map((p) => ({ id: pageId(p.title), title: p.title }))
      if (name === 'Foundations' && system.tokens.length) pages.push({ id: 'tokens', title: 'Tokens' })
      return { name, pages, components: system.components.filter((c) => groupOf(c.level) === name) }
    })
    .filter((group) => group.pages.length || group.components.length)
    .map((group, i) => ({ ...group, index: String(i + 2).padStart(2, '0') }))
}
