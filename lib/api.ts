// API configuration and types for OpportunityRadar
// Uses /proxy/* to avoid CORS issues — Vercel proxies to api.opportunityradar.africa
export const API_BASE_URL = 'https://api.opportunityradar.africa'
 // Server-side: direct call OK

export interface Opportunity {
  id: number
  title: string
  organization: string
  deadline: string
  url: string
  category: 'Government Tender' | 'Grant/Scholarship' | 'Job'
  country: string
  source: string
  scraped_at: string
  summary_json?: { summary: string; urgency_flag: string | null; key_requirements: string[]; whatsapp_teaser: string }
  whatsapp_teaser?: string
}

export interface OpportunitiesResponse {
  total: number
  page: number
  limit: number
  results: Opportunity[]
}

export interface Stats {
  total: number
  today: number
  by_category: Record<string, number>
  by_country: Record<string, number>
}

export const COUNTRIES = [
  'Uganda', 'Kenya', 'Tanzania', 'Rwanda', 'Ethiopia', 'International', 'East Africa',
] as const

export const CATEGORIES = [
  'Government Tender', 'Grant/Scholarship', 'Job',
] as const

// The API stores categories under short names ('Tender', 'Grant', 'Job'),
// while the UI uses the longer labels above. Map between the two here so
// pages can keep using CATEGORIES without ever sending an empty filter.
const CATEGORY_TO_API: Record<string, string> = {
  'Government Tender': 'Tender',
  'Grant/Scholarship': 'Grant',
  'Job': 'Job',
}

const API_TO_CATEGORY: Record<string, Opportunity['category']> = {
  'Tender': 'Government Tender',
  'Government Tender': 'Government Tender',
  'Grant': 'Grant/Scholarship',
  'Grant/Scholarship': 'Grant/Scholarship',
  'Job': 'Job',
}

const COUNTRY_CODE_TO_NAME: Record<string, string> = {
  UG: 'Uganda', KE: 'Kenya', TZ: 'Tanzania', RW: 'Rwanda', ET: 'Ethiopia',
}

function apiCategory(category?: string): string | undefined {
  if (!category) return undefined
  return CATEGORY_TO_API[category] || category
}

function apiCountry(country?: string): string | undefined {
  if (!country) return undefined
  const upper = country.trim().toUpperCase()
  return COUNTRY_CODE_TO_NAME[upper] || country.trim()
}

function normalizeOpportunity(raw: any): Opportunity {
  return {
    ...raw,
    category: API_TO_CATEGORY[raw?.category] || raw?.category,
  }
}

export const COUNTRY_FLAGS: Record<string, string> = {
  'Uganda': '🇺🇬', 'Kenya': '🇰🇪', 'Tanzania': '🇹🇿',
  'Rwanda': '🇷🇼', 'Ethiopia': '🇪🇹', 'International': '🌍', 'East Africa': '🌍',
}

export const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  'Government Tender': { bg: 'bg-blue-100', text: 'text-blue-700' },
  'Job': { bg: 'bg-green-100', text: 'text-green-700' },
  'Grant/Scholarship': { bg: 'bg-amber-100', text: 'text-amber-700' },
}

// API Functions

async function requestOpportunities(params: {
  page?: number
  limit?: number
  category?: string
  country?: string
  search?: string
}): Promise<OpportunitiesResponse> {
  const searchParams = new URLSearchParams()
  if (params.page) searchParams.set('page', params.page.toString())
  if (params.limit) searchParams.set('limit', params.limit.toString())
  const category = apiCategory(params.category)
  if (category) searchParams.set('category', category)
  const country = apiCountry(params.country)
  if (country) searchParams.set('country', country)
  if (params.search && params.search.trim()) searchParams.set('search', params.search.trim())

  const response = await fetch(`${API_BASE_URL}/api/opportunities?${searchParams}`, {
    next: { revalidate: 300 },
  })

  if (!response.ok) {
    throw new Error('Failed to fetch opportunities')
  }

  const data: OpportunitiesResponse = await response.json()
  return { ...data, results: (data.results || []).map(normalizeOpportunity) }
}

