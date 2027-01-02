'use client'

import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { waLink } from '@/data/contact'
import { cn } from '@/lib/utils'

interface FloatingButtonProps {
  whatsapp: { message: string; label: string }
  /** Texto de la mitad del asistente. Sin él (el asistente está apagado), solo queda WhatsApp. */
  assistant?: string
}

const half =
  'inline-flex h-[46px] items-center transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80'

/**
 * El único botón flotante, con dos mitades: el asistente, para una duda del momento, y WhatsApp, para hablar con
 * una persona. El asistente lleva texto porque nadie sabe que existe; a WhatsApp le basta el icono.
 * Discreto, oscuro y abajo a la derecha, para que el verde quede para la acción principal de la página.
 */
export function FloatingButton({ whatsapp, assistant }: FloatingButtonProps) {
  // En el móvil, al llegar a una página, el texto taparía su botón principal: se despliega al empezar a bajar.
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="fixed right-4 bottom-4 z-50 inline-flex items-center rounded-full border border-white/20 bg-bg-surface/90 text-sm font-semibold whitespace-nowrap text-text-primary shadow-lg shadow-black/30 backdrop-blur-md">
      {assistant && (
        <>
          <a href="#asistente" className={cn(half, 'rounded-l-full pr-3.5 pl-4')}>
            <MessageCircle size={18} aria-hidden="true" />
            <span
              className={cn(
                'max-w-44 overflow-hidden pl-2.5 transition-[max-width,padding,opacity] duration-300 motion-reduce:transition-none',
                !scrolled && 'max-sm:max-w-0 max-sm:pl-0 max-sm:opacity-0',
              )}
            >
              {assistant}
            </span>
          </a>
          <span aria-hidden="true" className="h-6 w-px bg-white/20" />
        </>
      )}
      <a
        href={waLink(whatsapp.message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={whatsapp.label}
        className={cn(half, assistant ? 'w-[52px] justify-center rounded-r-full pr-1' : 'gap-2.5 rounded-full pr-4 pl-3.5')}
      >
        <WhatsAppIcon size={assistant ? 20 : 18} />
        {!assistant && <span>WhatsApp</span>}
      </a>
    </div>
  )
}
