import { useState } from 'react'
import { PromoCode } from '@pauglam/ui'

/** Essayez BIENVENUE10, ou un autre code */
export function Default() {
  const [applied, setApplied] = useState(false)
  const [error, setError] = useState<string>()
  return (
    <PromoCode
      applied={applied}
      message="Code appliqué : -10 % sur votre commande"
      error={error}
      onApply={(code) => {
        const valid = code.toUpperCase() === 'BIENVENUE10'
        setApplied(valid)
        setError(valid ? undefined : 'Ce code est invalide ou expiré')
      }}
      className="max-w-[425px]"
    />
  )
}
