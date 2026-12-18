import type { Locale } from '@/i18n/config'

export interface Announcement {
  /** Un idioma sin texto no muestra el aviso (p. ej. una oferta solo para Guinea Ecuatorial, en español). */
  label: Partial<Record<Locale, string>>
  title: Partial<Record<Locale, string>>
  /** Ruta interna en español ('/cursos/python-desde-cero'); se traduce sola en /en y /fr. */
  href: string
  /**
   * Fecha ISO. 'AAAA-MM-DD' caduca a medianoche UTC (la 1:00 en Malabo); para afinar,
   * fecha y hora con huso: '2027-01-10T23:59:59+01:00'. La portada se regenera cada hora.
   */
  expiresAt?: string
}

/**
 * Un solo aviso a la vez — no un carrusel. Cambia estos valores cuando haya
 * algo nuevo que destacar (curso, producto, proyecto, evento...).
 * Pon `announcement` en `null` para ocultarlo sin borrar el archivo.
 */
export const announcement: Announcement | null = {
  label: { es: 'Navidad' },
  title: { es: 'Tu web con hasta un 65% de descuento, hasta el 10 de enero' },
  href: '/navidad',
  expiresAt: '2027-01-10T23:59:59+01:00',
}
