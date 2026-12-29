import { PasswordField } from '@pauglam/ui'

/** Connexion et création de compte */
export function Modes() {
  return (
    <>
      <PasswordField helper="Saisissez le mot de passe de votre compte." className="max-w-[425px]" />
      <PasswordField
        label="Nouveau mot de passe"
        autoComplete="new-password"
        helper="Au moins 8 caractères, dont un chiffre."
        showStrength
        defaultValue="Savon2024"
        className="max-w-[425px]"
      />
      <PasswordField error="Le mot de passe doit contenir au moins 8 caractères" defaultValue="savon" className="max-w-[425px]" />
    </>
  )
}
