import { NavItem } from '@pauglam/ui'

/** Au repos, page en cours, bouton */
export function States() {
  return (
    <>
      <NavItem href="#navitem">Catalogue</NavItem>
      <NavItem href="#navitem" current>
        Accueil
      </NavItem>
      <NavItem onClick={() => {}}>Voir tous les résultats</NavItem>
    </>
  )
}
