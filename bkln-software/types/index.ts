export interface Service {
  id: string
  slug: string
  title: string
  description: string
  longDescription: string
  icon: string
  /** "Es para ti si…": problemas del cliente, en su lenguaje */
  forWho: string[]
  examples: { title: string; description: string }[]
  deliverables: string[]
  pricingFactors: string[]
  timeline: string
  faqs: { question: string; answer: string }[]
  /** Slugs elegidos a mano (no por categoría) */
  relatedProjects: string[]
  relatedProducts: string[]
  /** Curso o libro relacionado (slug), p. ej. el libro de Odoo en el servicio ERP */
  relatedCourse?: string
  technologies: string[]
  featured: boolean
}

export interface Product {
  id: string
  slug: string
  title: string
  description: string
  longDescription: string
  category: 'android' | 'desktop' | 'web' | 'ia'
  pricingNote?: string
  requiresMeeting?: boolean
  image: string
  screenshots: string[]
  requirements: string[]
  includes?: string[]
  deliveryType?: 'source-code' | 'license' | 'install'
  supportPlan?: { period: string; includes: string[] }
  /** Las capturas llevan datos de demostración: se marcan con una etiqueta */
  demoData?: boolean
}

export interface Course {
  id: string
  slug: string
  title: string
  description: string
  longDescription: string
  category: 'python' | 'web' | 'databases' | 'ia-ml' | 'android' | 'marketplaces' | 'cloud' | 'erp' | 'seguridad'
  thumbnail: string
  duration: string
  level: 'principiante' | 'intermedio' | 'avanzado'
  rating: number
  students: number
  instructor: Instructor
  modules: CourseModule[]
  includes: string[]
  status?: 'available' | 'coming-soon'
  /** Borrador: solo visible en desarrollo, como en BlogPost */
  draft?: boolean
  bookUrl?: string
}

export interface Instructor {
  name: string
  bio: string
  avatar: string
}

export interface CourseModule {
  id: string
  title: string
  duration: string
  lessons: Lesson[]
}

export interface Lesson {
  id: string
  title: string
  duration: string
  isFree: boolean
}

export interface Project {
  id: string
  slug: string
  title: string
  description: string
  longDescription: string
  category: 'android' | 'web' | 'desktop' | 'python' | 'ia' | 'erp'
  /** Sector del cliente, en lenguaje de comprador (se muestra en la tarjeta) */
  sector: string
  /** Solo si no está terminado, p. ej. 'En desarrollo' */
  status?: string
  /** Una frase de resultado para tarjetas y portada (si falta, se usa la descripción) */
  tagline?: string
  technologies: string[]
  image: string
  gallery: string[]
  year: number
  liveUrl?: string
  demoUrl?: string
  clientTestimonial?: Testimonial
  challenges: string[]
  solutions: string[]
  /** Ilustración en HTML en lugar de imagen (v3): 'pos' = datáfono de WallBlue, 'legal' = módulos del despacho */
  visual?: 'pos' | 'legal'
  /** Curso o libro relacionado (slug) */
  relatedCourse?: string
  /** Las capturas llevan datos de demostración: se marcan con una etiqueta */
  demoData?: boolean
}

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  /** guias: para quien compra software · taller: artículos técnicos */
  category: 'guias' | 'taller'
  coverImage: string
  author: Author
  publishedAt: string
  /** AAAA-MM-DD de la última revisión de fondo (datos, código). Se muestra junto a la fecha y va al JSON-LD y al sitemap. */
  updatedAt?: string
  readTime: number
  tags: string[]
  relatedService?: string
  relatedProduct?: string
  /** Borrador: solo visible en desarrollo (npm run dev) hasta que se apruebe. */
  draft?: boolean
}

export interface Author {
  name: string
  avatar: string
  bio: string
}

export interface Testimonial {
  id: string
  name: string
  company: string
  role: string
  avatar: string
  content: string
  rating: number
}

export interface ContactFormData {
  name: string
  email: string
  whatsapp?: string
  company?: string
  projectType: string
  product?: string
  budget: string
  description: string
}

export interface NavLink {
  label: string
  href: string
}
