import Image from 'next/image'
import Link from 'next/link'
import { fixLehenga } from '@/lib/catalogue'
import { displayPrice } from '@/lib/pricing'

export interface Piece {
  _id: { toString(): string }
  name: string
  slug: string
  price: number
  images: { url: string }[]
}

/** Compact product cards: two across on phones, four on desktop. */
export default function PieceGrid({ pieces }: { pieces: Piece[] }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {pieces.map((piece) => (
        <Link key={piece._id.toString()} href={`/products/${piece.slug}`} className="group block">
          <div className="relative aspect-[3/4] overflow-hidden bg-muted/20">
            {piece.images?.[0] && (
              <Image
                src={piece.images[0].url}
                alt={fixLehenga(piece.name)}
                fill
                sizes="(max-width:1024px) 50vw, 25vw"
                className="object-contain transition-transform duration-700 group-hover:scale-105"
              />
            )}
          </div>
          <h3 className="mt-3 text-sm font-light text-foreground group-hover:text-primary transition-colors leading-snug">
            {fixLehenga(piece.name)}
          </h3>
          <p className="mt-1 text-xs font-light text-muted-foreground">{displayPrice(piece.price)}</p>
        </Link>
      ))}
    </div>
  )
}
