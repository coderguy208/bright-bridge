import BarryStage from './BarryStage.jsx'

export default function Companion({ character, compact = false }) {
  return <div className={`companion${compact ? ' companion--compact' : ''}`} aria-label={`${character.name}, your BrightBridge companion`}>
    <div className="companion__bubble">{compact ? 'Keep going!' : 'I grow when you show up for yourself.'}</div>
    <BarryStage equipped={character.equipped} name={character.name} breathe className="companion__stage" />
    {!compact && <p><strong>{character.name}</strong> is cheering you on.</p>}
  </div>
}
