import { StateMessage } from '@pauglam/ui'

/** État vide */
export function Empty() {
  return (
    <StateMessage
      title="Rien à signaler pour le moment"
      text="Revenez bientôt, de nouveaux savons arrivent régulièrement."
      action={{ label: 'Découvrir la boutique', href: '#statemessage' }}
    />
  )
}

/** Page introuvable */
export function NotFound() {
  return <StateMessage mascot="ko" title="Cette page a fondu" text="Le lien est peut-être ancien." action={{ label: "Retour à l'accueil", href: '#statemessage', variant: 'secondary' }} />
}
