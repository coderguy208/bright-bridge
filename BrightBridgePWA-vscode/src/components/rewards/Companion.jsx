import { COMPANION_ACCESSORIES } from '../../config/rewards.js'

export default function Companion({ character, compact = false }) {
  const accessory = COMPANION_ACCESSORIES.find((item) => item.id === character.accessory)
  return <div className={`companion${compact ? ' companion--compact' : ''}`} aria-label={`${character.name}, your BrightBridge companion`}>
    <div className="companion__bubble">{compact ? 'Keep going!' : 'I grow when you show up for yourself.'}</div>
    <svg viewBox="0 0 180 180" role="img" aria-label={`${character.name} character`}>
      <circle cx="90" cy="92" r="61" fill={character.bodyColor} stroke="#1E1B1C" strokeWidth="5" />
      <circle cx="68" cy="84" r="8" fill="#1E1B1C" /><circle cx="112" cy="84" r="8" fill="#1E1B1C" />
      <path d="M68 112 Q90 130 112 112" fill="none" stroke="#1E1B1C" strokeWidth="5" strokeLinecap="round" />
      <circle cx="52" cy="108" r="10" fill={character.accentColor} opacity=".65" /><circle cx="128" cy="108" r="10" fill={character.accentColor} opacity=".65" />
      {accessory?.id === 'cap' && <path d="M46 55 Q90 16 134 55 L126 64 H54 Z" fill={character.accentColor} stroke="#1E1B1C" strokeWidth="4" />}
      {accessory?.id === 'glasses' && <><circle cx="68" cy="84" r="17" fill="none" stroke="#1E1B1C" strokeWidth="4" /><circle cx="112" cy="84" r="17" fill="none" stroke="#1E1B1C" strokeWidth="4" /><path d="M85 84 H95" stroke="#1E1B1C" strokeWidth="4" /></>}
      {accessory?.id === 'star' && <path d="M90 17 L97 35 L116 36 L101 48 L106 67 L90 56 L74 67 L79 48 L64 36 L83 35 Z" fill="#F2A04E" stroke="#1E1B1C" strokeWidth="3" />}
    </svg>
    {!compact && <p><strong>{character.name}</strong> is cheering you on.</p>}
  </div>
}
