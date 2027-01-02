'use client'

import { useEffect, useSyncExternalStore } from 'react'
import Link from 'next/link'
import Script from 'next/script'
import { usePathname } from 'next/navigation'
import { GA_ID, isTrackedHost, readConsent, setConsent, subscribeConsent, trackEvent } from '@/lib/analytics'

const noSubscription = () => () => {}

function contactEvent(href: string) {
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) return 'whatsapp_click'
  if (href.startsWith('tel:')) return 'phone_click'
  if (href.startsWith('mailto:')) return 'email_click'
  return null
}

/** Cookie banner plus Google Analytics, which only loads once the visitor accepts. */
export default function Analytics() {
  const pathname = usePathname()
  // 'loading' on the server and while hydrating, so the banner never flashes for returning visitors.
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => 'loading' as const)
  const tracked = useSyncExternalStore(noSubscription, isTrackedHost, () => false)
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/')

  // One listener covers every WhatsApp, phone and email link on the site.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = e.target instanceof Element ? e.target.closest('a[href]') : null
      const event = link && contactEvent(link.getAttribute('href') ?? '')
      if (event) trackEvent(event, { page_path: location.pathname })
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  if (isAdmin) return null

  return (
    <>
      {consent === 'accepted' && tracked && (
        <>
          <Script id="ga-init">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${GA_ID}', { allow_google_signals: false, allow_ad_personalization_signals: false });
          `}</Script>
          <Script id="ga-script" src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
        </>
      )}

      {consent === null && (
        <section
          aria-label="Cookie choices"
          className="fixed left-4 right-4 bottom-20 md:right-auto md:left-6 md:bottom-6 md:max-w-sm z-30 border border-primary/30 bg-card text-foreground p-5 shadow-lg shadow-black/40"
        >
          <p className="text-sm font-light leading-relaxed text-white/80">
            May we use analytics cookies to see how our website is used?{' '}
            <Link href="/privacy-policy#cookie-policy" className="text-primary underline underline-offset-4">
              Cookie Policy
            </Link>
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {(['declined', 'accepted'] as const).map((choice) => (
              <button
                key={choice}
                type="button"
                onClick={() => setConsent(choice)}
                className="h-11 border border-primary text-primary text-xs uppercase tracking-[0.2em] hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors"
              >
                {choice === 'accepted' ? 'Accept' : 'Decline'}
              </button>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
