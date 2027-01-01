import type { ContentTranslation } from '../../content'
import { services } from './services'
import { products } from './products'
import { projects } from './projects'
import { courses } from './courses'
import { post as posStock } from './posts/pos-stock'
import { post as aiAssistant } from './posts/ai-assistant'
import { post as cost } from './posts/cost'
import { post as school } from './posts/school'
import { post as webOrSocial } from './posts/web-or-social'
import { post as pythonAutomation } from './posts/python-automation'
import { post as supabase } from './posts/supabase'
import { post as marketplace } from './posts/marketplace'
import { post as erp } from './posts/erp'
import { post as landedCosts } from './posts/landed-costs'
import { post as hackedWebsite } from './posts/hacked-website'

// Indexado por slug interno (el español): las direcciones traducidas están en i18n/routes.ts.
export const contentFr: ContentTranslation = {
  services,
  products,
  projects,
  courses,
  posts: {
    'web-hackeada-como-saberlo-y-que-hacer': hackedWebsite,
    'odoo-sap-o-excel-erp-guinea-ecuatorial': erp,
    'coste-real-importacion-flete-aduana': landedCosts,
    'sistema-caja-stock-farmacias-supermercados-restaurantes': posStock,
    'asistente-ia-whatsapp-web-negocio': aiAssistant,
    'cuanto-cuesta-web-app-guinea-ecuatorial': cost,
    'digitalizar-gestion-colegio-guinea-ecuatorial': school,
    'web-o-redes-sociales-negocio': webOrSocial,
    'python-automatizacion-casos-reales': pythonAutomation,
    'supabase-en-produccion-lo-que-nadie-cuenta': supabase,
    'como-construimos-marketplace-guinea-ecuatorial': marketplace,
  },
}
