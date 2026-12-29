import { useState } from 'react'
import { AuthForm } from '@pauglam/ui'

/** Connexion et inscription */
export function Default() {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  return (
    <AuthForm
      mode={mode}
      onSwitchMode={() => setMode(mode === 'login' ? 'signup' : 'login')}
      onSubmit={() => {}}
      onSocial={() => {}}
      forgotHref="#authform"
    />
  )
}
