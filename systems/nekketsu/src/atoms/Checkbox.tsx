import type { ComponentPropsWithoutRef } from 'react'
import active from '../assets/check-active.svg'
import empty from '../assets/check-empty.svg'

export type CheckboxProps = Omit<ComponentPropsWithoutRef<'input'>, 'type'> & { label: string }

export function Checkbox({ label, className = '', ...props }: CheckboxProps) {
  return (
    <span className={`relative inline-block size-6 ${className}`}>
      <input type="checkbox" aria-label={label} className="peer absolute inset-0 m-0 size-6 cursor-pointer appearance-none rounded-[4px] outline-offset-2 focus-visible:outline-2 focus-visible:outline-(--color-action)" {...props} />
      <img src={empty} alt="" className="pointer-events-none absolute inset-0 size-6 peer-checked:hidden" />
      <img src={active} alt="" className="pointer-events-none absolute inset-0 hidden size-6 peer-checked:block" />
    </span>
  )
}
