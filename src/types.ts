export type SystemCard = { slug: string; name: string; summary: string; version: string; cover?: string; components: number }

export type Example = { id: string; title: string; react: string; html: string }
export type PropDoc = { name: string; type: string; required: boolean; defaultValue: string | null; description: string }
export type Token = { name: string; value: string; desktop?: string; color?: string; note?: string }

export type Component = {
  name: string
  level: string
  /** Nom et adresse du composant dans Figma. */
  figma?: string
  node?: string
  /** Image du design, tant que le code n'existe pas. */
  image?: string
  status: 'ready' | 'design-only' | 'code-only'
  description?: string
  notes?: string[]
  docs: { name: string; description: string; props: PropDoc[] }[]
  examples: Example[]
  files: string[]
  wide?: boolean
  bleed?: boolean
  minHeight?: number
}

export type System = Omit<SystemCard, 'components'> & {
  figma: string
  /** Absent tant qu'aucun composant n'est codé. */
  package?: string
  tokens: { name: string; tokens: Token[] }[]
  components: Component[]
  sources: Record<string, string>
  downloads: { zip: string; tgz?: string; tokens: string[] }
}

/** client : voir et valider. dev : code source, props et installation. */
export type View = 'client' | 'dev'
