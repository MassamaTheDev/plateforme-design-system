import { useId, useState } from 'react'

export type Language = 'FR' | 'EN'
export type LanguageToggleProps = { defaultValue?: Language; onChange?: (value: Language) => void }

export function LanguageToggle({ defaultValue = 'EN', onChange }: LanguageToggleProps) {
  const name = useId()
  const [value, setValue] = useState(defaultValue)
  return (
    <div role="radiogroup" aria-label="Language" className="inline-flex rounded-full bg-(--color-tint-2) p-[2px] font-sans">
      {(['FR', 'EN'] as const).map((language) => (
        <label key={language} className="px-2 py-px text-[11px] leading-[1.4] font-semibold text-(--color-fg) has-checked:text-(--color-solid) cursor-pointer rounded-full transition-colors has-checked:bg-(--color-fg) has-focus-visible:outline-2 has-focus-visible:outline-(--color-action) motion-reduce:transition-none">
          <input type="radio" name={name} className="sr-only" checked={value === language} onChange={() => { setValue(language); onChange?.(language) }} />
          {language}
        </label>
      ))}
    </div>
  )
}
