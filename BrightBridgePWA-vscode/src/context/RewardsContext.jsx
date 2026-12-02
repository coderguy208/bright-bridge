import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { DAILY_CHECKIN_POINTS, PERFECT_MONTH_BONUS, POINTS_PER_TICKET, PRIZES, STREAK_MILESTONES } from '../config/rewards.js'
import { ITEMS_BY_ID } from '../config/wardrobe.js'
import { loadRewards, saveRewards } from '../features/rewards/rewardsStorage.js'
import { useAuth } from '../features/auth/authContext.js'
import { applyMilestones, normalizeCharacter, WARDROBE_DEFAULTS } from '../features/wardrobe/wardrobeLogic.js'

const RewardsContext = createContext(null)
const todayKey = (date = new Date()) => date.toISOString().slice(0, 10)
const monthKey = (date = new Date()) => todayKey(date).slice(0, 7)
const initialRewards = {
  bridgePoints: 0,
  raffleTickets: 0,
  streakCount: 0,
  checkIns: {},
  claimedRewards: [],
  character: { name: 'Barry', accessory: 'none', bodyColor: '#9C5382', accentColor: '#F2A04E', rareUnlocked: false, ...WARDROBE_DEFAULTS },
}

function loadWithWardrobe(userId) {
  const stored = loadRewards(userId, initialRewards)
  return applyMilestones({ ...stored, character: normalizeCharacter({ ...initialRewards.character, ...stored.character }) })
}

function monthlyStreak(checkIns, date = new Date()) {
  let streak = 0
  const cursor = new Date(date)
  while (todayKey(cursor).startsWith(monthKey(date)) && checkIns[todayKey(cursor)]) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

function earnedKeys(rewards, date = new Date()) {
  const key = monthKey(date)
  const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  const loggedThisMonth = Object.keys(rewards.checkIns).filter((day) => day.startsWith(key)).length
  const earned = []
  if (rewards.checkIns[todayKey(date)]) earned.push(`daily:${todayKey(date)}`)
  STREAK_MILESTONES.forEach(({ days }) => { if (rewards.streakCount >= days) earned.push(`streak-${days}:${key}`) })
  if (date.getDate() === daysInMonth && loggedThisMonth === daysInMonth) earned.push(`perfect-month:${key}`)
  return earned
}

function rewardValue(key) {
  if (key.startsWith('daily:')) return DAILY_CHECKIN_POINTS
  if (key.startsWith('perfect-month:')) return PERFECT_MONTH_BONUS
  const days = Number(key.match(/^streak-(\d+)/)?.[1])
  return STREAK_MILESTONES.find((milestone) => milestone.days === days)?.points || 0
}

export function RewardsProvider({ children }) {
  const { user } = useAuth()
  const userId = import.meta.env.VITE_MOCK_AUTH === 'true' ? 'mock-user' : (user?.id || 'mock-user')
  const [rewards, setRewards] = useState(() => loadWithWardrobe(userId))
  const storedUserId = useRef(userId)

  useEffect(() => {
    // A user change swaps to that user's persisted reward record.
    if (storedUserId.current === userId) return undefined
    const timer = window.setTimeout(() => { storedUserId.current = userId; setRewards(loadWithWardrobe(userId)) }, 0)
    return () => window.clearTimeout(timer)
  }, [userId])
  useEffect(() => { if (storedUserId.current === userId) saveRewards(userId, rewards) }, [userId, rewards])

  const logCheckIn = useCallback((mood) => {
    setRewards((current) => {
      const day = todayKey()
      const checkIns = { ...current.checkIns, [day]: mood }
      const next = { ...current, checkIns, streakCount: monthlyStreak(checkIns) }
      return applyMilestones(next)
    })
  }, [])

  const claimRewards = useCallback(() => {
    setRewards((current) => {
      const claimable = earnedKeys(current).filter((key) => !current.claimedRewards.includes(key))
      if (!claimable.length) return current
      const unlockRare = claimable.some((key) => key.startsWith('perfect-month:')) || claimable.some((key) => key.startsWith('streak-30:'))
      return applyMilestones({ ...current, bridgePoints: current.bridgePoints + claimable.reduce((sum, key) => sum + rewardValue(key), 0), claimedRewards: [...current.claimedRewards, ...claimable], character: { ...current.character, rareUnlocked: current.character.rareUnlocked || unlockRare } })
    })
  }, [])

  const redeemTicket = useCallback(() => setRewards((current) => current.bridgePoints < POINTS_PER_TICKET ? current : { ...current, bridgePoints: current.bridgePoints - POINTS_PER_TICKET, raffleTickets: current.raffleTickets + 1 }), [])
  const drawPrize = useCallback(() => {
    let prize = null
    setRewards((current) => {
      if (!current.raffleTickets) return current
      prize = PRIZES[Math.floor(Math.random() * PRIZES.length)]
      return { ...current, raffleTickets: current.raffleTickets - 1 }
    })
    return prize
  }, [])
  const updateCharacter = useCallback((changes) => setRewards((current) => ({ ...current, character: { ...current.character, ...changes } })), [])

  const buyItem = useCallback((id) => setRewards((current) => {
    const item = ITEMS_BY_ID[id]
    const { character } = current
    if (!item || !item.price || character.owned.includes(id) || current.bridgePoints < item.price) return current
    return { ...current, bridgePoints: current.bridgePoints - item.price, character: { ...character, owned: [...character.owned, id], equipped: { ...character.equipped, [item.slot]: id } } }
  }), [])
  const equipItem = useCallback((id) => setRewards((current) => {
    const item = ITEMS_BY_ID[id]
    if (!item || !current.character.owned.includes(id)) return current
    return { ...current, character: { ...current.character, equipped: { ...current.character.equipped, [item.slot]: id } } }
  }), [])
  const unequipSlot = useCallback((slot) => setRewards((current) => {
    const equipped = { ...current.character.equipped }
    delete equipped[slot]
    return { ...current, character: { ...current.character, equipped } }
  }), [])
  const setOutfit = useCallback((equipped) => setRewards((current) => {
    const safe = Object.fromEntries(Object.entries(equipped || {}).filter(([slot, id]) => ITEMS_BY_ID[id]?.slot === slot && current.character.owned.includes(id)))
    return { ...current, character: { ...current.character, equipped: safe } }
  }), [])
  const saveOutfit = useCallback((index) => setRewards((current) => {
    const outfits = [...current.character.outfits]
    outfits[index] = { ...current.character.equipped }
    return { ...current, character: { ...current.character, outfits } }
  }), [])
  const dismissReveal = useCallback(() => setRewards((current) => ({ ...current, character: { ...current.character, pendingReveals: current.character.pendingReveals.slice(1) } })), [])

  const claimableRewards = earnedKeys(rewards).filter((key) => !rewards.claimedRewards.includes(key))
  const value = useMemo(() => ({ ...rewards, logCheckIn, claimRewards, redeemTicket, drawPrize, updateCharacter, buyItem, equipItem, unequipSlot, setOutfit, saveOutfit, dismissReveal, claimableRewards, pointsJustChanged: rewards.bridgePoints }), [rewards, logCheckIn, claimRewards, redeemTicket, drawPrize, updateCharacter, buyItem, equipItem, unequipSlot, setOutfit, saveOutfit, dismissReveal, claimableRewards])
  return <RewardsContext.Provider value={value}>{children}</RewardsContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useRewards() {
  const context = useContext(RewardsContext)
  if (!context) throw new Error('useRewards must be used inside RewardsProvider.')
  return context
}
