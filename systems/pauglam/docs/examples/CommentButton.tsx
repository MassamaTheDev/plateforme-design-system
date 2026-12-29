import { useState } from 'react'
import { CommentButton } from '@pauglam/ui'

/** Envoi en trois temps */
export function Sending() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')
  const send = () => {
    setStatus('sending')
    // Ici, un vrai projet attend la réponse du serveur.
    setTimeout(() => setStatus('done'), 900)
    setTimeout(() => setStatus('idle'), 3000)
  }
  return <CommentButton type="button" status={status} onClick={send} />
}
