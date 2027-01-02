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
- **Un único botón flotante, con dos mitades:** "Pregunta al asistente" y el icono de WhatsApp. El asistente nunca se abre solo y no se sustituye uno por otro. (Cambiado por Mike el 02-01-2027. Antes el botón era solo de WhatsApp y el asistente se abría desde enlaces.)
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
- [x] Crazy December, BKLN en Odoo y BrookAI: textos reescritos en lenguaje de cliente en ES, EN y FR; Mike los aprobó y se publicaron el 30-11-2026. Odoo va en presente porque sigue activo. BrookAI: "ya atiende a los clientes de una tienda de ropa", sin nombrarla. Crazy December pasó a contarse en pasado el 01-01-2027.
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

## Pendiente: próximos cursos
- [ ] **"Flutter desde cero"** (principiante): decidido por Mike el 30-12-2026. No empezar hasta que lo pida. Es un curso nuevo: el borrador oculto `flutter-supabase-aplicaciones-reales` es de nivel intermedio y no tiene contenido.

## Resuelto (02-01-2027): la identidad visual, como extra de las webs
Decidido por Mike. El logotipo no va incluido en una web, pero BKLN se encarga si la empresa es nueva y todavía no tiene identidad visual.
- **Cómo se ofrece:** extra opcional con precio aparte, solo junto a una web. No es un servicio con página propia.
- **Dónde está:** en "Webs y tiendas online", en lo que afecta al precio y en las preguntas frecuentes (ES, EN y FR). El asistente lo aprende de ahí.
- **Precio:** sin cifra publicada hasta que Mike la fije.

## Resuelto (02-01-2027): el asistente, dentro de la web
El chat ya no necesita un servidor propio: la web pregunta a la IA de Cloudflare (Workers AI, plan gratuito) y enseña la respuesta.
- **Cómo se abre:** con la mitad izquierda del botón flotante (`components/sections/FloatingButton.tsx`), que está en todas las páginas. También con el enlace "Pregunta al asistente" del pie, de Contacto, del cierre de la portada, de las preguntas frecuentes de cada servicio y de la guía de asistentes con IA. Nunca se abre solo. Vale cualquier enlace a `#asistente`, también en un artículo o en una dirección compartida.
- **Por qué los dos en el botón:** con solo WhatsApp, quien tenía una duda del momento no sabía que había un asistente. Con solo el asistente, quien quiere hablar con una persona no sabría que detrás está WhatsApp. El asistente lleva texto porque nadie lo conoce; a WhatsApp le basta el icono.
- **En el móvil:** al llegar a una página, el botón sale recogido (los dos iconos) y el texto se despliega al empezar a bajar. Con el texto desde el principio, en un iPhone pisaba el botón verde de la portada.
- **Para revisar en febrero de 2027:** cuántos WhatsApp llegan del asistente. Empiezan por "vengo del asistente de la web", así que se pueden contar.
- **Qué sabe:** lo que ya publica la web, en el idioma de la página (`lib/assistant.ts`). Si cambia un servicio, un plazo o un teléfono, cambia él: no hay fichas aparte. De los casos y las guías lleva un resumen y, si la persona está en esa página, el texto completo. La oferta de Navidad entra sola mientras está abierta y sale al terminar.
- **Qué no hace:** inventar precios o plazos, cerrar compromisos, recoger recados ni hablar de otros temas. Si preguntan por algo que la web no dice, no contesta que no: lo manda a WhatsApp. Los enlaces que escribe se comprueban en el servidor: si la página no existe, se queda el texto sin enlace.
- **Límites:** la cuota gratuita de Cloudflare (10.000 neuronas) da para unas 80 respuestas al día. Si se acaba, no cobra: el asistente lo dice y ofrece WhatsApp con la pregunta ya escrita. Además hay un freno por conexión (10 preguntas por minuto y 40 al día) en `app/api/chat/route.ts`.
- **Las pruebas gastan la misma cuota que los visitantes:** el 02-01-2027 se acabó a las 14:00 por las pruebas (unas 11.200 neuronas de las 12.290 que marcaba el panel en 24 horas). Con la web publicada, probar con pocas preguntas.
- **Cuándo se renueva:** la documentación dice que a las 00:00 UTC (1:00 de Malabo), pero ese día el panel solo marcaba 4.460 y ya estaba cortada. Parece contar las últimas 24 horas; sin confirmar.
- **Claves:** `CLOUDFLARE_ACCOUNT_ID` y `CLOUDFLARE_API_TOKEN`, en `.env.local` y en Vercel. Sin ellas, el asistente no aparece. La web las mira al construirse: después de cambiarlas hay que volver a desplegar.
- **Privacidad:** la política dice que lo procesa Cloudflare y que la conversación no se guarda (ES, EN y FR).
- **Modelo:** Gemma 4 (26B). Se probó con 36 preguntas reales en los tres idiomas, con trampas: datos internos, descuentos, promesas, otros temas. Tarda unos 4 segundos, a veces 10. Si se cuelga, se le pregunta otra vez. La reserva es GLM 4.7 Flash, que mezcla idiomas y solo entra si Gemma no está. Llama 4 Scout contestó en español a una pregunta en francés, y a Qwen3 lo retiraron en noviembre de 2026.
- **Para vigilar:** Cloudflare retira modelos de vez en cuando. Si el asistente falla o empieza a mezclar idiomas, mirar los registros de Vercel: el error dice qué modelo no ha contestado. Se cambia en `ATTEMPTS`, en `lib/assistant.ts`.
- **Historia:** el 01-01-2027 se publicó con un botón verde flotante que sustituía al de WhatsApp en toda la web. No era lo acordado, y el 02-01-2027 volvió el botón de WhatsApp. Así el asistente casi no se veía: el mismo día Mike aprobó el botón de dos mitades.

