import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AppHeader } from '../components/layout/SharedUI.jsx'
import BarryStage from '../components/rewards/BarryStage.jsx'
import { ITEMS_BY_ID, RARITIES, SLOT_LABELS, WARDROBE_ITEMS, WARDROBE_TABS } from '../config/wardrobe.js'
import { useRewards } from '../context/RewardsContext.jsx'
import { ART } from '../features/wardrobe/wardrobeArt.js'
import { milestoneProgress } from '../features/wardrobe/wardrobeLogic.js'
import usePageTitle from '../lib/usePageTitle.js'

const BIG_REVEAL = ['rare', 'epic', 'legendary']

function Coin({ size = 18 }) {
  return <svg className="wd-coin" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#F2C14E" stroke="#B9801A" strokeWidth="1.6" /><circle cx="12" cy="12" r="7.6" fill="none" stroke="#FFE59A" strokeWidth="1.2" /><path d="M12,6.2 Q12.9,11.1 17.8,12 Q12.9,12.9 12,17.8 Q11.1,12.9 6.2,12 Q11.1,11.1 12,6.2 Z" fill="#FFF6D2" /></svg>
}
function Spark({ size = 14 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d="M12,1.5 Q13.6,10.4 22.5,12 Q13.6,13.6 12,22.5 Q10.4,13.6 1.5,12 Q10.4,10.4 12,1.5 Z" fill="currentColor" /></svg>
}
function Lock({ size = 14 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" /></svg>
}
function Check({ size = 12 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
}
function RarityChip({ rarity }) {
  const r = RARITIES[rarity]
  return <span className="wd-chip" style={{ color: r.fg, background: r.bg }}>{r.label}</span>
}
const tint = (rarity, stop = 70) => ({ background: `radial-gradient(circle at 50% 55%, #fff 0%, ${RARITIES[rarity].tint} ${stop}%)` })

// Fixed, evenly spread confetti so renders stay pure (no Math.random during render).
const CONFETTI = Array.from({ length: 42 }, (_, index) => ({
  left: `${(index * 37) % 100}%`,
  delay: `${(index % 7) * 0.12}s`,
  duration: `${2.4 + (index % 5) * 0.35}s`,
  color: ['#F2C14E', '#9C5382', '#B98FD6', '#F3B2A1', '#8FC1B5', '#FFFFFF', '#E8740C'][index % 7],
  round: index % 3 === 0,
}))

function Reveal({ item, milestone, balance, barryName, equipped, onWear, onClose }) {
  const r = RARITIES[item.rarity]
  useEffect(() => {
    const onKey = (event) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return <div className="wd-scrim" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    {CONFETTI.map((piece, index) => <i key={index} className="wd-confetti" style={{ left: piece.left, background: piece.color, borderRadius: piece.round ? '50%' : '2px', animationDelay: piece.delay, animationDuration: piece.duration }} />)}
    <div className="wd-reveal" role="dialog" aria-modal="true" aria-labelledby="wd-reveal-title">
      <div className="wd-reveal__top" style={{ background: `radial-gradient(circle at 50% 58%, #fff 0%, ${r.tint} 46%, ${r.ring} 130%)` }}>
        <div className="wd-rays" aria-hidden="true" />
        {[[12, 18, 24], [80, 12, 18], [6, 62, 14], [86, 60, 20]].map(([x, y, s], index) => <span key={index} className="wd-twinkle" style={{ left: `${x}%`, top: `${y}%`, color: index % 2 ? '#fff' : r.ring, animationDelay: `${index * 0.3}s` }}><Spark size={s} /></span>)}
        <div className="wd-rise"><BarryStage equipped={{ ...equipped, [item.slot]: item.id }} name={barryName} className="wd-reveal__barry" /></div>
        <div className="wd-reveal__badge" style={{ background: r.fg }}><Spark />{r.label.toUpperCase()} {milestone ? 'MILESTONE' : 'FIND'}<Spark /></div>
      </div>
      <div className="wd-reveal__body">
        <span className="wd-eyebrow">You unlocked</span>
        <h2 id="wd-reveal-title">{item.name}</h2>
        <p>{item.flavor.replaceAll('Barry', barryName)}</p>
        <div className="wd-reveal__meta">{milestone ? <><Check size={16} /><span>Goal reached: {item.milestone.label.charAt(0).toLowerCase() + item.milestone.label.slice(1)}. That&apos;s real care, and it shows.</span></> : <><Coin /> −{item.price} spent · <Coin /> {balance} left</>}</div>
        <div className="wd-reveal__actions"><button type="button" className="wd-btn wd-btn--plum" onClick={onWear} autoFocus>Wear it now</button><button type="button" className="wd-btn wd-btn--ghost" onClick={onClose}>Later</button></div>
      </div>
    </div>
  </div>
}

export default function WardrobePage() {
  usePageTitle('Wardrobe')
  const rewards = useRewards()
  const { bridgePoints, character, buyItem, equipItem, unequipSlot, setOutfit, saveOutfit, dismissReveal, updateCharacter } = rewards
  const [tab, setTab] = useState('hats')
  const [selectedId, setSelectedId] = useState('hat_pirate')
  const [toast, setToast] = useState(null)
  const [purchaseReveal, setPurchaseReveal] = useState(null)
  const [renaming, setRenaming] = useState(false)
  const [draftName, setDraftName] = useState(character.name)

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

  const owned = new Set(character.owned)
  const equipped = character.equipped
  const isWearing = (id) => Object.values(equipped).includes(id)
  const selected = ITEMS_BY_ID[selectedId]
  const trying = !isWearing(selected.id)
  const preview = trying ? { ...equipped, [selected.slot]: selected.id } : equipped
  const selectedProgress = milestoneProgress(rewards, selected)
  const isOwned = owned.has(selected.id)
  const revealId = purchaseReveal || character.pendingReveals[0]
  const revealItem = revealId ? ITEMS_BY_ID[revealId] : null
  const collected = WARDROBE_ITEMS.filter((item) => owned.has(item.id)).length

  function choose(id) { setSelectedId(id) }
  function changeTab(id) { setTab(id); setSelectedId(WARDROBE_ITEMS.find((item) => item.tab === id).id) }
  function buy() {
    if (isOwned || !selected.price || bridgePoints < selected.price) return
    buyItem(selected.id)
    if (BIG_REVEAL.includes(selected.rarity)) setPurchaseReveal(selected.id)
    else setToast(`Unlocked! ${selected.name} is ${character.name}'s now.`)
  }
  function closeReveal() { if (purchaseReveal) setPurchaseReveal(null); else dismissReveal() }
  function wearReveal() {
    equipItem(revealItem.id)
    setTab(revealItem.tab); setSelectedId(revealItem.id)
    closeReveal()
  }
  function shuffle() {
    const bySlot = {}
    character.owned.forEach((id) => { const item = ITEMS_BY_ID[id]; (bySlot[item.slot] ||= []).push(id) })
    const next = {}
    Object.entries(bySlot).forEach(([slot, ids]) => { if (slot === 'top' || Math.random() < 0.7) next[slot] = ids[Math.floor(Math.random() * ids.length)] })
    setOutfit(next)
  }
  function applyLook(index, event) {
    const look = character.outfits[index]
    if (!look || event.shiftKey) { saveOutfit(index); setToast(`Saved as Look ${index + 1}`) }
    else { setOutfit(look); setToast(`Wearing Look ${index + 1}`) }
  }
  function saveName(event) {
    event.preventDefault()
    updateCharacter({ name: draftName.trim().slice(0, 20) || 'Barry' })
    setRenaming(false)
  }

  let action
  if (isWearing(selected.id)) action = <button type="button" className="wd-btn wd-btn--ghost" onClick={() => unequipSlot(selected.slot)}>Take it off</button>
  else if (isOwned) action = <button type="button" className="wd-btn wd-btn--ink" onClick={() => equipItem(selected.id)}>Put it on {character.name}</button>
  else if (selectedProgress) action = <><Link className="wd-btn wd-btn--soft" to="/daily-checkin">Check in to earn it</Link><span className="wd-hint">{selectedProgress.value} of {selectedProgress.target}</span></>
  else if (bridgePoints >= selected.price) action = <><button type="button" className="wd-btn wd-btn--plum wd-btn--shine" onClick={buy}>Unlock for <Coin size={20} />{selected.price}</button><span className="wd-hint">{character.name} will wear it right away</span></>
  else action = <><button type="button" className="wd-btn wd-btn--short" disabled><Coin />{selected.price} · {selected.price - bridgePoints} to go</button><Link className="wd-btn wd-btn--soft wd-btn--small" to="/rewards">Earn Bridge Points</Link></>

  return <div className="logged-page wardrobe-page">
    <AppHeader />
    <main className="wd-shell">
      <section className="wd-left" aria-label={`${character.name}'s outfit`}>
        <div className="wd-titlebar">
          <Link className="rewards-back" to="/home">← Dashboard</Link>
          <span className="wd-count">{collected}/{WARDROBE_ITEMS.length} collected</span>
        </div>
        <h1 className="wd-title">Wardrobe</h1>
        <div className="wd-stage-wrap">
          <div className="wd-spot" aria-hidden="true" /><div className="wd-floor" aria-hidden="true" />
          <BarryStage equipped={preview} name={character.name} breathe className="wd-stage" />
          {trying && <div className="wd-trying">Trying on · {selected.name}</div>}
        </div>
        <div className="wd-namebar">
          {renaming
            ? <form className="wd-rename" onSubmit={saveName}><label className="sr-only" htmlFor="wd-name">Companion name</label><input id="wd-name" value={draftName} maxLength="20" autoFocus onChange={(event) => setDraftName(event.target.value)} onKeyDown={(event) => { if (event.key === 'Escape') setRenaming(false) }} /><button type="submit" className="wd-btn wd-btn--ink wd-btn--small">Save</button></form>
            : <button type="button" className="wd-name" onClick={() => { setDraftName(character.name); setRenaming(true) }} title="Rename your companion">{character.name}<span aria-hidden="true">✎</span></button>}
        </div>
        <div className="wd-eyebrow">Wearing now</div>
        <div className="wd-wearing">
          {Object.entries(equipped).length ? Object.entries(equipped).map(([slot, id]) => <button type="button" key={slot} className="wd-wearchip" onClick={() => unequipSlot(slot)} aria-label={`Take off ${ITEMS_BY_ID[id].name}`} title={`Take off ${ITEMS_BY_ID[id].name}`}><img src={ART[ITEMS_BY_ID[id].thumb]} alt="" /><i aria-hidden="true">×</i></button>)
            : <span className="wd-muted">{character.name}&apos;s in his natural sprout state. Pick something to wear.</span>}
        </div>
        <div className="wd-tools">
          <button type="button" className="wd-pill" onClick={shuffle}>Surprise me</button>
          <button type="button" className="wd-pill wd-pill--light" onClick={() => setOutfit({})}>Take it all off</button>
          {character.outfits.map((look, index) => <button type="button" key={index} className={`wd-look${look ? ' is-full' : ''}`} onClick={(event) => applyLook(index, event)} title={look ? 'Wear this look (shift-click to overwrite)' : 'Save the current outfit here'}>{look ? `Look ${index + 1}` : `+ Save ${index + 1}`}</button>)}
        </div>
      </section>

      <section className="wd-right" aria-label="Shop">
        <div className="wd-topbar">
          <div className="wd-tabs" role="tablist" aria-label="Categories">
            {WARDROBE_TABS.map((item) => <button key={item.id} type="button" role="tab" aria-selected={item.id === tab} className="wd-tab" onClick={() => changeTab(item.id)}>{item.label}<span>{WARDROBE_ITEMS.filter((entry) => entry.tab === item.id).length}</span></button>)}
          </div>
          <div className="wd-balance"><Coin size={24} /><span><b>{bridgePoints}</b><small>Bridge Points</small></span><Link to="/rewards">Earn more</Link></div>
        </div>

        <div className="wd-grid">
          {WARDROBE_ITEMS.filter((item) => item.tab === tab).map((item) => {
            const have = owned.has(item.id); const wearing = isWearing(item.id); const progress = milestoneProgress(rewards, item)
            let status
            if (wearing) status = <span className="wd-status wd-status--on">On {character.name}</span>
            else if (have) status = <span className="wd-status wd-status--owned">Owned</span>
            else if (progress) status = <span className="wd-status"><Lock />{progress.value}/{progress.target}</span>
            else status = <span className={`wd-status wd-status--price${bridgePoints < item.price ? ' is-short' : ''}`}><Coin size={16} />{item.price}</span>
            return <button key={item.id} type="button" className={`wd-card${item.id === selected.id ? ' is-selected' : ''}${item.rarity === 'legendary' ? ' is-legendary' : ''}`} onClick={() => choose(item.id)} aria-pressed={item.id === selected.id}>
              <span className="wd-card__thumb" style={tint(item.rarity)}>
                <img src={ART[item.thumb]} alt="" />
                {item.isNew && !have && <span className="wd-new">NEW!</span>}
                {wearing && <span className="wd-wearing-badge"><Check />Wearing</span>}
              </span>
              <span className="wd-card__name">{item.name}</span>
              <span className="wd-card__row"><RarityChip rarity={item.rarity} />{status}</span>
            </button>
          })}
        </div>

        <div className="wd-detail">
          <div className="wd-detail__thumb" style={{ ...tint(selected.rarity, 72), borderColor: RARITIES[selected.rarity].ring }}><img src={ART[selected.thumb]} alt="" /></div>
          <div className="wd-detail__text">
            <div className="wd-detail__head"><h2>{selected.name}</h2><RarityChip rarity={selected.rarity} /><span className="wd-muted">· {SLOT_LABELS[selected.slot]}</span></div>
            <p>{selected.flavor.replaceAll('Barry', character.name)}</p>
            {selectedProgress && !isOwned && <div className="wd-progress"><span><Lock />{selectedProgress.label}</span><span className="wd-bar"><i style={{ width: `${(selectedProgress.value / selectedProgress.target) * 100}%` }} /></span></div>}
          </div>
          <div className="wd-detail__action">{action}</div>
        </div>
      </section>
    </main>
    {toast && <div className="wd-toast" role="status"><span><Spark size={16} /></span>{toast}</div>}
    {revealItem && <Reveal item={revealItem} milestone={!purchaseReveal} balance={bridgePoints} barryName={character.name} equipped={equipped} onWear={wearReveal} onClose={closeReveal} />}
  </div>
}
