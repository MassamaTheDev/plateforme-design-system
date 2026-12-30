import { WindowBar } from '@nekketsu/ui'

/** Dark */
export function Dark() {
  return (
    <div data-theme="dark" className="flex flex-wrap items-center gap-6 rounded-[12px] bg-(--color-solid) p-6">
      <div className="w-[720px] max-w-[calc(100vw-5rem)]">
        <WindowBar title="Contact" />
      </div>
      <div className="w-[720px] max-w-[calc(100vw-5rem)]">
        <WindowBar title="Notes" option="deck" />
      </div>
    </div>
  )
}

/** Light */
export function Light() {
  return (
    <div data-theme="light" className="flex flex-wrap items-center gap-6 rounded-[12px] bg-(--color-card) p-6">
      <div className="w-[720px] max-w-[calc(100vw-5rem)]">
        <WindowBar title="Contact" />
      </div>
      <div className="w-[720px] max-w-[calc(100vw-5rem)]">
        <WindowBar title="Notes" option="deck" />
      </div>
    </div>
  )
}