## Resuelto (01-01-2027): cabeceras de seguridad
Aprobadas por Mike el 01-01-2027. Antes la web solo enviaba HSTS, que lo pone Vercel. Están todas en `next.config.ts`.
- **Qué hacen:** nadie puede mostrar la web dentro de la suya (`X-Frame-Options` y `frame-ancestors`), el navegador no adivina tipos de archivo (`nosniff`), las otras webs solo ven nuestro dominio y no la página exacta (`Referrer-Policy`), y cámara, micrófono, ubicación, pagos y USB quedan apagados (`Permissions-Policy`). Ya no se anuncia `X-Powered-By`.
- **Qué puede cargar cada página (CSP):** la web, solo lo de su propio dominio. Los libros llevan una lista aparte, porque traen React y Babel de unpkg, Python de jsDelivr y las letras de Google.
- **Si algo nuevo no carga:** mirar la consola del navegador. Si habla de "Content Security Policy", hay que añadir ese servidor a la lista. Pasará con vídeos, mapas o estadísticas de otros.
- **`'unsafe-inline'`:** se queda porque las páginas son estáticas. Quitarlo obligaría a generarlas en cada visita, más lentas y más caras.

## Resuelto (01-01-2027): la web, al día en 2027
Mike pidió revisar todo lo que hablaba de 2026 como presente. En ES, EN y FR. **Publicado el 01-01-2027 con su OK.**
- **Crazy December** ya se celebró: el caso se cuenta en pasado y dice "más de 100 entradas". La ficha de Pasa dice que se estrenó allí.
- **Ghana:** la portada pasa de "Productos en uso en Guinea Ecuatorial y Ghana" a "Trabajos en Guinea Ecuatorial y Ghana". Nosotros dice que trabajamos para clientes de los dos países.
- **Experiencia:** la ficha del curso de IA dice "desde 2020" en lugar de "6 años", para no tener que cambiarla cada enero.
- **Libro de Python:** el ejercicio 2.5 y el ejemplo de `str()` usan 2027. El 6.1 cuenta los días hasta fin de año con el año en curso: con la fecha fija, desde el 1 de enero daba un número negativo. PDF regenerado.
- **Odoo:** ya existe el examen oficial de la versión 20. Entran Planificación y Alquiler, y ya no aparecen Encuestas ni Knowledge. El de la 19 sigue publicado. La ficha del curso lo avisa y el libro no cambia.
- **Pie de página:** el año se fija al compilar. Cada enero hay que publicar algo para que las páginas interiores pasen al año nuevo.
- **No se tocan:** los años de los proyectos, las fechas de artículos y páginas legales, ni la edición 2026 de los libros.

