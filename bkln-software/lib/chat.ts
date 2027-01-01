// Lo que comparten la ventana del asistente (navegador) y su ruta (servidor).
import type { Locale } from '@/i18n/config'

export interface ChatExchange {
  question: string
  answer: string
}

export interface ChatRequest {
  lang: Locale
  /** Dirección de la página en la que está el visitante: «¿y esto cuánto cuesta?» */
  page: string
  question: string
  history: ChatExchange[]
}

/** limit: cuota diaria gastada · fast: demasiadas preguntas seguidas · unavailable: no hay respuesta */
export type ChatError = 'limit' | 'fast' | 'unavailable'

export const MAX_QUESTION = 600
/** Preguntas anteriores, con su respuesta, que se envían para que el asistente siga el hilo. */
export const MAX_HISTORY = 4
