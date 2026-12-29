// Page affichée dans chaque aperçu : preview.html#Button/Variants/wide
import { createRoot } from 'react-dom/client'
import { Stage } from './Stage'

const root = document.getElementById('root')!
const [name, id, ...flags] = location.hash.slice(1).split('/')

// Les liens et formulaires d'exemple ne doivent pas quitter l'aperçu.
document.addEventListener('click', (event) => (event.target as Element).closest('a') && event.preventDefault())
document.addEventListener('submit', (event) => event.preventDefault())
// L'aperçu annonce sa hauteur à la plateforme, qui ajuste le cadre.
new ResizeObserver(() => parent.postMessage({ previewHeight: root.offsetHeight }, '*')).observe(root)

createRoot(root).render(<Stage name={name} id={id} wide={flags.includes('wide')} bleed={flags.includes('bleed')} />)
