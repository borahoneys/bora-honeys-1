/** "Lehnga", "Lehngas Sets", "Lehanga" → the spelling people search for: "Lehenga". */
export function fixLehenga(text: string): string {
  return text
    .replace(/\bleh(?:n|an)gas?(?=\s+sets?\b)/gi, 'Lehenga')
    .replace(/\bleh(?:n|an)ga(s?)\b/gi, 'Lehenga$1')
    .replace(/\s{2,}/g, ' ')
    .trim()
}

/** Category names as shown on the site; the stored names and URLs are unchanged. */
export function categoryName(name: string): string {
  return fixLehenga(name).replace(/^co-?ords? sets?$/i, 'Co-ord Sets')
}

/** Search description for a piece, from its first key feature ("Set includes 3 pieces: …"). */
export function pieceSummary(name: string, keyFeatures?: string): string {
  const pieces = keyFeatures?.split('\n')[0].match(/^(?:set includes )?\d+ pieces?:\s*(.+)$/i)?.[1]
  const list = pieces && !/^gown$/i.test(pieces) ? ` ${pieces}.` : ''
  return `${fixLehenga(name)} by BORA HONEY'S, New Delhi.${list} Hand-embellished and made to order, with a made-to-measure fit on request.`
}

export interface Faq { question: string; answer: string }

interface CategoryContent {
  title: string
  description: string
  intro: string
  sections: { heading: string; body: string }[]
  faqs: Faq[]
}

const ORDER_TIME: Faq = {
  question: 'How far ahead should I order?',
  answer:
    'Every piece is made to order. Most take two to three months from order confirmation, and heavily embroidered couture can take up to 16 weeks. For a fully bespoke design, book your first consultation at least six months before the event.',
}

const MADE_TO_MEASURE: Faq = {
  question: 'Can I have it made to my measurements or in another colour?',
  answer:
    'Yes. A made-to-measure fit is available on request, and details such as colour, neckline and embroidery can be discussed with our designer at a virtual or in-store appointment.',
}

