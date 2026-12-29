import type { ComponentType } from 'react'
import propsData from './props.json'

export type PropDoc = { name: string; type: string; required: boolean; defaultValue: string | null; description: string }
export type ComponentDoc = { name: string; description: string; props: PropDoc[] }
export type Example = { id: string; title: string; code: string; Component: ComponentType }
export type Entry = {
  /** Nom du fichier, et ancre de la page en minuscules. */
  name: string
  slug: string
  level: 'Atoms' | 'Blocs' | 'Modules'
  figma: string
  figmaNode: string
  notes: string[]
  components: ComponentDoc[]
  examples: Example[]
}

const modules = import.meta.glob<Record<string, ComponentType>>('./examples/*.tsx', { eager: true })
const sources = import.meta.glob<string>('./examples/*.tsx', { eager: true, query: '?raw', import: 'default' })

/** Découpe le fichier d'exemples : chaque « /** Titre *\/ export function » devient un exemple avec son vrai code. */
function readExamples(name: string): Example[] {
  const path = `./examples/${name}.tsx`
  const [head, ...parts] = sources[path].split(/^\/\*\* (.+?) \*\/\n/m)
  const examples: Example[] = []
  for (let i = 0; i < parts.length; i += 2) {
    const body = parts[i + 1].trim()
    const id = body.match(/^export function (\w+)/)![1]
    examples.push({ id, title: parts[i], code: `${head.trim()}\n\n${body}`, Component: modules[path][id] })
  }
  return examples
}

type Row = [name: string, figma: string, node: string, notes?: string[]]

const atoms: Row[] = [
  ['Button', 'atoms/button/set-legacy', '6687:21350', ['Un seul bouton primary par écran.', 'La taille xs (36 px) est à éviter pour une action principale sur mobile : préférez l (50 px).', 'Avec href, le composant rend une vraie balise <a>.']],
  ['CommentButton', 'atoms/button/comment', '6693:22962', ['Le parent pilote status : idle, sending, puis done.']],
  ['FavoriteButton', 'atoms/button/favorite', '6993:979', ['aria-pressed annonce l’état. Donnez productName pour un intitulé précis.']],
  ['QuantityInput', 'atoms/button/quantity', '6993:992', ['La nouvelle valeur est annoncée à chaque clic.']],
  ['Checkbox', 'atoms/button/toggle, type checkbox', '3342:31724', ['Repose sur un <input> natif : fonctionne dans un formulaire sans code.']],
  ['Radio', 'atoms/button/toggle, type radio', '3342:31724', ['Les flèches du clavier passent d’un bouton à l’autre au sein d’un même name.']],
  ['Switch', 'atoms/button/toggle, type switch', '3342:31724', ['À réserver aux réglages à effet immédiat. Dans un formulaire à valider, préférez Checkbox.']],
  ['NavItem', 'atoms/button/nav-item', '2696:4199'],
  ['TextLink', 'atoms/button/link', '7096:17445', ['Toujours souligné : la couleur seule ne suffit pas à repérer un lien.']],
  ['TagFilter', 'atoms/tag-filter', '6687:15251'],
  ['Badge', 'atoms/badge', '6687:15252', ['Le texte porte le sens, la couleur le renforce. Ne supprimez jamais le texte.']],
  ['Price', 'atoms/price', '6993:964', ['Passez un nombre, jamais un texte : le format français est appliqué partout de la même façon.']],
  ['Rating', 'atoms/rating, atoms/rating/star', '6993:1155', ['Lecture seule. La note exacte est lue, l’affichage est arrondi à la demi-étoile.']],
  ['Pagination', 'atoms/stepper/page', '2960:14369', ['Sur mobile, « Précédent » et « Suivant » laissent la place aux numéros.']],
  ['Stepper', 'atoms/stepper/step-dot, atoms/stepper/compact', '7004:997'],
  ['IndicatorDot', 'atoms/indicator/dot', '2838:2284', ['Décoratif : placez l’information dans le nom accessible de l’icône.']],
  ['Breadcrumb', 'atoms/breadcrumb, atoms/breadcrumb/link', '6944:40296'],
  ['PaymentMethod', 'atoms/payment-method', '2682:729', ['N’affichez que les moyens de paiement réellement acceptés.']],
  ['Range', 'atoms/range', '6994:984', ['Flèches pour avancer d’un pas, Début et Fin pour aller aux bornes.']],
  ['Loader', 'atoms/loader/arc, atoms/loader/pill', '2682:845', ['Les huit images de l’arc dans Figma deviennent une seule rotation CSS.']],
  ['Logo', 'atoms/logo', '7065:9258'],
  ['Image', 'atoms/image', '6995:991', ['alt est obligatoire. Laissez-le vide si un texte voisin dit déjà la même chose.']],
  ['Icon', 'Icons, Solar Icon Library', '6944:36845', ['La liste complète est dans la page Icônes.']],
  ['Mascot', 'atoms/mascot', '7075:7646', ['Toujours accompagnée d’un texte : son image est ignorée par les lecteurs d’écran.']],
]

