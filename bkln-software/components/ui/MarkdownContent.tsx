import type { ReactNode } from 'react'
import ReactMarkdown from 'react-markdown'
import type { Locale } from '@/i18n/config'
import { localizePath } from '@/i18n/routes'

interface Props {
  content: string
  lang: Locale
}

// «Qué hacer el primer día» -> 'que-hacer-el-primer-dia', para enlazar un apartado desde el propio texto.
function headingId(title: ReactNode): string | undefined {
  if (typeof title !== 'string') return undefined
  return title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

// Componente de servidor: react-markdown no llega al navegador.
export function MarkdownContent({ content, lang }: Props) {
  return (
    <ReactMarkdown
      components={{
        h2: ({ children }) => (
          <h2 id={headingId(children)} className="scroll-mt-24">
            {children}
          </h2>
        ),
        // Los artículos enlazan con rutas internas en español ('/blog/...'): llevarlas a la versión del idioma.
        a: ({ href, children }) => {
          if (href?.startsWith('/')) return <a href={localizePath(lang, href)}>{children}</a>
          if (href?.startsWith('http')) {
            return (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {children}
              </a>
            )
          }
          return <a href={href}>{children}</a>
        },
      }}
    >
      {content}
    </ReactMarkdown>
  )
}
