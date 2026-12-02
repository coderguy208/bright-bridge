import { BASE_LAYERS, ITEMS_BY_ID, STARTER_EQUIPPED, STARTER_OWNED, WARDROBE_ITEMS } from '../../config/wardrobe.js'

export const OUTFIT_SLOTS = 3

// Wardrobe fields live on the existing `character` record so one localStorage entry holds everything.
export const WARDROBE_DEFAULTS = {
  owned: STARTER_OWNED,
  equipped: STARTER_EQUIPPED,
  outfits: Array(OUTFIT_SLOTS).fill(null),
  pendingReveals: [],
}

// Older saves predate the wardrobe; fill in any missing fields without touching the rest.
export function normalizeCharacter(character = {}) {
  const next = { ...WARDROBE_DEFAULTS, ...character }
  next.owned = Array.from(new Set([...(Array.isArray(next.owned) ? next.owned : []), ...STARTER_OWNED])).filter((id) => ITEMS_BY_ID[id])
  next.equipped = Object.fromEntries(Object.entries(next.equipped || {}).filter(([slot, id]) => ITEMS_BY_ID[id]?.slot === slot && next.owned.includes(id)))
  next.outfits = Array.from({ length: OUTFIT_SLOTS }, (_, index) => next.outfits?.[index] || null)
  next.pendingReveals = (next.pendingReveals || []).filter((id) => ITEMS_BY_ID[id])
  return next
}

// Milestone progress is derived from data the app already records: check-ins, streaks and the rare flag.
export function milestoneProgress(rewards, item) {
  const milestone = item?.milestone
  if (!milestone) return null
  const checkIns = rewards.checkIns || {}
  const claimed = rewards.claimedRewards || []
  const values = {
    checkins: Object.keys(checkIns).length,
    feelings: new Set(Object.values(checkIns)).size,
    streak: Math.max(rewards.streakCount || 0, ...claimed.map((key) => Number(key.match(/^streak-(\d+):/)?.[1] || 0))),
    rare: rewards.character?.rareUnlocked ? 1 : 0,
  }
  const value = Math.min(values[milestone.counter] ?? 0, milestone.target)
  return { value, target: milestone.target, label: milestone.label, met: value >= milestone.target }
}

// Grant any milestone pieces whose goal has been reached and queue their reveal once.
export function applyMilestones(rewards) {
  const character = normalizeCharacter(rewards.character)
  const earned = WARDROBE_ITEMS.filter((item) => item.milestone && !character.owned.includes(item.id) && milestoneProgress(rewards, item).met).map((item) => item.id)
  if (!earned.length && character === rewards.character) return rewards
  return { ...rewards, character: { ...character, owned: [...character.owned, ...earned], pendingReveals: [...character.pendingReveals, ...earned] } }
}

// Turn an equipped map into sorted image layers. Wings and capes sit behind Barry, hats under his sprout.
export function outfitLayers(equipped, art) {
  const layers = [...BASE_LAYERS]
  Object.values(equipped || {}).forEach((id) => { if (ITEMS_BY_ID[id]) layers.push(...ITEMS_BY_ID[id].layers) })
  return layers.sort((a, b) => a.z - b.z).map((layer, index) => ({ ...layer, key: `${layer.art}-${index}`, src: art[layer.art] }))
}
