import { useState } from 'react'
import { CtaBanner, Dropdown, Footer } from '@pauglam/ui'
import { photos } from '../data'

const links = (...labels: string[]) => labels.map((label) => ({ label, href: '#footer' }))

/** Pied de page complet */
export function Default() {
  const [country, setCountry] = useState('')
  return (
    <Footer
      tagline="Pauglam – L'artisanat au service de votre bien-être"
      socials={[
        { name: 'Instagram', icon: 'instagram', href: '#footer' },
        { name: 'Facebook', icon: 'facebook', href: '#footer' },
        { name: 'TikTok', icon: 'tiktok', href: '#footer' },
      ]}
      columns={[
        { title: 'Univers', links: links('Boutique', 'Goodies', 'Catalogues', 'À propos') },
        { title: 'Pauglam', links: links('Cartes cadeau', 'Deals et promos', 'Merch', 'Offrir') },
        { title: 'Aide', links: links('Retours', 'FAQ', 'Options de paiement', 'Nous contacter') },
      ]}
      contact={{ address: '1 rue de la Boutique, 59540 Caudry', phone: '01 23 45 67 89', email: 'bonjour@exemple.fr' }}
      hours={['Mar - Ven : 10h - 12h', 'et 14h30 - 18h30', 'Sam : 10h - 12h, 14h - 18h', 'Dim et lun : fermé']}
      payments={['visa', 'mastercard', 'amex', 'paypal', 'apple-pay', 'google-pay', 'jcb']}
      legal={links('Mentions légales', 'CGV', 'Confidentialité', 'Expédition et retours', 'Accessibilité')}
      copyright="© 2026 Pauglam, Caudry. Tous droits réservés."
      onSubscribe={() => {}}
      country={<Dropdown label="Pays" options={['France', 'Belgique', 'Suisse']} value={country} onChange={setCountry} />}
      banner={
        <CtaBanner
          variant="image-bg"
          image={photos.cadeau}
          title="Des savons faits main, pensés pour votre bien-être"
          actions={[{ label: 'Découvrir la boutique', href: '#footer' }, { label: 'Bons plans', href: '#footer' }]}
        />
      }
    />
  )
}
