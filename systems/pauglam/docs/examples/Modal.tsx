import { useState } from 'react'
import { Button, Modal } from '@pauglam/ui'

/** Commande confirmée */
export function OrderConfirmed() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Ouvrir la fenêtre</Button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Merci pour votre commande !"
        mascot="bisou"
        actions={[
          { label: 'Suivre ma commande', onClick: () => setOpen(false) },
          { label: 'Continuer mes achats', onClick: () => setOpen(false) },
        ]}
      >
        Votre colis est en préparation. Un e-mail de suivi vient de vous être envoyé.
      </Modal>
    </>
  )
}
