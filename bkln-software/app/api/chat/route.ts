import { NextRequest, NextResponse } from 'next/server'
import { defaultLocale, hasLocale } from '@/i18n/config'
import { askAssistant, assistantEnabled } from '@/lib/assistant'
import { MAX_HISTORY, MAX_QUESTION, type ChatError } from '@/lib/chat'

// Tres intentos de 11 segundos como mucho (ver lib/assistant.ts).
export const maxDuration = 35

// Freno para quien abuse: cuenta las preguntas de cada conexión en la memoria del servidor, sin base de
// datos. Es generoso porque en Guinea Ecuatorial muchas personas comparten la misma IP.
const MINUTE = 60_000
const DAY = 24 * 60 * MINUTE
const PER_MINUTE = 10
const PER_DAY = 40
const asked = new Map<string, number[]>()

function tooMany(ip: string): boolean {
  const now = Date.now()
  for (const [key, times] of asked) if (now - times[times.length - 1] > DAY) asked.delete(key)

  const times = (asked.get(ip) ?? []).filter((time) => now - time < DAY)
  if (times.length >= PER_DAY || times.filter((time) => now - time < MINUTE).length >= PER_MINUTE) return true
  asked.set(ip, [...times, now])
  return false
}

const text = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '')
const fail = (error: ChatError | 'invalid', status: number) => NextResponse.json({ error }, { status })

export async function POST(req: NextRequest) {
  // Solo desde esta web: que nadie use el asistente (y su cuota) desde otra página.
  if (req.headers.get('origin')?.replace(/^https?:\/\//, '') !== req.headers.get('host')) return fail('invalid', 403)
  if (!assistantEnabled) return fail('unavailable', 503)

  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return fail('invalid', 400)
  }
  const question = text(body?.question, MAX_QUESTION)
  if (!question) return fail('invalid', 400)

  if (tooMany(req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local')) return fail('fast', 429)

  const lang = text(body.lang, 5)
  const history = (Array.isArray(body.history) ? body.history : [])
    .slice(-MAX_HISTORY)
    .map((h) => ({ question: text(h?.question, MAX_QUESTION), answer: text(h?.answer, 3000) }))
    .filter((h) => h.question && h.answer)

  const result = await askAssistant({ lang: hasLocale(lang) ? lang : defaultLocale, page: text(body.page, 200), question, history })
  if ('answer' in result) return NextResponse.json(result)
  return fail(result.error, result.error === 'limit' ? 429 : 503)
}
