import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/header/Header'
import Footer from '@/components/footer/footer'
import Faqs from '@/components/seo/Faqs'
import JsonLd from '@/components/seo/JsonLd'
import PieceGrid, { type Piece } from '@/components/products/PieceGrid'
import { BRIDAL_FAQS } from '@/lib/catalogue'
import { connectDB } from '@/lib/db/mongoose'
import Product from '@/lib/models/Product'
import { whatsappLink } from '@/lib/pricing'
import { listingJsonLd } from '@/lib/seo'

export const dynamic = 'force-dynamic'

const PATH = '/bridal-lehengas-delhi'
const TITLE = 'Designer Bridal Lehengas in Delhi'
const DESCRIPTION =
  "Designer bridal lehengas from BORA HONEY'S, a couture atelier in Mehrauli, New Delhi. Hand-embellished, made to order and made to measure. Book an appointment."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
}

const SILHOUETTES = [
  { href: '/categories/flared-lehngas-sets', name: 'Flared lehengas', text: 'Full and easy to move in. The classic choice for the ceremony.' },
  { href: '/categories/mermaid-lehngas-sets', name: 'Mermaid lehengas', text: 'Fitted to the knee with a sweeping trail. Made for an entrance.' },
  { href: '/categories/fish-cut-lehngas-sets', name: 'Fish cut lehengas', text: 'A sculpted line for the reception, sangeet or engagement.' },
  { href: '/categories/straight-cut-lehngas-sets', name: 'Straight cut lehengas', text: 'Slim and modern, with corsets, capes and jackets.' },
  { href: '/categories/gowns', name: 'Couture gowns', text: 'A second look for the reception, with veils and over-skirts.' },
]

const STEPS = [
  { name: 'Consultation', text: 'Meet our designer at the atelier or by video to talk through your event, style, colours and measurements.' },
  { name: 'Design', text: 'We develop the silhouette, embroidery layout and fabrics. You can start from a piece in the collection or from a new idea.' },
  { name: 'Handwork and fittings', text: 'Our artisans apply the embellishment by hand, and fittings perfect the shape and balance.' },
  { name: 'Finishing', text: 'Your lehenga is inspected, finished and prepared for collection or delivery.' },
]

// Chosen by hand for a mix of bridal colours; a piece that is removed or hidden simply drops out.
const FEATURED = [
  'red-flared-lehenga-set',
  'gold-flared-lehenga-set',
  'nude-pink-flared-lehenga-set',
  'emerald-green-flared-lehenga-set',
  'red-mermaid-lehenga-set',
  'ivory-flared-lehenga-set',
  'lilac-flared-lehenga-set',
  'light-gold-mermaid-lehenga-set',
  'champagne-flared-lehenga-set',
  'copper-flared-lehenga-skirt-set',
  'mauve-flared-lehenga-set',
  'moonlight-silver-a-line-lehenga-couture-set',
]

async function getBridalPieces(): Promise<Piece[]> {
  await connectDB()
  const pieces = (await Product.find({ slug: { $in: FEATURED }, isActive: true })
    .select('name slug price images')
    .lean()) as unknown as Piece[]
  return pieces.sort((a, b) => FEATURED.indexOf(a.slug) - FEATURED.indexOf(b.slug))
}

export default async function BridalLehengasDelhiPage() {
  const pieces = await getBridalPieces()

  return (
    <div className="min-h-screen bg-background">
      <JsonLd data={listingJsonLd({ name: TITLE, path: PATH, description: DESCRIPTION, products: pieces })} />
      <Header />

      <main className="pt-20">
        <section className="px-6 py-14 md:py-20 border-b border-border text-center">
          <p className="text-[10px] tracking-[0.4em] uppercase text-primary mb-4">The Mehrauli Atelier</p>
          <h1 className="text-3xl md:text-4xl font-light tracking-[0.08em] text-foreground mb-6">{TITLE}</h1>
          <p className="text-sm font-light text-white/70 max-w-2xl mx-auto leading-relaxed">
            BORA HONEY&apos;S is the couture label of designer Honey Nanda. Every lehenga is hand-embellished by our
            artisans and made to order, and can be made to your measurements. Visit our New Delhi atelier by
            appointment, or meet us by video.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact-us"
              className="bg-primary text-primary-foreground px-8 py-3.5 text-xs tracking-[0.25em] uppercase hover:opacity-90 transition-opacity"
            >
              Book an Appointment
            </Link>
            <a
              href={whatsappLink("Hi, I'm looking for a bridal lehenga and would like to book an appointment.")}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-primary text-primary px-8 py-3.5 text-xs tracking-[0.25em] uppercase hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Ask on WhatsApp
            </a>
          </div>
        </section>

        <div className="max-w-screen-xl mx-auto px-6 py-14 md:py-20 space-y-16 md:space-y-20">
          <section>
            <h2 className="text-xl font-light tracking-[0.08em] text-foreground mb-6">Bridal lehengas from our collections</h2>
            <PieceGrid pieces={pieces} />
            <Link href="/products" className="mt-8 inline-block text-sm font-light text-primary underline underline-offset-4">
              See all pieces
            </Link>
          </section>

          <section>
            <h2 className="text-xl font-light tracking-[0.08em] text-foreground mb-6">Find your silhouette</h2>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {SILHOUETTES.map(({ href, name, text }) => (
                <li key={href} className="border-t border-primary/30 pt-4">
                  <Link href={href} className="text-sm text-primary hover:underline underline-offset-4">{name}</Link>
                  <p className="mt-2 text-sm font-light text-white/70 leading-relaxed">{text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-light tracking-[0.08em] text-foreground mb-6">How your lehenga is made</h2>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {STEPS.map(({ name, text }, i) => (
                <li key={name} className="border-t border-primary/30 pt-4">
                  <h3 className="text-sm text-foreground">{i + 1}. {name}</h3>
                  <p className="mt-2 text-sm font-light text-white/70 leading-relaxed">{text}</p>
                </li>
              ))}
            </ol>
            <Link href="/bespoke-couture" className="mt-8 inline-block text-sm font-light text-primary underline underline-offset-4">
              More about bespoke couture
            </Link>
          </section>

          <div className="max-w-3xl">
            <Faqs faqs={BRIDAL_FAQS} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
