import { Link } from 'react-router-dom'
import { useState } from 'react'
import { AppHeader } from '../components/layout/SharedUI.jsx'
import { COMPANION_ACCESSORIES, POINTS_PER_TICKET, PRIZES, REWARD_CARDS, STREAK_MILESTONES } from '../config/rewards.js'
import Companion from '../components/rewards/Companion.jsx'
import { useRewards } from '../context/RewardsContext.jsx'

const dateKey = (date) => date.toISOString().slice(0, 10)

function Shell({ children, title, subtitle }) { return <div className="logged-page rewards-page"><AppHeader /><main className="rewards-shell"><Link className="rewards-back" to="/home">← Dashboard</Link><h1>{title}</h1><p className="rewards-subtitle">{subtitle}</p>{children}</main></div> }

function Marker({ mood }) { const details = { good: ['♥', 'Good'], okay: ['●', 'Okay'], stressed: ['◆', 'Stressed'] }[mood]; return <span className={`mood-marker mood-marker--${mood}`} aria-label={details[1]}>{details[0]}</span> }

export function CheckinCalendarPage() {
  const { checkIns } = useRewards()
  const now = new Date(); const year = now.getFullYear(); const month = now.getMonth(); const days = new Date(year, month + 1, 0).getDate(); const blanks = new Date(year, month, 1).getDay()
  return <Shell title="Check-in Calendar" subtitle="Track your check-in history."><section className="checkin-calendar-card"><header><h2>{now.toLocaleDateString(undefined, { month: 'long' })}</h2></header><div className="checkin-calendar-grid">{Array.from({ length: blanks }, (_, index) => <i key={`blank-${index}`} />)}{Array.from({ length: days }, (_, index) => { const day = index + 1; const key = dateKey(new Date(year, month, day)); return <div key={key} className={`checkin-calendar-day${key === dateKey(now) ? ' is-today' : ''}`}><span>{day}</span>{checkIns[key] && <Marker mood={checkIns[key]} />}</div> })}</div><div className="calendar-legend"><span><Marker mood="good" /> Good</span><span><Marker mood="okay" /> Okay</span><span><Marker mood="stressed" /> Stressed</span></div></section><p className="calendar-caption">Log your daily check-ins and save your mood for each day. A simple way to track how you&apos;re feeling over time.</p><Link className="rewards-primary" to="/daily-checkin">Log today</Link></Shell>
}

function Donut({ percent }) { return <div className="reward-donut" style={{ '--progress': `${percent}%` }}><span>{percent}%</span></div> }

export function StreakRewardsPage() {
  const { bridgePoints, streakCount, claimableRewards, claimedRewards, claimRewards } = useRewards()
  const next = STREAK_MILESTONES.find((milestone) => milestone.days > streakCount) || STREAK_MILESTONES.at(-1)
  const percent = Math.min(100, Math.round((streakCount / next.days) * 100))
  const dailyClaimed = claimedRewards.some((key) => key.startsWith('daily:'))
  return <Shell title="Streak Rewards & Milestones" subtitle="Stay consistent. Earn rewards. Grow together."><section className="streak-reward-card"><div className="streak-banner"><strong>{streakCount}-Day Streak!</strong> You&apos;re on a roll!</div><div className="streak-overview"><Donut percent={percent} /><div><h2>Progress to Next Milestone</h2><p>Next: {next.days} days → +{next.points} pts</p><strong>Total points: {bridgePoints} pts</strong></div><span className="gumball-mini" aria-hidden="true" /></div><ol className="milestone-track"><li className="is-current">Daily check-in</li><li>7 days</li><li>15 days</li><li>Perfect month</li></ol><p className="companion-script">Your companion grows with you</p><div className="reward-card-grid">{REWARD_CARDS.map((reward) => { const earned = reward.id === 'daily' ? dailyClaimed : claimedRewards.some((key) => key.startsWith(`${reward.id}:`)); return <article key={reward.id}><span>+{reward.points} pts</span><h3>{reward.label}</h3>{earned && <b aria-label="Earned">✓</b>}</article> })}</div><button className="rewards-primary" type="button" disabled={!claimableRewards.length} onClick={claimRewards}>Claim rewards</button><small>Resets monthly</small></section></Shell>
}

export function RafflePage() {
  const { bridgePoints, raffleTickets, redeemTicket, drawPrize } = useRewards(); const [prize, setPrize] = useState(null); const [dropping, setDropping] = useState(false)
  function draw() { const next = drawPrize(); if (!next) return; setDropping(true); setPrize(next); window.setTimeout(() => setDropping(false), 650) }
  return <Shell title="Raffle Machine" subtitle="Turn your Bridge Points into a little surprise."><div className="raffle-steps" aria-label="Raffle steps"><span>Check-in</span><span>Points</span><span>Ticket</span><span>Draw</span></div><section className="raffle-layout"><div className={`gumball-machine${dropping ? ' is-dropping' : ''}`} aria-label="Purple gumball machine"><i /><b /><em /></div><div className="raffle-stats"><article><span>Your Bridge Points</span><strong>{bridgePoints}</strong></article><article><span>Your Tickets</span><strong>× {raffleTickets}</strong></article></div><button className="raffle-draw" type="button" disabled={!raffleTickets} title={raffleTickets ? 'Draw a prize' : 'Redeem points for a ticket first'} onClick={draw}>Draw</button>{prize && <p className="raffle-result" role="status">You drew a {prize.name}!</p>}</section><section className="ticket-redeem"><p><strong>{POINTS_PER_TICKET} pts = 1 raffle ticket.</strong> Unused tickets never expire.</p><button type="button" disabled={bridgePoints < POINTS_PER_TICKET} onClick={redeemTicket}>Redeem</button></section><h2 className="prize-heading">Prizes from Peer Solution</h2><div className="prize-grid">{PRIZES.map((item) => <article key={item.id}><b>{item.symbol}</b><span>{item.name}</span></article>)}</div></Shell>
}

export function CompanionPage() {
  const { character, updateCharacter } = useRewards()
  return <Shell title="Customize your companion" subtitle="Make Barry feel like your own."><section className="companion-customize"><Companion character={character} /><label>Name<input value={character.name} maxLength="20" onChange={(event) => updateCharacter({ name: event.target.value || 'Barry' })} /></label><fieldset><legend>Body color</legend>{['#9C5382', '#6F8FB8', '#E68A6B'].map((color) => <button type="button" key={color} className="color-choice" style={{ background: color }} aria-label={`Choose ${color}`} onClick={() => updateCharacter({ bodyColor: color })} />)}</fieldset><fieldset><legend>Accessories</legend>{COMPANION_ACCESSORIES.map((item) => <button type="button" key={item.id} disabled={item.rare && !character.rareUnlocked} className={character.accessory === item.id ? 'is-selected' : ''} onClick={() => updateCharacter({ accessory: item.id })}>{item.rare && !character.rareUnlocked ? '🔒 ' : ''}{item.label}</button>)}</fieldset></section></Shell>
}
