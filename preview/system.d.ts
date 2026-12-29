declare module 'virtual:system' {
  import type { ComponentType } from 'react'
  const examples: Record<string, Record<string, ComponentType>>
  export default examples
}
