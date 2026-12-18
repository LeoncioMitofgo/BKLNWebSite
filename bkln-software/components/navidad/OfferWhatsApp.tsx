'use client'

import { useSyncExternalStore } from 'react'
import { buttonClasses, type ButtonSize, type ButtonVariant } from '@/components/ui/button-styles'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { waLink } from '@/data/contact'
import { sources } from '@/data/navidad'

// La dirección no cambia mientras se ve la página: no hay nada a lo que suscribirse.
const noSubscribe = () => () => {}

interface OfferWhatsAppProps {
  message: string
  children: React.ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
}

/**
 * Botón de WhatsApp de la oferta. Si el enlace compartido lleva ?de=ig (fb, li, wa, maps, ads),
 * el mensaje termina con "Lo vi en Instagram.": así sabemos qué canal trae a cada cliente.
 */
export function OfferWhatsApp({ message, children, variant = 'whatsapp', size = 'md', className }: OfferWhatsAppProps) {
  // En el servidor no hay ?de=: el enlace sale sin canal y se completa al hidratar.
  const search = useSyncExternalStore(noSubscribe, () => window.location.search, () => '')
  const source = sources[new URLSearchParams(search).get('de') ?? '']
  const text = source ? `${message} Lo vi en ${source}.` : message

  return (
    <a href={waLink(text)} target="_blank" rel="noopener noreferrer" className={buttonClasses(variant, size, className)}>
      <WhatsAppIcon size={size === 'lg' ? 18 : 16} /> {children}
    </a>
  )
}
