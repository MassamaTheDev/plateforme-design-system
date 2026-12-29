import type { ReactNode } from 'react'
import { Code } from '../Code'

const Page = ({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) => (
  <article className="flex flex-col gap-2xl">
    <header className="flex flex-col gap-sm">
      <h1 className="type-h2">{title}</h1>
      <p className="type-body max-w-[720px]">{intro}</p>
    </header>
    {children}
  </article>
)

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="flex flex-col gap-md">
    <h2 className="type-h3">{title}</h2>
    {children}
  </section>
)

export function Start() {
  return (
    <Page title="Démarrer" intro="Trois étapes : construire la librairie, l'installer dans votre projet, importer les styles.">
      <Section title="Construire la librairie">
        <p className="prose">Dans le dossier du design system :</p>
        <Code>{`npm install
npm run dev      # ouvre cette documentation en local
npm run build    # crée dist/ : JavaScript, types et CSS`}</Code>
      </Section>
      <Section title="L'installer dans un projet">
        <div className="prose">
          <p>Depuis le dossier de votre site, indiquez le chemin vers le design system. React 19 est nécessaire. L'option --install-links copie la librairie : sans elle, npm crée un raccourci et React se charge en double. Relancez cette commande après chaque npm run build.</p>
        </div>
        <Code>{`npm install --install-links ../pauglam-ui`}</Code>
      </Section>
      <Section title="Avec Vite">
        <Code>{`// src/main.tsx
import '@pauglam/ui/styles.css'

// src/App.tsx
import { Button } from '@pauglam/ui'

export default function App() {
  return <Button>Ajouter au panier</Button>
}`}</Code>
      </Section>
      <Section title="Avec Next.js">
        <div className="prose">
          <p>
            Importez le CSS dans <code>app/layout.tsx</code>. Un fichier qui passe une fonction à un composant (<code>onClick</code>, <code>onChange</code>) doit commencer par <code>'use client'</code>.
          </p>
        </div>
        <Code>{`// app/layout.tsx
import '@pauglam/ui/styles.css'

// app/panier/page.tsx
'use client'
import Link from 'next/link'
import { Button, buttonClasses } from '@pauglam/ui'

export default function Panier() {
  return (
    <>
      <Button onClick={() => alert('Commande')}>Commander</Button>
      <Link href="/boutique" className={buttonClasses({ variant: 'secondary' })}>
        Continuer mes achats
      </Link>
    </>
  )
}`}</Code>
      </Section>
      <Section title="Si votre projet utilise Tailwind v4">
        <div className="prose">
          <p>
            Vous pouvez réutiliser les mêmes classes (<code>bg-brand</code>, <code>type-h2</code>, <code>gap-md</code>). Importez les sources à la place du CSS compilé. Ce thème remplace les couleurs et les tailles par défaut de Tailwind.
          </p>
        </div>
        <Code>{`/* app.css */
@import '@pauglam/ui/tailwind.css';
@source '../node_modules/@pauglam/ui/dist';`}</Code>
      </Section>
    </Page>
  )
}

export function Tokens() {
  return (
    <Page title="Tokens" intro="Un token est une valeur nommée du design (une couleur, un espacement). Ici, Figma reste la source : 156 variables, avec leurs valeurs mobile et desktop.">
      <Section title="Le chemin d'une valeur">
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Chemin d'un token">
          <ol className="flex min-w-[720px] items-stretch gap-sm">
            {[
              ['Figma', 'background/brand', 'bg-pink-light'],
              ['tokens/tokens.json', '{brand/pink-bubblegum}', 'bg-cream-soft'],
              ['styles/tokens.css', '--background-brand', 'bg-cream-soft'],
              ['styles/theme.css', '--background-color-brand', 'bg-cream-soft'],
              ['Composant', 'bg-brand', 'bg-brand'],
            ].map(([place, value, color]) => (
              <li key={place} className={`flex flex-1 flex-col gap-xs rounded-md p-md ${color}`}>
                <span className="type-strong">{place}</span>
                <span className="type-small break-all">{value}</span>
              </li>
            ))}
          </ol>
        </div>
      </Section>
      <Section title="Trois niveaux">
        <div className="prose">
          <ul>
            <li>Primitives : la palette brute, comme <code>--brand-pink-bubblegum</code>.</li>
            <li>Sémantiques : l'usage, comme <code>--background-brand</code> ou <code>--text-primary</code>. Ce sont elles qu'on utilise en premier.</li>
            <li>Composants : les cotes d'un élément, comme <code>--atom-badge-height</code>.</li>
          </ul>
        </div>
      </Section>
      <Section title="Changer une valeur">
        <div className="prose">
          <p>
            Modifiez <code>tokens/tokens.json</code>, puis régénérez le CSS. Ne touchez pas à <code>tokens.css</code> : il serait écrasé.
          </p>
        </div>
        <Code>{`// tokens/tokens.json
"font/size/h1": { "value": { "mobile": 40, "desktop": 64 } }

// puis dans le terminal
npm run tokens`}</Code>
      </Section>
      <Section title="Mobile et desktop">
        <div className="prose">
          <p>
            Le fichier Figma n'a que deux largeurs, 390 et 1440 px. Le code n'a donc qu'un seuil : <code>desktop</code>, à 1024 px. En dessous, les tokens prennent leur valeur mobile. Sans préfixe, une classe vaut pour mobile ; avec <code>desktop:</code>, elle ne vaut qu'au-dessus.
          </p>
        </div>
        <Code>{`<div className="flex flex-col desktop:flex-row">...</div>`}</Code>
      </Section>
    </Page>
  )
}

