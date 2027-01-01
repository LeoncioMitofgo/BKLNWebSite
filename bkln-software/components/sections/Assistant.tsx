'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowUp, Bot, X } from 'lucide-react'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { waLink } from '@/data/contact'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import { MAX_HISTORY, MAX_QUESTION, type ChatError, type ChatExchange, type ChatRequest } from '@/lib/chat'
import { cn, fmt } from '@/lib/utils'

interface Exchange extends Partial<ChatExchange> {
  question: string
  error?: ChatError
}

interface AssistantProps {
  lang: Locale
  t: Dictionary['chat']
  whatsappMessage: string
  privacy: { href: string; label: string }
}

const media = (query: string) => window.matchMedia(query).matches
// En pantallas grandes es una ventana en la esquina; en el móvil ocupa toda la pantalla.
const isWide = () => media('(min-width: 640px)')

const ring = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80'
const link = 'underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-text-primary'

/**
 * Asistente de la web: no tiene botón flotante ni se abre solo. Lo abre cualquier enlace a #asistente,
 * también los de los artículos.
 */
export function Assistant({ lang, t, whatsappMessage, privacy }: AssistantProps) {
  const [open, setOpen] = useState(false)
  const [exchanges, setExchanges] = useState<Exchange[]>([])
  const [draft, setDraft] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const log = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLTextAreaElement>(null)

  const last = exchanges.at(-1)
  const waiting = Boolean(last && !last.answer && !last.error)
  const whatsapp = waLink(last ? fmt(t.humanMessage, { question: last.question }) : whatsappMessage)

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target as Element).closest?.('a[href="#asistente"]')) return
      event.preventDefault()
      setOpen(true)
    }
    // Direcciones compartidas (…/#asistente) y enlaces pulsados antes de que cargara la página.
    const onHash = () => {
      if (window.location.hash === '#asistente') setOpen(true)
    }
    const timer = setTimeout(onHash)
    document.addEventListener('click', onClick)
    window.addEventListener('hashchange', onHash)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('click', onClick)
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  useEffect(() => {
    if (!open || !dialog.current || dialog.current.open) return
    if (isWide()) dialog.current.show()
    else dialog.current.showModal()
    // Con pantalla táctil no: saldría el teclado y taparía la mitad de la ventana.
    if (media('(pointer: fine)')) input.current?.focus()
  }, [open])

  // La última pregunta sube arriba, para leer la respuesta desde el principio.
  useEffect(() => {
    const item = log.current?.querySelector<HTMLElement>('[data-last]')
    if (item) log.current?.scrollTo({ top: item.offsetTop - 20 })
  }, [open, exchanges])

  async function ask(text: string) {
    const question = text.trim()
    if (!question || waiting) return
    // Una pregunta que falló se quita al volver a preguntar: los errores no se acumulan.
    const answered = exchanges.filter((e): e is ChatExchange => Boolean(e.answer))
    setDraft('')
    setExchanges([...answered, { question }])
    // Cierra el teclado del móvil para que se vea la respuesta.
    if (!media('(pointer: fine)')) log.current?.focus()

    const request: ChatRequest = { lang, page: window.location.pathname, question, history: answered.slice(-MAX_HISTORY) }
    let result: Partial<Exchange>
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
        signal: AbortSignal.timeout(45_000),
      })
      const { answer, error } = await res.json()
      result = answer ? { answer } : { error: error in t.errors ? error : 'unavailable' }
    } catch {
      result = { error: 'unavailable' }
    }
    setExchanges([...answered, { question, ...result }])
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t.link}
        className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-2.5 rounded-full border border-accent-green/50 bg-accent-green py-3 pr-4 pl-3.5 text-sm font-semibold text-bg-dark shadow-lg shadow-black/30 transition-colors hover:border-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
      >
        <Bot size={20} />
        <span>{t.link}</span>
      </button>
    )
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="asistente-titulo"
      onClose={() => setOpen(false)}
      onKeyDown={(event) => event.key === 'Escape' && dialog.current?.close()}
      className="fixed inset-0 z-[60] h-dvh max-h-none w-full max-w-none flex-col bg-bg-surface text-text-primary open:flex sm:inset-auto sm:right-4 sm:bottom-4 sm:h-[min(640px,calc(100dvh-2rem))] sm:w-[410px] sm:overflow-hidden sm:rounded-[22px] sm:border sm:border-white/15 sm:shadow-2xl sm:shadow-black/60"
    >
      <div className="flex items-start justify-between gap-4 border-b border-white/10 py-4 pr-3 pl-5">
        <div>
          <h2 id="asistente-titulo" className="font-display text-[19px] font-bold leading-tight">
            {t.title}
          </h2>
          <p className="mt-1 text-sm text-text-secondary">{t.notice}</p>
        </div>
        <button type="button" aria-label={t.close} onClick={() => dialog.current?.close()} className={cn('flex h-11 w-11 flex-none items-center justify-center rounded-full text-text-secondary transition-colors hover:text-text-primary', ring)}>
          <X size={22} />
        </button>
      </div>

      <div ref={log} role="log" aria-label={t.title} tabIndex={0} className="relative flex-1 space-y-7 overflow-y-auto overscroll-contain scroll-smooth p-5 leading-relaxed focus:outline-none">
        <p>{t.welcome}</p>
        {exchanges.length === 0 && (
          <ul className="space-y-2.5">
            {t.suggestions.map((question) => (
              <li key={question}>
                <button type="button" onClick={() => ask(question)} className={cn('w-full rounded-[14px] border border-white/20 px-4 py-3 text-left transition-colors hover:border-text-primary', ring)}>
                  {question}
                </button>
              </li>
            ))}
          </ul>
        )}
        {exchanges.map((exchange, i) => (
          <div key={i} data-last={i === exchanges.length - 1 || undefined} className="space-y-4">
            <p className="ml-auto w-fit max-w-[88%] rounded-[18px] rounded-br-[6px] bg-white/10 px-4 py-2.5 break-words whitespace-pre-wrap">{exchange.question}</p>
            {exchange.answer && <Answer text={exchange.answer} onFollow={() => !isWide() && dialog.current?.close()} />}
            {exchange.error && (
              <>
                <p>{t.errors[exchange.error]}</p>
                <p className="flex flex-wrap gap-x-6 gap-y-3 font-semibold">
                  {exchange.error !== 'limit' && (
                    <button type="button" onClick={() => ask(exchange.question)} className={cn(link, 'cursor-pointer rounded-sm', ring)}>
                      {t.retry}
                    </button>
                  )}
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={link}>
                    {t.human}
                  </a>
                </p>
              </>
            )}
            {!exchange.answer && !exchange.error && <p className="animate-pulse text-text-secondary">{t.thinking}</p>}
          </div>
        ))}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault()
          ask(draft)
        }}
        className="border-t border-white/10 px-4 pt-4"
      >
        <div className="flex items-end gap-2 rounded-[20px] border border-white/20 bg-bg-dark p-1.5 pl-4 transition-colors focus-within:border-white/60">
          <textarea
            ref={input}
            rows={1}
            value={draft}
            maxLength={MAX_QUESTION}
            aria-label={t.inputLabel}
            placeholder={t.inputLabel}
            enterKeyHint="send"
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return
              event.preventDefault()
              ask(draft)
            }}
            className="max-h-32 flex-1 resize-none bg-transparent py-2 text-base leading-6 [field-sizing:content] placeholder:text-text-secondary focus:outline-none"
          />
          <button type="submit" aria-label={t.send} disabled={waiting || !draft.trim()} className={cn('flex h-10 w-10 flex-none cursor-pointer items-center justify-center rounded-full bg-accent-green text-bg-dark transition-opacity disabled:cursor-default disabled:opacity-35', ring)}>
            <ArrowUp size={20} strokeWidth={2.4} />
          </button>
        </div>
      </form>
      <div className="flex flex-wrap justify-between gap-x-5 gap-y-2 px-5 pt-3 pb-4 text-[13px] text-text-secondary">
        <p>
          {t.privacyNotice}{' '}
          <Link href={privacy.href} onClick={() => !isWide() && dialog.current?.close()} className={link}>
            {privacy.label}
          </Link>
        </p>
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={cn(link, 'inline-flex items-center gap-1.5 text-text-primary')}>
          <WhatsAppIcon size={14} /> {t.human}
        </a>
      </div>
    </dialog>
  )
}

