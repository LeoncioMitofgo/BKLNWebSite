import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { formatFcfa, packs } from '@/data/navidad'

// Vista previa al compartir /navidad en WhatsApp, LinkedIn o Facebook: /navidad.png.
// Fuera de [lang] y con extensión para que proxy.ts no la redirija (los lectores de enlaces no siempre siguen redirecciones).
// Sale de data/navidad.ts: si cambia un precio, la imagen cambia con él. Se genera al compilar.
export const dynamic = 'force-static'

const size = { width: 1200, height: 630 }

const ink = '#06100b'
const green = '#00d97e'
const text = '#eef3ef'
const muted = '#9db0a5'
const gold = '#f2c14e'

export async function GET() {
  const [display, body, logo] = await Promise.all([
    readFile(join(process.cwd(), 'assets/fonts/BricolageGrotesque-ExtraBold.ttf')),
    readFile(join(process.cwd(), 'assets/fonts/Figtree-SemiBold.ttf')),
    readFile(join(process.cwd(), 'public/brand-logo.png'), 'base64'),
  ])
  const star = packs.find((p) => p.featured) ?? packs[0]
  // Guirnalda: luces pequeñas en verde y dorado a lo largo del borde superior.
  const lights = Array.from({ length: 24 }, (_, i) => ({ x: 25 + i * 50, y: 18 + (i % 2) * 10, color: i % 3 === 0 ? gold : green }))

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px 52px',
          background: `radial-gradient(circle at 85% 30%, rgba(0,217,126,0.18), transparent 55%), ${ink}`,
          color: text,
          fontFamily: 'Figtree',
          position: 'relative',
        }}
      >
        <svg width="1200" height="50" style={{ position: 'absolute', top: 0, left: 0 }}>
          <path d="M0 14 Q 300 40 600 18 T 1200 16" stroke="rgba(238,243,239,0.18)" strokeWidth="2" fill="none" />
          {lights.map((l) => (
            <circle key={l.x} cx={l.x} cy={l.y} r="4" fill={l.color} />
          ))}
        </svg>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* ImageResponse solo entiende <img>, no next/image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/png;base64,${logo}`} height={62} width={186} alt="" />
          <div style={{ display: 'flex', border: `2px solid ${green}`, borderRadius: 999, padding: '8px 20px', fontSize: 24, color: green }}>
            Oferta de Navidad · hasta el 10 de enero
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', fontFamily: 'Bricolage', fontSize: 72, lineHeight: 1, letterSpacing: -2.5, maxWidth: 900 }}>
            <span>Empieza 2027 con tu negocio&nbsp;</span>
            <span style={{ color: green }}>en Internet</span>
          </div>
          <div style={{ display: 'flex', marginTop: 22, fontFamily: 'Bricolage', fontSize: 48, letterSpacing: -1.5 }}>
            Hasta un&nbsp;<span style={{ color: green }}>65% de descuento</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 26, color: muted }}>
            <span>Web + dominio + correo + Google Maps</span>
            <span style={{ marginTop: 6, color: text }}>bklnsoftware.tech/navidad</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
            <span style={{ fontSize: 28, color: muted, textDecoration: 'line-through' }}>{formatFcfa(star.normalPrice)} FCFA</span>
            <span style={{ fontFamily: 'Bricolage', fontSize: 64, lineHeight: 1, letterSpacing: -2 }}>{formatFcfa(star.offerPrice)} FCFA</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Bricolage', data: display, weight: 800, style: 'normal' },
        { name: 'Figtree', data: body, weight: 600, style: 'normal' },
      ],
    },
  )
}
