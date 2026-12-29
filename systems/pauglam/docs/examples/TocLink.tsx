import { TocLink } from '@pauglam/ui'

/** Au repos et actif */
export function States() {
  return (
    <div className="w-full max-w-[280px]">
      <TocLink href="#toclink" active>Notre histoire</TocLink>
      <TocLink href="#toclink">Nos ingrédients</TocLink>
    </div>
  )
}
