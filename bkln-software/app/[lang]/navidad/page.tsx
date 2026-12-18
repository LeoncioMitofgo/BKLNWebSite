import Link from 'next/link'
import { ArrowRight, CheckCircle } from 'lucide-react'
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { OfferWhatsApp } from '@/components/navidad/OfferWhatsApp'
import { buttonClasses } from '@/components/ui/button-styles'
import {
  allPacksInclude,
  conditions,
  discountPercent,
  extras,
  formatFcfa,
  offerEndLabel,
  offerIsOpen,
  packs,
  steps,
  waMessages,
} from '@/data/navidad'
import { localizePath } from '@/i18n/routes'
import { localeFromParams, type LangParams } from '@/i18n/server'
import { siteName } from '@/lib/metadata'
import { cn } from '@/lib/utils'

// Se vuelve a generar cada hora: el 11 de enero la página pasa sola a "la oferta terminó".
export const revalidate = 3600

const title = 'Oferta de Navidad: tu web con hasta un 65% de descuento'
const description =
  'Web profesional, dominio propio, correo y tu ficha en Google Maps desde 49.000 FCFA. Para negocios y profesionales de Guinea Ecuatorial. Hasta el 10 de enero de 2027.'

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  await localeFromParams(params)
  // Solo en español y sin indexar: es una página de campaña que caduca. La imagen sale de app/navidad.png/route.tsx.
  return {
    title,
    description,
    alternates: { canonical: '/navidad' },
    robots: { index: false, follow: true },
    openGraph: { type: 'website', locale: 'es_ES', siteName, url: '/navidad', title: `${title} | ${siteName}`, description, images: [image] },
    twitter: { card: 'summary_large_image', title: `${title} | ${siteName}`, description, images: [image.url] },
  }
}

const image = { url: '/navidad.png', width: 1200, height: 630, alt: 'Oferta de Navidad de BKLN: tu negocio en Internet con hasta un 65% de descuento' }

const blockTitle = 'font-display text-[clamp(34px,4.4vw,56px)] font-extrabold leading-[1] tracking-[-0.03em]'

