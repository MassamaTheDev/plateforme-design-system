import { useState } from 'react'
import { Newsletter } from '@pauglam/ui'

const content = {
  title: 'Rejoignez la communauté Pauglam',
  text: "Une lettre par mois : nouveautés, coulisses de l'atelier et 10 % de réduction sur votre première commande.",
}

/** Bandeau (validez vide pour voir l'erreur) */
export function Band() {
  const [error, setError] = useState<string>()
  const [confirmation, setConfirmation] = useState<string>()
  return (
    <Newsletter
      {...content}
      error={error}
      confirmation={confirmation}
      onSubscribe={(email) => {
        const valid = /^\S+@\S+\.\S+$/.test(email)
        setError(valid ? undefined : 'Saisissez une adresse e-mail valide')
        setConfirmation(valid ? 'Merci, votre inscription est confirmée !' : undefined)
      }}
    />
  )
}

/** Carte */
export function Card() {
  return <Newsletter {...content} layout="card" onClose={() => {}} onSubscribe={() => {}} />
}
