# Plan de la web v3 — bklnsoftware.tech

> Desde el 20-11-2026. Sustituye el rediseño de la rama `rediseno`: se queda su base técnica (tipografías, colores, papel, componentes), pero cambian el aspecto y el contenido.
> Referencia visual: `maqueta-portada/v3.html` (fuera de git, en `.git/info/exclude`).
> Rama de trabajo: `web-v3`, creada desde `rediseno`, que queda intacta. **Nada se sube a GitHub ni a producción sin el visto bueno de Mike** (el repo es público).

## Decisiones de Mike (20-11-2026)
- **Titular:** "Software a medida, hecho en Malabo." Sin franco CFA. "Malabo" no se repite en el rótulo ni en el texto de entrada.
- **Trabajos de la portada, de cuatro sectores:**
  - Crazy December (eventos).
  - WallBlue, el TPV de los carritos del aeropuerto. Se puede citar por contrato, pero no se enseña el producto en uso: va una recreación del Z92 con datos de demostración.
  - Gestión de un despacho de abogados, sin nombre y sin capturas: va una tarjeta con sus módulos. En uso desde julio de 2026.
  - GestEscolar, con datos de demostración y sin el nombre del colegio.
- **"Hemos trabajado con":** empresas, comercio, banca, instituciones públicas, educación, despachos de abogados, deporte y eventos. Son sectores, sin nombrar clientes, salvo los que Mike autoriza.
- **Lenguaje para cualquier organización**, no solo para negocios ("tu organización"). Odoo es un servicio y una demo, no el caso principal.
- **Verde solo como acento:** el botón principal y la palabra "Malabo.".
- **Un único botón flotante (WhatsApp).** El chat del asistente está retirado hasta que `ai.bklnsoftware.tech` vuelva a funcionar (ahora falla la conexión segura desde fuera). Cuando vuelva, irá como un enlace que no se abre solo.
- **Fuera "35+ proyectos" y "3 países"**, porque no se pueden respaldar. Tampoco Madrid.
- **SAP se queda** (decisión de Mike, 20-11-2026): el servicio sigue siendo "ERP: Odoo y SAP", con su oferta de desarrollo e integración, también en la portada y en el pie. (La maqueta v3 proponía "ERP con Odoo"; Mike prefirió mantenerlo).
- **Cargo público: "Fundador".** "Fundador y CTO" cuando importa lo técnico. **Nunca "CEO".**
- **El origen de BKLN se cuenta por su porqué** (apostar por la transformación digital con proyectos y formación), no por dónde ni cuándo nació.
- **La foto de Mike solo va en "Nosotros", pequeña.** Nunca en la portada.
- **Imágenes:** pantallas y aparatos recreados en HTML con datos de demostración, o fotos reales. Nada generado con IA en los trabajos.
- **La página de Trabajos mantiene** el Marketplace ("En desarrollo"), la plataforma de delivery y la suite de herramientas web.

## Fases
### Fase 1 — Base y portada (hecha el 20-11-2026, pendiente de revisión de Mike)
- [x] Portada v3 en ES, EN y FR: titular, cuatro casos, sectores, "También", servicios, carta firmada y guías para cualquier organización.
- [x] `components/home/PosIllustration.tsx` (el Z92 y el móvil del dueño) y `components/home/LegalCaseCard.tsx`.
- [x] Cabecera con cuatro entradas (Trabajos, Servicios, Nosotros, Guías) y "Hablemos" en contorno. Productos y Cursos en el pie y en el menú del móvil.
- [x] Pie de página con columnas, sin la marca gigante. Fuera X, que está sin verificar.
- [x] Un solo botón flotante de WhatsApp, oscuro y abajo a la derecha. Chat retirado.
- [x] JSON-LD: `jobTitle` "Founder" y sin Twitter.
- [x] Muro de capturas sin el Marketplace. `public/gestescolar-panel.jpg`, recortada sin el nombre del colegio.
- [x] `tsc`, `eslint` y `next build` sin errores. Revisado con capturas en escritorio (1440 px) y en móvil (390 px).