/**
 * Lo justo de Markdown: párrafos, listas, negrita y enlaces. Una librería entera pesa demasiado para una
 * conexión lenta. Los enlaces llegan ya revisados por el servidor (checkLinks, en lib/assistant.ts).
 */
function Answer({ text, onFollow }: { text: string; onFollow: () => void }) {
  const blocks: { tag: 'p' | 'ul' | 'ol'; items: { text: string; number?: number }[] }[] = []
  for (const line of text.split('\n').map((l) => l.trim())) {
    if (!line) continue
    const item = /^(?:[-*•]|(\d+)[.)])\s+(.+)$/.exec(line)
    const tag = !item ? 'p' : item[1] ? 'ol' : 'ul'
    const entry = item ? { text: item[2], number: item[1] ? Number(item[1]) : undefined } : { text: line.replace(/^#+\s*/, '') }
    const previous = blocks.at(-1)
    if (item && previous?.tag === tag) previous.items.push(entry)
    else blocks.push({ tag, items: [entry] })
  }

  return (
    <div className="space-y-3 break-words">
      {blocks.map(({ tag: Tag, items }, i) =>
        Tag === 'p' ? (
          <p key={i}>{inline(items[0].text, onFollow)}</p>
        ) : (
          <Tag key={i} className={cn('space-y-1.5 pl-5 marker:text-text-secondary', Tag === 'ul' ? 'list-disc' : 'list-decimal')}>
            {items.map((item, j) => (
              <li key={j} value={item.number}>
                {inline(item.text, onFollow)}
              </li>
            ))}
          </Tag>
        ),
      )}
    </div>
  )
}

function inline(text: string, onFollow: () => void): ReactNode[] {
  return text.split(/(\*\*.+?\*\*|\[[^\]]+\]\([^)\s]+\))/).map((part, i) => {
    const bold = /^\*\*(.+)\*\*$/.exec(part)
    if (bold) return <strong key={i} className="font-semibold">{inline(bold[1], onFollow)}</strong>
    const anchor = /^\[([^\]]+)\]\((\/[^)\s]*|https:\/\/[^)\s]+)\)$/.exec(part)
    if (!anchor) return part
    const [, label, href] = anchor
    return href.startsWith('/') ? (
      <Link key={i} href={href} onClick={onFollow} className={link}>
        {label}
      </Link>
    ) : (
      <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={link}>
        {label}
      </a>
    )
  })
}
