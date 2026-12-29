// Contenus d'exemple, partagés par les pages de la documentation.
const files = import.meta.glob<string>('./assets/*.webp', { eager: true, query: '?url', import: 'default' })
const photo = (name: string) => files[`./assets/${name}.webp`]

export const photos = {
  cerise: photo('fleur-de-cerise'),
  bombe: photo('bombe-fleurie'),
  avoine: photo('savon-lait-avoine'),
  mure: photo('brume-mure'),
  rose: photo('savon-rose'),
  coffret: photo('coffret-decouverte'),
  savons: photo('univers-savons'),
  bain: photo('univers-bain'),
  soins: photo('univers-soins'),
  maison: photo('univers-maison'),
  karite: photo('ingredient-karite'),
  coco: photo('ingredient-coco'),
  cacao: photo('ingredient-cacao'),
  laitAvoine: photo('ingredient-avoine'),
  blog: photo('blog-bain'),
  hero: photo('hero-accueil'),
  mains: photo('atelier-mains'),
  cadeau: photo('banniere-cadeau'),
}
