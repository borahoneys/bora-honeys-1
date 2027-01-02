/** Google Analytics 4 web stream for www.borahoneys.in (borahoneyswork account). */
export const GA_ID = 'G-XR9SHCCHBJ'

export type CookieConsent = 'accepted' | 'declined'

const CONSENT_KEY = 'bh-cookie-consent'
const CONSENT_EVENT = 'bh-cookie-consent-change'
const LIVE_HOSTS = ['www.borahoneys.in', 'borahoneys.in']

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    [key: `ga-disable-${string}`]: boolean | undefined
  }
}

// Used when the browser blocks storage: the choice then lasts until the page is reloaded.
let memoryConsent: CookieConsent | null = null

export function readConsent(): CookieConsent | null {
  try {
    const saved = localStorage.getItem(CONSENT_KEY)
    return saved === 'accepted' || saved === 'declined' ? saved : memoryConsent
  } catch {
    return memoryConsent
  }
}

/** Saves the visitor's choice; `null` clears it, which shows the cookie banner again. */
export function setConsent(choice: CookieConsent | null) {
  memoryConsent = choice
  try {
    if (choice) localStorage.setItem(CONSENT_KEY, choice)
    else localStorage.removeItem(CONSENT_KEY)
  } catch {}

  // Google's own off switch, for when consent is withdrawn after its script has loaded.
  window[`ga-disable-${GA_ID}`] = choice !== 'accepted'
  if (choice !== 'accepted') clearAnalyticsCookies()
  window.dispatchEvent(new Event(CONSENT_EVENT))
}

export function subscribeConsent(onChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(CONSENT_EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

function clearAnalyticsCookies() {
  const root = location.hostname.replace(/^www\./, '')
  for (const cookie of document.cookie.split('; ')) {
    const name = cookie.split('=')[0]
    if (!/^_ga(_|$)/.test(name)) continue
    for (const domain of ['', `; domain=${location.hostname}`, `; domain=.${root}`]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`
    }
  }
}

/** Only the live site reports visits. Set NEXT_PUBLIC_ANALYTICS_TEST=1 to try it locally. */
export function isTrackedHost() {
  return process.env.NEXT_PUBLIC_ANALYTICS_TEST === '1' || LIVE_HOSTS.includes(location.hostname)
}

/** Sends an event if the visitor accepted analytics. Never pass names, emails, phones or messages. */
export function trackEvent(name: string, params: Record<string, string> = {}) {
  if (readConsent() !== 'accepted') return
  window.gtag?.('event', name, params)
}