export default async function NavidadPage({ params }: LangParams) {
  const lang = await localeFromParams(params)
  // La oferta es para Guinea Ecuatorial y solo está en español: en inglés y francés, al servicio de webs.
  if (lang !== 'es') redirect(localizePath(lang, '/servicios/desarrollo-web'))

  if (!offerIsOpen()) return <OfferClosed />

  return (
    <div className="min-h-screen">
      <header className="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8 sm:pt-40">
        <p className="mb-7 flex items-center gap-3 text-[15px] text-text-secondary">
          <span aria-hidden="true" className="h-px w-7 bg-accent-green" />
          Oferta de Navidad · hasta el {offerEndLabel}
        </p>
        <h1 className="max-w-[13ch] font-display text-[clamp(46px,7vw,104px)] font-extrabold leading-[0.95] tracking-[-0.04em]">
          Empieza 2027 con tu negocio <span className="whitespace-nowrap text-accent-green">en Internet</span>
        </h1>
        <p className="mt-8 font-display text-[clamp(30px,3.6vw,48px)] font-bold leading-[1.1] tracking-[-0.02em]">
          Hasta un <span className="text-accent-green">65% de descuento</span>
        </p>
        <p className="mt-6 max-w-[56ch] text-lg text-text-secondary sm:text-xl">
          Web profesional, dominio propio, correo con tu nombre y tu ficha en Google Maps, listos en 10 días laborables.
          Reserva antes del {offerEndLabel} y te quedas con el precio de Navidad.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <OfferWhatsApp message={waMessages.general} size="lg">
            Pedir mi pack por WhatsApp
          </OfferWhatsApp>
          <a href="#packs" className={buttonClasses('outline', 'lg')}>
            Ver los packs
          </a>
        </div>
      </header>

      {/* Packs */}
      <section id="packs" className="scroll-mt-20 border-y border-white/10 bg-bg-surface py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className={`${blockTitle} mb-4`}>Elige tu pack</h2>
          <p className="mb-14 max-w-[56ch] text-lg text-text-secondary">Precios finales en francos CFA, con el IVA incluido. El precio normal es el que se aplica desde el 11 de enero.</p>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {packs.map((pack) => (
              <article
                key={pack.slug}
                className={cn(
                  'relative flex flex-col rounded-[18px] border p-7 sm:p-8',
                  pack.featured ? 'border-accent-green bg-bg-raised' : 'border-white/10 bg-bg-dark',
                )}
              >
                {pack.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-accent-green px-3 py-1 text-xs font-bold text-bg-dark">Recomendado</span>
                )}
                <h3 className="font-display text-[26px] font-bold leading-[1.1] tracking-[-0.02em]">{pack.name}</h3>
                <p className="mt-3 text-text-secondary">{pack.audience}</p>

                <div className="mt-8">
                  <p className="text-text-secondary">
                    <span className="sr-only">Precio normal: </span>
                    <s>{formatFcfa(pack.normalPrice)} FCFA</s>
                    <span className="ml-2 rounded-full border border-accent-green/40 px-2 py-0.5 text-sm font-semibold text-accent-green">
                      −{discountPercent(pack.normalPrice, pack.offerPrice)}%
                    </span>
                  </p>
                  <p className="mt-1 font-display text-[44px] font-extrabold leading-none tracking-[-0.03em]">
                    <span className="sr-only">Precio de Navidad: </span>
                    {formatFcfa(pack.offerPrice)} <span className="text-xl font-bold text-text-secondary">FCFA</span>
                  </p>
                </div>

                <ul className="mt-8 mb-8 space-y-3">
                  {pack.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle size={18} className="mt-0.5 shrink-0 text-accent-green" />
                      {item}
                    </li>
                  ))}
                  <li className="flex items-start gap-3 text-text-secondary">
                    <CheckCircle size={18} className="mt-0.5 shrink-0 text-text-secondary" />
                    Y todo lo que llevan los tres packs
                  </li>
                </ul>

                <OfferWhatsApp
                  message={waMessages.pack(pack.name, pack.offerPrice)}
                  variant={pack.featured ? 'primary' : 'outline'}
                  className="mt-auto w-full"
                >
                  Lo quiero
                </OfferWhatsApp>
              </article>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <h3 className="font-display text-[26px] font-bold tracking-[-0.02em] lg:col-span-4">Los tres packs incluyen</h3>
            <ul className="space-y-3.5 lg:col-span-8">
              {allPacksInclude.map((item) => (
                <li key={item} className="flex items-start gap-3 text-text-secondary">
                  <CheckCircle size={18} className="mt-0.5 shrink-0 text-text-secondary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Extras */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <h2 className={`${blockTitle} mb-4`}>¿Ya tienes web? Esto también tiene descuento</h2>
        <p className="mb-12 max-w-[56ch] text-lg text-text-secondary">Por separado o junto a un pack.</p>
        <ul className="border-t border-white/10">
          {extras.map((extra) => (
            <li key={extra.name} className="grid grid-cols-1 gap-4 border-b border-white/10 py-7 md:grid-cols-12 md:items-center">
              <div className="md:col-span-6">
                <h3 className="font-display text-[22px] font-bold tracking-[-0.01em]">{extra.name}</h3>
                <p className="mt-1.5 text-text-secondary">{extra.description}</p>
                {extra.note && <p className="mt-1.5 text-sm text-text-secondary">{extra.note}</p>}
              </div>
              <p className="md:col-span-3">
                <span className="sr-only">Precio normal: </span>
                <s className="text-text-secondary">{formatFcfa(extra.normalPrice)}</s>
                <span className="sr-only">. Precio de Navidad: </span>
                <span className="ml-3 font-display text-[26px] font-bold">{formatFcfa(extra.offerPrice)} FCFA</span>
              </p>
              <div className="md:col-span-3 md:text-right">
                <OfferWhatsApp message={waMessages.extra(extra.name)} variant="outline" size="sm">
                  Me interesa
                </OfferWhatsApp>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Empresas */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="grid grid-cols-1 gap-10 rounded-[22px] border border-white/10 bg-bg-surface p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="mb-3 text-sm font-semibold text-accent-green">Para empresas</p>
            <h2 className="font-display text-[clamp(30px,3.4vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em]">Pon orden en tu negocio</h2>
            <p className="mt-5 max-w-[60ch] text-lg text-text-secondary">
              Caja, inventario, facturación y contabilidad de Guinea Ecuatorial en un solo sistema. Hasta el {offerEndLabel}, te
              enseñamos Odoo en vivo con nuestra empresa de demostración y revisamos gratis cómo trabaja hoy tu empresa.
            </p>
            <Link
              href={localizePath(lang, '/servicios/erp-odoo-sap')}
              className="mt-6 inline-flex items-center gap-2 border-b-[1.5px] border-white/25 pb-1 font-semibold transition-colors hover:border-text-primary"
            >
              Ver el servicio de ERP <ArrowRight size={16} />
            </Link>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <OfferWhatsApp message={waMessages.business} variant="outline" size="lg">
              Pedir la demo
            </OfferWhatsApp>
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="border-y border-white/10 bg-bg-surface py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className={`${blockTitle} mb-14`}>Cómo funciona</h2>
          <ol className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="border-t border-white/15 pt-6">
                <p className="mb-3 font-display text-[15px] font-bold text-accent-green">0{i + 1}</p>
                <h3 className="mb-2 font-display text-[22px] font-bold tracking-[-0.01em]">{step.title}</h3>
                <p className="text-text-secondary">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Condiciones y cierre */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 py-24 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="mb-6 font-display text-[26px] font-bold tracking-[-0.02em]">Condiciones</h2>
          <ul className="space-y-3.5">
            {conditions.map((item) => (
              <li key={item} className="flex items-start gap-3 text-text-secondary">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-text-secondary" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5">
          <p className="font-display text-[clamp(30px,3.4vw,44px)] font-extrabold leading-[1.05] tracking-[-0.03em]">
            La oferta termina el <span className="text-accent-green">{offerEndLabel}</span>
          </p>
          <p className="mt-5 text-lg text-text-secondary">Escríbenos y te respondemos en menos de 24 horas hábiles.</p>
          <div className="mt-8">
            <OfferWhatsApp message={waMessages.general} size="lg">
              Escribir por WhatsApp
            </OfferWhatsApp>
          </div>
        </div>
      </section>
    </div>
  )
}

function OfferClosed() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto max-w-7xl px-5 pt-32 pb-28 sm:px-8 sm:pt-40">
        <p className="mb-7 flex items-center gap-3 text-[15px] text-text-secondary">
          <span aria-hidden="true" className="h-px w-7 bg-text-secondary" />
          Oferta de Navidad
        </p>
        <h1 className="max-w-[14ch] font-display text-[clamp(46px,7vw,104px)] font-extrabold leading-[0.95] tracking-[-0.04em]">
          La oferta terminó el {offerEndLabel}
        </h1>
        <p className="mt-8 max-w-[56ch] text-lg text-text-secondary sm:text-xl">
          Gracias a quienes la aprovecharon. Si quieres una web, un catálogo o tu ficha en Google Maps, te hacemos un
          presupuesto sin compromiso.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <OfferWhatsApp message={waMessages.closed} size="lg">
            Pedir presupuesto
          </OfferWhatsApp>
          <Link href="/servicios/desarrollo-web" className={buttonClasses('outline', 'lg')}>
            Ver el servicio de webs
          </Link>
        </div>
      </header>
    </div>
  )
}