## Resuelto (01-01-2027): guía y servicio de ciberseguridad
Pedidos por Mike el 30-12-2026 para acompañar al curso. En ES, EN y FR. **Publicados el 01-01-2027 con su OK.**
- **Guía** "¿Han hackeado tu web? Cómo saberlo y qué hacer el primer día" (`web-hackeada-como-saberlo-y-que-hacer`). Va en "Guías para negocios" y no en "Desde el taller", porque es para el dueño de una web y no para programadores. Portada: `public/guia-web-hackeada.jpg`.
- **Servicio** "Ciberseguridad para negocios" (`ciberseguridad-para-negocios`): revisión, limpieza, cuentas, copias y formación. No está en la portada ni en el pie.
- **Van juntos:** el servicio cita la guía y la guía enlaza al servicio. Si se retira uno, hay que revisar el otro.
- **Libro:** sus dos enlaces a servicios llevan ahora al servicio nuevo. HTML y PDF regenerados.
- **De paso:** en las fichas de servicio, "Qué podemos construir" pasa a "Qué podemos hacer", que vale para todos. Los apartados de los artículos tienen ancla (`#titulo-del-apartado`) y se pueden enlazar. Los títulos grandes de servicios, trabajos y portada ya no se salen en móviles de 320 y 360 px.
- **Idea para "Desde el taller":** cómo protegemos nuestra propia web.

## Resuelto (30-12-2026): curso y libro "Ciberseguridad desde cero"
Decidido por Mike y publicado el 30-12-2026 con su OK. Nivel principiante, para particulares y negocios.
- **Libro** (en español): `public/libro-ciberseguridad/index.html` y `libro-ciberseguridad.pdf` (165 páginas A5). Doce módulos en tres partes, 12 prácticas, 75 preguntas de repaso, un plan de seguridad para imprimir y un examen de 30 preguntas. Es un solo archivo, sin programas de otras webs, y lo que escribe el lector no sale de su navegador.
- **Cómo se cambia:** no se edita el HTML. Las fuentes están fuera del repo, en el ordenador de Mike (`libro-ciberseguridad`): se corrige el texto, se ejecuta `node build.mjs` y se copian los dos archivos, el HTML con el nombre `index.html`. `npm run pdf:libros` no sirve para este libro.
- **Ficha** en ES, EN y FR, la primera de la lista. El servicio "Mantenimiento y soporte" la enlaza.
- **Campo nuevo `draft` en `Course`:** con `draft: true`, un curso solo se ve en desarrollo, con la etiqueta "Borrador", como ya pasaba con los artículos del blog.
- **De paso:** en el temario de todos los cursos, la duración ya no se parte en dos líneas en el móvil.
- **Para vigilar:** el libro da cifras y normas con la fecha en que se miraron (diciembre de 2026). Conviene repasarlas cada pocos meses.

