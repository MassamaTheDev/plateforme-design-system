import { ThemeToggle } from '@nekketsu/ui'

/** Dark */
export function Dark() {
  return (
    <div data-theme="dark" className="flex flex-wrap items-center gap-6 rounded-[12px] bg-(--color-solid) p-6">
      <ThemeToggle />
      <ThemeToggle defaultValue="light" />
    </div>
  )
}

/** Light */
export function Light() {
  return (
    <div data-theme="light" className="flex flex-wrap items-center gap-6 rounded-[12px] bg-(--color-card) p-6">
      <ThemeToggle />
      <ThemeToggle defaultValue="light" />
    </div>
  )
}
