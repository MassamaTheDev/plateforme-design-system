import { useId, useState } from 'react'
import moonOff from '../assets/moon-off.svg'
import moonOn from '../assets/moon-on.svg'
import sunOff from '../assets/sun-off.svg'
import sunOn from '../assets/sun-on.svg'

export type Theme = 'dark' | 'light'
export type ThemeToggleProps = { defaultValue?: Theme; onChange?: (value: Theme) => void }

const icons = { dark: { on: moonOn, off: moonOff }, light: { on: sunOn, off: sunOff } }

export function ThemeToggle({ defaultValue = 'dark', onChange }: ThemeToggleProps) {
  const name = useId()
  const [value, setValue] = useState(defaultValue)
  return (
    <div role="radiogroup" aria-label="Theme" className="inline-flex gap-px rounded-full bg-(--color-tint-2) p-[2px]">
      {(['dark', 'light'] as const).map((theme) => (
        <label key={theme} className="p-[2px] cursor-pointer rounded-full transition-colors has-checked:bg-(--color-fg) has-focus-visible:outline-2 has-focus-visible:outline-(--color-action) motion-reduce:transition-none">
          <input type="radio" name={name} className="sr-only" aria-label={theme} checked={value === theme} onChange={() => { setValue(theme); onChange?.(theme) }} />
          <img src={icons[theme][value === theme ? 'on' : 'off']} alt="" className="size-[13px] light:invert" />
        </label>
      ))}
    </div>
  )
}
