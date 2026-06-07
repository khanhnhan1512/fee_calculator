const STORAGE_KEY = 'fee_tiers'

const DEFAULT_TIERS = [
  { id: '1', revenueUpperBound: 1000000,  fee: 3900 },
  { id: '2', revenueUpperBound: 2000000,  fee: 4500 },
  { id: '3', revenueUpperBound: 3000000,  fee: 4900 },
  { id: '4', revenueUpperBound: 5000000,  fee: 5500 },
  { id: '5', revenueUpperBound: 7000000,  fee: 5900 },
  { id: '6', revenueUpperBound: 10000000, fee: 6000 },
  { id: '7', revenueUpperBound: 15000000, fee: 6500 },
]

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function writeStorage(tiers) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tiers))
}

export async function fetchTiers() {
  const tiers = readStorage() ?? []
  return [...tiers].sort((a, b) => a.revenueUpperBound - b.revenueUpperBound)
}

export async function addTier({ revenueUpperBound, fee }) {
  const tiers = readStorage() ?? []
  tiers.push({ id: crypto.randomUUID(), revenueUpperBound, fee })
  writeStorage(tiers)
}

export async function updateTier(id, { revenueUpperBound, fee }) {
  const tiers = readStorage() ?? []
  const idx = tiers.findIndex(t => t.id === id)
  if (idx !== -1) {
    tiers[idx] = { ...tiers[idx], revenueUpperBound, fee }
    writeStorage(tiers)
  }
}

export async function deleteTier(id) {
  const tiers = readStorage() ?? []
  writeStorage(tiers.filter(t => t.id !== id))
}

export async function seedIfEmpty() {
  if (readStorage() === null) {
    writeStorage(DEFAULT_TIERS)
  }
}
