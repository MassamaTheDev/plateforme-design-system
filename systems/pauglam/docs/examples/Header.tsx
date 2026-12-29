import { useState } from 'react'
import { BackOfficeHeader, Header } from '@pauglam/ui'
import { photos } from '../data'

const nav = ['Accueil', 'Catalogue', 'À propos', 'Blog', 'Contact'].map((label, i) => ({ label, href: `#header-${i}` }))

/** Boutique */
export function Shop() {
  const [query, setQuery] = useState('')
  return (
    <Header
      announcement="Livraison offerte dès 50 € d'achat – Savons faits main à Caudry"
      nav={nav}
      currentHref="#header-0"
      cartCount={2}
      search={{ value: query, onChange: setQuery, onSearch: () => {} }}
      promo={{ title: 'Nouveautés', text: 'Découvrez les savons du moment', image: photos.rose, href: '#header' }}
      links={{ home: '#header', account: '#header', favorites: '#header', cart: '#header' }}
    />
  )
}

/** Back-office */
export function BackOffice() {
  return (
    <BackOfficeHeader
      user="Pauline"
      currentHref="#header-1"
      nav={['Tableau de bord', 'Produits', 'Commandes', 'Promotions', 'Clientes', 'Avis', 'Blog', 'Panier live'].map((label, i) => ({ label, href: `#header-${i}` }))}
    />
  )
}
