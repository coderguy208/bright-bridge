import { ART } from '../../features/wardrobe/wardrobeArt.js'
import { outfitLayers } from '../../features/wardrobe/wardrobeLogic.js'
import '../../features/wardrobe/wardrobe.css'

// Barry plus every equipped piece, stacked on one shared stage so each layer lines up exactly.
export default function BarryStage({ equipped, name = 'Barry', breathe = false, className = '' }) {
  return <div className={`barry-stage${breathe ? ' barry-stage--breathe' : ''}${className ? ` ${className}` : ''}`} role="img" aria-label={`${name} in his current outfit`}>
    {outfitLayers(equipped, ART).map((layer) => <img key={layer.key} src={layer.src} alt="" draggable="false" className={layer.float ? 'barry-stage__float' : undefined} />)}
  </div>
}
