export type AnalyticsEvent = { name: string; at: string; data?: Record<string, string | number | boolean> }
const KEY = 'df-analytics-v1'

export function track(name: string, data?: Record<string, string | number | boolean>) {
  try {
    const raw = localStorage.getItem(KEY)
    const events: AnalyticsEvent[] = raw ? JSON.parse(raw) : []
    events.push({ name, at: new Date().toISOString(), data })
    localStorage.setItem(KEY, JSON.stringify(events.slice(-500)))
  } catch { /* no-op: privacy-safe/local only */ }
}

export function getEvents(): AnalyticsEvent[] {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] }
}

export function clearEvents() { localStorage.removeItem(KEY) }
