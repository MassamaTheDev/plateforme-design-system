export type SystemCard = { slug: string; name: string; summary: string; version: string; cover?: string; components: number; pages: number }

export type Example = { id: string; title: string; react: string; html: string }
export type PropDoc = { name: string; type: string; required: boolean; defaultValue: string | null; description: string }
export type Token = { name: string; value: string; desktop?: string; color?: string; note?: string }

export type Block = { title: string; note?: string } & (
  | { type: 'cards'; items: { title: string; meta?: string; text: string }[] }
  | { type: 'swatches'; items: { name: string; value: string; use: string }[] }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'figure'; images: string[] }
  | { type: 'usage'; items: { image: string; caption: string }[] }
)
export type Group = 'Introduction' | 'Foundations' | 'Components' | 'Patterns' | 'Templates'
export type Page = { group: Group; title: string; lead: string; blocks: Block[] }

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

export type System = Omit<SystemCard, 'components' | 'pages'> & {
  guide: Page[]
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