### Fase 2 — Casos y productos (hecha el 20-11-2026, pendiente de revisión de Mike)
- [x] Caso WallBlue con el mismo slug (`sistema-pos-android-comercios`; en inglés `android-pos-system`, en francés `systeme-caisse-android`): "TPV de los carritos del aeropuerto" en ES, EN y FR, con la recreación del Z92 de portada, la demo sin conexión (sacada de la portada) y el cobro con tarjeta ya en producción. Se ha quitado el texto antiguo que decía que el flujo EMV estaba solo "preparado". Incluye la frase del contrato: el código, los diseños y la interfaz son de WallBlue y las pantallas son una recreación.
- [x] Caso nuevo `gestion-despacho-abogados` (`law-firm-management` / `gestion-cabinet-avocats`) en ES, EN y FR: tarjeta de módulos, texto, stack y "en uso desde julio de 2026". Sin retos ni soluciones inventados. Es proyecto relacionado del servicio "Sistemas de gestión".
- [x] Campo `visual` en `Project` ('pos' o 'legal'): las ilustraciones salen en la portada, en el listado y en la página del caso. Escalan con su recuadro (`container-type`).
- [x] Campo `demoData` en `Project` y `Product`: etiqueta "Datos de demostración" en la portada y la galería de GestEscolar. La portada del producto y del proyecto pasa a `gestescolar-panel.jpg` (sin el nombre del colegio).
- [x] Listado de Trabajos: los cuatro casos primero y después el resto en su orden (incluidos el Marketplace, delivery y suite).
- [x] Enlaces secundarios y detalles sin verde (verde solo en la acción principal).
- [x] Capturas de la galería de GestEscolar (`gest1–5.png`, `Screenshot2.png`): el colegio y los alumnos son **ficticios** (Mike, 22-11-2026). Se quedan como están, con la etiqueta "Datos de demostración".
- [x] Crazy December, BKLN en Odoo y BrookAI: textos reescritos en lenguaje de cliente en ES, EN y FR; Mike los aprobó y se publicaron el 30-11-2026. Odoo va en presente porque sigue activo. BrookAI: "ya atiende a los clientes de una tienda de ropa", sin nombrarla. Después del 26-12, actualizar Crazy December con cifras si el cliente lo permite.
- [x] (fase 3) Revisar "instalación en un clic" de GestEscolar (la ficha dice "en menos de cinco minutos").

### Fase 3 — Resto de páginas (hecha el 20-11-2026, pendiente de revisión de Mike)
- [x] Nosotros en ES, EN y FR:
  - "Quiénes somos" abre con el porqué y sin Madrid.
  - Cifras comprobables: ES · EN · FR, 24 h y Malabo · Accra.
  - Sectores de la portada.
  - Bloque "Quién está detrás de BKLN" (`#fundador`) con foto pequeña (`public/fundador-leoncio.jpg`, 600 px y 52 KB; en móvil a 160 px), "Fundador", trayectoria y enlace a LinkedIn. La carta de la portada enlaza aquí.
  - "Experiencia demostrable" con casos reales en vez de "35 proyectos".
- [x] Fuera "35+", "3 países" y Madrid en toda la web: `stats`, `whyUs`, el texto de entrada y la descripción de Trabajos, y la descripción y el texto de confidencialidad de Nosotros.
- [x] Trabajos: "Nuestros trabajos" en lugar de "Nuestros proyectos" (EN "Our work", FR "Nos réalisations").
- [x] Lenguaje para cualquier organización:
  - Guías: "Guías para decidir mejor" en vez de "para tu negocio".
  - "¿Quieres aplicarlo a tu caso?" al final de cada guía.
  - Productos: "organizaciones reales".
- [x] GestEscolar: "se instala en menos de cinco minutos" (antes decía "instalación en un clic").
- [x] Verde solo como acento en Servicios, Productos, Contacto, Cursos, Guías y las páginas legales: iconos, numeración, viñetas y subrayados en neutro. El filtro activo pasa a blanco. Se mantiene el verde en la palabra destacada de cada título, el indicador "Disponible" de Contacto, el foco y la confirmación del formulario, la demo sin conexión y los enlaces dentro de los artículos.
- [x] SAP se queda como estaba (ver Decisiones).

