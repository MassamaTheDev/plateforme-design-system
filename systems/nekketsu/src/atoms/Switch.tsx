import type { ComponentPropsWithoutRef } from 'react'

export type SwitchProps = Omit<ComponentPropsWithoutRef<'input'>, 'type'> & { label: string }

export function Switch({ label, className = '', ...props }: SwitchProps) {
  return (
    <input type="checkbox" role="switch" aria-label={label}
      className={`relative m-0 h-[22px] w-10 shrink-0 cursor-pointer appearance-none rounded-full bg-black/5 shadow-[inset_0_0_2px_0.25px_#0000000f] transition-colors before:absolute before:top-px before:left-px before:size-5 before:rounded-full before:bg-white before:shadow-[0_1px_3px_#0000004d] before:transition-transform checked:bg-black checked:before:translate-x-[18px] disabled:cursor-default disabled:opacity-50 motion-reduce:transition-none motion-reduce:before:transition-none outline-offset-2 focus-visible:outline-2 focus-visible:outline-(--color-action) ${className}`}
      {...props} />
  )
}
