/**
 * Oferta de Navidad 2026 (solo en español). Precios decididos por Mike el 18-12-2026.
 * La página /navidad, su imagen para redes y el aviso de la portada leen de aquí.
 * Los precios normales son los de verdad: los que se cobran desde el 11 de enero. Todos llevan el IVA incluido
 * (Mike, 18-12-2026). La forma de pago no se publica: se acuerda por WhatsApp.
 */

/** Último momento para contratar: 10 de enero de 2027, 23:59 en Malabo (UTC+1). */
export const offerEndsAt = new Date('2027-01-10T23:59:59+01:00')
export const offerEndLabel = '10 de enero de 2027'

export function offerIsOpen(now = new Date()): boolean {
  return now <= offerEndsAt
}

export function formatFcfa(amount: number): string {
  // Punto de miles, como se escribe en Guinea Ecuatorial: 84.000
  return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

export function discountPercent(normal: number, offer: number): number {
  return Math.round((1 - offer / normal) * 100)
}

export interface OfferPack {
  slug: string
  name: string
  audience: string
  includes: string[]
  normalPrice: number
  offerPrice: number
  featured?: boolean
}

export const packs: OfferPack[] = [
  {
    slug: 'portafolio',
    name: 'Tu portafolio profesional',
    audience: 'Para profesionales y autónomos que quieren enseñar quiénes son y lo que hacen.',
    includes: ['Web de una página: quién eres, servicios, trabajos y contacto', '1 correo con tu dominio'],
    normalPrice: 120000,
    offerPrice: 49000,
  },
  {
    slug: 'negocio',
    name: 'Tu negocio en Internet',
    audience: 'Para comercios y empresas que quieren que los clientes los encuentren y les escriban.',
    includes: ['Web de hasta 5 secciones', 'Hasta 3 correos con tu dominio', 'Tu ficha en Google Maps, creada y verificada'],
    normalPrice: 240000,
    offerPrice: 84000,
    featured: true,
  },
  {
    slug: 'catalogo',
    name: 'Tu catálogo online',
    audience: 'Para tiendas que quieren enseñar sus productos y recibir pedidos por WhatsApp.',
    includes: [
      'Web de 5 secciones y catálogo de hasta 50 productos',
      'Pedido por WhatsApp desde cada producto',
      'Hasta 5 correos con tu dominio',
      'Tu ficha en Google Maps, creada y verificada',
    ],
    normalPrice: 400000,
    offerPrice: 160000,
  },
]

/** Lo que llevan los tres packs. */
export const allPacksInclude = [
  'Dominio propio (.com), alojamiento, certificado de seguridad y correo durante el primer año',
  'Diseño pensado para el móvil, que carga rápido aunque la conexión sea mala',
  'Botón de WhatsApp en toda la web',
  'Datos para que Google y los asistentes de IA entiendan qué haces y dónde estás',
  'Dos rondas de cambios antes de publicar',
]

export interface OfferExtra {
  name: string
  description: string
  normalPrice: number
  offerPrice: number
  note?: string
}

export const extras: OfferExtra[] = [
  {
    name: 'Que te encuentren',
    description: 'Para quien ya tiene web: ficha en Google Maps, alta en Google Search Console y datos para buscadores y asistentes de IA.',
    normalPrice: 60000,
    offerPrice: 35000,
  },
  {
    name: 'WhatsApp Business profesional',
    description: 'Catálogo, horario, respuestas rápidas y un enlace directo para compartir.',
    normalPrice: 40000,
    offerPrice: 20000,
  },
  {
    name: 'Más clientes por WhatsApp',
    description: 'Preparamos tu campaña de anuncios en Instagram y Facebook, con un botón que abre una conversación contigo.',
    normalPrice: 75000,
    offerPrice: 40000,
    note: 'El presupuesto de los anuncios es aparte y lo eliges tú.',
  },
]

export const steps = [
  { title: 'Escríbenos', text: 'Por WhatsApp. Nos cuentas qué haces y te decimos qué pack te conviene.' },
  { title: 'Reserva antes del 10 de enero', text: 'Firmas y pagas el 50%. El precio de Navidad queda guardado.' },
  { title: 'Envíanos tus contenidos', text: 'Textos, logotipo y fotos. Si te falta algo, te ayudamos a prepararlo.' },
  { title: 'Tu web, en 10 días laborables', text: 'La revisamos contigo, la publicamos y pagas el 50% restante.' },
]

export const conditions = [
  'Todos los precios son finales, en francos CFA y con el IVA incluido.',
  'Precio de Navidad para quien firme y pague el 50% antes del 10 de enero de 2027. El 50% restante se paga a la entrega.',
  'Entrega en 10 días laborables desde que recibimos los textos, el logotipo y las fotos.',
  'El primer año de dominio, alojamiento y correo está incluido. Desde el segundo año, la renovación cuesta 35.000 FCFA al año e incluye también copias de seguridad.',
  'El dominio se registra a tu nombre: es tuyo.',
  'El catálogo no lleva panel de gestión: los cambios de productos y precios los hacemos nosotros.',
  'No incluye tienda con pago online, versiones en otros idiomas, diseño de logotipo ni sesión de fotos.',
  'El presupuesto de los anuncios lo paga el cliente y va aparte de nuestros honorarios.',
]

/** Canal de origen de la visita (?de=ig), para saber qué canal trae clientes. */
export const sources: Record<string, string> = {
  ig: 'Instagram',
  fb: 'Facebook',
  li: 'LinkedIn',
  wa: 'WhatsApp',
  maps: 'Google Maps',
  ads: 'un anuncio',
}

export const waMessages = {
  general: 'Hola, he visto la oferta de Navidad de BKLN y quiero más información.',
  pack: (name: string, price: number) =>
    `Hola, me interesa el pack «${name}» de la oferta de Navidad (${formatFcfa(price)} FCFA).`,
  extra: (name: string) => `Hola, me interesa «${name}» de la oferta de Navidad.`,
  business: 'Hola, he visto la oferta de Navidad y quiero ver la demo de Odoo para mi empresa.',
  closed: 'Hola, he visto que la oferta de Navidad terminó. ¿Me pueden hacer un presupuesto para una web?',
}