const blocs: Row[] = [
  ['Field', 'bloc/input/field, atoms/input-unit', '2960:14162', ['Accepte tous les attributs d’un <input> : name, type, required, autoComplete...', 'Le message d’erreur est relié au champ par aria-describedby.']],
  ['SearchField', 'bloc/input/search', '6702:29835', ['Flèches pour parcourir, Entrée pour choisir, Échap pour fermer.']],
  ['Dropdown', 'bloc/input/dropdown', '7045:3117', ['Flèches, Début, Fin et Entrée au clavier. Échap ferme et rend le focus au bouton.']],
  ['PasswordField', 'bloc/input/password', '7047:3061', ['La jauge est une aide, pas une règle : le serveur doit vérifier le mot de passe.']],
  ['PhoneField', 'bloc/input/phone, atoms/input-prefix', '7048:3058'],
  ['TextArea', 'bloc/input/textarea', '7047:3093', ['Au-delà de maxLength, le champ passe en erreur mais laisse finir la phrase.']],
  ['PromoCode', 'bloc/input/promo-code', '7048:3117', ['Contient son propre <form> : ne le placez pas dans un autre formulaire.']],
  ['ChoiceGroup', 'bloc/input/choice-group', '7048:3209'],
  ['PriceRange', 'bloc/input/price-range', '7048:3273'],
  ['SectionTitle', 'bloc/section-title', '7017:1337', ['level fixe la balise et la taille. Un seul h1 par page.']],
  ['TextBlock', 'bloc/text', '7018:1340'],
  ['AccordionItem', 'bloc/accordion-item', '7050:3158', ['Repose sur <details> : fonctionne sans JavaScript et avec la recherche du navigateur.']],
  ['TocLink', 'bloc/toc-link', '7037:2405'],
  ['Step', 'bloc/step', '7037:2331'],
  ['Feature', 'bloc/feature', '7037:2355'],
  ['Bullet', 'bloc/bullet', '7037:2369'],
  ['Toast', 'bloc/toast', '7026:1807', ['Le composant n’affiche que le message. Sa position et sa durée restent à l’application.']],
  ['CtaActions', 'bloc/cta-actions', '7039:2449'],
  ['ProductCard', 'card/product', '7055:3525', ['Le bouton apparaît au survol et au clavier. Sur écran tactile, la carte mène à la fiche produit, où se trouve le bouton.']],
  ['CategoryCard', 'card/category', '7027:1758'],
  ['TrendingCard', 'card/trending', '7055:3570'],
  ['DealCard', 'card/deals, atoms/puces', '7056:3456', ['countdown reçoit des textes prêts : le calcul du temps restant reste à l’application.']],
  ['FeaturedProductCard', 'card/featured-products', '7056:3553'],
  ['BundleCard', 'card/bundle', '7056:3590'],
  ['OfferCard', 'card/offer', '7056:3631'],
  ['IngredientCard', 'card/ingredient', '7055:3536'],
  ['ReviewCard', 'card/review', '7027:2072'],
  ['ProfileCard', 'card/profile', '7027:2103'],
  ['ArticleCard', 'card/article', '7029:2053'],
  ['CartItem', 'bloc/cart-item', '7039:2610'],
  ['OrderCard', 'card/order', '7029:2264'],
  ['AddressCard', 'card/address', '7029:2318'],
  ['StockAlertCard', 'card/stock-alert', '7030:2233'],
  ['KpiCard', 'card/kpi', '7030:2255'],
  ['TodoItem', 'bloc/todo-item', '7039:2341'],
  ['ImageThumb', 'bloc/image-thumb', '7039:2393'],
  ['ProductRow', 'bloc/product-row', '7183:11055', ['Utilisez ProductTable : il fournit les en-têtes de colonne, indispensables à la lecture d’écran.']],
]

