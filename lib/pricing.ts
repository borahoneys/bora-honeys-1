/**
 * Every piece on the site shows "Price on Request" while this is true: no
 * amounts on pages, in the bag, in Google's product data or in the public API,
 * no price filter or sort, and no online checkout. The prices saved in admin
 * are kept, so setting this to false brings everything back.
 */
export const PRICES_ON_REQUEST: boolean = true

export const PRICE_ON_REQUEST_LABEL = 'Price on Request'

export const hasPublicPrice = (price?: number | null): price is number =>
  !PRICES_ON_REQUEST && price != null && price > 0

export const displayPrice = (price?: number | null): string =>
  hasPublicPrice(price) ? `₹${price.toLocaleString('en-IN')}` : PRICE_ON_REQUEST_LABEL

export const WHATSAPP_NUMBER = '919138881112'

export const whatsappLink = (message: string, number = WHATSAPP_NUMBER) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`
