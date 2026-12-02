const keyFor = (userId) => `brightbridge.demo.rewards.${userId}`

export function loadRewards(userId, fallback) {
  try { return { ...fallback, ...JSON.parse(localStorage.getItem(keyFor(userId)) || '{}') } } catch { return fallback }
}

export function saveRewards(userId, rewards) {
  localStorage.setItem(keyFor(userId), JSON.stringify(rewards))
}