### Fase 4 — Revisión y publicación
- [x] Revisión de los tres idiomas, el SEO y la accesibilidad (30-11-2026):
  - Comprobaciones: `tsc` OK, `eslint` sin errores (8 avisos previos), `next build` OK y vista previa de Vercel del commit `131e5ee` OK.
  - Auditoría de las 126 URLs del sitemap con `next start`: todas 200, canonical y 4 hreflang, `lang`, descripción, un `h1`, `alt`, enlaces internos y 404 en los tres idiomas. Sin textos retirados ni español en EN/FR.
  - Capturas a 390 px reales (iframe): curso y Nosotros bien.
  - Ojo: Edge sin ventana en Windows no baja de ~500 px de ancho, así que las capturas directas a 390 salen cortadas.
  - Títulos repetidos entre el caso y el producto (GestEscolar, BrookAI): resuelto el 30-11-2026. El caso pasa a "{nombre}: caso de estudio" cuando un producto se llama igual.
- [x] Cursos (30-11-2026). Siguen fuera de la cabecera, a propósito: la cabecera es para quien contrata. Mike eligió la opción A: enlace "Cursos y libros interactivos gratuitos" en el bloque "También" de la portada (ES, EN y FR).
- [x] Mike lo revisa y da el OK (30-11-2026). Sitemap reenviado por Mike en Search Console el mismo día. Rama subida con su OK (20-11 y 22-11-2026).
- [x] Producción solo con su aprobación: **OK de Mike el 30-11-2026**. `web-v3` se integra en `main` sin commit de fusión. Para volver atrás: etiqueta `antes-rediseno` (`82c7196`).

## Resuelto (15-12-2026): todos los libros se pueden descargar en PDF
Mike pidió que todos los libros fueran descargables, como el de Odoo 19. Pendiente de su OK para publicar.
- **Botón "Descargar el PDF"** en la portada de cada libro, como en el de Odoo: `libro/libro-python.pdf` (570 págs., ~12,5 MB), `libro-ia/libro-ia.pdf` (162 págs., ~3,9 MB) y `libro-az900/libro-az900.pdf` (68 págs., ~1,6 MB). Los cursos añaden "Versión PDF para leer sin conexión" (ES, EN y FR).
- **Cómo se generan:** `npm run pdf:libros` (o `-- python ia az900` para solo algunos). Sin dependencias: sirve `/public`, abre Chrome o Edge sin ventana y pide el PDF por DevTools. Necesita internet (React, Babel y fuentes) y lanzarlo desde PowerShell, no desde Bash. Sustituye a `generate-libro-ia-pdf.mjs`, que dependía de puppeteer sin instalar.
  - Python e IA: `print.html` + `print-app.jsx` + `print.css` (el de Python es nuevo, copiado del de IA). Los quizzes salen con la respuesta marcada; los ejercicios, con el código de partida y la pista.
  - AZ-900: `index.html?pdf` muestra el libro entero sin barra lateral, con las respuestas marcadas.
  - **Hay que regenerar el PDF cada vez que cambie el contenido de un libro.**
- **El Libro III de IA no está escrito** (los 8 módulos son "próximamente" también en la web). En el PDF sale una sola página "En preparación". Ojo: la ficha del curso dice "24 módulos con quizzes y ejercicios" y lista los módulos del Libro III como lecciones; se queda así hasta que Mike decida.
- **Arreglado de paso:** el módulo 3.7 de Python ("Python profesional") no abría en la web desde mayo (`<code>` cerrado con `</strong>`). En el AZ-900, la página "Contenido" salía sin títulos.
- Se borra `libro-ia-completo.pdf` de la raíz: era de mayo y no se servía.