export function Conventions() {
  return (
    <Page title="Conventions React" intro="Les mêmes règles partout : une fois un composant compris, les autres se devinent.">
      <Section title="Qui garde l'état ?">
        <div className="prose">
          <p>Une valeur qui compte pour l'application est tenue par le parent. Une valeur purement visuelle reste dans le composant.</p>
          <ul>
            <li>
              Tenue par le parent, avec <code>value</code> et <code>onChange</code> : quantité, filtres, favori, prix, choix d'une liste.
            </li>
            <li>Tenue par le composant : onglet ouvert, menu mobile ouvert, position du carrousel, mot de passe visible.</li>
          </ul>
        </div>
        <Code>{`// useState garde une valeur entre deux affichages.
const [quantity, setQuantity] = useState(1)

<QuantityInput value={quantity} onChange={setQuantity} />`}</Code>
      </Section>
      <Section title="Des propriétés Figma aux props">
        <div className="prose">
          <ul>
            <li>
              <code>state</code> (hover, pressed, active) n'est pas une prop : le CSS s'en charge.
            </li>
            <li>
              <code>device</code> n'est pas une prop : la largeur de l'écran décide.
            </li>
            <li>
              <code>variant</code>, <code>size</code>, <code>layout</code>, <code>type</code> gardent le nom et les valeurs de Figma.
            </li>
            <li>
              Une propriété oui / non devient la présence ou l'absence d'une prop : pas de <code>subtitle</code>, pas de sous-titre.
            </li>
          </ul>
        </div>
      </Section>
      <Section title="Les outils React utilisés">
        <div className="prose">
          <ul>
            <li><code>useState</code> : garde une valeur et réaffiche le composant quand elle change.</li>
            <li><code>useId</code> : crée un identifiant unique, pour relier un intitulé à son champ.</li>
            <li><code>useRef</code> : donne accès à une balise de la page, pour lui rendre le focus par exemple.</li>
            <li><code>useEffect</code> : un seul usage, dans Modal, pour ouvrir la balise <code>&lt;dialog&gt;</code> du navigateur.</li>
          </ul>
          <p>Il n'y a ni contexte, ni hook maison, ni dépendance autre que React.</p>
        </div>
      </Section>
      <Section title="Ajouter un composant">
        <div className="prose">
          <ol>
            <li>Créez le fichier dans <code>src/atoms</code>, <code>src/blocs</code> ou <code>src/modules</code>, avec un commentaire <code>/** ... */</code> sur le composant et sur chaque prop.</li>
            <li>Exportez-le dans <code>src/index.ts</code>.</li>
            <li>Ajoutez un fichier du même nom dans <code>docs/examples</code> et une ligne dans <code>docs/catalog.ts</code>.</li>
            <li>Lancez <code>npm test</code> : le nouvel exemple est vérifié tout seul.</li>
          </ol>
          <p>Le tableau des props et les extraits de code de cette documentation sont lus dans le code. Ils ne peuvent pas se périmer.</p>
        </div>
      </Section>
    </Page>
  )
}

export function Accessibility() {
  return (
    <Page title="Accessibilité" intro="L'objectif est le niveau AA du WCAG 2.2. Voici ce que le code garantit, et ce qui dépend de vous ou d'une décision de design.">
      <Section title="Garanti par les composants">
        <div className="prose">
          <ul>
            <li>Balises natives d'abord : boutons, champs, listes dépliables et fenêtre modale fonctionnent au clavier.</li>
            <li>Double anneau de focus, rose et Night Blue, visible sur fond clair comme sur fond sombre.</li>
            <li>Erreurs reliées à leur champ et annoncées. Toasts et compteurs annoncés sans déplacer le focus.</li>
            <li>Animations coupées si la personne a demandé moins de mouvement dans son système.</li>
          </ul>
        </div>
      </Section>
      <Section title="À votre charge">
        <div className="prose">
          <ul>
            <li>Un texte alternatif juste pour chaque image qui apporte une information.</li>
            <li>Un seul <code>h1</code> par page, et des niveaux de titre qui se suivent.</li>
            <li>Des intitulés de lien précis : « Voir les savons » plutôt que « Cliquez ici ».</li>
          </ul>
        </div>
      </Section>
      <Section title="À trancher côté design">
        <div className="prose">
          <ul>
            <li>Le contour des champs actifs, en Pink Bubblegum sur blanc, a un contraste de 2,2 pour 1. Le critère 1.4.11 en demande 3. Pink Bubblegum 600 atteint 3,2. Le contour vert d'eau des champs validés est à 1,9 pour 1.</li>
            <li>La coche rose des cases a le même contraste. En Night Blue, elle passerait.</li>
            <li>Le contour des cases et des filtres au repos, en Neutral 300, est à 2,2 pour 1.</li>
          </ul>
        </div>
      </Section>
    </Page>
  )
}