const CATEGORY_CONTENT: Record<string, CategoryContent> = {
  'flared-lehngas-sets': {
    title: 'Flared Bridal Lehengas, Made to Order',
    description:
      "Flared and A-line bridal lehengas by BORA HONEY'S, New Delhi. Hand-embellished sets with corset or choli blouses, capes, trails and dupattas. Price on request.",
    intro:
      'Flared and A-line lehengas with real movement, hand-embellished and made to order. Most are complete sets, with a choli, corset or high-neck blouse and a cape, trail or dupatta.',
    sections: [
      {
        heading: 'Choosing a flared lehenga',
        body: 'A flared lehenga opens out from the waist, so it moves freely and holds its shape through a long ceremony. It is the classic choice for a bride, and the easiest silhouette to walk, sit and dance in. An A-line cut is a little slimmer through the hip while keeping the same ease.',
      },
      {
        heading: 'Blouses, capes and trails',
        body: 'The blouse and drape change the whole look. A corset blouse gives structure, a high neck feels regal, and a deep or V-neck choli is the traditional choice. Several sets replace the dupatta with a cape or shoulder trails, which keeps your hands free.',
      },
    ],
    faqs: [
      {
        question: 'Is a flared lehenga a good choice for a wedding ceremony?',
        answer: 'Yes. The volume sits away from the legs, so it is comfortable for sitting, walking and ceremonies that last several hours.',
      },
      ORDER_TIME,
      MADE_TO_MEASURE,
    ],
  },
  'mermaid-lehngas-sets': {
    title: 'Mermaid Lehengas with Trail',
    description:
      "Designer mermaid lehengas by BORA HONEY'S, New Delhi: fitted through the hip, flared at the hem and finished with a trail. Hand-embellished. Price on request.",
    intro:
      'Mermaid lehengas follow the body to the knee, then open into a trail. Each set is hand-embellished and made to order, with a corset, V-neck or high-neck blouse.',
    sections: [
      {
        heading: 'When to wear a mermaid lehenga',
        body: 'The fitted line and sweeping trail suit receptions, sangeets and cocktail evenings, where you are standing, being photographed and making an entrance. For long seated rituals, many brides prefer a flared lehenga and change into a mermaid cut for the evening.',
      },
      {
        heading: 'Getting the fit right',
        body: 'A mermaid skirt depends on precise fitting at the waist, hip and knee. We recommend being measured by a professional tailor, or at our New Delhi atelier, and trying the piece with the heel height you will wear.',
      },
    ],
    faqs: [
      {
        question: 'What is the difference between a mermaid and a fish cut lehenga?',
        answer: 'The names are often used for the same shape: fitted through the hip and thigh, then flared towards the hem. In our collection, the mermaid lehengas all come with a trail.',
      },
      ORDER_TIME,
      MADE_TO_MEASURE,
    ],
  },
  'fish-cut-lehngas-sets': {
    title: 'Fish Cut Lehengas for Reception & Sangeet',
    description:
      "Fish cut lehengas and skirt sets by BORA HONEY'S, New Delhi. Sculpted, hand-embellished sets with capes, veils, trails or dupattas. Price on request.",
    intro:
      'Sculpted fish cut lehengas and skirt sets, fitted through the hip and released towards the hem. Hand-embellished and made to order, with bralette, V-neck and high-neck blouses.',
    sections: [
      {
        heading: 'Why brides choose a fish cut',
        body: 'A fish cut lehenga shows off embroidery on a clean, body-skimming line. It is a popular choice for receptions, sangeets, engagements and cocktail parties, and it photographs beautifully from the side and back.',
      },
      {
        heading: 'Veils, capes and over-skirts',
        body: 'Our sets go beyond the dupatta. Some are finished with a sheer couture veil or an open-front cape, others with shoulder trails, a head trail or a detachable over-skirt that lets one outfit work for two moments in the evening.',
      },
    ],
    faqs: [
      {
        question: 'Can I walk and dance in a fish cut lehenga?',
        answer: 'Yes, when it is fitted properly. The skirt opens towards the hem to give you room to step. Tell us if you plan to dance, so that we can allow for it at the fitting.',
      },
      ORDER_TIME,
      MADE_TO_MEASURE,
    ],
  },
  'straight-cut-lehngas-sets': {
    title: 'Straight Cut Lehengas & Skirt Sets',
    description:
      "Straight cut lehengas and embellished skirt sets by BORA HONEY'S, New Delhi, with corsets, capes, blazers and jackets. Made to order. Price on request.",
    intro:
      'Straight cut lehengas and embellished column skirts for a modern, tailored look. Sets come with corsets, high-neck blouses, capes, blazers or jackets, all made to order.',
    sections: [
      {
        heading: 'A modern alternative to the full lehenga',
        body: 'A straight skirt falls in one clean line from the hip. It is lighter to wear than a full lehenga and keeps the attention on the embroidery and the blouse, which makes it a favourite for cocktails, engagements, receptions and wedding guests.',
      },
      {
        heading: 'How to style it',
        body: 'Pair the skirt with a structured jacket or blazer for evening, or with a cape or shoulder trails for something more bridal. Many of the pieces can be worn separately after the wedding.',
      },
    ],
    faqs: [
      {
        question: 'Who does a straight cut lehenga suit?',
        answer: 'Anyone who prefers a slim, tailored line. Because it adds no volume, it also works well if you find a full lehenga heavy or overwhelming.',
      },
      ORDER_TIME,
      MADE_TO_MEASURE,
    ],
  },
  gowns: {
    title: 'Designer Indian Gowns for Receptions',
    description:
      "Couture gowns by BORA HONEY'S, New Delhi, for receptions, engagements and evening events. Hand-embellished, with veils and over-skirts. Price on request.",
    intro:
      'Hand-embellished couture gowns for receptions, engagements and evening events. Several come with a detachable over-skirt or a floor-sweeping veil.',
    sections: [
      {
        heading: 'Gown or lehenga for your reception?',
        body: 'A gown is a single sculpted silhouette, with no waistband or dupatta to manage. It is a natural second look after a traditional ceremony, and an over-skirt or veil gives it the same sense of occasion as a lehenga.',
      },
      {
        heading: 'One gown, two looks',
        body: 'Styles with a detachable over-skirt can be worn full for your entrance, then slimmed down for dinner and dancing.',
      },
    ],
    faqs: [
      {
        question: 'Can I wear a gown to an Indian wedding reception?',
        answer: 'Yes. Embellished gowns are widely worn by brides at receptions and engagements, and by guests at cocktail and evening functions.',
      },
      ORDER_TIME,
      MADE_TO_MEASURE,
    ],
  },
  'co-ords-set': {
    title: 'Designer Co-ord Sets: Blazers & Skirts',
    description:
      "Couture co-ord sets by BORA HONEY'S, New Delhi: embellished blazers, sculpted skirts, feather stoles and veils for cocktails and sangeet. Price on request.",
    intro:
      'Couture co-ords that pair embellished blazers and bralettes with sculpted skirts, feather stoles and veils. Made to order for cocktails, sangeets and evening events.',
    sections: [
      {
        heading: 'Couture with a tailored edge',
        body: 'An embellished blazer and skirt is a confident alternative to a lehenga for a cocktail party, sangeet or red-carpet evening. The structure is sharp, and hand-applied embellishment brings the occasion.',
      },
      {
        heading: 'Pieces you will wear again',
        body: 'Wear the full set for the event, then bring the blazer back with tailored trousers or the skirt with a simple top.',
      },
    ],
    faqs: [
      {
        question: 'What can I wear a couture co-ord set to?',
        answer: 'They are designed for cocktail evenings, sangeets, engagements, receptions and fashion events.',
      },
      ORDER_TIME,
      MADE_TO_MEASURE,
    ],
  },
}

export function categoryContent(slug: string): CategoryContent | undefined {
  return CATEGORY_CONTENT[slug]
}

export const BRIDAL_FAQS: Faq[] = [
  {
    question: "How much does a BORA HONEY'S lehenga cost?",
    answer:
      'Prices are shared on request, because the final cost depends on the silhouette, the amount of hand embroidery and any customisation. Send us the piece you like on WhatsApp, with your event date, and we will reply with a price.',
  },
  ORDER_TIME,
  MADE_TO_MEASURE,
  {
    question: 'Where is your studio in Delhi?',
    answer:
      'Our atelier is on the second floor of Ramnath House, 4, Sri Aurobindo Marg, Qila Rai Pithora, New Delhi 110030, in the Mehrauli area. Visits are by appointment, 11 AM to 8 PM.',
  },
  {
    question: 'I live outside Delhi or abroad. Can I still order?',
    answer:
      'Yes. Book a virtual appointment to discuss your design and measurements. For orders outside India, we confirm shipping, customs charges and timelines with you in writing before you order.',
  },
]