## Resuelto (18-12-2026): oferta de Navidad, hasta el 10-01-2027
Campaña "Empieza 2027 con tu negocio en Internet", hasta un 65% de descuento. Precios decididos por Mike el 18-12-2026. Los precios normales son reales: se cobran desde el 11 de enero. **Publicada el 18-12-2026 con su OK.**
- **Packs (FCFA, normal → Navidad):** Tu portafolio profesional 120.000 → 49.000 · **Tu negocio en Internet 240.000 → 84.000 (−65%)** · Tu catálogo online 400.000 → 160.000. Los tres incluyen el primer año de dominio .com, alojamiento, SSL y correo. Renovación desde el segundo año: 35.000 al año.
- **Extras:** Que te encuentren 60.000 → 35.000 · WhatsApp Business profesional 40.000 → 20.000 · Más clientes por WhatsApp (campaña de Meta) 75.000 → 40.000, con el presupuesto de anuncios aparte. ERP: sin descuento, con demo de Odoo y diagnóstico gratis.
- **Infraestructura de los clientes:** Cloudflare Pages (gratis), Cloudflare Registrar y Zoho Mail Free. Vercel Hobby no sirve: sus condiciones prohíben el uso comercial. El dominio va a nombre del cliente.
- **Página `/navidad`** (solo ES, `noindex`, fuera del sitemap): `app/[lang]/navidad/page.tsx`, con los datos en `data/navidad.ts`. `/en/navidad` y `/fr/navidad` redirigen al servicio de webs. Se regenera cada hora y desde el 11-01-2027 muestra "La oferta terminó".
- **Canal de origen:** `?de=ig|fb|li|wa|maps|ads` añade "Lo vi en Instagram." (etc.) al mensaje de WhatsApp (`components/navidad/OfferWhatsApp.tsx`).
- **Vista previa al compartir:** `/navidad.png` (`app/navidad.png/route.tsx`). Se genera al compilar con Bricolage y Figtree (`assets/fonts/`, licencia OFL) y lee los precios de `data/navidad.ts`.
- **Aviso de la portada:** la v3 (`4f8919d`) lo había quitado sin querer. Vuelve, solo en ES, enlazando a `/navidad`, y caduca el 10-01-2027 a las 23:59 de Malabo. La portada se regenera cada hora (`revalidate = 3600`). Los idiomas sin texto no muestran el aviso.
- **Después del 10-01-2027:** quitar el aviso (`announcement = null` o uno nuevo) y decidir si `/navidad` se queda con "terminó" o redirige al servicio de webs.
- **IVA y pago (Mike, 18-12-2026):** todos los precios son finales, con el IVA incluido, y así lo dicen la página y las condiciones. La forma de pago no se publica: se acuerda por WhatsApp.
- **Fuentes de la imagen:** `assets/fonts/` lleva también las licencias OFL de Bricolage Grotesque y Figtree.
- **Flyer:** se hizo con ChatGPT a partir del prompt de esta sesión. El logo y el correo los añadió Claude. El final está en el escritorio de Mike (`BKLN-flyer-navidad.png`).

## Resuelto (15-12-2026): todos los libros se pueden descargar en PDF
Mike pidió que todos los libros fueran descargables, como el de Odoo 19. **Publicado el 15-12-2026 con su OK** (`main` en `0b1d6a3`, avance rápido desde `web-v3`). Comprobado en vivo: los 4 PDF con el tamaño correcto, los botones y las 9 fichas de curso (ES, EN y FR). IndexNow: 12 URLs (fichas y PDF), 200 OK.
- **Botón "Descargar el PDF"** en la portada de cada libro, como en el de Odoo: `libro/libro-python.pdf` (570 págs., ~12,5 MB), `libro-ia/libro-ia.pdf` (162 págs., ~3,9 MB) y `libro-az900/libro-az900.pdf` (68 págs., ~1,6 MB). Los cursos añaden "Versión PDF para leer sin conexión" (ES, EN y FR).
- **Cómo se generan:** `npm run pdf:libros` (o `-- python ia az900` para solo algunos). Sin dependencias: sirve `/public`, abre Chrome o Edge sin ventana y pide el PDF por DevTools. Necesita internet (React, Babel y fuentes) y lanzarlo desde PowerShell, no desde Bash. Sustituye a `generate-libro-ia-pdf.mjs`, que dependía de puppeteer sin instalar.
  - Python e IA: `print.html` + `print-app.jsx` + `print.css` (el de Python es nuevo, copiado del de IA). Los quizzes salen con la respuesta marcada; los ejercicios, con el código de partida y la pista.
  - AZ-900: `index.html?pdf` muestra el libro entero sin barra lateral, con las respuestas marcadas.
  - **Hay que regenerar el PDF cada vez que cambie el contenido de un libro.**
  - **El título de la pestaña y el idioma** salen del `<title>` y del `<html lang="es">` de la página con la que se hace el PDF. Si faltan, Chrome pone la dirección del servidor local y marca el PDF en inglés. Al libro de AZ-900 le faltaban los dos: corregido en la página y en el PDF el 01-01-2027.