## Resuelto (09-12-2026): revisión de contenido obsoleto
Mike pidió revisar si había guías o artículos desactualizados. Las 8 guías de octubre y noviembre siguen al día. Publicado directamente en producción con su OK, sin vista previa.
- **Chat:** Mike lo recuperará en las próximas semanas. Mientras tanto, en "Un asistente con IA que atiende por ti…" (ES, EN y FR) se han hecho dos cambios. "como la que tienes abajo a la derecha en esta" pasa a ser "en una esquina de tu página", y se quita el cierre "Puedes probar ahora mismo un asistente de este tipo: el chat de esta web funciona así y solo responde con información de BKLN." **Cuando vuelva el chat, recuperar las dos frases.**
- **BrookAI** sigue en uso en la tienda de ropa (Mike): el texto se queda.
- **Marketplace:** no está abierto oficialmente. bklnmarketplace.com se puede probar, con datos ficticios y avisos. Se quedan el estado "En desarrollo" y el futuro del artículo ("antes de abrirla al público la probaremos…").
- **"Supabase en producción"** (ES, EN y FR):
  - Límites del plan gratuito revisados: 5 GB de transferencia (antes decía 2 GB) y dos proyectos activos. Pro desde 25 $, con 250 GB.
  - Proyectos reales (despacho, BrookAI, Pasa, Marketplace y los formularios de la web) en lugar de "plataforma de citas" y "gestión escolar". GestEscolar usa SQLite.
  - RLS con `TO authenticated` y `(SELECT auth.uid())`. El trigger lleva `SET search_path = ''`.
- **"Python para automatización"** (ES, EN y FR): la espera se duplica de verdad en el código, los ejemplos llevan sus imports, "informe" en vez de "reporte" y sin guiones largos.
- **Campo nuevo `updatedAt` en `BlogPost`:** muestra "actualizado el …" junto a la fecha y alimenta `dateModified` en el JSON-LD y `lastModified` en el sitemap. Puesto a 2026-12-09 en los dos artículos del Taller.
- **Para vigilar:**
  - El banner de Odoo/SAP caduca el 31-12-2026. Desde el 1 de enero no sale nada si no se pone otro.
  - El libro de Odoo 19, cuando Odoo pase el examen a la versión 20. A 09-12-2026 sigue siendo el de la 19.
  - "Odoo todavía no trae las nóminas de Guinea Ecuatorial" (guía del ERP), en cada versión nueva.
  - Crazy December, después del 26-12 (ya anotado en la fase 2).

## Resuelto (22-11-2026)
- **Registro:** Mike fundó la empresa como **socio único**. Razón social: **Brooklyn Software and Systems SL** (en contratos). En la web el cargo sigue siendo "Fundador".
- **Equipo:** BKLN es ya un equipo, pero **el número de personas no se publica** (decisión de Mike). La ficha del fundador abre con "Dirige el equipo de BKLN y responde personalmente…" (ES, EN y FR). Las cifras de Nosotros siguen siendo tres. Sin `numberOfEmployees` en el JSON-LD.
- Razón social con "SL" en `data/contact.ts` (Nosotros, pie y JSON-LD) y en la política de privacidad de los tres idiomas. Fecha de la privacidad: 22-11-2026.
- GestEscolar: el colegio y los alumnos de las capturas son ficticios.
- Curso de IA: "más de 8 años" → **"6 años"** de experiencia (ES, EN y FR).
- `tsc` y `eslint` sin errores.

## Resuelto (20-11-2026)
- WallBlue **ya cobra con tarjeta**: la ilustración con "Pago aprobado" es correcta.
- LinkedIn del fundador: `www.linkedin.com/in/leoncio-felipe-mitogo-edjang-obono-362627420`, la que ya está en `data/contact.ts`.
- La página de empresa en LinkedIn existe, tiene publicaciones semanales y unos 100 seguidores: se enlaza. La cuenta de X no tiene actividad: no se enlaza.

## Notas técnicas
- En `next dev`, las clases nuevas de Tailwind a veces no se regeneran y la página se ve sin ellas. Para comprobar el aspecto real: `next build && next start`.
- La demo sin conexión (`components/home/OfflineDemo.tsx`) vive ahora en el caso de WallBlue, pero sus textos siguen en la sección `home` de los diccionarios (`demo*`).
- Los textos de las ilustraciones están en `home.pos` y `home.legal` de los diccionarios. Los usan la portada, el listado y la página del caso.