const modulesRows: Row[] = [
  ['Header', 'module/header', '7068:4374'],
  ['Footer', 'module/footer', '7069:5307'],
  ['Tabs', 'module/tabs, bloc/tab', '7042:2750', ['Flèches gauche et droite pour changer d’onglet.']],
  ['Toc', 'module/toc', '7042:2783', ['activeHref vient du parent : mettez-le à jour au défilement si besoin.']],
  ['Hero', 'module/hero', '7019:1467'],
  ['ImageText', 'module/image-text', '7019:1525'],
  ['CtaBanner', 'module/cta-banner', '7095:10738', ['En image-bg, choisissez une photo claire et vide à gauche : le texte se pose directement dessus.']],
  ['Steps', 'module/steps', '7018:1630'],
  ['Features', 'module/features', '7018:1586'],
  ['Bullets', 'module/bullets', '7018:1507'],
  ['MapView', 'module/map', '7092:10532', ['Image fixe de Paris, exportée de Figma. Remplacez-la par une vraie carte avant la mise en ligne.']],
  ['MapText', 'module/map-text', '7019:1582'],
  ['Carousel', 'module/carousel', '7042:3158', ['Défilement natif : le doigt, la molette et les flèches du clavier fonctionnent.']],
  ['CatalogFilter', 'module/catalog-filter', '7025:1735'],
  ['ProductInfo', 'module/product-info', '7182:10896'],
  ['Cart', 'module/cart', '7042:2967', ['Les totaux sont calculés par l’application, jamais par le composant.']],
  ['OrderSummary', 'module/order-summary', '7026:1783'],
  ['AuthForm', 'module/auth', '7201:30092'],
  ['ContactForm', 'module/form', '7022:1743', ['La validation reste à l’application, qui renvoie les messages dans errors.']],
  ['Newsletter', 'module/newsletter', '7022:1619'],
  ['Faq', 'module/faq', '7053:3203'],
  ['StateMessage', 'module/state-message', '7021:1527'],
  ['Modal', 'module/modal', '7089:10015', ['Repose sur <dialog> : le focus reste dans la fenêtre et revient au bouton à la fermeture.']],
  ['Popup', 'module/popup', '7090:10748'],
  ['TodoList', 'module/todo-list', '7030:2307'],
  ['ImageUpload', 'module/image-upload', '7033:2342'],
]

const docs = propsData as Record<string, ComponentDoc[]>

const entries = (level: Entry['level'], rows: Row[]): Entry[] =>
  rows.map(([name, figma, figmaNode, notes = []]) => ({
    name, slug: name.toLowerCase(), level, figma, figmaNode, notes, components: docs[name] ?? [], examples: readExamples(name),
  }))

export const catalog: Entry[] = [...entries('Atoms', atoms), ...entries('Blocs', blocs), ...entries('Modules', modulesRows)]

export const figmaUrl = (node: string) =>
  `https://www.figma.com/design/IWLkYGzQyKI8YVavSkwuHX/PAUGLAM---REBRANDING-X-WEB-DESIGN?node-id=${node.replace(':', '-')}`
