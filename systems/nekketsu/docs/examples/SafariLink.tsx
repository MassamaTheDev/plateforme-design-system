import { SafariLink } from '@nekketsu/ui'

/** Dark */
export function Dark() {
  return (
    <div data-theme="dark" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-(--color-solid) p-6">
      <SafariLink heading="Behance" href="https://www.behance.net" />
    </div>
  )
}
