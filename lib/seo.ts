// The live site answers on www.borahoneys.in; the bare domain only redirects there.
// Canonical tags and sitemap URLs must use the www address, or Google sees every
// page pointing at a redirect, so the bare domain is rewritten to www here.
export const SITE_URL = (process.env.NEXT_PUBLIC_BASE_URL ?? 'https://www.borahoneys.in')
  .replace(/\/$/, '')
  .replace(/^https?:\/\/borahoneys\.in$/, 'https://www.borahoneys.in')
export const SITE_NAME = "BORA HONEY'S"
export const DEFAULT_OG_IMAGE = '/hero-banner-1.webp'

export const absoluteUrl = (path = '/') => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`

const BRAND_RE = /^bora honey['’]?s(\s+couture)?$/i
const TITLE_MAX = 65

/**
 * A full <title> that ends in one "| BORA HONEY'S" and fits a search result.
 * Brand segments already inside `title` are dropped, then trailing segments
 * ("| REBIRTH 2026", "| Luxury Indian Couture") go until it fits.
 */
export function brandedTitle(title: string): string {
  const suffix = ` | ${SITE_NAME}`
  const parts = title
    .split(/\s+\|\s+/)
    .map((p) => p.trim().replace(/\s+by bora honey['’]?s$/i, ''))
    .filter((p) => p && !BRAND_RE.test(p))
  while (parts.length > 1 && parts.join(' | ').length + suffix.length > TITLE_MAX) parts.pop()
  return `${parts.join(' | ') || SITE_NAME}${suffix}`
}

const SMALL_WORDS = new Set(['of', 'and', 'the', 'a', 'an', 'in', 'on', 'for', 'to'])

/** "BORA HONEY'S COLLECTION 2026 -“REBIRTH\"" → "Collection 2026: Rebirth". */
export function collectionDisplayName(name: string): string {
  const cleaned = name
    .replace(/^bora honey['’]?s\s*/i, '')
    .replace(/["“”]/g, '')
    .replace(/eexpansion/i, (w) => (w === w.toUpperCase() ? 'EXPANSION' : 'Expansion'))
    .replace(/\s*[-–—]\s*/, ': ')
    .trim()
  if (cleaned !== cleaned.toUpperCase()) return cleaned
  return cleaned
    .toLowerCase()
    .replace(/[a-z][a-z']*/g, (w, i: number) => (i > 0 && SMALL_WORDS.has(w) ? w : w[0].toUpperCase() + w.slice(1)))
}

/** Trim to a search-result-friendly length without cutting mid-word. */
export function clip(text: string | undefined, max = 158): string | undefined {
  if (!text) return undefined
  const t = text.replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  return t.slice(0, max - 1).replace(/\s+\S*$/, '') + '…'
}

export const ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'Second Floor, Ramnath House, 4, Sri Aurobindo Marg, Qila Rai Pithora',
  addressLocality: 'New Delhi',
  addressRegion: 'Delhi',
  postalCode: '110030',
  addressCountry: 'IN',
}

/**
 * Structured data for a page that lists products (a collection or category):
 * a CollectionPage holding an ItemList of the products, plus its breadcrumb.
 */
export function listingJsonLd(opts: {
  name: string
  path: string
  description?: string
  image?: string
  parent?: { name: string; path: string }
  products: { name: string; slug: string; images?: { url: string }[] }[]
}) {
  const url = absoluteUrl(opts.path)
  const crumbs = [{ name: 'Home', item: SITE_URL }, ...(opts.parent ? [{ name: opts.parent.name, item: absoluteUrl(opts.parent.path) }] : []), { name: opts.name, item: url }]
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${url}#webpage`,
      name: opts.name,
      url,
      description: opts.description,
      image: opts.image,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: opts.products.length,
        itemListElement: opts.products.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: absoluteUrl(`/products/${p.slug}`),
          name: p.name,
          image: p.images?.[0]?.url,
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.item })),
    },
  ]
}
