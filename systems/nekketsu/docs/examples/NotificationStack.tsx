import { NotificationStack } from '@nekketsu/ui'

const items = [
  { title: 'New brief just dropped.', text: 'Are you ready? 3 more ideas in progress', time: '1m ago' },
  { title: 'Curriculum Vitae.pdf', text: 'My latest resume', action: 'Open' },
  { title: 'Portfolio_2026.pdf', text: 'Full case studies', action: 'Open' },
]

/** Dark */
export function Dark() {
  return (
    <div data-theme="dark" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-(--color-solid) p-6">
      <div className="min-h-[280px] w-[336px] max-w-full">
        <NotificationStack items={items} />
      </div>
    </div>
  )
}

/** Light */
export function Light() {
  return (
    <div data-theme="light" className="flex flex-wrap items-start gap-6 rounded-[12px] bg-[#b9bdc9] p-6">
      <div className="min-h-[280px] w-[336px] max-w-full">
        <NotificationStack items={items} />
      </div>
    </div>
  )
}
