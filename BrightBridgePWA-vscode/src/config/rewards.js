export const DAILY_CHECKIN_POINTS = 5
export const STREAK_MILESTONES = [
  { days: 7, points: 15 },
  { days: 15, points: 25 },
  { days: 30, points: 50 },
]
export const PERFECT_MONTH_BONUS = 30
export const POINTS_PER_TICKET = 100
export const PRIZES = [
  { id: 'hat', name: 'Hat', symbol: 'H' },
  { id: 'shirt', name: 'T-shirt', symbol: 'T' },
  { id: 'bag', name: 'Bag', symbol: 'B' },
  { id: 'mug', name: 'Mug', symbol: 'M' },
]

export const REWARD_CARDS = [
  { id: 'daily', label: 'Daily Check-in', points: DAILY_CHECKIN_POINTS },
  { id: 'streak-15', label: '15-Day Streak', points: 25, days: 15 },
  { id: 'streak-30', label: '30-Day Milestone', points: 50, days: 30 },
]

export const COMPANION_ACCESSORIES = [
  { id: 'none', label: 'None' },
  { id: 'cap', label: 'Cap' },
  { id: 'glasses', label: 'Glasses' },
  { id: 'star', label: 'Star', rare: true },
]
