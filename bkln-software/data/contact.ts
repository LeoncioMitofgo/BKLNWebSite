export const contactEmail = 'hello@bklnsoftware.tech'

export const company = {
  legalName: 'Brooklyn Software and Systems SL',
  brandName: 'BKLN Software & Systems',
  foundingYear: 2024,
  address: { area: 'Banapa', city: 'Malabo', region: 'Bioko Norte', countryCode: 'GQ' },
  /** Ficha del Perfil de Empresa de Google (CID estable; antes era un enlace de "cómo llegar"). */
  mapsUrl: 'https://www.google.com/maps?cid=3354028330135923332',
  /** Coordenadas de la ficha de Maps (Banapa). */
  geo: { latitude: 3.7291196, longitude: 8.7668963 },
  founder: {
    name: 'Leoncio Felipe Mitogo Edjang Obono',
    linkedin: 'https://www.linkedin.com/in/leoncio-felipe-mitogo-edjang-obono-362627420',
    github: 'https://github.com/LeoncioMitofgo',
  },
  /** Hora de Malabo (WAT, UTC+1). */
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '16:30' },
    { days: ['Saturday'], opens: '11:00', closes: '14:00' },
  ],
}

/** Teléfono para llamadas: el mismo que la ficha de Google Maps. El de WhatsApp es otro. */
export const phoneNumber = '+240555220846'
export const phoneDisplay = '+240 555 220 846'
export const phoneHref = `tel:${phoneNumber}`

export const whatsappDisplay = '+240 222 798 086'

/** Número de WhatsApp en formato internacional, solo dígitos (para wa.me). */
export const whatsappNumber = '240222798086'

/** Enlace para que el visitante comparta un texto con sus propios contactos. */
export function waShareLink(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`
}

export function waLink(message?: string): string {
  const base = `https://wa.me/${whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