- **El Libro III de IA no está escrito** (los 8 módulos son "próximamente" también en la web). En el PDF sale una sola página "En preparación". Ojo: la ficha del curso dice "24 módulos con quizzes y ejercicios" y lista los módulos del Libro III como lecciones; se queda así hasta que Mike decida. **Corregido y publicado el 30-12-2026 con su OK:** la ficha dice "2 libros · 16 módulos" y que el Libro III está en preparación (ES, EN y FR). En el libro, lo mismo en la portada, la introducción y el aviso de los 8 módulos sin escribir, y el progreso de la barra lateral cuenta sobre 16. El PDF no usa esos textos y no hizo falta regenerarlo. Cuando se escriba el Libro III: recuperar sus lecciones del historial de git, cambiar esos textos y quitar `status: 'stub'` de `toc.jsx` (el progreso sube solo).
- **Arreglado de paso:** el módulo 3.7 de Python ("Python profesional") no abría en la web desde mayo (`<code>` cerrado con `</strong>`). En el AZ-900, la página "Contenido" salía sin títulos.
- Se borra `libro-ia-completo.pdf` de la raíz: era de mayo y no se servía.

## Resuelto (09-12-2026): revisión de contenido obsoleto
Mike pidió revisar si había guías o artículos desactualizados. Las 8 guías de octubre y noviembre siguen al día. Publicado directamente en producción con su OK, sin vista previa.
- **Chat:** Mike lo recuperará en las próximas semanas. Mientras tanto, en "Un asistente con IA que atiende por ti…" (ES, EN y FR) se han hecho dos cambios. "como la que tienes abajo a la derecha en esta" pasa a ser "en una esquina de tu página", y se quita el cierre "Puedes probar ahora mismo un asistente de este tipo: el chat de esta web funciona así y solo responde con información de BKLN." El 01-01-2027 vuelve el cierre, con un enlace al asistente nuevo; la primera frase se queda como está, porque el chat ya no vive en una esquina.
- **BrookAI** sigue en uso en la tienda de ropa (Mike): el texto se queda.
- **Marketplace:** no está abierto oficialmente. bklnmarketplace.com se puede probar, con datos ficticios y avisos. Se quedan el estado "En desarrollo" y el futuro del artículo ("antes de abrirla al público la probaremos…").
- **"Supabase en producción"** (ES, EN y FR):
  - Límites del plan gratuito revisados: 5 GB de transferencia (antes decía 2 GB) y dos proyectos activos. Pro desde 25 $, con 250 GB.
  - Proyectos reales (despacho, BrookAI, Pasa, Marketplace y los formularios de la web) en lugar de "plataforma de citas" y "gestión escolar". GestEscolar usa SQLite.
  - RLS con `TO authenticated` y `(SELECT auth.uid())`. El trigger lleva `SET search_path = ''`.
- **"Python para automatización"** (ES, EN y FR): la espera se duplica de verdad en el código, los ejemplos llevan sus imports, "informe" en vez de "reporte" y sin guiones largos.
- **Campo nuevo `updatedAt` en `BlogPost`:** muestra "actualizado el …" junto a la fecha y alimenta `dateModified` en el JSON-LD y `lastModified` en el sitemap. Puesto a 2026-12-09 en los dos artículos del Taller.
- **Para vigilar:**
  - El libro de Odoo 19: el examen de la versión 20 ya existe (ver 01-01-2027). Falta decidir si se hace una edición nueva.
  - "Odoo todavía no trae las nóminas de Guinea Ecuatorial" (guía del ERP), en cada versión nueva.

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