const gaps: [string, string, string][] = [
  ['Badge', 'Poppins 12 px, marges fixes', 'Nunito 14 px, hauteur et marges prises dans les tokens atom/badge. Les fondations n’autorisent que deux familles et fixent 14 px au minimum.'],
  ['CommentButton', 'Inter Extra Bold Italic', 'Nunito ExtraBold italique.'],
  ['Pagination', 'Nunito Sans, textes « Prev » et « Next »', 'Nunito, textes « Précédent » et « Suivant ».'],
  ['AuthForm', 'Manrope, mention légale en 10 px', 'Nunito, mention légale en 14 px.'],
  ['Checkbox', 'Rayon de 4 px', 'radius/xs (8 px), le minimum du projet, prévu pour les cases à cocher.'],
  ['Switch', 'Ombre grise sous le pouce', 'shadow/sm : les ombres sont toujours rosées.'],
  ['NavItem', 'L’état pressed passe en 28 px avec une ombre', 'Texte rose foncé à taille égale, pour ne pas déplacer le menu. Sert aussi de page en cours.'],
  ['OrderCard', 'Le statut preparing affiche le badge « Brouillon »', 'Badge « En préparation ».'],
  ['ProductRow', 'Statut « Sold-out » avec le badge « En stock »', 'Statut « Épuisé ». Le stock est une prop séparée.'],
  ['AddressCard', 'Contour plein pour « Ajouter une adresse »', 'Contour en tirets, comme la zone d’envoi d’images.'],
  ['CtaBanner', 'Boutons de 64 px dans les données, 50 px à l’écran', 'Taille l (50 px), en mono.'],
  ['Header', 'Bandeau de 72 px, texte aligné en bas', 'Hauteur selon le texte, centré.'],
  ['Button', 'Marges de 15 px, écart de 5 px', 'gap/md (16 px) et gap/sm (8 px).'],
]

export function Gaps() {
  return (
    <Page title="Écarts avec Figma" intro="Quand un composant contredisait les fondations du fichier, les fondations l'emportent. Voici chaque cas, pour corriger Figma ou me contredire.">
      <Section title="Corrigés dans le code">
        <dl className="border-t border-neutral-200">
          {gaps.map(([name, before, after]) => (
            <div key={name} className="grid gap-x-lg gap-y-2xs border-b border-neutral-200 py-3 desktop:grid-cols-[160px_1fr_1fr]">
              <dt className="type-strong">
                <a href={`#${name.toLowerCase()}`} className="underline underline-offset-4 hover:text-link">
                  {name}
                </a>
              </dt>
              <dd className="type-body">
                <span className="type-small block">Dans Figma</span>
                {before}
              </dd>
              <dd className="type-body">
                <span className="type-small block">Dans le code</span>
                {after}
              </dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title="À vérifier dans le fichier Figma">
        <div className="prose">
          <ul>
            <li>Adresses contradictoires : Caudry dans l'en-tête et le pied de page, Paris dans module/map-text, sur les cartes et dans plusieurs textes.</li>
            <li>text/brand, text/accent et text/link annoncent Pink Bubblegum 700 dans leur description, mais pointent vers le 800. Le code suit la valeur, donc le 800.</li>
            <li>Sept couleurs portent la mention « Hors palette brand sheet, à valider » : les gris, le noir et le rouge d'erreur. Quatorze tailles de texte sont « hors échelle ». Elles sont reprises telles quelles.</li>
            <li>text/primary et text/secondary ont la même couleur : la hiérarchie ne repose que sur la taille et la graisse.</li>
            <li>module/toc et module/tabs existent en 24 et 16 variantes, une par élément actif. Une seule propriété suffit côté code.</li>
          </ul>
        </div>
      </Section>
      <Section title="Non repris">
        <div className="prose">
          <ul>
            <li>Les effets verre, grain et texture : aucun composant ne les utilise.</li>
            <li>La librairie Solar complète (plus de 3 700 symboles) : seules les icônes utilisées par les composants sont exportées. La page <a href="#icones">Icônes</a> explique comment en ajouter.</li>
          </ul>
        </div>
      </Section>
    </Page>
  )
}
