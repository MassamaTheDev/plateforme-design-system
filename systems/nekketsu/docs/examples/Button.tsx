import { Button } from '@nekketsu/ui'

/** Dark */
export function Dark() {
  return (
    <div data-theme="dark" className="flex flex-wrap items-center gap-6 rounded-[12px] bg-(--color-solid) p-6">
      <Button>Button</Button>
      <Button kind="soft">Button</Button>
      <Button kind="action">Button</Button>
      <Button kind="light">Button</Button>
      <Button kind="outline">Button</Button>
      <Button disabled>Disabled</Button>
    </div>
  )
}

/** Light */
export function Light() {
  return (
    <div data-theme="light" className="flex flex-wrap items-center gap-6 rounded-[12px] bg-(--color-card) p-6">
      <Button>Button</Button>
      <Button kind="soft">Button</Button>
      <Button kind="action">Button</Button>
      <Button kind="light">Button</Button>
      <Button kind="outline">Button</Button>
      <Button disabled>Disabled</Button>
    </div>
  )
}