// The API now supports server-side keyword search (?search=), so no local
// full-scan filtering is needed.

export async function fetchOpportunities(params: {
  page?: number
  limit?: number
  category?: string
  country?: string
  search?: string
}): Promise<OpportunitiesResponse> {
  return requestOpportunities(params)
}

interface ApiStats {
  total: number
  byCategory?: Record<string, number>
  byCountry?: Record<string, number>
}

export async function fetchStats(): Promise<Stats> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/stats`, {
      next: { revalidate: 300 },
    })
    if (!response.ok) throw new Error('Failed to fetch stats')
    const data: ApiStats = await response.json()

    const by_category: Record<string, number> = {}
    for (const [apiCat, count] of Object.entries(data.byCategory || {})) {
      const uiCat = API_TO_CATEGORY[apiCat] || apiCat
      by_category[uiCat] = (by_category[uiCat] || 0) + count
    }
    const by_country: Record<string, number> = {}
    for (const [name, count] of Object.entries(data.byCountry || {})) {
      if (count > 0) by_country[name] = count
    }

    return { total: data.total || 0, today: 0, by_category, by_country }
  } catch {
    return { total: 0, today: 0, by_category: {}, by_country: {} }
  }
}

export async function subscribeEmail(email: string, name?: string): Promise<{ success: boolean }> {
  try {
    const response = await fetch(`${API_BASE_URL}/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, name }),
    })
    return { success: response.ok }
  } catch {
    return { success: false }
  }
}

// Utility functions
export function getDeadlineStatus(deadline: string): 'urgent' | 'soon' | 'normal' | 'none' {
  if (!deadline || deadline === 'None' || deadline === '') return 'none'
  const daysUntil = Math.ceil((new Date(deadline).getTime() - Date.now()) / 86400000)
  if (daysUntil < 0) return 'none'
  if (daysUntil < 5) return 'urgent'
  if (daysUntil < 14) return 'soon'
  return 'normal'
}

export function formatDeadline(deadline: string): string {
  if (!deadline || deadline === 'None' || deadline === '') return ''
  const daysUntil = Math.ceil((new Date(deadline).getTime() - Date.now()) / 86400000)
  if (daysUntil < 0) return 'Expired'
  if (daysUntil === 0) return 'Closes today'
  if (daysUntil === 1) return 'Tomorrow'
  if (daysUntil < 7) return `${daysUntil} days left`
  if (daysUntil < 30) return `${Math.ceil(daysUntil / 7)} weeks left`
  return new Date(deadline).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

// Some sources publish deep links that no longer resolve (World Bank
// procurement notices and Rwanda's UMUCYO tender pages both return 404 for
// the ids we receive). Rather than send visitors to a dead page, fall back to
// a search on the same source site so they can still find the notice.
const DEAD_LINK_PATTERNS = [
  /projects\.worldbank\.org\/en\/projects-operations\/procurement\/decentral-project/i,
  /umucyo\.gov\.rw\/tenders\?ocid=/i,
]

export interface ResolvedLink {
  href: string
  /** True when the original link is known to be broken and this is a fallback. */
  degraded: boolean
}

export function resolveOpportunityUrl(
  opportunity: Pick<Opportunity, 'url' | 'title' | 'organization' | 'source'>,
): ResolvedLink {
  const raw = (opportunity.url || '').trim()
  if (!raw) return { href: '', degraded: true }

  if (DEAD_LINK_PATTERNS.some((pattern) => pattern.test(raw))) {
    let host = ''
    try {
      host = new URL(raw).hostname
    } catch {
      host = ''
    }
    const title = (opportunity.title || '').replace(/^\[[^\]]+\]\s*/, '')
    const query = [host ? `site:${host}` : '', title, opportunity.organization]
      .filter(Boolean)
      .join(' ')
    return {
      href: `https://www.google.com/search?q=${encodeURIComponent(query)}`,
      degraded: true,
    }
  }

  return { href: raw, degraded: false }
}
