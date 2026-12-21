import { WHATSAPP_URL } from './site'

export const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const
export type CampaignSearch = Partial<Record<(typeof campaignKeys)[number], string>>

export function readCampaign(search: Record<string, unknown> | URLSearchParams): CampaignSearch {
  const values: CampaignSearch = {}
  for (const key of campaignKeys) {
    const raw = search instanceof URLSearchParams ? search.get(key) : search[key]
    if (typeof raw === 'string') {
      const value = raw.trim().replace(/[\r\n\t]/g, ' ').slice(0, 160)
      if (value) values[key] = value
    }
  }
  return values
}

// In-memory attribution during this visit; no cookies, local storage or external pixels.
let campaign: CampaignSearch = typeof window === 'undefined' ? {} : readCampaign(new URLSearchParams(window.location.search))
export function getCampaignSearch(): CampaignSearch {
  if (typeof window !== 'undefined') {
    const current = readCampaign(new URLSearchParams(window.location.search))
    if (Object.keys(current).length) campaign = current
  }
  return { ...campaign }
}

export function getCampaignWhatsAppUrl(): string {
  const url = new URL(WHATSAPP_URL)
  const values = getCampaignSearch()
  const ref = campaignKeys.filter(key => values[key]).map(key => key.replace('utm_', '') + '=' + values[key]).join(' | ')
  if (ref) url.searchParams.set('text', (url.searchParams.get('text') || '') + '\nRif. campagna: ' + ref)
  return url.toString()
}
