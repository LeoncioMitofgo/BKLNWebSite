import type { NextConfig } from 'next'
import path from 'path'

const isDev = process.env.NODE_ENV === 'development'

// Qué puede cargar cada página (Content-Security-Policy). Si algo nuevo no carga y la consola
// habla de CSP, su servidor falta aquí: el chat, por ejemplo, necesitará connect-src con
// https://ai.bklnsoftware.tech cuando vuelva.
// 'unsafe-inline': Next escribe scripts en línea en las páginas estáticas; evitarlo obligaría a
// generarlas en cada visita.
const cspComun = ["default-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'"]
const cspWeb = [
  ...cspComun,
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
].join('; ')
// Los libros en línea traen React y Babel de unpkg, Python (Pyodide) de jsDelivr y las letras de Google.
const cspLibros = [
  ...cspComun,
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://unpkg.com https://cdn.jsdelivr.net",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self' https://cdn.jsdelivr.net",
].join('; ')

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    root: path.resolve(__dirname),
  },
  // Cabeceras de seguridad. Si una dirección cumple varias reglas, manda la última.
  async headers() {
    const csp = (value: string) => [{ key: 'Content-Security-Policy', value }]
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
        ],
      },
      // Todo menos /_next: el optimizador de imágenes ya pone una política propia, más estricta.
      { source: '/((?!_next/).*)', headers: csp(cspWeb) },
      { source: '/:libro(libro[^/]*)/:path*', headers: csp(cspLibros) },
      // Los PDF se abren en el visor del navegador: una política completa podría bloquearlo.
      { source: '/:path*/:pdf([^/]+\\.pdf)', headers: csp("frame-ancestors 'none'") },
    ]
  },
  // Servicios reorganizados por necesidad del cliente (oct 2026): las URLs antiguas siguen funcionando.
  // Zentry se sustituyó por Pasa (nov 2026): producto y caso, en los tres idiomas.
  async redirects() {
    const servicios = [
      ['apps-android', 'apps-moviles'],
      ['desktop-electron', 'sistemas-de-gestion'],
      ['databases-apis', 'sistemas-de-gestion'],
      ['python-automatizacion', 'ia-y-automatizacion'],
      ['ia-machine-learning', 'ia-y-automatizacion'],
      ['consultoria-tech', 'consultoria-y-formacion'],
    ].map(([from, to]) => ({ source: `/servicios/${from}`, destination: `/servicios/${to}`, permanent: true }))
    const zentry = ['/productos', '/en/products', '/fr/produits', '/portfolio', '/en/projects', '/fr/projets'].map(
      (seccion) => ({ source: `${seccion}/zentry`, destination: `${seccion}/pasa`, permanent: true }),
    )
    return [...servicios, ...zentry]
  },
}

export default nextConfig
