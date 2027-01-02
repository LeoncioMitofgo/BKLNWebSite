import type { Service, Product, Course, Project, BlogPost, Testimonial } from '@/types'

export const services: Service[] = [
  {
    id: '1',
    slug: 'desarrollo-web',
    title: 'Webs y tiendas online',
    description: 'Webs para presentar tu negocio, tiendas online y plataformas con usuarios, pensadas para el móvil y para conexiones lentas.',
    longDescription:
      'Desde una web sencilla para que te encuentren en Google hasta una plataforma con cuentas de usuario, pagos y panel de administración. Definimos juntos qué necesitas de verdad: no vendemos plantillas, construimos lo que tu proyecto pide.\n\nTodas nuestras webs se diseñan primero para el móvil, cargan rápido aunque la conexión sea mala y llevan botón de WhatsApp. Si lo necesitas, incluyen un panel para que tu equipo cambie textos, precios o fotos sin depender de nadie, y pueden estar en varios idiomas.',
    icon: 'Globe',
    forWho: [
      'Tus clientes te buscan en Google y no te encuentran.',
      'Contestas por WhatsApp las mismas preguntas todos los días.',
      'Necesitas una web y un correo profesional para trabajar con empresas o instituciones.',
      'Quieres vender online o recibir pedidos y reservas fuera de horario.',
      'Tienes una idea de plataforma (marketplace, portal de empleo, reservas) y quieres lanzarla.',
    ],
    examples: [
      { title: 'Web informativa', description: 'Presenta tu negocio o institución: quién eres, qué ofreces, dónde estás y cómo contactarte.' },
      { title: 'Web con panel de gestión', description: 'Tu equipo publica noticias, cambia precios o sube fotos sin tocar código.' },
      { title: 'Catálogo o tienda online', description: 'Productos con fotos, categorías y pedidos, con cobro adaptado a clientes sin tarjeta.' },
      { title: 'Plataformas con usuarios', description: 'Marketplaces, portales de empleo o de servicios, con cuentas, roles, mensajes y planes de suscripción.' },
    ],
    deliverables: [
      'Web publicada en tu dominio',
      'Código fuente completo',
      'Manual de uso básico',
      'Formación de 1 a 2 horas para tu equipo',
      'Soporte post-lanzamiento 30 días',
    ],
    pricingFactors: [
      'Tipo de web: informativa, con panel de gestión, tienda o plataforma con usuarios',
      'Número de páginas y secciones',
      'Cuentas de usuario y roles',
      'Pagos, mapas, correo, WhatsApp u otras integraciones',
      'Varios idiomas',
      'Diseño a medida o partiendo de una base existente',
      'Identidad visual (logotipo, colores y tipografía), si todavía no la tienes',
    ],
    timeline: '2 a 12 semanas según alcance',
    faqs: [
      {
        question: '¿Puedo actualizar la web yo mismo?',
        answer: 'Sí, si incluimos un panel de gestión. Lo decidimos al definir el alcance, según cuánto vayas a cambiar el contenido.',
      },
      {
        question: '¿Me ayudáis con el dominio y el correo profesional?',
        answer: 'Sí. Te orientamos para registrar tu dominio y configurar un correo con tu nombre. Si ya los tienes, trabajamos con ellos.',
      },
      {
        question: '¿Y si todavía no tengo logotipo?',
        answer: 'Podemos encargarnos. Antes de empezar la web, preparamos contigo una identidad visual básica: logotipo, colores y tipografía. Es un extra opcional y va aparte en el presupuesto: si ya tienes la tuya, no lo pagas.',
      },
      {
        question: '¿Cómo cobro si mis clientes no tienen tarjeta?',
        answer: 'Hay varias opciones: pedidos que se pagan por transferencia, en efectivo o por el móvil y se confirman desde el panel, o una pasarela de pago cuando tiene sentido. Lo vemos según tu negocio.',
      },
      {
        question: '¿La web es mía?',
        answer: 'Sí. Una vez completado el pago, el código y los contenidos son tuyos.',
      },
    ],
    relatedProjects: ['bkln-marketplace', 'plataforma-delivery-multivertical'],
    relatedProducts: [],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Node.js', 'Vercel'],
    featured: true,
  },
  {
    id: '2',
    slug: 'apps-moviles',
    title: 'Apps móviles',
    description: 'Apps para Android y iPhone para tus clientes, tu equipo o tus repartidores, que funcionan bien aunque la conexión falle.',
    longDescription:
      'Desarrollamos apps Android nativas, que es donde está la mayoría de tus usuarios, y apps multiplataforma con Flutter cuando también necesitas llegar al iPhone sin duplicar el presupuesto. Casi siempre van acompañadas de un servidor y de un panel de administración, y nos encargamos de todo.\n\nPensamos cada app para el uso real: teléfonos de gama media, datos móviles que van y vienen, notificaciones que llegan y procesos que no se pierden si la conexión se corta.',
    icon: 'Smartphone',
    forWho: [
      'Quieres que tus clientes pidan, reserven o compren desde el móvil.',
      'Tu equipo trabaja en la calle (repartidores, comerciales, técnicos) y necesita una herramienta.',
      'Necesitas avisar a tus usuarios con notificaciones.',
      'Tus clientes usan sobre todo el teléfono y la web se te queda corta.',
    ],
    examples: [
      { title: 'App para tus clientes', description: 'Pedidos, reservas, catálogo, seguimiento y notificaciones.' },
      { title: 'App para tu equipo', description: 'Para repartidores, comerciales o personal de campo, con funciones que siguen disponibles sin conexión.' },
      { title: 'App de gestión', description: 'El negocio en tu móvil: ventas, caja y estadísticas en tiempo real.' },
      { title: 'App conectada a equipos', description: 'Terminales de venta, impresoras de tickets o lectores, integrados con sus kits de desarrollo.' },
    ],
    deliverables: [
      'App firmada y lista para publicar',
      'Código fuente completo',
      'Documentación técnica',
      'Publicación en Google Play (opcional)',
      'Soporte post-lanzamiento 30 días',
    ],
    pricingFactors: [
      'Solo Android o también iPhone',
      'Número de pantallas y flujos',
      'Servidor y panel de administración: nuevos o existentes',
      'Pagos, mapas, cámara, notificaciones u otras integraciones',
      'Funcionamiento sin conexión',
      'Diseño a medida o aportado por ti',
    ],
    timeline: '4 a 16 semanas según complejidad',
    faqs: [
      {
        question: '¿Android, iPhone o las dos?',
        answer: 'En Guinea Ecuatorial la mayoría de usuarios tiene Android, así que suele ser el punto de partida. Si también necesitas iPhone, usamos Flutter para hacer las dos con una sola base de código.',
      },
      {
        question: '¿Funciona sin internet?',
        answer: 'Se puede diseñar para que guarde los datos en el teléfono y los sincronice cuando vuelva la conexión. Lo decidimos al principio, porque cambia cómo se construye.',
      },
      {
        question: '¿Quién publica la app en Google Play?',
        answer: 'Podemos hacerlo nosotros. Lo recomendable es que la cuenta de desarrollador de Google esté a tu nombre, para que la app sea tuya.',
      },
      {
        question: '¿Necesito también una web?',
        answer: 'No siempre. A veces una web bien hecha para móvil basta para empezar; te lo decimos con honestidad antes de presupuestar.',
      },
    ],
    relatedProjects: ['sistema-pos-android-comercios', 'plataforma-delivery-multivertical', 'pasa'],
    relatedProducts: [],
    technologies: ['Kotlin', 'Jetpack Compose', 'Flutter', 'Dart', 'Firebase', 'Supabase', 'Room', 'Retrofit'],
    featured: false,
  },
  {
    id: '3',
    slug: 'sistemas-de-gestion',
    title: 'Sistemas de gestión a medida',
    description: 'Software para organizar tu negocio o tu centro: caja y ventas, stock, alumnos y matrículas, pedidos y paneles de control, también sin internet.',
    longDescription:
      'Sustituimos el cuaderno, el Excel y las llamadas por un sistema donde cada dato está en un solo sitio y cada persona ve lo que necesita. Caja que cuadra, stock al día, informes que salen solos y el negocio en tu móvil aunque no estés.\n\nLo adaptamos a cómo trabajas: roles y permisos para cada puesto, funcionamiento sin internet cuando la conexión no es fiable, y uso desde el ordenador, el navegador o una app Android. Partimos de sistemas que ya funcionan, como GestEscolar o nuestro punto de venta, o lo construimos desde cero.',
    icon: 'LayoutDashboard',
    forWho: [
      'La caja no cuadra al cerrar y nadie sabe por qué.',
      'Llevas alumnos, pagos, stock o pedidos en Excel o en cuadernos.',
      'Quieres saber cómo va el negocio desde el móvil sin llamar a nadie.',
      'Cada empleado necesita ver y hacer cosas distintas.',
      'La conexión falla y no te puedes permitir parar.',
    ],
    examples: [
      { title: 'Punto de venta y caja', description: 'Ventas, cierres de caja por turno, tickets y operadores con PIN, para comercios, farmacias y restaurantes.' },
      { title: 'Inventario y compras', description: 'Stock que se descuenta con cada venta, avisos de mínimo, entradas de mercancía y proveedores.' },
      { title: 'Gestión escolar', description: 'Alumnos, matrículas y pagos, notas y boletines listos para imprimir, sin depender de internet.' },
      { title: 'Paneles de control', description: 'Ventas, usuarios, pedidos o contenidos con filtros por fecha, en la web o en una app Android.' },
    ],
    deliverables: [
      'Sistema instalado en tus equipos o publicado en la nube',
      'Código fuente completo',
      'Manual de usuario',
      'Formación del personal',
      'Soporte post-lanzamiento 30 días',
    ],
    pricingFactors: [
      'Módulos necesarios: caja, stock, alumnos, pedidos, informes…',
      'Número de usuarios, roles y locales',
      'Funcionamiento sin internet',
      'Conexión con impresoras, lectores de códigos o básculas',
      'Importación de los datos que ya tienes',
      'Informes a medida',
    ],
    timeline: '4 a 14 semanas según módulos',
    faqs: [
      {
        question: '¿En la nube o instalado en mi local?',
        answer: 'Depende de tu conexión y de si quieres consultar los datos desde fuera. Instalado en tu red local funciona sin internet; en la nube lo ves desde cualquier sitio. También se pueden combinar: el local sigue funcionando y sincroniza cuando hay conexión.',
      },
      {
        question: '¿Podéis pasar los datos que ya tengo en Excel?',
        answer: 'Lo estudiamos al principio del proyecto. Importar lo que ya tienes evita volver a escribirlo todo a mano.',
      },
      {
        question: '¿Qué equipos necesito?',
        answer: 'Para la mayoría de negocios basta con un ordenador o una tablet, una impresora de tickets y, si vendes muchos productos, un lector de códigos. Te decimos qué comprar antes de empezar.',
      },
      {
        question: '¿Qué pasa si se va la luz o internet?',
        answer: 'Si el sistema está diseñado para trabajar sin conexión, las operaciones se guardan en el equipo y se sincronizan al volver. Para los cortes de luz recomendamos un SAI o un terminal con batería.',
      },
    ],
    relatedProjects: ['sistema-pos-android-comercios', 'gestion-despacho-abogados', 'gestescolar'],
    relatedProducts: ['gestescolar'],
    technologies: ['Python', 'FastAPI', 'SQLite', 'PostgreSQL', 'Supabase', 'Kotlin', 'React', 'Electron'],
    featured: true,
  },
  {
    id: '9',
    slug: 'erp-odoo-sap',
    title: 'ERP: Odoo y SAP',
    description: 'Compras, almacenes, ventas, facturación y contabilidad en un solo sistema. Implantamos Odoo con la contabilidad de Guinea Ecuatorial y desarrollamos e integramos SAP.',
    longDescription:
      'Un ERP es el sistema donde vive toda la empresa: lo que compras, lo que tienes en cada almacén, lo que vendes, lo que te deben y lo que debes. Cuando entra mercancía, el stock sube y el contable ve la factura del proveedor; cuando sale una venta, el stock baja y la factura sale sola. Nadie copia datos de un Excel a otro.\n\nImplantamos Odoo de principio a fin: analizamos cómo trabajas, configuramos lo que Odoo ya trae (contabilidad SYSCOHADA de Guinea Ecuatorial, francos CFA, euros y dólares, varios almacenes), pasamos tus datos desde Excel, formamos a cada equipo y te acompañamos después del arranque. Lo usamos también en nuestra propia empresa, así que te lo enseñamos funcionando antes de empezar.\n\nSi tu empresa ya trabaja con SAP, desarrollamos en ABAP, conectamos SAP con tus otras aplicaciones y preparamos los informes y pantallas que te faltan. Y si todavía estás eligiendo, te decimos con franqueza qué te conviene: Odoo, SAP o algo más sencillo.',
    icon: 'Boxes',
    forWho: [
      'Cada área lleva su propio Excel y a fin de mes los números no cuadran.',
      'Importas mercancía y no sabes cuánto te cuesta de verdad cada producto con el flete y la aduana.',
      'Compras en euros o dólares, vendes en francos CFA y el cambio lo calcula cada uno a su manera.',
      'Tienes almacenes en Malabo y en Bata y nadie sabe qué hay en cada uno sin llamar.',
      'Facturas horas o servicios por proyecto y se te escapan horas sin cobrar.',
      'Tu contable vuelve a teclear todo en otro programa para cerrar el mes.',
      'Ya usas SAP y necesitas un desarrollo, un informe o conectarlo con otra aplicación.',
    ],
    examples: [
      { title: 'Compras e importación', description: 'Pedidos a proveedores en euros o dólares, recepción en almacén y el flete, la aduana y el transporte repartidos en el coste de cada producto.' },
      { title: 'Almacenes y trazabilidad', description: 'Existencias por almacén, traspasos entre Malabo y Bata, números de serie y lotes, y avisos cuando algo baja del mínimo.' },
      { title: 'Ventas y facturación', description: 'Presupuestos, pedidos, entregas y facturas con tu logotipo, en francos CFA o en divisa, con los cobros y lo pendiente a la vista.' },
      { title: 'Contabilidad de Guinea Ecuatorial', description: 'Plan contable SYSCOHADA, IVA y monedas configurados desde el primer día, para que la contabilidad salga del propio trabajo diario.' },
      { title: 'Proyectos y horas facturables', description: 'Cada pedido de servicios crea su proyecto; el equipo apunta sus horas y se factura lo realizado, no lo estimado.' },
      { title: 'Mantenimiento, gastos y personal', description: 'Revisiones programadas de vehículos, generadores y equipos, gastos de desplazamiento con aprobación y fichas de empleados.' },
      { title: 'Varias empresas en un solo sistema', description: 'Grupos con más de una sociedad: cada una con su contabilidad y sus permisos, y la dirección con la visión de conjunto.' },
      { title: 'Desarrollo e integración SAP', description: 'Programas e informes en ABAP, ampliaciones, conexiones con otras aplicaciones mediante servicios OData, BAPI/RFC o IDoc, y pantallas Fiori.' },
    ],
    deliverables: [
      'Análisis de tus procesos y propuesta cerrada antes de configurar nada',
      'Sistema configurado a nombre de tu empresa, con tus datos migrados',
      'Permisos por puesto y plantillas de documentos con tu imagen',
      'Manuales en español y formación por perfiles: compras, almacén, ventas, contabilidad y dirección',
      'Acompañamiento tras el arranque',
    ],
    pricingFactors: [
      'Número de empresas, áreas y usuarios',
      'Aplicaciones de Odoo que necesitas y edición (Community o Enterprise)',
      'Alojamiento: en la nube de Odoo o en un servidor propio',
      'Datos que hay que migrar y en qué estado están',
      'Desarrollos a medida e integraciones con otros sistemas',
      'En SAP: alcance del desarrollo o de la integración y acceso a tus entornos',
    ],
    timeline: 'De 6 a 12 semanas para una empresa con 4–6 áreas; los desarrollos SAP, según alcance',
    faqs: [
      {
        question: '¿Odoo o SAP?',
        answer: 'Para la mayoría de pymes y grupos medianos, Odoo: se implanta en semanas, cuesta bastante menos y cubre compras, almacén, ventas, contabilidad y proyectos. SAP tiene sentido en empresas grandes o cuando lo exige la casa matriz. Si ya tienes SAP, trabajamos sobre él; si estás eligiendo, te lo decimos con franqueza después de ver tus procesos.',
      },
      {
        question: '¿Sirve para la contabilidad de Guinea Ecuatorial?',
        answer: 'Sí. Odoo trae la localización oficial de Guinea Ecuatorial, con el plan contable SYSCOHADA, y maneja francos CFA, euros y dólares. Antes de presentar declaraciones lo validamos con tu contable o tu auditor.',
      },
      {
        question: '¿Tengo que pagar licencias?',
        answer: 'Depende de la edición. Odoo Community es gratuito y se instala en un servidor propio; Enterprise se paga por usuario y mes directamente a Odoo e incluye más aplicaciones y las actualizaciones. Te recomendamos la que encaja con lo que necesitas y calculamos cuántos usuarios hacen falta antes de comprar nada.',
      },
      {
        question: '¿Qué pasa si se va internet?',
        answer: 'En la nube de Odoo hace falta conexión. Si tu conexión no es fiable, se puede instalar en un servidor dentro de tu oficina, con copias de seguridad fuera. Lo decidimos juntos después de ver tu conexión, la luz y los SAI o generadores que tienes.',
      },
      {
        question: '¿Incluye las nóminas?',
        answer: 'Odoo no trae todavía las nóminas de Guinea Ecuatorial ya preparadas. Se pueden configurar a medida, pero recomendamos dejarlas para una segunda fase y arrancar primero con compras, almacén, ventas y contabilidad.',
      },
      {
        question: 'Somos un grupo con varias empresas, ¿se hace todo a la vez?',
        answer: 'No lo recomendamos. Empezamos por una empresa y pocas áreas, arrancamos, y después vamos sumando el resto. Querer meterlo todo a la vez es la causa número uno de los proyectos ERP que fracasan.',
      },
      {
        question: 'Ya usamos SAP. ¿Qué podéis hacer?',
        answer: 'Desarrollos en ABAP (programas, informes, formularios y ampliaciones), integraciones con otras aplicaciones mediante OData, BAPI/RFC o IDoc, y pantallas Fiori. Trabajamos en tu entorno de desarrollo y pasamos los cambios a producción siguiendo tu procedimiento.',
      },
      {
        question: '¿Podéis preparar a nuestro equipo para la certificación de Odoo?',
        answer: 'Sí. Además de la formación por perfiles de la implantación, damos clases para el examen Odoo 19 Functional Certification, con nuestro libro gratuito y simulacros, online o en vuestras instalaciones.',
      },
    ],
    relatedProjects: ['bkln-en-odoo'],
    relatedCourse: 'odoo-19-certificacion-funcional',
    relatedProducts: [],
    technologies: ['Odoo', 'SAP', 'ABAP', 'SAP Fiori', 'OData', 'Python', 'PostgreSQL', 'XML-RPC / JSON-RPC'],
    featured: true,
  },
  {
    id: '8',
    slug: 'oficina-digital-microsoft-365',
    title: 'Oficina digital con Microsoft 365',
    description: 'Expedientes, aprobaciones, documentos y correo de tu organización en Microsoft 365, con Teams como oficina: cada asunto con su número, su responsable y su plazo.',
    longDescription:
      'Para instituciones, empresas y organizaciones en las que los asuntos todavía viajan en carpetas de mesa en mesa. Montamos sobre Microsoft 365 un sistema en el que cada solicitud recibe un número de registro y un expediente, llega sola a quien tiene que actuar y la dirección puede aprobar, devolver o firmar desde el ordenador o desde el móvil. Todo queda registrado: quién recibió cada asunto, quién lo revisó y cuándo se decidió.\n\nEl personal entra por Microsoft Teams y no necesita saber qué hay detrás: SharePoint, Microsoft Lists y Power Automate. Lo construimos dentro del Microsoft 365 de tu organización y a su nombre, con permisos por puesto y verificación en dos pasos, y lo entregamos documentado. Empezamos por lo que más se usa, retiramos el papel por etapas y formamos a tu equipo de forma presencial.',
    icon: 'FolderKanban',
    forWho: [
      'Los asuntos circulan en carpetas y nadie sabe dónde está cada uno hasta que alguien pregunta.',
      'La dirección tiene que estar en la oficina para decidir o firmar, y un viaje detiene la tramitación.',
      'Los documentos están repartidos entre archivadores, correos personales y WhatsApp.',
      'Cuando alguien cambia de puesto o se marcha, la información se va con esa persona.',
      'Tu equipo usa correos personales en lugar de un correo con el nombre de tu organización.',
    ],
    examples: [
      { title: 'Registro y expediente digital', description: 'Cada solicitud, carta o documento que entra recibe un número y un expediente que lo reúne todo, desde la entrada hasta el archivo.' },
      { title: 'Aprobaciones de la dirección', description: 'Una bandeja con todo lo que espera decisión, con un semáforo de plazos, para aprobar, devolver o pedir información desde el móvil.' },
      { title: 'Tareas y avisos automáticos', description: 'Cada decisión se convierte en tareas con responsable y plazo, y el sistema avisa cuando algo se retrasa.' },
      { title: 'Ventanilla para solicitudes externas', description: 'Un formulario web para que socios, proveedores o ciudadanos presenten solicitudes con documentos y consulten en qué estado están.' },
      { title: 'Correo y documentos compartidos', description: 'Correo con el dominio de tu organización, Teams para reuniones y chat, y documentos en SharePoint con versiones y permisos.' },
      { title: 'Paneles de seguimiento', description: 'Qué está pendiente, qué va con retraso y cómo avanza cada área, en una sola pantalla.' },
    ],
    deliverables: [
      'Sistema configurado en el Microsoft 365 de tu organización, a su nombre',
      'Aplicaciones en Teams para el personal y para la dirección',
      'Permisos por puesto y verificación en dos pasos',
      'Manual de usuario y guías breves de cada proceso',
      'Formación presencial por perfiles',
      'Acompañamiento 30 días tras la entrega',
    ],
    pricingFactors: [
      'Número de áreas, procesos y usuarios',
      'Si ya tienes Microsoft 365 o hay que empezar desde cero',
      'Ventanilla web para solicitudes externas',
      'Migración del correo y de los documentos que ya existen',
      'Firma electrónica, paneles avanzados u otras piezas con coste adicional de Microsoft',
      'Número de personas y de sesiones de formación',
    ],
    timeline: 'De 1 semana (correo y Teams) a 4 meses (sistema completo)',
    faqs: [
      {
        question: '¿Tengo que comprar licencias de Microsoft?',
        answer: 'Cada persona que use el sistema necesita una licencia de Microsoft 365. Si ya las tienes, las aprovechamos; si no, calculamos cuántas hacen falta y de qué tipo antes de comprar nada, y se pagan directamente a Microsoft o a su distribuidor. Si tu organización no tiene ánimo de lucro, Microsoft ofrece licencias gratuitas o con descuento: te ayudamos a comprobar si cumples los requisitos.',
      },
      {
        question: '¿Por qué Microsoft 365 y no un programa a medida?',
        answer: 'Porque muchas organizaciones ya lo pagan o lo necesitan para el correo, y su personal ya conoce Teams, Word y Excel. Construir encima es más rápido, tiene el soporte del fabricante y no depende de un servidor propio. Si tu caso pide un sistema a medida, te lo decimos.',
      },
      {
        question: '¿Hay que dejar el papel de un día para otro?',
        answer: 'No. Primero se digitaliza en recepción lo que llega en papel y se tramita ya en el sistema; después se dejan de imprimir copias internas, y al final los procesos se tramitan solo en digital, con las excepciones que decidas.',
      },
      {
        question: '¿La aprobación en el sistema sustituye a la firma?',
        answer: 'La aprobación deja constancia de quién decidió, qué y cuándo. Para firmar contratos o resoluciones con validez legal hace falta una solución de firma electrónica, que integramos cuando tu servicio jurídico la valida.',
      },
      {
        question: '¿De quién es el sistema?',
        answer: 'De tu organización. Se construye dentro de su Microsoft 365, con cuentas institucionales, y se entrega documentado para que cualquier técnico pueda mantenerlo.',
      },
    ],
    relatedProjects: [],
    relatedProducts: [],
    technologies: ['Microsoft 365', 'Microsoft Teams', 'SharePoint', 'Microsoft Lists', 'Power Automate', 'Power Apps', 'Microsoft Entra ID', 'Power BI', 'Next.js'],
    featured: false,
  },
  {
    id: '4',
    slug: 'ia-y-automatizacion',
    title: 'Asistentes con IA y automatización',
    description: 'Asistentes que atienden a tus clientes por WhatsApp y en tu web con tu propia información, y automatización de las tareas repetitivas que hoy haces a mano.',
    longDescription:
      'Un asistente con inteligencia artificial responde a tus clientes a cualquier hora usando solo la información que tú le das: catálogo, precios, horarios, preguntas frecuentes. Si no sabe algo, lo dice y pasa la conversación a una persona. Toma pedidos, te manda informes y hace solo lo que le permites.\n\nTambién automatizamos procesos: informes que se generan y se envían solos, datos que pasan de un sistema a otro sin copiar y pegar, y avisos cuando algo no va bien. Tareas que hoy te cuestan horas cada semana y que un programa hace en segundos.',
    icon: 'Bot',
    forWho: [
      'Respondes las mismas preguntas por WhatsApp todo el día.',
      'Pierdes clientes que escriben fuera de horario.',
      'Preparas a mano el mismo informe cada semana.',
      'Copias datos de un sitio a otro: Excel, correo, sistemas que no se hablan entre sí.',
    ],
    examples: [
      { title: 'Asistente para WhatsApp y web', description: 'Responde con la información de tu negocio, toma pedidos y pasa a una persona cuando hace falta.' },
      { title: 'Informes automáticos', description: 'Ventas, actividad o indicadores que te llegan por correo en PDF cada semana.' },
      { title: 'Recogida y orden de datos', description: 'Información de webs, documentos o archivos que queda ordenada y lista para usar.' },
      { title: 'Avisos y vigilancia', description: 'Un mensaje en tu WhatsApp si tu web se cae o si un indicador se sale de lo normal.' },
    ],
    deliverables: [
      'Asistente o automatización funcionando',
      'Panel para gestionar documentos y revisar conversaciones (asistentes)',
      'Documentación y guía de uso',
      'Formación para tu equipo',
      'Soporte post-lanzamiento 30 días',
    ],
    pricingFactors: [
      'Canales: web, WhatsApp, correo',
      'Volumen de conversaciones (coste de uso de la IA y de algunos mensajes de WhatsApp)',
      'Conexiones con tus sistemas: pedidos, calendario, correo',
      'Cantidad y orden de la información de partida',
      'Complejidad del proceso a automatizar',
      'Frecuencia: bajo demanda, programada o en tiempo real',
    ],
    timeline: 'Automatizaciones: 1 a 6 semanas · Asistentes e IA: 4 a 16 semanas',
    faqs: [
      {
        question: '¿El asistente se inventa respuestas?',
        answer: 'Está configurado para responder solo con tu información. Si no encuentra la respuesta, lo dice y pasa la conversación a una persona. Revisamos contigo las primeras conversaciones.',
      },
      {
        question: '¿Puede atender en mi WhatsApp?',
        answer: 'Se conecta a través de la API de WhatsApp Business de Meta, que normalmente usa un número dedicado. Te ayudamos con la configuración y la verificación de tu empresa.',
      },
      {
        question: '¿Cuánto cuesta mantenerlo?',
        answer: 'Además de la puesta en marcha, hay un coste por uso del servicio de IA y, en WhatsApp, de algunos mensajes. Te lo estimamos según tu volumen antes de empezar.',
      },
      {
        question: '¿Qué información necesita?',
        answer: 'Lo que ya tengas: catálogo, precios, horarios, preguntas frecuentes y condiciones, en documentos, en tu web o en un Excel.',
      },
    ],
    relatedProjects: ['brookai'],
    relatedProducts: ['brookai'],
    technologies: ['Python', 'FastAPI', 'Supabase', 'pgvector', 'WhatsApp Business API', 'Pandas', 'Playwright'],
    featured: true,
  },
  {
    id: '5',
    slug: 'medios-de-comunicacion',
    title: 'Plataformas para medios de comunicación',
    description: 'Webs y apps para radio y televisión: emisión en directo, podcast y biblioteca de contenidos, con la identidad de tu medio.',
    longDescription:
      'Llevamos tu radio o tu televisión a internet: emisión en directo desde la web y el móvil, programas a la carta, podcast y una biblioteca de contenidos ordenada, todo con la identidad de tu medio.\n\nSi todavía no tienes infraestructura para emitir por internet, la planteamos desde cero contigo. Y como tu audiencia te verá sobre todo desde el teléfono, todo se diseña primero para el móvil.',
    icon: 'Radio',
    forWho: [
      'Tu audiencia quiere verte u oírte desde el móvil, también fuera del país.',
      'Tus programas se pierden después de emitirse.',
      'Tu web no refleja la imagen de tu medio o es difícil de actualizar.',
      'Quieres empezar a emitir por internet y no sabes por dónde empezar.',
    ],
    examples: [
      { title: 'Emisión en directo', description: 'Radio y televisión en directo desde la web y desde una app.' },
      { title: 'A la carta y podcast', description: 'Programas, entrevistas y podcast organizados para ver o escuchar cuando quieras.' },
      { title: 'Portal de noticias', description: 'Con un panel para que la redacción publique sin depender de un programador.' },
      { title: 'App del medio', description: 'Directo, programación, noticias y notificaciones en el móvil de tu audiencia.' },
    ],
    deliverables: [
      'Web y/o app con la identidad del medio',
      'Panel de gestión de contenidos',
      'Puesta en marcha de la emisión en directo',
      'Formación del equipo',
      'Soporte post-lanzamiento 30 días',
    ],
    pricingFactors: [
      'Web, app o ambas',
      'Directo de radio, de televisión o de los dos',
      'Tamaño de la audiencia y volumen de contenidos',
      'Si ya existe infraestructura de emisión por internet',
      'Número de idiomas',
      'Contenido existente que hay que migrar',
    ],
    timeline: 'Se define en la propuesta según el alcance',
    faqs: [
      {
        question: '¿Necesitamos servidores propios para emitir?',
        answer: 'No necesariamente. Hay servicios de emisión que se contratan por uso; te recomendamos la opción que mejor encaje con tu audiencia y tu presupuesto, o la montamos desde cero si lo prefieres.',
      },
      {
        question: '¿Se puede ver desde el extranjero?',
        answer: 'Sí. La emisión por internet llega a cualquier país, salvo que haya derechos sobre algún contenido que lo impidan.',
      },
      {
        question: '¿Quién publica los contenidos?',
        answer: 'Tu equipo, desde un panel sencillo. Lo formamos para que sea autónomo.',
      },
    ],
    relatedProjects: [],
    relatedProducts: [],
    technologies: ['Next.js', 'React', 'Flutter', 'Supabase', 'Firebase Cloud Messaging'],
    featured: false,
  },
  {
    id: '10',
    slug: 'ciberseguridad-para-negocios',
    title: 'Ciberseguridad para negocios',
    description: 'Revisamos tu web y las cuentas de tu negocio, limpiamos lo que esté infectado y dejamos puestas las protecciones básicas. También si la web no la hicimos nosotros.',
    longDescription:
      'Casi ningún ataque a un negocio pequeño va contra él en particular. Son programas que recorren internet probando puertas: una contraseña repetida, un plugin sin actualizar, la cuenta de alguien que ya no trabaja contigo. Entran donde encuentran una abierta.\n\nEmpezamos mirando cómo estás: la web, el dominio, las copias y quién tiene acceso a qué. Te entregamos un informe que se entiende sin ser informático, con lo urgente primero, y tú decides qué arreglamos.\n\nSi ya ha pasado algo, el orden cambia. Primero se cierra la web para que nadie más corra peligro, después se guarda una copia como prueba y solo entonces se limpia. Por eso, si lo sospechas, escríbenos antes de borrar nada.',
    icon: 'ShieldCheck',
    forWho: [
      'Tu web enseña cosas que no has puesto tú, o Google avisa de que es peligrosa.',
      'La web la hizo alguien hace años y nadie la ha actualizado desde entonces.',
      'No sabes cuántas personas pueden entrar en el panel, en el correo o en las redes del negocio.',
      'Guardas datos de clientes, alumnos o pacientes y no sabes si están protegidos.',
      'Han intentado estafar a alguien de tu equipo por WhatsApp o por correo.',
    ],
    examples: [
      { title: 'Revisión de seguridad', description: 'Miramos la web, el dominio, el correo y las copias, y te decimos qué está bien, qué es urgente y qué puede esperar.' },
      { title: 'Limpieza de una web infectada', description: 'Buscamos todas las piezas, las quitamos a la vez para que no vuelvan a instalarse y revisamos las puertas por las que pudieron entrar.' },
      { title: 'Cuentas y accesos', description: 'Una cuenta para cada persona, verificación en dos pasos y fuera los accesos de quien ya no está.' },
      { title: 'Copias que se pueden recuperar', description: 'Copias automáticas fuera del servidor y una prueba de recuperación, para saber que funcionan.' },
      { title: 'Formación para tu equipo', description: 'Una sesión práctica para reconocer estafas y proteger las cuentas, con los ejercicios de nuestro libro gratuito.' },
    ],
    deliverables: [
      'Informe en lenguaje claro, con lo urgente primero',
      'Lista de accesos: quién entra, dónde y con qué permiso',
      'Explicación por escrito de lo que hemos cambiado',
      'Una hoja con qué hacer y a quién llamar si pasa algo',
    ],
    pricingFactors: [
      'Tamaño de la web y con qué está hecha',
      'Si es una revisión o ya hay una infección',
      'Si existe una copia limpia de la que partir',
      'Número de cuentas y de personas con acceso',
      'Horas de formación, si la quieres',
    ],
    timeline: 'Revisión: alrededor de una semana · Limpieza: según cómo esté la web',
    faqs: [
      {
        question: 'Creo que me han hackeado la web. ¿Qué hago ahora mismo?',
        answer: 'No borres nada y no entres en el panel. Pide a tu alojamiento que la cierre desde su lado y escríbenos por WhatsApp. Los demás pasos, en orden, están en nuestra guía «¿Han hackeado tu web?».',
      },
      {
        question: '¿Necesitáis mis contraseñas?',
        answer: 'No. Nos creas una cuenta aparte y la borras cuando terminamos. Si alguien te pide la tuya, aunque diga que llama de BKLN, no se la des.',
      },
      {
        question: '¿Trabajáis con webs que no hicisteis vosotros?',
        answer: 'Sí. Te pedimos permiso por escrito, como dueño de la web, y te decimos antes de empezar qué vamos a mirar.',
      },
      {
        question: '¿Me garantizáis que no volverá a pasar?',
        answer: 'No, y desconfía de quien te lo garantice. Lo que hacemos es ponérselo mucho más difícil a quien lo intente y dejarte preparado para recuperarte pronto si ocurre.',
      },
      {
        question: '¿Hacéis pruebas de intrusión o certificaciones?',
        answer: 'No. Revisamos, limpiamos y protegemos. Si tu empresa necesita una prueba de intrusión o una certificación, te ayudamos a pedirla bien y a entender lo que te entreguen.',
      },
      {
        question: '¿Y después, quién la cuida?',
        answer: 'Puedes hacerlo tú con la lista que te dejamos, o podemos ocuparnos nosotros con una cuota de mantenimiento.',
      },
    ],
    relatedProjects: [],
    relatedProducts: [],
    relatedCourse: 'ciberseguridad-desde-cero',
    technologies: ['WordPress', 'Cloudflare', 'Google Search Console', 'Next.js', 'Supabase', 'Microsoft 365'],
    featured: false,
  },
  {
    id: '6',
    slug: 'mantenimiento-y-soporte',
    title: 'Mantenimiento y soporte',
    description: 'Cuidamos tu web o tu app después del lanzamiento, también si no la hicimos nosotros: actualizaciones, copias de seguridad, arreglos y pequeños cambios.',
    longDescription:
      'Una web o una app sin mantenimiento se va estropeando aunque nadie la toque: caducan certificados, fallan componentes desactualizados, cambian las normas de Google Play y aparecen fallos de seguridad. Nos ocupamos de que siga funcionando para que tú te dediques a tu negocio.\n\nTrabajamos con una cuota mensual o anual según lo que necesites, y también nos hacemos cargo de proyectos que hizo otro proveedor: primero revisamos en qué estado están y te decimos con claridad qué hay que arreglar.',
    icon: 'Wrench',
    forWho: [
      'Tu web o tu app la hizo alguien que ya no está disponible.',
      'No sabes si tus datos tienen copia de seguridad.',
      'Necesitas pequeños cambios de vez en cuando y no tienes a quién pedírselos.',
      'Tu web va lenta, da errores o algo ha dejado de funcionar.',
    ],
    examples: [
      { title: 'Actualizaciones y seguridad', description: 'Mantenemos al día componentes, certificados y dependencias.' },
      { title: 'Copias de seguridad', description: 'Copias periódicas de datos y archivos, y comprobación de que se pueden recuperar.' },
      { title: 'Vigilancia', description: 'Te avisamos si la web se cae o algo deja de funcionar, muchas veces antes que tus clientes.' },
      { title: 'Cambios y mejoras', description: 'Horas cada mes para cambios de textos, precios, secciones o pequeñas funciones.' },
      { title: 'Hosting y dominio', description: 'Gestionamos renovaciones y configuración para que nada caduque por despiste.' },
    ],
    deliverables: [
      'Revisión inicial del estado del proyecto',
      'Plan de mantenimiento por escrito',
      'Informe periódico del trabajo realizado',
      'Atención prioritaria ante incidencias',
    ],
    pricingFactors: [
      'Tamaño y tecnología del proyecto',
      'Estado en que lo recibimos',
      'Frecuencia de copias de seguridad y revisiones',
      'Horas de cambios incluidas cada mes',
      'Tiempo de respuesta ante incidencias',
    ],
    timeline: 'Cuota mensual o anual',
    faqs: [
      {
        question: '¿Os hacéis cargo de una web que no hicisteis vosotros?',
        answer: 'Sí. Empezamos con una revisión para ver en qué estado está y qué riesgos tiene, y a partir de ahí te proponemos un plan.',
      },
      {
        question: '¿Qué pasa si algo falla un fin de semana?',
        answer: 'Depende del plan que elijas. Los tiempos de respuesta se pactan por escrito desde el principio.',
      },
      {
        question: '¿Necesito mantenimiento si mi web es sencilla?',
        answer: 'Necesita menos, pero no cero: el dominio y el certificado caducan y los componentes se quedan viejos. Para una web sencilla suele bastar un plan ligero.',
      },
    ],
    relatedProjects: [],
    relatedProducts: [],
    relatedCourse: 'ciberseguridad-desde-cero',
    technologies: ['Vercel', 'Hostinger', 'Supabase', 'PostgreSQL', 'Next.js', 'Android'],
    featured: false,
  },
  {
    id: '7',
    slug: 'consultoria-y-formacion',
    title: 'Consultoría y formación',
    description: 'Una segunda opinión antes de invertir, revisión técnica de lo que ya tienes y formación: clases para tu equipo o para ti, también para preparar una certificación.',
    longDescription:
      'A veces no necesitas que construyamos nada, sino a alguien con experiencia que te diga si vas por buen camino. Revisamos el presupuesto de otro proveedor antes de que firmes, auditamos una web o una app que ya tienes, o te ayudamos a decidir qué tecnología conviene a tu proyecto.\n\nTambién formamos y acompañamos: al personal que va a usar un sistema nuevo, a desarrolladores que quieren mejorar sus prácticas y a quien prepara una certificación, como la de Odoo 19. Partimos de nuestros libros gratuitos y de los proyectos reales que construimos: explicamos, practicamos contigo y resolvemos tus dudas hasta que lo domines.\n\nLas clases pueden ser para una persona o para un equipo, online o presenciales, en tus instalaciones o en nuestra sede de Banapa (Malabo). El precio depende de las horas y lo acordamos contigo.',
    icon: 'Lightbulb',
    forWho: [
      'Tienes un presupuesto de otro proveedor y no sabes si es razonable.',
      'Vas a invertir en un proyecto digital y quieres decidir bien antes de empezar.',
      'Tu web o tu app falla y quieres saber por qué.',
      'Tu equipo necesita formación para aprovechar una herramienta o mejorar como desarrolladores.',
      'Preparas una certificación, como la de Odoo, y quieres hacerlo con alguien que te guíe.',
    ],
    examples: [
      { title: 'Segunda opinión de presupuestos', description: 'Revisamos alcance, precio, plazos y condiciones de una propuesta antes de que la firmes.' },
      { title: 'Auditoría técnica', description: 'Seguridad, rendimiento, calidad del código y riesgos de una web o app existente, con un informe priorizado.' },
      { title: 'Planificación de proyectos', description: 'Te ayudamos a definir alcance, prioridades y tecnología antes de pedir presupuestos.' },
      { title: 'Formación de equipos', description: 'Sesiones prácticas para el personal que usará un sistema o para equipos de desarrollo, en vuestras instalaciones, en las nuestras u online.' },
      { title: 'Preparación de certificaciones', description: 'Clases y práctica guiada para el examen de Odoo 19, con nuestro libro gratuito, simulacros y resolución de dudas, para una persona o para un equipo.' },
    ],
    deliverables: [
      'Informe con hallazgos y recomendaciones',
      'Plan de acción priorizado',
      'Clases para una persona o para un equipo, presenciales u online',
      'Seguimiento posterior (opcional)',
    ],
    pricingFactors: [
      'Revisión puntual o acompañamiento continuo',
      'Tamaño del sistema o del proyecto a revisar',
      'Número de horas o de sesiones',
      'Informe escrito o solo sesiones',
      'Online o presencial, en tus instalaciones o en las nuestras',
      'Número de personas a formar',
    ],
    timeline: '1 a 8 semanas según alcance',
    faqs: [
      {
        question: '¿Revisáis presupuestos de otras empresas aunque luego no trabajemos juntos?',
        answer: 'Sí. La revisión es un servicio en sí mismo y no te obliga a nada más.',
      },
      {
        question: '¿La formación es presencial?',
        answer: 'Como prefieras: en tus instalaciones, en nuestra sede de Banapa (Malabo) u online.',
      },
      {
        question: '¿Cuánto cuesta una formación o una clase?',
        answer: 'Depende de las horas y del número de personas. Te proponemos un plan según lo que necesites y el precio lo acordamos contigo.',
      },
      {
        question: '¿Me ayudáis a preparar la certificación de Odoo?',
        answer: 'Sí. El libro es gratuito y sirve para prepararse solo; si prefieres ir acompañado, damos clases con práctica en una base de prueba y simulacros hasta el examen.',
      },
      {
        question: '¿Formáis a desarrolladores?',
        answer: 'Sí: buenas prácticas, revisión de código y tecnologías concretas. También tienes nuestros cursos en la web.',
      },
    ],
    relatedProjects: [],
    relatedProducts: [],
    relatedCourse: 'odoo-19-certificacion-funcional',
    technologies: ['Revisión de código', 'Arquitectura', 'Seguridad', 'Rendimiento', 'DevOps'],
    featured: false,
  },
]

export const products: Product[] = [
  {
    id: '5',
    slug: 'gestescolar',
    demoData: true,
    title: 'GestEscolar',
    description: 'Sistema de gestión escolar completo para Windows — instalación, formación y manual incluidos. Funciona offline en red local.',
    longDescription:
      'GestEscolar es un sistema de gestión escolar integral listo para instalar en cualquier colegio con Windows. Cubre el ciclo académico completo: registro de alumnos con ficha médica y tutor, matrículas con seguimiento de pagos, calificaciones por trimestre, gestión de profesores y aulas, y circulares internas.\n\nFunciona completamente offline en la red local del centro — sin suscripciones a la nube, sin dependencias externas. Accesible desde cualquier equipo conectado a la red del colegio.\n\nIncluye generación de documentos listos para imprimir: carnets de estudiante, listas por aula, boletines de notas trimestrales e historial de pagos. Dos roles de usuario: Administrador y Secretaria.',
    category: 'desktop',
    pricingNote: 'Compra de licencia o licencia anual. Requiere reunión previa para definir alcance.',
    requiresMeeting: true,
    image: '/gestescolar-panel.jpg',
    screenshots: ['/gest1.png', '/gest2.png', '/gest3.png', '/gest4.png'],
    deliveryType: 'install',
    includes: [
      'Instalación remota o presencial incluida',
      'Manual de funcionamiento completo',
      '2 días de formación del personal',
      'Licencia de compra o anual, según lo que mejor encaje con el centro',
    ],
    supportPlan: {
      period: 'año',
      includes: [
        'Asistencia remota y presencial prioritaria',
        'Actualizaciones de versión gratuitas',
        'Nuevas funcionalidades sin coste adicional',
      ],
    },
    requirements: ['Windows 10 / 11', 'Python 3.10+ (instalación automática)', 'Red local para acceso multiequipo'],
  },
  {
    id: '6',
    slug: 'pasa',
    title: 'Pasa',
    description: 'Venta y control de entradas con QR para fiestas, conciertos y eventos: tu equipo registra cada entrada pagada, la envía por WhatsApp y la escanea en la puerta desde el móvil. Con el logo y los colores de tu evento.',
    longDescription:
      'Pasa es el sistema de entradas para organizadores que venden en mano: el dinero llega por pago móvil o en efectivo, y el equipo necesita llevar la cuenta, mandar las entradas y controlar la puerta sin listas en papel. Se usa desde el navegador del móvil, sin instalar nada, y se puede añadir a la pantalla de inicio como una app.\n\nCada vendedor registra la entrada en segundos: nombre, WhatsApp, tipo (VIP, general, invitado…) e importe cobrado. Pasa genera un QR único y deja escrito el mensaje de WhatsApp con el enlace a la entrada. El comprador la recibe en su chat y la enseña en la puerta, sin descargar nada.\n\nEn la puerta, el portero escanea con la cámara del móvil. La pantalla entera se pone verde si la persona pasa, o roja si la entrada ya se usó o está anulada, con vibración y sonido, y el tipo de entrada aparece en grande para saber al momento quién va a la zona VIP. Si un QR no se lee, se busca por nombre o por código. Una entrada no puede entrar dos veces, aunque dos porteros la escaneen a la vez.\n\nEl organizador ve en directo lo vendido, la caja de cada vendedor, con el efectivo y el pago móvil por separado, y cuánta gente ha entrado cada noche. Cada persona del equipo entra con su PIN y ve solo lo que le toca: el portero escanea, el vendedor registra y envía, y el administrador lo controla todo y puede quitar el acceso a alguien al momento.\n\nLa app lleva el nombre, el logo y los colores de tu evento, y sirve para eventos de una o de varias noches. Se estrenó en diciembre de 2026 en Accra (Ghana): +240 Dream Team Party la usó para vender las entradas de Crazy December y controlar la puerta las dos noches.',
    category: 'web',
    pricingNote: 'Por evento, personalizado con tu marca.',
    requiresMeeting: true,
    image: '/pasa-cover.jpg',
    screenshots: ['/pasa-1.jpg', '/pasa-2.jpg', '/pasa-3.jpg'],
    deliveryType: 'license',
    includes: [
      'Tu logo, tus colores y los tipos de entrada de tu evento',
      'Registro de entradas pagadas por pago móvil o en efectivo',
      'QR único por entrada y envío por WhatsApp con el mensaje ya escrito',
      'Escáner en el móvil del portero: verde si pasa, rojo si no, con búsqueda manual',
      'Eventos de una o de varias noches, con un acceso por noche',
      'Equipo con PIN y tres roles: administración, venta y puerta',
      'Resumen en directo: ventas, caja por vendedor y asistencia',
      'Puesta en marcha y alojamiento gestionados por BKLN',
    ],
    requirements: [
      'Móviles con cámara (Android o iPhone) y el navegador actualizado',
      'Conexión a internet en la puerta',
      'Un número de WhatsApp para enviar las entradas',
    ],
  },
  {
    id: '9',
    slug: 'brookai',
    title: 'BrookAI',
    description: 'Bot de atención al cliente con IA que aprende de tus documentos y responde en tu web y WhatsApp. Multi-tenant y revendible — un sistema, múltiples clientes, cada uno con su propia identidad.',
    longDescription:
      'BrookAI es un sistema SaaS de chatbot con inteligencia artificial construido para funcionar en producción desde el primer día. Se integra en cualquier web con un fragmento de código y en WhatsApp Business API — el mismo bot, en todos los canales donde están tus clientes.\n\nEl bot responde usando exclusivamente los documentos que tú subes: catálogos, manuales, preguntas frecuentes, listas de precios, políticas. No inventa — busca en tu propio contenido usando RAG (pgvector + LangChain) y responde con tus propias palabras. Si no sabe responder después de varios intentos, deriva la conversación automáticamente a un agente humano.\n\nCada cliente tiene su propio espacio aislado (multi-tenant): sus documentos, su configuración, su historial de conversaciones y sus métricas. Desde el panel de administración puede gestionar todo sin tocar código — subir documentos, personalizar el nombre y tono del bot, ver el historial y revisar qué preguntas no supo responder.\n\nSi eres agencia o consultor, BrookAI es revendible: puedes ofrecer el servicio a tus propios clientes bajo tu marca, con cada uno en su propio tenant y configuración independiente.\n\nStack: FastAPI (Python) · Claude API (Anthropic) · LangChain + pgvector · Supabase · Widget Vanilla JS · React + Vite · WhatsApp Business API.',
    category: 'ia',
    pricingNote: 'Planes según volumen de consultas.',
    image: '/brookai-cover.jpg',
    screenshots: ['/brookai-cover.jpg', '/brookai-logo.webp'],
    deliveryType: 'source-code',
    includes: [
      'Bot entrenado con tus documentos (PDF, TXT, URLs) — RAG con pgvector',
      'Widget JS embebible en cualquier web con un solo snippet',
      'Integración completa con WhatsApp Business API',
      'Derivación automática a agente humano cuando el bot no sabe responder',
      'Panel de administración para gestionar documentos, configuración y métricas',
      'Multi-tenant — un sistema para múltiples clientes, cada uno aislado',
      'Historial de conversaciones y análisis de preguntas sin respuesta',
      'Instalación y puesta en marcha incluidas · Formación del equipo',
    ],
    requirements: [
      'Página web o número de WhatsApp Business activo',
      'Documentos del negocio en PDF o texto plano',
      'Conexión a internet',
    ],
  },
]

export const courses: Course[] = [
  {
    id: '16',
    slug: 'ciberseguridad-desde-cero',
    title: 'Ciberseguridad desde cero',
    description: 'Libro gratuito para proteger tus cuentas, tu negocio y tu web sin saber programar: doce módulos con prácticas, un plan de seguridad para imprimir y un examen final.',
    longDescription:
      'Una clienta llama a una tienda de muebles: la web le ha pedido que pulse unas teclas para demostrar que es una persona. Dentro, alguien ha colado un plugin que se presenta como vigilante. Así empieza este libro. La tienda, de Malabo, es inventada. Los dos engaños son reales: en 2026 aparecieron en cientos de webs cuyos dueños no sabían nada.\n\nEstá escrito para cualquiera que use un móvil o lleve un negocio, sin saber programar. Son doce módulos en tres partes. En «Tú» están las contraseñas, la verificación en dos pasos, las estafas que llegan por WhatsApp, correo o teléfono y lo que cuentan tus fotos. En «Tu negocio», el wifi, el cifrado, las copias de seguridad y quién entra dónde. En «Tu web», cómo leer su código sin abrirla, por dónde entran los intrusos y qué hacer en las primeras 24 horas.\n\nCada módulo trae una práctica que se hace dentro del libro, sin instalar nada: decidir a quién le das un código, encontrar los ocho fallos de una oficina o limpiar una web infectada sin que el intruso vuelva. También te pone una tarea de verdad, «Hazlo hoy», para tu móvil o tu negocio, que lleva entre diez y cuarenta y cinco minutos. Las doce juntas forman un plan de seguridad que puedes imprimir.\n\nSi programas, cada módulo tiene un recuadro con el detalle técnico. Los datos llevan su fuente, y cuando el libro habla de leyes cita las de Guinea Ecuatorial. Lo que escribes en las prácticas no sale de tu navegador, no hay que registrarse y también puedes descargar el libro entero en PDF para leerlo sin conexión.',
    category: 'seguridad',
    thumbnail: '/course-ciberseguridad.jpg',
    duration: '12 módulos · unas 8 horas',
    level: 'principiante',
    rating: 0,
    students: 0,
    status: 'available',
    bookUrl: '/libro-ciberseguridad/index.html',
    instructor: {
      name: 'Leoncio Felipe Mitogo',
      bio: 'Fundador de BKLN Software & Systems en Malabo, donde hacemos y mantenemos webs, apps y sistemas de gestión. Autor de este libro, escrito para quien no es informático.',
      avatar: '',
    },
    modules: [
      {
        id: 'p0',
        title: 'Antes de empezar',
        duration: '10 min',
        lessons: [
          { id: 'p0-m0', title: 'El ladrón iba vestido de vigilante', duration: '10 min', isFree: true },
        ],
      },
      {
        id: 'p1',
        title: 'Parte 1 · Tú',
        duration: '2 h 15 min',
        lessons: [
          { id: 'p1-m1', title: '1. Contraseñas que aguantan', duration: '30 min', isFree: true },
          { id: 'p1-m2', title: '2. La segunda llave: la verificación en dos pasos', duration: '35 min', isFree: true },
          { id: 'p1-m3', title: '3. Que no te engañen: estafas por WhatsApp, correo y teléfono', duration: '40 min', isFree: true },
          { id: 'p1-m4', title: '4. Lo que cuentas sin querer: fotos, permisos y rastreo', duration: '30 min', isFree: true },
        ],
      },
      {
        id: 'p2',
        title: 'Parte 2 · Tu negocio',
        duration: '2 h 20 min',
        lessons: [
          { id: 'p2-m5', title: '5. Equipos y wifi', duration: '35 min', isFree: true },
          { id: 'p2-m6', title: '6. Cómo se guarda un secreto: cifrado y huellas', duration: '35 min', isFree: true },
          { id: 'p2-m7', title: '7. Copias que te salvan', duration: '35 min', isFree: true },
          { id: 'p2-m8', title: '8. Personas y permisos', duration: '35 min', isFree: true },
        ],
      },
      {
        id: 'p3',
        title: 'Parte 3 · Tu web',
        duration: '2 h 35 min',
        lessons: [
          { id: 'p3-m9', title: '9. Leer una web sin abrirla', duration: '35 min', isFree: true },
          { id: 'p3-m10', title: '10. Cómo entran: las cuatro puertas', duration: '40 min', isFree: true },
          { id: 'p3-m11', title: '11. El intruso, pieza a pieza', duration: '35 min', isFree: true },
          { id: 'p3-m12', title: '12. Las primeras 24 horas', duration: '45 min', isFree: true },
        ],
      },
      {
        id: 'fin',
        title: 'Para terminar',
        duration: '40 min',
        lessons: [
          { id: 'fin-plan', title: 'Tu plan de seguridad', duration: '10 min', isFree: true },
          { id: 'fin-examen', title: 'Examen final de 30 preguntas', duration: '30 min', isFree: true },
          { id: 'fin-recursos', title: 'Glosario y recursos gratuitos', duration: 'Consulta', isFree: true },
        ],
      },
    ],
    includes: [
      '12 módulos en tres partes: tú, tu negocio y tu web',
      '12 prácticas dentro del libro, sin instalar nada',
      '12 tareas «Hazlo hoy» y un plan de seguridad para imprimir',
      '75 preguntas de repaso y un examen final de 30, con cada respuesta explicada',
      'Recuadros «Por dentro» para quien programa',
      'Glosario y recursos gratuitos para seguir aprendiendo',
      'Versión PDF para leer sin conexión',
      'Gratis y sin registro: el progreso se guarda en tu navegador',
    ],
  },
  {
    id: '1',
    slug: 'python-desde-cero',
    title: 'Python desde cero · Serie completa',
    description: 'Aprende Python de cero hasta proyectos reales: web, bases de datos, APIs, análisis de datos, testing y Python profesional. Serie completa en tres libros interactivos.',
    longDescription:
      'Un curso completo de Python en español pensado para quien nunca ha programado. Nada de ejemplos de juguete — cada concepto se explica con situaciones reales y se practica con ejercicios ejecutables directamente en el navegador.\n\nLa serie se divide en tres libros: Libro 1 cubre los fundamentos (variables, funciones, listas, cadenas de texto y un proyecto final); Libro 2 profundiza en estructura y organización (POO, manejo de errores, archivos, módulos, comprensiones y un proyecto real); Libro 3 lleva el código al mundo real (web y scraping, SQLite, APIs REST, análisis de datos con Pandas, automatización, testing con unittest y Python profesional con dataclasses, ABCs y logging).\n\nLos 24 módulos están disponibles ahora mismo, sin necesidad de registro. Cada módulo incluye explicaciones en español, ejemplos de código comentados, quizzes de comprensión y ejercicios con intérprete de Python integrado en el navegador.',
    category: 'python',
    thumbnail: '/course-python.jpg',
    duration: '3 libros · serie completa',
    level: 'principiante',
    rating: 0,
    students: 0,
    status: 'available',
    bookUrl: '/libro/index.html',
    instructor: {
      name: 'BKLN Software',
      bio: 'Desarrolladores con experiencia real en proyectos comerciales: apps Android, marketplaces, APIs, automatización e IA. Enseñamos lo que usamos.',
      avatar: '',
    },
    modules: [
      {
        id: 'l1-parte1',
        title: 'Libro 1 · Primeros pasos',
        duration: '≈ 4h de lectura',
        lessons: [
          { id: 'l1-m1', title: '¿Qué es programar?', duration: '≈ 35min', isFree: true },
          { id: 'l1-m2', title: 'Variables y tipos de datos', duration: '≈ 40min', isFree: true },
          { id: 'l1-m3', title: 'Operadores y expresiones', duration: '≈ 35min', isFree: true },
        ],
      },
      {
        id: 'l1-parte2',
        title: 'Libro 1 · Lógica y control',
        duration: '≈ 3h de lectura',
        lessons: [
          { id: 'l1-m4', title: 'Control de flujo', duration: '≈ 45min', isFree: true },
          { id: 'l1-m5', title: 'Funciones', duration: '≈ 50min', isFree: true },
        ],
      },
      {
        id: 'l1-parte3',
        title: 'Libro 1 · Estructuras de datos',
        duration: '≈ 3h de lectura',
        lessons: [
          { id: 'l1-m6', title: 'Listas y tuplas', duration: '≈ 45min', isFree: true },
          { id: 'l1-m7', title: 'Cadenas de texto', duration: '≈ 40min', isFree: true },
          { id: 'l1-m8', title: 'Proyecto final básico', duration: '≈ 50min', isFree: true },
        ],
      },
      {
        id: 'l2',
        title: 'Libro 2 · Python intermedio',
        duration: '≈ 6h de lectura',
        lessons: [
          { id: 'l2-m1', title: 'Diccionarios y conjuntos', duration: '≈ 40min', isFree: true },
          { id: 'l2-m2', title: 'Funciones avanzadas', duration: '≈ 45min', isFree: true },
          { id: 'l2-m3', title: 'Programación orientada a objetos', duration: '≈ 50min', isFree: true },
          { id: 'l2-m4', title: 'Manejo de errores', duration: '≈ 40min', isFree: true },
          { id: 'l2-m5', title: 'Archivos y datos', duration: '≈ 45min', isFree: true },
          { id: 'l2-m6', title: 'Módulos y paquetes', duration: '≈ 40min', isFree: true },
          { id: 'l2-m7', title: 'Comprensiones e iteradores', duration: '≈ 40min', isFree: true },
          { id: 'l2-m8', title: 'Proyecto final intermedio', duration: '≈ 60min', isFree: true },
        ],
      },
      {
        id: 'l3',
        title: 'Libro 3 · Python avanzado',
        duration: '≈ 7h de lectura',
        lessons: [
          { id: 'l3-m1', title: 'Python y la web', duration: '≈ 45min', isFree: true },
          { id: 'l3-m2', title: 'Bases de datos', duration: '≈ 45min', isFree: true },
          { id: 'l3-m3', title: 'APIs y servicios externos', duration: '≈ 50min', isFree: true },
          { id: 'l3-m4', title: 'Análisis de datos', duration: '≈ 50min', isFree: true },
          { id: 'l3-m5', title: 'Automatización', duration: '≈ 45min', isFree: true },
          { id: 'l3-m6', title: 'Testing y calidad', duration: '≈ 45min', isFree: true },
          { id: 'l3-m7', title: 'Python profesional', duration: '≈ 50min', isFree: true },
          { id: 'l3-m8', title: 'Proyecto final avanzado', duration: '≈ 60min', isFree: true },
        ],
      },
    ],
    includes: [
      '3 libros completos · 24 módulos disponibles ahora',
      'Intérprete de Python integrado en el navegador',
      'Quizzes de comprensión por capítulo',
      'Modo oscuro, ajuste de fuente y densidad',
      'Versión PDF para leer sin conexión',
      'Sin registro — acceso de por vida',
    ],
  },
  {
    id: '2',
    slug: 'desarrollo-web-fullstack',
    title: 'Desarrollo Web Full Stack con Next.js',
    description: 'Construye aplicaciones web de producción con Next.js, Supabase y TypeScript.',
    longDescription:
      'Aprende a construir aplicaciones web modernas con el stack más demandado: Next.js, React, TypeScript, Tailwind CSS y Supabase. Crearás proyectos reales con autenticación, base de datos y despliegue incluidos.',
    category: 'web',
    thumbnail: '/course-web.jpg',
    duration: 'próximamente',
    level: 'intermedio',
    rating: 0,
    students: 0,
    status: 'coming-soon',
    instructor: {
      name: 'BKLN Software',
      bio: '',
      avatar: '',
    },
    modules: [],
    includes: [],
  },
  {
    id: '3',
    slug: 'ia-machine-learning-python',
    title: 'IA y Machine Learning con Python',
    description: 'NumPy, Pandas, Matplotlib, scikit-learn y tus primeros modelos predictivos — ejecutable en el navegador.',
    longDescription:
      'Un curso práctico en dos libros: fundamentos del ecosistema científico de Python y algoritmos de ML clásicos. Todo el código se ejecuta en el navegador — sin instalar nada. El Libro III, sobre deep learning, está en preparación.',
    category: 'ia-ml',
    thumbnail: '/course-ia.jpg',
    duration: '2 libros · 16 módulos',
    level: 'intermedio',
    rating: 0,
    students: 0,
    status: 'available',
    bookUrl: '/libro-ia/index.html',
    instructor: {
      name: 'Leoncio Felipe Mitogo',
      bio: 'Ingeniero de software. Programa aplicaciones y sistemas de datos desde 2020. Fundador de BKLN Software & Systems en Malabo.',
      avatar: '',
    },
    modules: [
      {
        id: 'l1',
        title: 'Libro I — Fundamentos',
        duration: '8 módulos',
        lessons: [
          { id: 'l1-m1', title: '¿Qué es la IA?', duration: '20 min', isFree: true },
          { id: 'l1-m2', title: 'NumPy — vectores y matrices', duration: '30 min', isFree: true },
          { id: 'l1-m3', title: 'Pandas — datos en tablas', duration: '35 min', isFree: true },
          { id: 'l1-m4', title: 'Matplotlib — ver para entender', duration: '30 min', isFree: true },
          { id: 'l1-m5', title: 'Regresión lineal', duration: '40 min', isFree: true },
          { id: 'l1-m6', title: 'Clasificación — KNN', duration: '35 min', isFree: true },
          { id: 'l1-m7', title: 'Árboles de decisión y Random Forest', duration: '40 min', isFree: true },
          { id: 'l1-m8', title: 'Evaluación de modelos', duration: '35 min', isFree: true },
        ],
      },
      {
        id: 'l2',
        title: 'Libro II — Intermedio',
        duration: '8 módulos',
        lessons: [
          { id: 'l2-m1', title: 'Preprocesamiento de datos', duration: '40 min', isFree: true },
          { id: 'l2-m2', title: 'Regresión con regularización', duration: '35 min', isFree: true },
          { id: 'l2-m3', title: 'Máquinas de soporte vectorial', duration: '40 min', isFree: true },
          { id: 'l2-m4', title: 'Clustering sin etiquetas', duration: '35 min', isFree: true },
          { id: 'l2-m5', title: 'PCA y reducción de dimensiones', duration: '35 min', isFree: true },
          { id: 'l2-m6', title: 'Selección de características', duration: '30 min', isFree: true },
          { id: 'l2-m7', title: 'Pipelines y automatización', duration: '40 min', isFree: true },
          { id: 'l2-m8', title: 'Proyecto: sistema de recomendación', duration: '60 min', isFree: true },
        ],
      },
    ],
    includes: [
      'Código Python ejecutable directamente en el navegador',
      'NumPy, Pandas, Matplotlib y scikit-learn integrados',
      'Gráficos matplotlib renderizados en tiempo real',
      '16 módulos con quizzes y ejercicios prácticos',
      'Seguimiento de progreso sin registro',
      'Versión PDF para leer sin conexión',
      'Acceso inmediato · sin crear cuenta',
    ],
  },
  {
    id: '4',
    slug: 'android-kotlin-jetpack',
    title: 'Apps Android con Kotlin y Jetpack Compose',
    description: 'Crea apps Android modernas desde cero: interfaz con Jetpack Compose, Room, Retrofit y publicación en Google Play.',
    longDescription:
      'Aprende a desarrollar aplicaciones Android profesionales con Kotlin y Jetpack Compose. Desde la primera pantalla hasta la publicación en Google Play — con arquitectura limpia, base de datos local, consumo de APIs y autenticación.',
    category: 'android',
    thumbnail: '/course-android.jpg',
    duration: 'próximamente',
    level: 'principiante',
    rating: 0,
    students: 0,
    status: 'coming-soon',
    instructor: {
      name: 'BKLN Software',
      bio: '',
      avatar: '',
    },
    modules: [],
    includes: [],
  },
  {
    id: '5',
    slug: 'sql-bases-de-datos',
    title: 'SQL y Bases de Datos para Desarrolladores',
    description: 'Domina SQL, diseño de bases de datos relacionales y PostgreSQL. Lo que todo desarrollador debería saber.',
    longDescription:
      'Un curso práctico de SQL y diseño de bases de datos para desarrolladores. Aprenderás desde SELECT hasta procedimientos almacenados, índices, transacciones y cómo estructurar datos para aplicaciones reales con PostgreSQL.',
    category: 'databases',
    thumbnail: '/course-sql.jpg',
    duration: 'próximamente',
    level: 'principiante',
    rating: 0,
    students: 0,
    status: 'coming-soon',
    instructor: {
      name: 'BKLN Software',
      bio: '',
      avatar: '',
    },
    modules: [],
    includes: [],
  },
  {
    id: '6',
    slug: 'az-900-azure-fundamentals',
    title: 'AZ-900: Microsoft Azure Fundamentals',
    description: 'Prepárate para la certificación AZ-900 con un libro interactivo: conceptos de la nube, arquitectura y servicios de Azure, gestión y gobernanza — con quizzes y un simulacro de examen completo.',
    longDescription:
      'El AZ-900 (Microsoft Certified: Azure Fundamentals) es la certificación de entrada al ecosistema Azure. No requiere experiencia previa ni conocimientos técnicos profundos: mide que comprendas los conceptos de la nube, los servicios principales de Azure y cómo se gestiona y gobierna la plataforma.\n\nEl libro se organiza en tres partes: Parte I cubre los conceptos fundamentales de la nube (qué es, modelos de servicio IaaS/PaaS/SaaS, modelos de despliegue, beneficios y el modelo de responsabilidad compartida); Parte II entra en la arquitectura y los servicios core de Azure (regiones y zonas, jerarquía de recursos, cómputo, redes, almacenamiento e identidad con Entra ID); Parte III se centra en gestión y gobernanza (costes, cumplimiento, herramientas de gestión y supervisión).\n\nLos 15 módulos están disponibles ahora mismo, sin necesidad de registro. Cada uno incluye quizzes interactivos que revelan la respuesta correcta con su explicación, y tu progreso se guarda automáticamente en el navegador. El libro cierra con un simulacro de examen completo, un glosario de términos y consejos para el día del examen.',
    category: 'cloud',
    thumbnail: '/course-az900.webp',
    duration: '15 módulos + simulacro',
    level: 'principiante',
    rating: 0,
    students: 0,
    status: 'available',
    bookUrl: '/libro-az900/index.html',
    instructor: {
      name: 'BKLN Software',
      bio: 'Desarrolladores con experiencia real en proyectos comerciales: apps Android, marketplaces, APIs, automatización e IA. Enseñamos lo que usamos.',
      avatar: '',
    },
    modules: [
      {
        id: 'p1',
        title: 'Parte I · Conceptos de la nube',
        duration: '≈ 1h 42min de lectura',
        lessons: [
          { id: 'p1-m1', title: '¿Qué es la nube?', duration: '18 min', isFree: true },
          { id: 'p1-m2', title: 'IaaS, PaaS y SaaS', duration: '22 min', isFree: true },
          { id: 'p1-m3', title: 'Modelos de despliegue', duration: '20 min', isFree: true },
          { id: 'p1-m4', title: 'Beneficios de la nube', duration: '22 min', isFree: true },
          { id: 'p1-m5', title: 'CapEx, OpEx y responsabilidad', duration: '20 min', isFree: true },
        ],
      },
      {
        id: 'p2',
        title: 'Parte II · Arquitectura y servicios',
        duration: '≈ 2h 20min de lectura',
        lessons: [
          { id: 'p2-m1', title: 'Regiones y zonas', duration: '22 min', isFree: true },
          { id: 'p2-m2', title: 'Jerarquía de recursos', duration: '20 min', isFree: true },
          { id: 'p2-m3', title: 'Servicios de cómputo', duration: '26 min', isFree: true },
          { id: 'p2-m4', title: 'Redes', duration: '24 min', isFree: true },
          { id: 'p2-m5', title: 'Almacenamiento', duration: '24 min', isFree: true },
          { id: 'p2-m6', title: 'Identidad (Entra ID)', duration: '24 min', isFree: true },
        ],
      },
      {
        id: 'p3',
        title: 'Parte III · Gestión y gobernanza',
        duration: '≈ 1h 24min de lectura',
        lessons: [
          { id: 'p3-m1', title: 'Gestión de costes', duration: '22 min', isFree: true },
          { id: 'p3-m2', title: 'Gobernanza y cumplimiento', duration: '22 min', isFree: true },
          { id: 'p3-m3', title: 'Herramientas de gestión', duration: '20 min', isFree: true },
          { id: 'p3-m4', title: 'Supervisión', duration: '20 min', isFree: true },
        ],
      },
      {
        id: 'extra',
        title: 'Evaluación y recursos',
        duration: '≈ 38min',
        lessons: [
          { id: 'extra-m1', title: 'Simulacro de examen', duration: '30 min', isFree: true },
          { id: 'extra-m2', title: 'Glosario de términos', duration: '—', isFree: true },
          { id: 'extra-m3', title: 'Consejos para el día del examen', duration: '8 min', isFree: true },
        ],
      },
    ],
    includes: [
      '15 módulos organizados en 3 partes + simulacro de examen final',
      'Quizzes interactivos con explicación de cada respuesta',
      'Glosario de términos y consejos para el día del examen',
      'Seguimiento de progreso guardado automáticamente en el navegador',
      'Versión PDF para leer sin conexión',
      'Sin registro — acceso de por vida',
    ],
  },
  {
    id: '15',
    slug: 'odoo-19-certificacion-funcional',
    title: 'Odoo 19: certificación funcional',
    description: 'Prepara el examen Odoo 19 Functional Certification con un libro gratuito: lo que entra, cómo puntúa, las rutas de menú en español y en inglés, 146 preguntas de práctica y un simulacro cronometrado.',
    longDescription:
      'El Odoo 19 Functional Certification es el examen oficial de Odoo para quien configura y usa el sistema: 120 preguntas en hora y media, sin programación, y hace falta un 70 % para aprobar. Cada fallo resta medio punto, así que también cuenta saber cuándo dejar una pregunta en blanco.\n\nYa existe el examen de la versión 20, con un temario algo distinto. Aquí preparas el de la 19: mira en la web de Odoo cuál te conviene antes de pagar.\n\nEste libro ordena la documentación oficial para el examen. Repasa las apps que entran, de Ventas, Compras, Inventario y Contabilidad a Fabricación, CRM, Proyecto, RR. HH., la web, el marketing, Studio y la IA de Odoo 19, con las rutas de menú tal como salen en pantalla en español y su nombre en inglés. Los ejemplos usan una empresa inventada, un taller de muebles de Malabo, para que cada concepto se vea aplicado.\n\nCada capítulo acaba con preguntas de práctica que se corrigen como en el examen real (+1, −½, 0). Hay un simulacro cronometrado de 120 preguntas en 90 minutos, un repaso de fallos y un plan de estudio de 21 días. El progreso se guarda en tu navegador, sin registro, y también puedes descargarlo en PDF para leer sin conexión.\n\nEs una guía independiente: no es material oficial de Odoo ni tiene relación con Odoo S.A. Las preguntas son originales, no del examen real.',
    category: 'erp',
    thumbnail: '/course-odoo19.webp',
    duration: '18 capítulos · plan de 21 días',
    level: 'intermedio',
    rating: 0,
    students: 0,
    status: 'available',
    bookUrl: '/libro-odoo19/index.html',
    instructor: {
      name: 'Leoncio Felipe Mitogo',
      bio: 'Fundador de BKLN Software & Systems en Malabo, donde implantamos Odoo con la localización de Guinea Ecuatorial. Escribió este libro para preparar su propia certificación.',
      avatar: '',
    },
    modules: [
      {
        id: 'p0',
        title: 'Antes de empezar',
        duration: 'Día 1',
        lessons: [
          { id: 'p0-c0', title: 'Cómo usar este libro', duration: 'Día 1', isFree: true },
          { id: 'p0-c1', title: 'El examen por dentro', duration: 'Día 1', isFree: true },
          { id: 'p0-c2', title: 'El plan de 21 días', duration: 'Días 1 a 21', isFree: true },
        ],
      },
      {
        id: 'p1',
        title: 'Bases y apps del día a día',
        duration: 'Días 1 a 5',
        lessons: [
          { id: 'p1-c3', title: 'Fundamentos de la plataforma', duration: 'Día 1', isFree: true },
          { id: 'p1-c4', title: 'Ventas', duration: 'Día 2', isFree: true },
          { id: 'p1-c5', title: 'Compras', duration: 'Día 2', isFree: true },
          { id: 'p1-c6', title: 'Inventario', duration: 'Días 3 y 4', isFree: true },
          { id: 'p1-c7', title: 'Punto de venta', duration: 'Día 4', isFree: true },
        ],
      },
      {
        id: 'p2',
        title: 'Más apps del examen',
        duration: 'Días 6 a 18',
        lessons: [
          { id: 'p2-c8', title: 'Contabilidad', duration: 'Días 6, 7 y 8', isFree: true },
          { id: 'p2-c9', title: 'Fabricación', duration: 'Días 9 y 10', isFree: true },
          { id: 'p2-c10', title: 'CRM', duration: 'Días 10 y 11', isFree: true },
          { id: 'p2-c11', title: 'Proyecto y partes de horas', duration: 'Días 11 y 12', isFree: true },
          { id: 'p2-c12', title: 'Recursos humanos', duration: 'Días 12 y 13', isFree: true },
          { id: 'p2-c13', title: 'Sitio web y comercio electrónico', duration: 'Días 15 y 16', isFree: true },
          { id: 'p2-c14', title: 'Marketing y encuestas', duration: 'Días 16 y 17', isFree: true },
          { id: 'p2-c15', title: 'Studio, Hoja de cálculo, Información e IA', duration: 'Días 17 y 18', isFree: true },
        ],
      },
      {
        id: 'p3',
        title: 'Para el día del examen',
        duration: 'Días 18 a 21',
        lessons: [
          { id: 'p3-c16', title: 'Chuleta final y trampas frecuentes', duration: 'Días 18 y 21', isFree: true },
          { id: 'p3-c17', title: 'Glosario español–inglés', duration: 'Consulta', isFree: true },
          { id: 'p3-c18', title: 'Simulacro de 120 preguntas', duration: '90 min', isFree: true },
        ],
      },
    ],
    includes: [
      '18 capítulos con las rutas de menú en español y en inglés',
      '146 preguntas de práctica corregidas como en el examen (+1, −½, 0)',
      'Simulacro cronometrado de 120 preguntas en 90 minutos y repaso de fallos',
      'Plan de estudio de 21 días y glosario español–inglés',
      'Versión PDF para leer sin conexión',
      'Gratis y sin registro: el progreso se guarda en tu navegador',
    ],
  },
  {
    id: '7',
    slug: 'flutter-supabase-aplicaciones-reales',
    title: 'Flutter y Supabase para aplicaciones reales',
    description: 'Construye una aplicación multiplataforma con autenticación, base de datos, permisos, Realtime y lógica server-side.',
    longDescription:
      'Formación práctica basada en los problemas que aparecen al construir productos móviles de verdad: varios tipos de usuario, datos compartidos, permisos, sincronización y conectividad irregular.\n\nAprenderás a organizar una aplicación Flutter con Riverpod, conectar Supabase de forma segura y diseñar flujos donde la lógica crítica vive en el servidor. El recorrido incluye autenticación, PostgreSQL, Row Level Security, Storage, Realtime y Edge Functions.\n\nEl objetivo no es completar pantallas aisladas, sino entender cómo construir un producto mantenible que pueda crecer desde un prototipo hasta una operación real.',
    category: 'android',
    thumbnail: '/course-android.jpg',
    duration: 'Taller práctico · 8 módulos',
    level: 'intermedio',
    rating: 0,
    students: 0,
    status: 'coming-soon',
    instructor: {
      name: 'BKLN Software',
      bio: 'Formación creada desde proyectos reales de aplicaciones móviles, plataformas multi-rol y backends con Supabase.',
      avatar: '',
    },
    modules: [
      {
        id: 'flutter-1',
        title: 'Arquitectura y estado',
        duration: '2 módulos',
        lessons: [
          { id: 'flutter-1-1', title: 'Estructura de una app Flutter mantenible', duration: '30 min', isFree: true },
          { id: 'flutter-1-2', title: 'Riverpod y contratos compartidos', duration: '35 min', isFree: true },
        ],
      },
      {
        id: 'flutter-2',
        title: 'Supabase seguro',
        duration: '3 módulos',
        lessons: [
          { id: 'flutter-2-1', title: 'Auth y perfiles por rol', duration: '35 min', isFree: true },
          { id: 'flutter-2-2', title: 'PostgreSQL y Row Level Security', duration: '45 min', isFree: true },
          { id: 'flutter-2-3', title: 'Storage y archivos privados', duration: '30 min', isFree: true },
        ],
      },
      {
        id: 'flutter-3',
        title: 'Tiempo real y producción',
        duration: '3 módulos',
        lessons: [
          { id: 'flutter-3-1', title: 'Realtime sin polling', duration: '35 min', isFree: true },
          { id: 'flutter-3-2', title: 'Edge Functions y lógica crítica', duration: '45 min', isFree: true },
          { id: 'flutter-3-3', title: 'Proyecto final: flujo multi-rol', duration: '60 min', isFree: true },
        ],
      },
    ],
    includes: [
      '8 módulos con ejemplos de arquitectura',
      'Supabase Auth, PostgreSQL, RLS, Storage y Realtime',
      'Ejercicios sobre flujos multi-rol y conectividad variable',
    ],
  },
  {
    id: '8',
    slug: 'android-kotlin-pos-hardware',
    title: 'Android con Kotlin: apps conectadas a hardware',
    description: 'Diseña aplicaciones Android robustas para terminales, impresión, sincronización local y operaciones sensibles.',
    longDescription:
      'Una formación orientada a quienes necesitan que una aplicación Android siga siendo útil fuera de una conexión perfecta y pueda comunicarse con dispositivos físicos.\n\nTrabajaremos con Kotlin, Jetpack Compose, Room, Retrofit y WorkManager para construir flujos offline-first, colas de sincronización y estados de operación claros. También revisaremos cómo integrar SDKs de hardware, manejar errores y separar la detección de un dispositivo de la confirmación real de una operación.\n\nEl curso pone el foco en decisiones de ingeniería: qué debe validarse en servidor, cómo evitar duplicados y cómo probar una integración física sin confundir una lectura con una transacción confirmada.',
    category: 'android',
    thumbnail: '/course-android.jpg',
    duration: 'Taller práctico · 8 módulos',
    level: 'avanzado',
    rating: 0,
    students: 0,
    status: 'coming-soon',
    instructor: {
      name: 'BKLN Software',
      bio: 'Contenido basado en integraciones Android verificadas con terminales, impresoras, NFC y backends remotos.',
      avatar: '',
    },
    modules: [
      {
        id: 'hardware-1',
        title: 'Base de la aplicación',
        duration: '2 módulos',
        lessons: [
          { id: 'hardware-1-1', title: 'Compose, navegación y estados de operación', duration: '35 min', isFree: true },
          { id: 'hardware-1-2', title: 'Room y modelo offline-first', duration: '45 min', isFree: true },
        ],
      },
      {
        id: 'hardware-2',
        title: 'Sincronización y backend',
        duration: '3 módulos',
        lessons: [
          { id: 'hardware-2-1', title: 'Retrofit y errores de red', duration: '30 min', isFree: true },
          { id: 'hardware-2-2', title: 'WorkManager y colas idempotentes', duration: '45 min', isFree: true },
          { id: 'hardware-2-3', title: 'Validación server-side y permisos', duration: '40 min', isFree: true },
        ],
      },
      {
        id: 'hardware-3',
        title: 'Hardware y pruebas',
        duration: '3 módulos',
        lessons: [
          { id: 'hardware-3-1', title: 'Impresoras y SDKs propietarios', duration: '35 min', isFree: true },
          { id: 'hardware-3-2', title: 'NFC, EMV y límites de una integración', duration: '45 min', isFree: true },
          { id: 'hardware-3-3', title: 'Proyecto final: terminal operativo', duration: '60 min', isFree: true },
        ],
      },
    ],
    includes: [
      '8 módulos sobre Android offline-first',
      'Room, Retrofit, WorkManager y Jetpack Compose',
      'Integración responsable con impresión y NFC',
    ],
  },
]

const showDrafts = process.env.NODE_ENV !== 'production'

// Solo se muestran los cursos con libro publicado; el resto se queda aquí hasta que tenga contenido.
// Los borradores, como en las guías, solo aparecen en desarrollo.
export const publishedCourses = courses.filter((c) => c.status === 'available' && c.bookUrl && (showDrafts || !c.draft))

export const projects: Project[] = [
  {
    id: '14',
    slug: 'bkln-marketplace',
    title: 'BKLN Marketplace',
    description: 'Web de anuncios clasificados para toda Guinea Ecuatorial: compra y venta entre particulares y negocios, chat en tiempo real, tiendas Premium y panel de moderación. Pensada para el móvil y para conexiones lentas.',
    longDescription:
      'En Guinea Ecuatorial no había una web de compraventa pensada para su mercado: precios en francos CFA, compradores que entran casi siempre desde el móvil y muy pocos pagos con tarjeta. BKLN Marketplace es nuestro propio producto para cubrir ese hueco: anuncios de todo tipo, de coches y pisos a móviles, muebles o servicios, en Malabo, Bata y el resto del país.\n\nCualquiera puede ver los anuncios sin crear una cuenta. Con una cuenta se publica en cuatro pasos desde el móvil, se guardan favoritos y se habla con el vendedor en un chat con fotos que funciona en tiempo real, sin dar el número de teléfono. Si el vendedor quiere, aparece también un botón de WhatsApp, pero solo para usuarios con sesión: el teléfono nunca es público ni sale en Google.\n\nHay dos planes. El Normal es gratis. El Premium, de 1 a 12 meses, da más anuncios a la vez, más fotos, un sitio en «Destacados» y una tienda con dirección propia. Como casi nadie paga con tarjeta, Premium se paga en nuestra oficina de Malabo o, desde fuera, por una agencia de envío de dinero, y lo activamos desde el panel de administración. La plataforma está preparada para añadir el pago por móvil más adelante.\n\nPara que el sitio sea de confianza, cualquier usuario puede denunciar un anuncio o una conversación: con tres denuncias, el anuncio se oculta solo hasta que lo revisa un moderador. Los anuncios con términos prohibidos no se publican, y el panel recoge los pagos, las denuncias y los usuarios, con un registro de cada acción.\n\nTodo está pensado para un Android sencillo con 3G: las fotos se comprimen en el propio móvil antes de subirlas, cada pantalla llega del servidor en un solo viaje y la web se puede instalar en la pantalla de inicio como una app, con avisos de los mensajes nuevos. Más de 500 comprobaciones automáticas recorren sus flujos reales, de registrarse a moderar desde el panel.',
    category: 'web',
    sector: 'Compraventa y anuncios',
    tagline: 'Anuncios para todo el país, pensados para un Android sencillo con 3G: fotos comprimidas en el propio móvil y chat sin dar el teléfono.',
    status: 'En desarrollo',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Realtime', 'Web Push', 'Vercel', 'Playwright'],
    image: '/marketplace-cover.jpg',
    gallery: ['/marketplace-cover.jpg', '/marketplace-buscar.jpg', '/marketplace-chat.jpg', '/marketplace-premium.jpg'],
    year: 2026,
    liveUrl: 'https://www.bklnmarketplace.com',
    challenges: [
      'Usuarios con móviles de gama baja y conexiones 3G lentas y caras: cada foto y cada viaje al servidor cuentan',
      'Poner en contacto a compradores y vendedores sin exponer su número de teléfono',
      'Cobrar un plan de pago en un mercado donde casi nadie usa tarjeta',
      'Mantener el sitio limpio de estafas, anuncios prohibidos y spam sin un equipo de moderación grande',
    ],
    solutions: [
      'Fotos convertidas a WebP y reducidas en el propio móvil, sin datos de ubicación; páginas que se generan en el servidor con los datos pedidos en paralelo',
      'Chat interno en tiempo real con fotos y avisos push; el botón de WhatsApp solo se ve con sesión iniciada y si el vendedor lo activa',
      'Pago en oficina o por agencia de envío y activación desde el panel, con los límites de cada plan en una configuración editable y no en el código',
      'Denuncias con ocultado automático a la tercera, términos prohibidos por palabras completas, bloqueos y permisos comprobados en la propia base de datos (Row Level Security)',
    ],
  },
  {
    id: '15',
    slug: 'bkln-en-odoo',
    title: 'BKLN en Odoo',
    description: 'Llevamos nuestra propia empresa en Odoo, con la contabilidad de Guinea Ecuatorial, y tenemos una empresa de demostración completa: compras importadas con su coste real, almacenes en Malabo y Bata, ventas, facturas, proyectos por horas y mantenimiento.',
    longDescription:
      'Antes de implantar Odoo en una organización, lo usamos en la nuestra. BKLN Software & Systems se gestiona en Odoo con la localización oficial de Guinea Ecuatorial: el plan contable SYSCOHADA, el IVA y el franco CFA como moneda principal, con el euro a su paridad fija y el dólar a su tipo de cambio para las compras de fuera.\n\nAl lado tenemos una empresa de demostración que compra, almacena y vende, y que enseñamos en vivo a quien lo pida, para que vea cómo sería su día a día antes de decidir. Una oportunidad entra en el CRM, pasa a presupuesto y a pedido, el almacén entrega y la factura sale sola. Lo cobrado y lo pendiente están siempre a la vista.\n\nDonde más se nota es en el coste de lo importado. El flete, la aduana y el transporte desde el puerto llegan en facturas distintas, a veces semanas después de la compra. Odoo los reparte sobre la mercancía recibida y actualiza el coste de cada producto: en la demostración, un portátil comprado por 410.000 FCFA cuesta en realidad 544.436 FCFA puesto en el almacén. Los márgenes se calculan con esa cifra, no con el precio de compra.\n\nEl stock se lleva por almacén, en Malabo y en Bata, con número de serie para los equipos que lo necesitan. Los servicios se facturan por lo hecho: al confirmar un pedido de instalación se crea el proyecto, el equipo apunta sus horas en cada tarea y la factura recoge las horas reales (42 de las 60 presupuestadas en el ejemplo). El mismo sistema programa el mantenimiento de generadores, vehículos y servidores, y recoge los gastos de desplazamiento del personal con su aprobación.\n\nNo cargamos los datos a mano: los metemos con programas que comprueban cada paso, igual que cuando pasamos a Odoo los Excel de un cliente. Las capturas son de nuestro Odoo con datos de demostración: los clientes, productos, importes y personas son inventados.',
    category: 'erp',
    sector: 'Gestión empresarial (ERP)',
    relatedCourse: 'odoo-19-certificacion-funcional',
    tagline: 'Compras importadas con su coste real, almacenes en Malabo y Bata, y la contabilidad de Guinea Ecuatorial en un solo sistema.',
    technologies: ['Odoo 20', 'Python', 'PostgreSQL', 'XML-RPC', 'SYSCOHADA'],
    image: '/odoo-cover.jpg',
    gallery: ['/odoo-cover.jpg', '/odoo-crm.jpg', '/odoo-venta.jpg', '/odoo-compra.jpg', '/odoo-costes-destino.jpg', '/odoo-existencias.jpg', '/odoo-proyecto.jpg', '/odoo-mantenimiento.jpg'],
    year: 2026,
    challenges: [
      'Contabilidad de Guinea Ecuatorial (SYSCOHADA, IVA, francos CFA) con proveedores que facturan en euros y en dólares',
      'Conocer el coste real de lo importado cuando el flete, la aduana y el transporte llegan en facturas distintas y semanas después',
      'Dos almacenes en ciudades distintas y equipos que hay que seguir uno a uno por número de serie',
      'Facturar los servicios por las horas realmente trabajadas, sin hojas de Excel paralelas',
      'Cargar datos maestros y documentos sin errores de tecleo y de forma repetible',
    ],
    solutions: [
      'Localización oficial de Guinea Ecuatorial; euro con la paridad fija de 655,957 FCFA y dólar con tipo de cambio por fecha',
      'Costes en destino repartidos por valor o por cantidad sobre cada recepción, con coste promedio por producto',
      'Un almacén por ciudad con traspasos internos, recepciones y entregas, y números de serie desde la recepción',
      'Servicios que crean su proyecto al confirmar el pedido; las horas de las tareas pasan solas a la factura',
      'Datos y documentos cargados por XML-RPC con scripts idempotentes que comprueban cada paso',
    ],
  },
  {
    id: '8',
    slug: 'pasa',
    title: 'Entradas para Crazy December',
    description: 'Venta y control de entradas con QR para Crazy December, las dos fiestas que +240 Dream Team Party celebró en Accra (Ghana) en diciembre de 2026: cada vendedor registraba el cobro, el comprador recibía la entrada por WhatsApp y los porteros la escaneaban con su móvil.',
    longDescription:
      '+240 Dream Team Party, un grupo de estudiantes ecuatoguineanos en Accra (Ghana), organizó Crazy December: dos fiestas seguidas, el 25 y el 26 de diciembre de 2026. Las entradas se vendían en mano y se cobraban por MoMo, el pago por móvil de Ghana, o en efectivo. Hacía falta saber cuánto había cobrado cada vendedor, hacer llegar las entradas a los compradores y controlar la puerta las dos noches sin listas en papel.\n\nLes hicimos una app web con la imagen del evento, que se abría en el navegador del móvil, sin instalar nada. El vendedor apuntaba el nombre y el WhatsApp del comprador, el tipo de entrada (VIP, Local o Guest), el importe y la forma de pago. La app creaba un QR único y dejaba escrito el mensaje de WhatsApp con el enlace a la entrada, y el comprador la recibía en su chat.\n\nEn la puerta, cada portero escaneaba con su móvil. La pantalla entera se ponía verde o roja y enseñaba el tipo de entrada en grande, para mandar a cada persona a su zona. La misma entrada valía para las dos fiestas, una vez en cada una, y nadie podía entrar dos veces la misma noche, aunque dos porteros escanearan el mismo QR a la vez. El organizador elegía qué fiesta estaba en curso, porque la noche pasaba de medianoche y la fecha del móvil no servía para saberlo.\n\nCada persona del equipo entraba con su PIN y veía solo lo que le tocaba. El organizador seguía en directo lo recaudado, la caja de cada vendedor, con el efectivo y el MoMo por separado, y cuánta gente había entrado cada noche.\n\nLa app se usó para todo: vender las entradas, enviarlas y controlar la puerta las dos noches. En total, más de 100 entradas. De este proyecto salió Pasa, nuestro sistema de entradas para cualquier organizador. Las capturas son de una copia con datos inventados: los datos de los asistentes reales no salen de la app.',
    category: 'web',
    sector: 'Eventos',
    tagline: 'Dos fiestas seguidas, una sola entrada con QR enviada por WhatsApp y la puerta controlada desde el móvil de cada portero.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL', 'Vercel', 'QR'],
    image: '/pasa-crazy-december-cover.jpg',
    gallery: ['/pasa-crazy-december-cover.jpg', '/pasa-crazy-december-1.jpg', '/pasa-crazy-december-2.jpg', '/pasa-crazy-december-3.jpg'],
    year: 2026,
    challenges: [
      'Ventas en mano, por MoMo o en efectivo, repartidas entre varios vendedores: había que saber en todo momento cuánto había cobrado cada uno',
      'Dos fiestas con la misma entrada: cada QR tenía que valer una vez en cada noche, y nunca dos veces en la misma',
      'Porteros con prisa, de noche y con la música alta: el resultado del escaneo tenía que entenderse sin leer',
      'Enviar cada entrada por WhatsApp sin la API de pago de WhatsApp y sin guardar el número del comprador en la agenda',
    ],
    solutions: [
      'Cada entrada guarda quién la vendió, el importe cobrado y la forma de pago; el resumen suma la caja de cada vendedor en directo',
      'Un acceso por entrada y por noche, garantizado en la base de datos: aunque dos porteros escaneen el mismo QR a la vez, solo uno pasa',
      'Resultado a pantalla completa en verde o en rojo, con vibración y sonido, y el tipo de entrada en grande con su color',
      'Un enlace de WhatsApp que abre el chat del comprador con el mensaje y el enlace a su entrada ya escritos',
    ],
  },
  {
    id: '10',
    slug: 'brookai',
    title: 'BrookAI',
    description: 'Asistente con inteligencia artificial que ya atiende a los clientes de una tienda de ropa. Responde en la web y en WhatsApp a cualquier hora, con la información de cada organización, y cuando no sabe algo pasa la conversación a una persona.',
    longDescription:
      'BrookAI es un asistente con inteligencia artificial para atender a los clientes cuando no hay nadie disponible: de noche, en fin de semana o cuando el equipo está ocupado. Responde en la web de la organización y en WhatsApp. Hoy lo usa una tienda de ropa para atender a sus clientes.\n\nResponde con lo que la organización le da: catálogos, precios, horarios, normas o preguntas frecuentes. Busca la respuesta en esos documentos y, si no la encuentra, lo dice y pasa la conversación a una persona del equipo en lugar de inventarse algo.\n\nDesde un panel, la organización sube sus documentos, elige el nombre y el tono del asistente, lee las conversaciones y ve qué preguntas no supo responder, que es la mejor pista de la información que falta. Para ponerlo en una web basta con añadir una línea, sin cambiar nada más.\n\nCada organización tiene su propio espacio, con sus documentos, sus conversaciones y su configuración, y ninguna ve los datos de las demás. Por eso también lo pueden ofrecer agencias y consultores a sus clientes, cada uno con su propia marca.',
    category: 'ia',
    sector: 'Atención al cliente',
    tagline: 'Ya atiende a los clientes de una tienda de ropa. Responde en la web y en WhatsApp a cualquier hora, con tus propios documentos, y si no sabe algo lo dice y avisa a una persona del equipo.',
    technologies: ['Python', 'FastAPI', 'Claude API', 'LangChain', 'pgvector', 'Supabase', 'JavaScript', 'React', 'Vite', 'Docker', 'WhatsApp Business API'],
    image: '/brookai-cover.jpg',
    gallery: ['/brookai-cover.jpg', '/brookai-logo.webp'],
    year: 2026,
    challenges: [
      'Que el asistente responda solo con la información real de cada cliente, sin inventar y sin mezclarla con la de otros clientes',
      'Separación total entre clientes: documentos, búsquedas y conversaciones invisibles para los demás',
      'Un widget que se pueda incrustar en cualquier web sin romper sus estilos ni su código',
      'Integración con la API de WhatsApp Business: comprobar que cada mensaje viene de Meta y seguir la conversación de cada número',
    ],
    solutions: [
      'Búsqueda semántica (RAG con pgvector y LangChain) filtrada siempre por cliente: cada consulta solo ve los fragmentos de sus propios documentos',
      'Row Level Security en Supabase y claves de API guardadas con hash por cliente: aunque se manipule una petición, no se llega a datos ajenos',
      'Widget dentro de un Shadow DOM: sus estilos y scripts quedan aislados de la web que lo aloja',
      'Webhook que comprueba la firma X-Hub-Signature-256 de Meta y guarda cada conversación por número de teléfono',
    ],
  },
  {
    id: '7',
    slug: 'gestescolar',
    demoData: true,
    title: 'GestEscolar',
    description: 'Sistema de gestión escolar completo para colegios en Guinea Ecuatorial — alumnos, matrículas, notas, pagos y documentos imprimibles. Funciona sin internet y se instala en menos de cinco minutos.',
    longDescription:
      'La mayoría de los colegios de Guinea Ecuatorial gestionan sus alumnos en Excel, sus pagos en cuadernos y sus boletines de notas a mano. GestEscolar digitaliza todo ese flujo en un sistema que cualquier secretaria puede aprender a usar en un día.\n\nDesde el primer día, el colegio puede registrar alumnos con ficha completa (datos médicos, tutor, documentos), gestionar matrículas con seguimiento de pagos, introducir calificaciones por trimestre y generar boletines listos para imprimir. Los carnets de estudiante se producen automáticamente. Las listas de aula también. Todo desde el navegador, sin instalar nada en cada equipo.\n\nEl sistema funciona completamente sin internet — corre en la red local del colegio. Si el servidor se apaga, nadie pierde datos: todo está en la base de datos local. Si se necesita acceder desde otro equipo del colegio, basta con abrir el navegador y escribir la IP del servidor.\n\nLa instalación completa tarda menos de 5 minutos: un archivo .bat configura el entorno Python, crea la base de datos y arranca el servidor. No hace falta saber de informática para instalarlo ni para mantenerlo.',
    category: 'desktop',
    sector: 'Educación',
    technologies: ['Python', 'FastAPI', 'SQLite', 'JWT', 'Jinja2', 'HTML5', 'CSS3', 'JavaScript'],
    image: '/gestescolar-panel.jpg',
    gallery: ['/gest1.png', '/gest2.png', '/gest3.png', '/gest4.png', '/gest5.png'],
    year: 2024,
    challenges: [
      'Colegios sin internet ni servidor cloud — todo tiene que funcionar offline en la red local',
      'Personal no técnico: la instalación no puede requerir conocimientos de informática',
      'Jerarquía académica compleja: Nivel → Grado → Aula → Materia → Alumno con historial preservado',
      'Boletines, listas y carnets que se puedan imprimir directamente desde el navegador',
    ],
    solutions: [
      'SQLite local con acceso vía LAN — sin dependencias externas, sin suscripciones, sin nube',
      'Script .bat que instala Python, dependencias y arranca el servidor en un doble clic',
      'Modelo de datos con 14 tablas y soft deletes — los registros eliminados se conservan en el historial',
      'CSS @media print con clases .no-print para generar documentos limpios desde cualquier vista',
    ],
  },
  {
    id: '11',
    slug: 'sistema-pos-android-comercios',
    title: 'TPV de los carritos del aeropuerto',
    description: 'El TPV con el que WallBlue cobra el servicio de carritos del aeropuerto: datáfonos Android con efectivo y tarjeta, recibo impreso, panel para el dueño y cierre de caja validado en el servidor.',
    longDescription:
      'WallBlue gestiona el servicio de carritos del aeropuerto. Para cobrarlo desarrollamos un TPV para datáfonos Android y un panel móvil de administración que comparten el mismo backend: productos, operadores, terminales, ventas e ingresos en un solo sitio. Hoy procesa miles de cobros.\n\nEn el datáfono, el operador entra con un PIN validado en el servidor, cobra en efectivo o con tarjeta y entrega el recibo impreso. Si la conexión se va o va lenta, la venta se guarda en el terminal y se envía en cuanto vuelve la red. El dueño sigue las ventas, los ingresos y los terminales desde el panel del móvil, sin interrumpir el trabajo de los operadores.\n\nLa integración con el hardware del datáfono incluye la impresora de recibos y el lector de tarjetas sin contacto, a través del SDK del fabricante. Cada cierre de caja se valida en el servidor: el dispositivo nunca da por hecho que un cierre se aplicó.\n\nPor contrato, el código, los diseños y la interfaz son de WallBlue. Las pantallas de esta página son una recreación con datos de demostración.\n\nStack: Kotlin · Jetpack Compose · Hilt · Room · Retrofit · WorkManager · Supabase · PostgreSQL.',
    category: 'android',
    sector: 'WallBlue · Aeropuerto',
    tagline: 'Procesa miles de cobros en el aeropuerto: los operadores cobran cada carrito en efectivo o con tarjeta y entregan el recibo impreso. El dueño sigue las ventas desde su panel, y cada cierre de caja se valida en el servidor. Si internet se va o va lento, la venta se guarda en el terminal y se envía después.',
    visual: 'pos',
    technologies: ['Kotlin', 'Jetpack Compose', 'Hilt', 'Room', 'Retrofit', 'WorkManager', 'Supabase', 'PostgreSQL'],
    image: '/course-android.jpg',
    gallery: ['/course-android.jpg'],
    year: 2026,
    challenges: [
      'Mantener el flujo de venta disponible cuando la conexión es intermitente',
      'Evitar que dos mostradores reclamen el mismo terminal o dupliquen una venta si se pierde la conexión a mitad de una operación',
      'Cierre de caja que cuadre siempre, incluso si el dispositivo se queda sin red justo al cerrar el turno',
      'Una segunda app de gestión que refleje el negocio en tiempo real sin ralentizar el datáfono en el mostrador',
    ],
    solutions: [
      'Integración con el SDK del terminal para impresión y lectura contactless, con feedback claro ante errores y timeouts',
      'Cola local con WorkManager que sincroniza en segundo plano, con la asignación de terminal resuelta de forma atómica en el backend',
      'Cierre de caja con validación server-side — el estado remoto siempre manda, el dispositivo nunca "asume" que un cierre se aplicó',
      'Panel de gestión sobre el mismo backend con su propio ciclo de sincronización — el dueño ve el negocio en tiempo real sin tocar el flujo del mostrador',
    ],
  },
  {
    id: '16',
    slug: 'gestion-despacho-abogados',
    title: 'Gestión de un despacho de abogados',
    description: 'Sistema interno para llevar un despacho de abogados de forma integral, junto con la web del despacho. En uso desde julio de 2026.',
    longDescription:
      'Para un despacho de abogados desarrollamos su web y un sistema interno de gestión (Legal Practice Management System) para llevar el despacho de forma integral, desde el primer contacto con el cliente hasta la factura. Está en uso desde julio de 2026.\n\nEl sistema reúne clientes, expedientes y procedimientos judiciales, documentos, plazos, agenda y tareas, honorarios y facturación, y el seguimiento de cada caso. Los documentos se guardan en un almacenamiento privado, los escritos se generan en PDF a partir de plantillas y los avisos llegan por correo y por WhatsApp.\n\nNo nombramos al despacho ni enseñamos capturas del sistema.\n\nStack: Next.js · TypeScript · Tailwind CSS · NestJS · PostgreSQL · Supabase (Auth y Storage privado) · Vercel · Resend · WhatsApp Business API.',
    category: 'web',
    sector: 'Despachos de abogados',
    tagline: 'Un sistema interno para llevar el despacho de forma integral: expedientes y procedimientos, plazos y agenda, documentos, honorarios y facturación, con avisos por correo y WhatsApp y escritos en PDF a partir de plantillas. Junto con la web del despacho.',
    visual: 'legal',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'NestJS', 'PostgreSQL', 'Supabase', 'Vercel', 'Resend', 'WhatsApp Business API'],
    image: '',
    gallery: [],
    year: 2026,
    challenges: [],
    solutions: [],
  },
  {
    id: '12',
    slug: 'plataforma-delivery-multivertical',
    title: 'Plataforma de delivery multi-vertical',
    description: 'Ecosistema web y móvil para pedidos, comercios y repartidores, con asignación, tarifas y seguimiento en tiempo real.',
    longDescription:
      'Diseñamos una plataforma de logística bajo demanda con aplicaciones separadas para clientes y repartidores, además de paneles para la operación. El sistema contempla comida, supermercado, farmacia y paquetería desde una arquitectura común.\n\nEl flujo principal cubre catálogo, carrito, checkout, creación de pedidos, asignación temporal de repartidores, estados de entrega, ganancias y seguimiento en tiempo real. La lógica sensible se ejecuta en funciones server-side y las aplicaciones comparten tipos, reglas y componentes de dominio.\n\nEl proyecto fue construido con especial atención al contexto local: importes enteros en XAF, conectividad variable, reglas explícitas de cancelación y permisos reforzados en la base de datos.',
    category: 'android',
    sector: 'Logística y reparto',
    status: 'En desarrollo',
    technologies: ['Flutter', 'Dart', 'Riverpod', 'Next.js', 'TypeScript', 'Supabase', 'Realtime', 'Edge Functions'],
    image: '/course-android.jpg',
    gallery: ['/course-android.jpg'],
    year: 2026,
    challenges: ['Coordinar clientes, comercios y repartidores con estados válidos y consistentes', 'Asignar pedidos con ofertas temporizadas sin depender de polling continuo', 'Calcular tarifas y proteger las operaciones críticas en el servidor', 'Compartir contratos de datos entre aplicaciones Flutter y paneles web'],
    solutions: ['Edge Functions para crear pedidos, calcular tarifas y asignar repartidores', 'Supabase Realtime para tracking y ofertas, con RLS y triggers para reforzar permisos', 'Paquetes compartidos para enums, constantes, tema y reglas de negocio', 'Flujos principales verificados de extremo a extremo en dispositivo físico'],
  },
  {
    id: '13',
    slug: 'suite-herramientas-web-privadas',
    title: 'Suite de herramientas web privadas',
    description: 'Plataforma de utilidades online para productividad, documentos, desarrollo y tratamiento local de datos.',
    longDescription:
      'Creamos la base de una plataforma de herramientas digitales rápidas y accesibles, pensada para resolver tareas concretas sin obligar al usuario a crear una cuenta. La prioridad técnica es que cada herramienta cargue rápido y procese los datos en el navegador siempre que sea posible, reduciendo infraestructura y exposición de información sensible.',
    category: 'web',
    sector: 'Herramientas digitales',
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Vercel', 'Cloudflare'],
    image: '/course-web.jpg',
    gallery: ['/course-web.jpg'],
    year: 2026,
    challenges: ['Diseñar muchas utilidades independientes sin perder una experiencia coherente', 'Procesar archivos y texto respetando privacidad y rendimiento', 'Crear páginas útiles para buscadores sin sacrificar accesibilidad', 'Escalar el catálogo solo cuando cada herramienta aporte valor real'],
    solutions: ['Componentes y patrones compartidos para acelerar nuevas herramientas', 'Procesamiento local en el cliente cuando la operación no necesita backend', 'Estructura SEO-first con rutas claras, metadatos y contenido especializado', 'Linting, typechecking y tests integrados desde el inicio'],
  },
]

export const blogPosts: BlogPost[] = [
  {
    id: '12',
    slug: 'web-hackeada-como-saberlo-y-que-hacer',
    title: '¿Han hackeado tu web? Cómo saberlo y qué hacer el primer día',
    excerpt: 'Una web infectada suele funcionar con normalidad, y el dueño es el último en enterarse. Cinco señales que puedes mirar hoy sin saber programar, y qué hacer, en orden, si encuentras algo.',
    content: `## Si te está pasando ahora

1. **No borres nada.** Con lo que borras se van las pistas de por dónde entraron.
2. **Llama a tu alojamiento**, la empresa donde está guardada la web, y pide que la cierre desde su lado.
3. **No entres en el panel** por ahora. Algunos de estos programas se ponen a trabajar cada vez que alguien lo abre.

Después ve a [Qué hacer el primer día, en orden](#que-hacer-el-primer-dia-en-orden), más abajo. El resto puede esperar.

## El dueño suele ser el último en enterarse

Casi nadie entra en una web para romperla. Una que funciona y tiene buen nombre en Google vale mucho más que una caída: sirve para vender pastillas falsas, para engañar a tus visitas o para robarles las contraseñas. Por eso quien entra procura que no se note. Muchos de estos programas se esconden si quien mira es un administrador, y solo se enseñan a los desconocidos.

Dos ejemplos de 2026:

- En marzo, la empresa de seguridad Rapid7 contó [más de 250 webs corrientes](https://www.rapid7.com/blog/post/tr-malicious-websites-wordpress-compromise-advances-global-stealer-operation/) que enseñaban a sus visitas un falso «demuestra que eres una persona». Les pedía pulsar unas teclas, y esas teclas instalaban un programa que roba contraseñas.
- En octubre, Monarx encontró en [más de mil servidores](https://www.monarx.com/press-news/master-guardian-pharma-spam-network-hiding-as-a-security-plugin) unos plugins que decían proteger la web y hacían lo contrario: publicaban páginas de farmacias falsas y se las escondían al dueño.

A esos negocios no los eligió nadie. Son programas que recorren internet probando puertas, y entran donde encuentran una abierta.

## Cinco señales que puedes mirar hoy

Empieza por fuera, sin entrar en el panel.

1. **Google conoce páginas que tú no has escrito.** Escribe en el buscador \`site:\` y, pegada, la dirección de tu web: \`site:tunegocio.com\`. Si salen pastillas, casinos o textos en otro idioma, alguien está publicando en tu nombre.
2. **Un cliente te cuenta algo raro.** Un aviso que le pide pulsar teclas, una página que se abre sola, un antivirus que protesta. Créele aunque tú no lo veas. Una comprobación de verdad nunca te pide pulsar la tecla de Windows.
3. **Google o tu alojamiento te han avisado.** Puede ser una pantalla roja antes de entrar en tu web, un correo de la empresa de alojamiento o un mensaje en [Search Console](https://search.google.com/search-console?hl=es), la herramienta gratuita de Google para dueños de webs, en «Problemas de seguridad».
4. **Tus correos llegan a spam o te devuelven mensajes que no has enviado.** Quizá alguien está mandando correo desde tu web. También puede ser que solo imiten tu dirección, así que pide a tu alojamiento que lo mire.
5. **Hay administradores o plugins que nadie reconoce.** Esta se mira desde dentro, así que déjala para el final, y solo si las otras cuatro han salido bien. Desconfía también de los que tienen nombre de seguridad.

Para mirar sin abrir la web hay dos herramientas gratuitas: [Sucuri SiteCheck](https://sitecheck.sucuri.net/) y el [informe de Navegación segura de Google](https://transparencyreport.google.com/safe-browsing/search?hl=es). Si encuentran algo, créetelo. Si no encuentran nada, no es una garantía, porque solo ven lo que se ve desde fuera.

## Qué hacer el primer día, en orden

El orden importa más que la velocidad.

1. **Cerrar.** Tu alojamiento puede poner un aviso de mantenimiento en lugar de la web. Así nadie más corre peligro mientras la arreglas.
2. **Guardar.** Antes de tocar nada, haz una copia entera de la web tal como está, con una etiqueta que diga que está infectada, y pide los registros de acceso. Pídelos hoy: muchos alojamientos los borran a los pocos días.
3. **Avisar.** A tu equipo, para que nadie entre por su cuenta. Y a tus clientes, si han podido ver algo: qué ha pasado, a quién afecta y qué tiene que hacer cada uno. Sin culpables, y sin prometer lo que no puedas comprobar.
4. **Limpiar todo a la vez.** Muchos de estos programas tienen varias piezas que se reinstalan unas a otras. Si quitas solo la que ves, vuelve. Si tienes una copia anterior a la entrada, recupera esa y actualízala antes de abrir.
5. **Cambiar las contraseñas**, después de limpiar y desde un ordenador que sepas que está sano. La primera, la del correo, porque con él se recuperan todas las demás.
6. **Abrir y vigilar.** Durante una semana, mira cada día los administradores, los plugins y lo que Google enseña de ti.

Si no lo has hecho nunca, los pasos 2 y 4 son para alguien que sí. Créale una cuenta aparte y bórrala cuando termine. La tuya no se presta.

En Guinea Ecuatorial, entrar sin permiso en un sistema informático es delito (artículo 25 de la Ley 7/2024). Si decides denunciar, la copia y los registros del paso 2 serán tus pruebas.

## Tres errores que lo empeoran

- **Borrar la web entera.** No se puede deshacer, y te quedas sin saber por dónde entraron.
- **Cambiar solo la contraseña.** Si el programa sigue dentro, la nueva no le estorba.
- **No decir nada.** Quien visitó tu web puede tener el ordenador infectado y no saberlo.

## Para que no vuelva a pasar

A una web pequeña se entra casi siempre por una contraseña robada, un plugin sin actualizar, un formulario mal hecho o una dirección antigua que nadie recuerda. Se cierran con costumbres baratas:

- **Una cuenta para cada persona**, con verificación en dos pasos, y fuera las de quien ya no está.
- **Actualizaciones automáticas** y solo los plugins que uses. Nunca copias «gratis» de plugins de pago.
- **Una copia fuera del servidor**, y probar al menos una vez que se puede recuperar.
- **Diez minutos al mes** para repetir las cinco señales.

## Test rápido

1. ¿Sabes cuántas personas pueden entrar en el panel de tu web?
2. ¿Sabes cuándo se actualizó por última vez?
3. ¿Tienes una copia guardada fuera del servidor?
4. ¿Sabes a quién llamarías esta noche si pasara algo?

Si has contestado que no a dos o más, conviene revisarla antes de que haga falta.

## Cómo lo hacemos en BKLN

Revisamos webs, también las que no hicimos nosotros, y te explicamos lo que encontramos sin tecnicismos y con lo urgente primero. Si la tuya ya está infectada, la limpiamos y revisamos las puertas por las que pudieron entrar. Lo contamos en [Ciberseguridad para negocios](/servicios/ciberseguridad-para-negocios).

Y si prefieres aprender a hacerlo tú, nuestro libro [Ciberseguridad desde cero](/cursos/ciberseguridad-desde-cero) es gratuito. Cuatro de sus doce módulos tratan de tu web, con una práctica para limpiar una infectada sin ningún riesgo.`,
    category: 'guias',
    relatedService: 'ciberseguridad-para-negocios',
    coverImage: '/guia-web-hackeada.jpg',
    author: {
      name: 'BKLN Software',
      avatar: '',
      bio: 'Equipo de desarrollo de BKLN Software & Systems.',
    },
    publishedAt: '2027-01-01',
    readTime: 5,
    tags: ['Ciberseguridad', 'Seguridad web', 'WordPress', 'Pequeños negocios', 'Guinea Ecuatorial'],
  },
  {
    id: '10',
    slug: 'odoo-sap-o-excel-erp-guinea-ecuatorial',
    title: 'Odoo, SAP o Excel: qué sistema de gestión necesita tu empresa en Guinea Ecuatorial',
    excerpt: 'Cuándo el Excel deja de bastar, qué es de verdad un ERP, en qué se diferencian Odoo y SAP y qué hay que mirar en Guinea Ecuatorial: contabilidad SYSCOHADA, francos CFA, importaciones, conexión y luz.',
    content: `## Señales de que el Excel ya no da más

El Excel es una herramienta magnífica para empezar. El problema llega cuando la empresa crece y cada área tiene el suyo: compras en uno, almacén en otro, ventas en un tercero y la contabilidad en un programa aparte donde alguien vuelve a teclearlo todo. Algunas señales de que ha llegado el momento de cambiar:

- **A fin de mes los números no cuadran** y se pierden días buscando la diferencia.
- **Nadie sabe qué hay en el almacén** sin ir a contarlo o llamar a alguien.
- **No sabes cuánto te cuesta de verdad lo que importas**, porque el flete y la aduana llegan en facturas distintas y semanas después.
- **Compras en euros o dólares y vendes en francos CFA**, y cada persona calcula el cambio a su manera.
- **Se escapan horas o servicios sin facturar** porque nadie cruza lo trabajado con lo cobrado.
- **Todo depende de una persona** que sabe dónde está cada archivo.

Si te reconoces en tres o más, lo que necesitas probablemente es un ERP.

## Qué es un ERP, en una frase

Un ERP es un sistema donde vive toda la operación de la empresa en una sola base de datos: lo que compras, lo que tienes, lo que vendes, lo que te deben y lo que debes. Cuando entra mercancía, el stock sube y el contable ve la factura del proveedor pendiente de pago. Cuando sale una venta, el stock baja y la factura se genera sola. Nadie copia datos de un sitio a otro.

## Las tres opciones realistas

**1. Excel y un programa de facturación.** Suficiente para un negocio pequeño, con pocos productos y una sola persona que lo controla todo. Barato, pero no escala y no conecta el almacén con la contabilidad.

**2. Odoo.** Un ERP de código abierto, muy extendido entre pequeñas y medianas empresas de todo el mundo, que funciona por aplicaciones: Compras, Inventario, Ventas, Facturación y Contabilidad, Proyectos, Empleados, Mantenimiento… Instalas solo las que necesitas y todas comparten los datos. Tiene una edición gratuita (Community), que se instala en un servidor propio, y otra de pago por usuario (Enterprise), con más aplicaciones, la contabilidad completa y las actualizaciones incluidas.

**3. SAP.** El estándar de las grandes empresas y de muchas multinacionales. Muy potente y muy configurable, pero su implantación es larga y cara, y necesita especialistas para mantenerlo. Tiene sentido cuando la empresa es grande o cuando lo exige la casa matriz. Si ya trabajas con SAP, lo normal no es cambiarlo, sino ampliarlo: desarrollos en ABAP, informes, pantallas Fiori o conectarlo con otras aplicaciones.

Para la mayoría de las empresas de Guinea Ecuatorial que dan el salto desde el Excel, la opción razonable es Odoo.

## Lo que hay que mirar en Guinea Ecuatorial

- **Contabilidad SYSCOHADA.** Odoo trae la localización oficial de Guinea Ecuatorial, con el plan contable SYSCOHADA. Aun así, antes de presentar declaraciones hay que revisarlo con tu contable o tu auditor.
- **Monedas.** El franco CFA como moneda principal, el euro con su paridad fija (1 euro = 655,957 FCFA) y el dólar con su tipo de cambio. Un buen ERP convierte cada factura sola.
- **Importaciones.** En un país que importa casi todo, el sistema tiene que sumar el flete, la aduana y el transporte al coste de cada producto. Si no, calculas los márgenes sobre un precio que no es el real.
- **Varios almacenes.** Malabo y Bata como mínimo, con traspasos entre ellos y existencias por almacén.
- **Conexión y luz.** La versión en la nube necesita internet. Si tu conexión falla a menudo, se puede instalar en un servidor dentro de la oficina, con un SAI o generador y copias de seguridad fuera.
- **Nóminas.** Odoo todavía no trae las nóminas de Guinea Ecuatorial preparadas. Se pueden configurar a medida, pero es mejor dejarlas para una segunda fase.
- **Soporte cercano.** Un ERP no se instala y se olvida: habrá dudas, ajustes y personal nuevo que formar. Que quien te lo implanta esté en Malabo marca la diferencia.

## Cuánto cuesta

Un ERP tiene dos costes distintos. El primero son las **licencias**: gratis en Odoo Community; en Enterprise, un importe por usuario y mes que se paga directamente a Odoo. El segundo, y el que más pesa, es la **implantación**: analizar tus procesos, configurar el sistema, pasar tus datos y formar a tu equipo.

Lo que más mueve el precio de la implantación es el número de empresas y áreas, la cantidad y el estado de los datos que hay que migrar, y los desarrollos a medida. Cuanto más te adaptes a lo que el sistema ya trae, más barato y más fácil de mantener será.

## Cómo se implanta sin fracasar

1. **Análisis.** Entrevistas con cada área y un mapa de cómo trabajáis hoy.
2. **Qué cubre el sistema y qué no.** Antes de configurar nada, se decide qué se resuelve con lo estándar, qué se configura y qué habría que desarrollar.
3. **Configuración y migración.** Empresa, plan contable, impuestos, almacenes, productos, clientes y proveedores, saldos iniciales y permisos.
4. **Pruebas con las personas que lo van a usar**, con casos reales de su trabajo.
5. **Formación por perfiles:** compras, almacén, ventas, contabilidad y dirección.
6. **Arranque**, mejor a principio de mes o, si se puede, de año fiscal.
7. **Acompañamiento** las semanas siguientes.

La regla que más proyectos salva: **empezar pequeño**. Una empresa y pocas áreas, arrancar, y después ir sumando. Querer meter todas las sociedades y todas las aplicaciones a la vez es la causa número uno de los ERP que acaban abandonados.

## Cómo lo hacemos en BKLN

Implantamos Odoo con la contabilidad de Guinea Ecuatorial y desarrollamos e integramos SAP para las empresas que ya lo usan. Antes de empezar te enseñamos [nuestro propio Odoo](/portfolio/bkln-en-odoo) funcionando con una empresa de demostración: compras importadas con su coste real, almacenes en Malabo y Bata, ventas, facturas y proyectos con horas.

Si quieres saber qué opción te conviene, [cuéntanos cómo trabajáis hoy](/servicios/erp-odoo-sap) y te lo decimos con franqueza, aunque la respuesta sea que todavía te basta con el Excel.`,
    category: 'guias',
    relatedService: 'erp-odoo-sap',
    coverImage: '/odoo-cover.jpg',
    author: {
      name: 'BKLN Software',
      avatar: '',
      bio: 'Equipo de desarrollo de BKLN Software & Systems.',
    },
    publishedAt: '2026-11-11',
    readTime: 6,
    tags: ['ERP', 'Odoo', 'SAP', 'Contabilidad SYSCOHADA', 'Guinea Ecuatorial'],
  },
  {
    id: '11',
    slug: 'coste-real-importacion-flete-aduana',
    title: 'El coste real de lo que importas: flete, aduana y el margen que crees que ganas',
    excerpt: 'Si calculas tus precios con lo que pagas al proveedor, probablemente ganas menos de lo que piensas. Qué hay que sumar a cada producto importado, cómo repartirlo y cómo dejar de hacerlo a mano.',
    content: `## El precio del proveedor no es tu coste

En Guinea Ecuatorial casi todo lo que se vende llega de fuera: de Europa, de Asia, de Camerún o de Dubái. Y casi todos los negocios calculan sus precios de la misma forma: lo que pagan al proveedor, más un porcentaje.

El problema es que el precio del proveedor es solo una parte de lo que te cuesta un producto puesto en tu almacén. El resto llega después, en otras facturas, a veces semanas más tarde: el barco o el avión, la aduana, el puerto, el camión hasta tu almacén. Si no lo sumas a cada producto, estás fijando tus precios sobre un coste que no es el real.

## Qué hay que sumar

Lo que en contabilidad se llama **costes en destino** (o costes de importación) suele incluir:

- **El precio del proveedor**, convertido a francos CFA al cambio del día del pago. Con el euro es fácil, porque la paridad es fija (1 euro = 655,957 FCFA); con el dólar, el cambio se mueve.
- **El flete**, marítimo o aéreo, y el seguro de la mercancía si lo contratas.
- **La aduana**: aranceles, impuestos y tasas de importación.
- **El puerto y el transitario**: manipulación, almacenaje si la mercancía espera, y los honorarios de quien hace los trámites.
- **El transporte del puerto o del aeropuerto hasta tu almacén.**
- **Las comisiones bancarias** de la transferencia al extranjero, si son importantes.

## Un ejemplo con números

Tomemos un pedido de demostración a un proveedor europeo: 28 equipos informáticos por un valor de 5.710.000 FCFA. Llegan después tres facturas más: flete de 480.000 FCFA, aduana de 1.350.000 FCFA y transporte del puerto al almacén de 85.000 FCFA. En total, 1.915.000 FCFA más, un 33 % del valor del pedido.

Uno de esos equipos, un portátil, costó 410.000 FCFA en la factura del proveedor. Repartidos los gastos, su coste real puesto en el almacén es de **544.436 FCFA**.

Ahora imagina que lo vendes a 565.000 FCFA. Si calculas el margen con el precio del proveedor, crees que ganas 155.000 FCFA por portátil. En realidad ganas unos **20.500**. Multiplica eso por cada producto y cada pedido del año.

## Cómo se reparte

Los gastos de un envío hay que repartirlos entre los productos que llegaron en él. Hay varias formas, y cada una tiene sentido para un tipo de gasto:

- **Por valor:** cada producto carga una parte proporcional a lo que costó. Es la más habitual para la aduana, porque los aranceles se calculan sobre el valor.
- **Por cantidad:** cada unidad carga lo mismo. Sirve para gastos que no dependen del valor, como descargar o mover cajas.
- **Por peso o volumen:** lo más justo para el flete cuando mezclas productos ligeros y pesados en el mismo contenedor.

Lo importante es elegir un criterio, aplicarlo siempre igual y hacerlo en cada envío, no "a ojo" una vez al año.

## Coste promedio: cuando el mismo producto llega varias veces

Si compras el mismo producto en varios envíos, cada uno llegará con un coste distinto, porque cambian el flete, el cambio del dólar o los aranceles. Lo más práctico es trabajar con el **coste promedio**: cada nueva entrada se mezcla con lo que ya tenías en el almacén y el coste unitario se recalcula. Así tus márgenes reflejan lo que de verdad te ha costado el stock que vendes hoy.

## En Excel o en un sistema

Se puede hacer en Excel, y es mucho mejor que no hacerlo. Pero exige disciplina: guardar todas las facturas de cada envío, repartirlas a mano, actualizar el coste de cada producto y no equivocarse en ninguna fórmula. Y cuando lo necesitas, para fijar un precio o negociar un descuento, el dato suele estar desactualizado.

Un ERP como Odoo lo hace como parte del trabajo diario. Recibes la mercancía en el almacén, registras las facturas del flete, la aduana y el transporte asociadas a esa recepción, eliges cómo repartir cada gasto y el sistema actualiza el coste de cada producto. A partir de ahí, cada venta muestra su margen real y la contabilidad registra el valor correcto del inventario.

## Cómo lo hacemos en BKLN

En [nuestro Odoo de demostración](/portfolio/bkln-en-odoo) puedes ver exactamente este ejemplo: el pedido en euros, la recepción en el almacén de Malabo, los costes en destino repartidos y el coste de cada producto actualizado.

Si importas y quieres saber cuánto ganas de verdad con cada producto, [te ayudamos a montarlo](/servicios/erp-odoo-sap), con Odoo o, si todavía no te hace falta, con un Excel bien hecho.`,
    category: 'guias',
    relatedService: 'erp-odoo-sap',
    coverImage: '/odoo-cover-costes.jpg',
    author: {
      name: 'BKLN Software',
      avatar: '',
      bio: 'Equipo de desarrollo de BKLN Software & Systems.',
    },
    publishedAt: '2026-11-11',
    readTime: 5,
    tags: ['Importación', 'Costes', 'Inventario', 'ERP', 'Guinea Ecuatorial'],
  },
  {
    id: '9',
    slug: 'como-construimos-marketplace-guinea-ecuatorial',
    title: 'Cómo construimos un marketplace para Guinea Ecuatorial',
    excerpt: 'Móviles sencillos, 3G y casi nadie con tarjeta. Las siete decisiones con las que construimos BKLN Marketplace, nuestra web de anuncios para todo el país.',
    content: `## El punto de partida

[BKLN Marketplace](/portfolio/bkln-marketplace) es nuestro propio producto: una web de anuncios clasificados para toda Guinea Ecuatorial, donde cualquiera puede vender un coche, alquilar un piso o encontrar un móvil de segunda mano, y donde los negocios pueden tener su propia tienda.

Antes de escribir una línea de código pusimos por escrito qué iba a ser y qué no. Tres datos del mercado marcaron todo lo demás:

- **Casi todo el mundo entra desde el móvil**, y muchas veces es un Android sencillo.
- **La conexión es lenta y los datos son caros.** Cada megabyte que descarga la web lo paga el usuario.
- **Muy poca gente paga con tarjeta.** El efectivo, las transferencias y las agencias de envío mandan.

De ahí salen estas siete decisiones.

## 1. Una web, no una app

Si alguien te manda un anuncio por WhatsApp, tienes que poder abrirlo al momento, sin instalar nada. Por eso BKLN Marketplace es una web: se comparte con un enlace, se abre en cualquier móvil y Google puede encontrar los anuncios.

Quien la use todos los días puede **instalarla en la pantalla de inicio**: tiene su icono, se abre sin la barra del navegador y avisa de los mensajes nuevos, como una app. Sin pasar por la tienda de aplicaciones ni ocupar espacio en el teléfono.

## 2. Diseñada para una pantalla de 360 píxeles

Cada pantalla se diseñó primero para el ancho de un móvil pequeño, 360 píxeles, y después para el ordenador. Los botones tienen al menos 44 píxeles para que se puedan pulsar con el pulgar, la acción principal queda siempre abajo y nada se sale de la pantalla. El primer anuncio real se publicó desde un Android, no desde un ordenador.

## 3. Las fotos se comprimen en el propio móvil

Una foto hecha con el móvil pesa entre 3 y 5 MB. Subir cinco con 3G es lento y gasta los datos del vendedor. Por eso la web convierte cada foto a WebP y la reduce **en el propio teléfono, antes de subirla**, y le quita los datos de ubicación que guarda la cámara.

En el primer anuncio real, tres fotos ocuparon entre 14 y 127 KB cada una. Además, como el servidor no tiene que procesar imágenes, la plataforma cuesta menos de mantener.

## 4. Una sola ida y vuelta por pantalla

Los servidores están en Europa. Cada viaje desde Malabo cuesta unos 150 milisegundos, así que lo importante no es solo la velocidad del servidor, sino **cuántas veces hay que ir y volver**.

Cada pantalla se prepara en el servidor con todos sus datos pedidos a la vez y llega al móvil de una sola vez. Las páginas públicas, como los anuncios o las categorías, se guardan en caché y se sirven al momento. El móvil recibe la página lista para leer, sin esperar a que se carguen piezas una detrás de otra.

## 5. El teléfono del vendedor no es público

En muchos sitios de anuncios el vendedor tiene que poner su número, y desde ese momento lo recibe cualquiera. En BKLN Marketplace se habla por un **chat interno**, en tiempo real y con fotos, y el vendedor recibe un aviso en el móvil cuando le escriben.

Si el vendedor quiere, puede añadir un botón de WhatsApp o de llamada, pero **solo lo ven los usuarios con sesión iniciada**. El número nunca aparece en la página pública ni en Google. Y el chat recuerda a los compradores lo básico: no pagar por adelantado y quedar en un lugar público.

## 6. Un plan de pago sin pasarela de pago

El plan Premium da más anuncios, más fotos, un sitio en «Destacados» y una tienda con dirección propia. Para cobrarlo no pusimos una pasarela de tarjeta, porque la mayoría de los vendedores no la usaría. Se paga **en nuestra oficina de Malabo** o, desde otra ciudad, **por una agencia de envío de dinero**, mandando el código por WhatsApp. El equipo lo activa desde el panel de administración, con su fecha de fin.

Los límites de cada plan (anuncios a la vez, fotos, días que dura un anuncio) están en una configuración que se cambia desde el panel, no repartidos por el código. Y la plataforma está preparada para añadir el pago por móvil cuando llegue el momento, sin rehacerla.

## 7. Moderación que no depende de alguien mirando todo el día

Un sitio de anuncios vive de la confianza. Cualquier usuario puede **denunciar** un anuncio o una conversación, y con tres denuncias el anuncio se oculta solo hasta que lo revisa un moderador. Las palabras prohibidas se detectan como palabras completas, para no bloquear anuncios normales por error, y cualquiera puede bloquear a otra persona.

Los permisos no viven solo en la pantalla: la propia base de datos comprueba que cada usuario solo puede ver y cambiar lo suyo. Aunque alguien manipule una petición, no puede leer los mensajes de otro ni darse Premium a sí mismo.

## Cómo lo probamos

Más de 500 comprobaciones automáticas recorren los flujos de verdad, en la base de datos y en un navegador del tamaño de un móvil: registrarse, publicar con fotos, buscar con filtros, chatear entre dos navegadores a la vez, denunciar, pedir Premium y moderar desde el panel. Y antes de abrirla al público la probaremos en móviles Android de gama baja con la red lenta, que es como la va a usar la gente.

Por debajo usamos Next.js y React para la web, Supabase (PostgreSQL, tiempo real y almacenamiento de fotos) para los datos, y Vercel para servirla.

## Lo que sirve para cualquier plataforma

Estas decisiones no son solo para un marketplace. Un portal de empleo, un sistema de reservas o una plataforma de reparto en Guinea Ecuatorial se enfrentan a lo mismo: móviles sencillos, datos caros y pagos sin tarjeta. Si estás pensando en una plataforma así, lee también [¿Cuánto cuesta una web o una app en Guinea Ecuatorial?](/blog/cuanto-cuesta-web-app-guinea-ecuatorial) y cuéntanos tu idea.`,
    category: 'taller',
    relatedService: 'desarrollo-web',
    coverImage: '/marketplace-cover.jpg',
    author: {
      name: 'BKLN Software',
      avatar: '',
      bio: 'Equipo de desarrollo de BKLN Software & Systems.',
    },
    publishedAt: '2026-11-04',
    readTime: 7,
    tags: ['Marketplace', 'Guinea Ecuatorial', 'Móvil', 'Next.js', 'Supabase'],
  },
  {
    id: '7',
    slug: 'sistema-caja-stock-farmacias-supermercados-restaurantes',
    title: 'Caja, stock y control desde el móvil: guía para farmacias, supermercados y restaurantes',
    excerpt: 'Qué debe tener un sistema de gestión para tu comercio: una caja que cuadra, el inventario al día, permisos para cada empleado y el negocio en tu móvil aunque no estés. Con lo específico de farmacias, supermercados, restaurantes y bares.',
    content: `## El problema: no saber qué pasa cuando no estás

Si tienes una farmacia, un supermercado o un restaurante, seguramente te suena: al cerrar, la caja no cuadra y nadie sabe por qué. Un producto se agota sin que nadie avise. Descubres que algo ha caducado cuando ya está en la basura. Y si no estás en el local, la única forma de saber cómo va el día es llamar por teléfono.

Un sistema de gestión, también llamado punto de venta, resuelve buena parte de esto. No es solo una caja registradora moderna: es el registro de todo lo que entra, sale y se cobra en tu negocio, y lo puedes consultar desde el móvil.

## Las cuatro piezas de un buen sistema

### 1. La caja

Es donde empieza todo. Cada venta queda registrada con sus productos, su importe, la hora y quién la hizo. Lo que debería tener:

- **Apertura y cierre por turno.** El cajero abre con un fondo inicial y, al cerrar, el sistema calcula lo que debería haber. Si el dinero contado no coincide, el descuadre queda registrado con nombre y hora.
- **Varias formas de pago.** Efectivo, transferencia, pago por móvil o tarjeta, y poder combinarlas en una misma venta.
- **Ticket impreso o digital.** Con una impresora térmica pequeña es suficiente; también se puede enviar por WhatsApp.
- **Anulaciones y descuentos bajo control.** Un cajero no debería poder borrar una venta ni aplicar un descuento grande sin la autorización de un encargado. Cada anulación queda registrada.

### 2. El inventario

- **Stock que se actualiza solo.** Si vendes una caja de paracetamol, el sistema descuenta una unidad. No hace falta contar a mano para saber qué queda.
- **Entradas de mercancía.** Cuando llega un pedido del proveedor, se registra y el stock sube.
- **Avisos de mínimo.** Defines un mínimo para cada producto y el sistema te avisa antes de que se agote.
- **Recuentos periódicos.** Contar de vez en cuando lo que hay en la estantería y compararlo con lo que dice el sistema saca a la luz mermas, roturas y robos.

### 3. Los usuarios y sus permisos

Cada persona entra con su propio usuario o un PIN y solo puede hacer lo que su puesto requiere. Un reparto habitual:

- **Propietario:** lo ve todo y desde cualquier sitio: informes, márgenes y todos los locales.
- **Gerente o encargado:** gestiona productos y precios, autoriza anulaciones y descuentos, cierra la caja y revisa los informes de su local.
- **Cajero:** vende y cobra. No cambia precios ni borra ventas.
- **Camarero**, en restaurantes y bares: abre mesas y toma pedidos; el cobro se cierra en caja.
- **Almacén:** registra entradas de mercancía y recuentos, sin acceso a la caja.

Que cada acción quede firmada por quien la hizo no es desconfiar del equipo. Es lo que permite aclarar un descuadre en cinco minutos en lugar de discutirlo una semana.

### 4. El negocio en tu móvil

Aquí está el cambio de verdad. Desde el teléfono, estés donde estés, puedes ver:

- Las ventas del día en tiempo real, por caja y por local.
- Los productos más vendidos y las horas de más movimiento.
- Las ventas de cada empleado.
- Avisos de stock bajo, productos a punto de caducar, anulaciones o descuadres.
- Un resumen al final del día que te llega sin tener que pedirlo.

Si tienes más de un local, todos aparecen en el mismo panel.

## Lo específico de cada negocio

### Farmacias

- **Lotes y fechas de caducidad.** Cada entrada se registra con su lote y su fecha, y el sistema avisa con tiempo de lo que va a caducar para venderlo antes o devolverlo al proveedor.
- **Primero sale lo que caduca antes.** Al vender, el sistema indica qué lote dispensar.
- **Búsqueda rápida** por nombre comercial o por principio activo, para ofrecer una alternativa cuando un medicamento se agota.
- **Registro de los medicamentos que se venden con receta**, si necesitas llevar ese control.

### Supermercados y tiendas

- **Lector de códigos de barras.** Cobrar escaneando es más rápido y evita errores de precio.
- **Productos al peso**, con báscula conectada o, al menos, con precio por kilo.
- **Miles de productos** organizados por categorías y proveedores, con cambios de precio en bloque.
- **Compras a proveedores:** qué pedir, cuánto y a quién, según lo que realmente se vende.
- **Margen por producto**, para saber qué te deja dinero y qué solo ocupa estantería.

### Restaurantes y bares

- **Plano de mesas.** De un vistazo, qué mesas están libres, ocupadas o pendientes de cobro.
- **Comandas a cocina y barra.** El camarero toma el pedido en el móvil o en una tablet y llega directamente a cocina, impreso o en pantalla. Se acabaron los papeles que se pierden.
- **Dividir la cuenta** entre varias personas o cobrar cada parte por separado.
- **Control de ingredientes.** Si una hamburguesa lleva 150 gramos de carne, cada venta descuenta esa cantidad del almacén. Así sabes cuánto debería quedar y detectas el desperdicio.
- **Coste de cada plato** a partir de sus ingredientes, para poner precios con criterio.

## Lo que hay que tener en cuenta aquí

- **Que siga funcionando sin internet.** Si se cae la conexión, la caja tiene que seguir vendiendo y sincronizar cuando vuelva. Pregunta siempre qué pasa sin conexión antes de elegir un sistema.
- **Los cortes de luz.** Un terminal con batería o un pequeño sistema de alimentación ininterrumpida (SAI) evita perder una venta a medias.
- **Pagos sin tarjeta.** El sistema tiene que registrar bien el efectivo, las transferencias y los pagos por móvil, que en muchos negocios son la mayoría.
- **Equipos sencillos.** Un terminal o una tablet Android, una impresora de tickets, un cajón portamonedas y, si vendes muchos productos, un lector de códigos. No hace falta un ordenador caro.
- **Copias de seguridad.** Tus ventas y tu inventario son la memoria del negocio: comprueba que se guardan también fuera del local.

## Cómo implantarlo sin parar el negocio

1. **Carga el catálogo:** productos, precios y, si los tienes, códigos de barras. Si ya están en una hoja de Excel, pregunta si se pueden importar.
2. **Haz un recuento inicial** para que el stock de partida sea real.
3. **Crea los usuarios** con sus permisos.
4. **Forma al equipo** con ventas de prueba antes de abrir.
5. **Empieza con una sola caja o un solo turno** y amplía cuando todo funcione.
6. **Revisa el primer cierre de caja** junto al encargado.

## Cuánto cuesta

Hay sistemas por suscripción mensual y sistemas con licencia propia, y a eso hay que sumar los equipos. Lo que más encarece suele ser lo específico de tu negocio: básculas, varios locales, comandas a cocina o informes a medida. Si quieres entender qué mueve el precio de un proyecto de software, lee [¿Cuánto cuesta una web o una app en Guinea Ecuatorial?](/blog/cuanto-cuesta-web-app-guinea-ecuatorial).

## Cómo lo hacemos en BKLN

Hemos desarrollado un [sistema de punto de venta para terminales Android](/portfolio/sistema-pos-android-comercios) con caja, cierre de turno validado en el servidor, impresión de tickets, acceso de cada operador con su PIN y un panel en el móvil desde el que el propietario sigue las ventas en tiempo real. Sigue vendiendo cuando la conexión falla y sincroniza en cuanto vuelve. Sobre esa base adaptamos lo que tu negocio necesita: lotes y caducidades para una farmacia, códigos de barras para un supermercado, o mesas y comandas para un restaurante.

Cuéntanos cómo funciona hoy tu negocio y te proponemos cómo ordenarlo.`,
    category: 'guias',
    relatedService: 'sistemas-de-gestion',
    coverImage: '/course-android.jpg',
    author: {
      name: 'BKLN Software',
      avatar: '',
      bio: 'Equipo de desarrollo de BKLN Software & Systems.',
    },
    publishedAt: '2026-10-09',
    readTime: 6,
    tags: ['Punto de venta', 'Gestión de negocios', 'Inventario', 'Restaurantes'],
  },
  {
    id: '8',
    slug: 'asistente-ia-whatsapp-web-negocio',
    title: 'Un asistente con IA que atiende por ti en WhatsApp y en tu web',
    excerpt: 'Responde a tus clientes a cualquier hora con la información que tú le das, toma pedidos y te manda informes. Cómo funciona de verdad, qué permisos darle y dónde están sus límites.',
    content: `## Qué es, y qué no es

Un asistente con inteligencia artificial es un programa que conversa por escrito con tus clientes, en WhatsApp o en el chat de tu web, y les responde como lo haría alguien de tu equipo. La diferencia con los bots de antes, los de "escriba 1 para precios", es que entiende preguntas escritas con naturalidad, aunque tengan faltas o estén mal planteadas, y contesta con frases normales.

Lo que no es: no es un empleado con criterio propio ni sabe nada de tu negocio por arte de magia. Sabe lo que tú le das y hace lo que tú le permites.

## Cómo sabe lo que sabe

Aquí suele haber una confusión. El asistente no aprende solo leyendo tus conversaciones ni se entrena por su cuenta. Lo que hace es consultar una base de información que preparas tú:

- Tu catálogo, con precios y disponibilidad.
- Horarios, ubicación y formas de pago.
- Las preguntas frecuentes y sus respuestas.
- Condiciones de envío, devoluciones o reservas.
- Si es para tu perfil profesional: tus servicios, tu experiencia, tus tarifas y tu forma de trabajar.

Cuando un cliente pregunta, el asistente busca en esa información lo que corresponde y redacta la respuesta a partir de ahí. Si la respuesta no está, lo correcto es que lo diga y pase la conversación a una persona, no que se invente algo.

Por eso, un asistente es tan bueno como la información que le das. Si cambias un precio y no lo actualizas, seguirá dando el precio antiguo.

## Dónde puede atender

- **WhatsApp.** Es donde están tus clientes. Para conectar un asistente hace falta la plataforma de WhatsApp Business de Meta (la API), no la aplicación normal del móvil. Ten en cuenta que normalmente se usa un número dedicado, que Meta puede pedirte verificar tu empresa y que cobra por algunos mensajes, sobre todo los que tu negocio envía sin que el cliente haya escrito antes. Además, si el cliente lleva más de 24 horas sin escribirte, solo puedes contactarle con plantillas de mensaje aprobadas por Meta.
- **El chat de tu web.** Una ventana de conversación en una esquina de tu página.
- **El correo.** Puede leer lo que llega a una dirección, responder lo sencillo y dejarte el resto clasificado.
- **Otros canales**, como Messenger o Instagram, se pueden añadir con algo más de trabajo de integración.

Una ventaja: es el mismo asistente en todos los canales, con la misma información. Cambias un dato una vez y vale para todos.

## Qué puede hacer por ti

- **Responder a cualquier hora**, también de noche y en fin de semana.
- **Tomar pedidos o reservas.** Recoge qué quiere el cliente, cuántas unidades, la dirección o la fecha, y lo deja registrado para que tú o tu equipo lo confirméis.
- **Informar del estado de un pedido.** Si está conectado a tu sistema, puede consultar en qué punto está y responder al "¿cuándo llega lo mío?".
- **Agendar citas**, si lo conectas a tu calendario.
- **Pasar a una persona** cuando el cliente lo pide, cuando no sabe la respuesta o cuando detecta una queja.
- **Hacer informes.** Un resumen diario o semanal: cuántas conversaciones hubo, qué se preguntó más, qué pedidos entraron y, muy útil, qué preguntas no supo contestar. Esa lista te dice exactamente qué información le falta.
- **Atender en varios idiomas.** Español, francés o inglés, según escriba el cliente. Con las lenguas locales no esperes el mismo nivel.
- **Entender notas de voz**, si se configura para transcribirlas. En WhatsApp mucha gente prefiere mandar audios, así que conviene pedirlo desde el principio.

## Los permisos: tú decides hasta dónde llega

Que el asistente pueda atender en tu lugar no significa que pueda hacerlo todo. Lo sensato es darle permisos por niveles:

1. **Solo informar.** Responde con la información que le has dado. Es el punto de partida recomendable.
2. **Recoger datos.** Toma pedidos, reservas o solicitudes, que quedan pendientes hasta que alguien las confirma.
3. **Actuar dentro de unas reglas.** Confirma pedidos o citas por sí mismo, pero solo dentro de límites claros: horarios disponibles, productos con stock, importes máximos.
4. **Pedir permiso para lo delicado.** Descuentos, devoluciones, cambios de precio o cualquier compromiso fuera de lo habitual: el asistente lo prepara y tú lo apruebas con un toque.

Y hay cosas que no debería hacer nunca: inventarse precios o condiciones, compartir los datos de un cliente con otro o dar por bueno un pago que nadie ha comprobado.

## También para tu perfil profesional

No solo sirve para tiendas. Si eres consultor, abogado, formador o trabajas por tu cuenta, un asistente puede presentar tus servicios, resolver las dudas frecuentes, filtrar a quién te escribe y proponer una cita en tu agenda. Llegas a la reunión sabiendo ya qué necesita la otra persona.

Un consejo: separa bien lo profesional de lo personal. Dale solo la información que estés dispuesto a que lea cualquiera, porque cualquiera puede preguntarle.

## Los límites que conviene conocer

- **Puede equivocarse.** Con buena información se equivoca poco, pero no es infalible. Revisa conversaciones de vez en cuando, sobre todo al principio.
- **No sustituye las relaciones importantes.** Un cliente grande o una queja seria merecen que respondas tú.
- **Di que es un asistente.** Tus clientes tienen que saber que hablan con un asistente automático y cómo llegar a una persona. Da más confianza que intentar disimularlo.
- **Tiene un coste por uso.** Además de la puesta en marcha, cada conversación consume servicio de inteligencia artificial y, en WhatsApp, puede tener coste de Meta. Pregunta cómo se calcula antes de empezar.
- **Hay que mantenerlo.** Cuando cambian tus precios, tu horario o tus productos, hay que actualizar su información.

## Cómo empezar

1. **Reúne la información:** catálogo, precios, horario, preguntas frecuentes y condiciones. Si ya la tienes en documentos o en tu web, sirve.
2. **Empieza por el chat de la web**, que es más sencillo, y añade WhatsApp después.
3. **Las primeras semanas, dale solo permiso para informar.**
4. **Revisa cada semana las preguntas que no supo contestar** y completa su información.
5. **Amplía los permisos** (pedidos, citas) cuando te fíes de cómo responde.

## Cómo lo hacemos en BKLN

BrookAI es nuestro asistente para negocios. Responde solo con los documentos que tú le subes (catálogos, manuales, preguntas frecuentes, listas de precios), funciona en tu web con un fragmento de código y en WhatsApp Business, y pasa la conversación a una persona cuando no sabe responder. Desde su panel subes documentos, ajustas su nombre y su tono, revisas el historial y ves qué preguntas no supo contestar. Las conexiones con tu correo, tu calendario o tu sistema de pedidos las desarrollamos a medida, según lo que necesites.

Puedes probar ahora mismo un asistente de este tipo: [el de esta web](#asistente) responde solo con la información de BKLN y, si no sabe algo, te lo dice.`,
    category: 'guias',
    relatedProduct: 'brookai',
    coverImage: '/project-ia.jpg',
    author: {
      name: 'BKLN Software',
      avatar: '',
      bio: 'Equipo de desarrollo de BKLN Software & Systems.',
    },
    publishedAt: '2026-10-09',
    readTime: 6,
    tags: ['Inteligencia artificial', 'WhatsApp', 'Atención al cliente', 'Automatización'],
  },
  {
    id: '4',
    slug: 'cuanto-cuesta-web-app-guinea-ecuatorial',
    title: '¿Cuánto cuesta una web o una app en Guinea Ecuatorial?',
    excerpt: 'No hay una cifra única, pero sí factores claros que mueven el precio. Qué encarece un proyecto, qué costes aparecen después y cómo pedir un presupuesto que puedas comparar.',
    content: `## La respuesta corta

Depende. Ya sabemos que es la respuesta que nadie quiere oír. Pero entre una página para dar a conocer tu negocio y una plataforma donde cientos de personas compran, venden y se escriben mensajes, el trabajo puede pasar de unas semanas a varios meses. Y el precio sigue al trabajo.

Lo útil es saber *de qué* depende. Con eso puedes calcular si tu idea es pequeña, mediana o grande, y comparar presupuestos sabiendo qué estás comparando.

## Primero: qué tipo de proyecto tienes

De menos a más trabajo:

- **Web informativa.** Unas pocas páginas para presentar tu negocio: quién eres, qué ofreces y cómo contactarte. Es lo más rápido de construir.
- **Web con panel de gestión.** Lo mismo, pero tu equipo puede publicar noticias, cambiar precios o subir fotos sin depender de un programador.
- **Catálogo o tienda online.** Productos, categorías, fotos y una forma de hacer pedidos. Aquí empieza a importar cómo cobras.
- **Plataforma con usuarios.** Cuentas, perfiles, roles distintos (cliente, vendedor, administrador) y mensajes entre usuarios. Un marketplace, un portal de empleo o un sistema de reservas entran aquí.
- **App móvil.** Para Android, o para Android e iPhone a la vez con una sola base de código. Casi siempre necesita también un servidor y un panel de administración detrás.
- **Sistema de gestión interno.** El software que tu equipo usa cada día: alumnos y notas en un colegio, ventas y caja en un comercio, inventario en un almacén.

Como referencia de plazos, en BKLN una web lleva de 2 a 12 semanas según el alcance, y una app móvil de 4 a 16. La horquilla es amplia porque dentro de cada tipo hay proyectos muy distintos.

## Lo que más mueve el precio

Dentro de un mismo tipo de proyecto, estas preguntas son las que hacen subir o bajar el presupuesto:

- **¿Cuántas pantallas y flujos?** No es lo mismo un formulario de contacto que un proceso de compra con carrito, pago y seguimiento del pedido.
- **¿Cuántos tipos de usuario?** Cada rol tiene sus pantallas y sus permisos. Un portal con empresas, candidatos y administradores es casi como hacer tres aplicaciones.
- **¿Hay que cobrar dentro de la plataforma?** Los pagos añaden trabajo, pruebas y responsabilidad.
- **¿Se conecta con otros servicios?** WhatsApp, SMS, mapas, correo o el programa de contabilidad que ya usas. Cada conexión es una pieza más que construir y mantener.
- **¿Diseño propio o adaptado?** Un diseño hecho a medida para tu marca lleva más tiempo que partir de una base que ya existe.
- **¿Tiene que funcionar sin internet?** Una app que guarda los datos en el teléfono y los sincroniza cuando vuelve la conexión es más compleja que una que siempre está conectada.

## Lo que cambia al construir para Guinea Ecuatorial

Hay decisiones que en otros mercados casi no se plantean y aquí sí:

- **Cobrar sin tarjeta.** Mucha gente no paga con tarjeta bancaria. Una solución habitual es que el cliente pague por transferencia, en efectivo o por el móvil, y que alguien active el servicio desde un panel de administración. Es más sencillo que integrar una pasarela de pago, pero hay que diseñarlo bien desde el principio.
- **Conexión irregular.** Si tus usuarios entran con datos móviles y la cobertura va y viene, la web tiene que ser ligera y la app tiene que saber esperar. Prepararlo cuesta algo más; no hacerlo cuesta clientes.
- **El móvil, primero.** La mayoría de tus clientes te verá desde un teléfono Android, no desde un ordenador. El diseño tiene que pensarse primero para esa pantalla.
- **Idiomas.** Si además vendes en Camerún o Gabón, el francés no es opcional. Traducir una plataforma ya terminada sale más caro que prepararla para varios idiomas desde el inicio.
- **Soporte cercano.** Instalar un sistema en un colegio o en una oficina y formar al personal en persona también es trabajo, y el presupuesto debería decirlo.

## Los costes que no salen en el primer presupuesto

El desarrollo no es el único gasto. Pregunta siempre por estos:

- **Dominio y alojamiento.** Se pagan cada año. Son pequeños para una web informativa y crecen con el tráfico y el número de usuarios.
- **Servicios de terceros.** Enviar SMS, usar la API de WhatsApp Business o un modelo de inteligencia artificial tiene un coste por uso que paga el propietario del proyecto.
- **Publicar en Google Play.** Google cobra una cuota de registro como desarrollador, y la app tiene que cumplir sus normas para que la aprueben.
- **Mantenimiento.** Corregir errores, actualizar componentes y adaptar la app a nuevas versiones de Android. Un software sin mantenimiento se va estropeando aunque nadie lo toque.
- **Formación.** Si tu equipo no sabe usar la herramienta, no la va a usar.

## Cómo gastar menos sin acabar con un mal producto

- **Empieza por lo imprescindible.** Una primera versión con solo lo que necesitas para operar (lo que se suele llamar MVP) te deja lanzar antes y gastar menos. El resto se añade cuando sepas qué piden tus usuarios.
- **Puede que no necesites una app.** Una web bien hecha para móvil se abre sin instalar nada y a veces cubre lo mismo por bastante menos.
- **Aprovecha lo que ya existe.** Si un producto ya hecho cubre la mayor parte de lo que buscas, adaptarlo suele salir mejor que construirlo desde cero.
- **Decide antes de empezar.** Los cambios a mitad de proyecto son lo que más encarece. Dedicar unos días a definir bien el alcance ahorra semanas después.

## Qué debe incluir un buen presupuesto

Antes de firmar, comprueba que tienes por escrito:

1. **El alcance**: qué pantallas y funciones entran y, tan importante como eso, cuáles no.
2. **Los plazos por fases**, con entregas que puedas ver y probar.
3. **Los pagos por hitos**, ligados a esas entregas.
4. **De quién es el código** al terminar. Debería ser tuyo.
5. **El soporte después del lanzamiento**: cuánto dura y qué cubre.
6. **Los costes recurrentes**: alojamiento, servicios externos y mantenimiento.

## Señales de alarma

Desconfía si te dan un precio cerrado sin preguntarte nada sobre tu negocio, si no hay nada por escrito, si el código y las cuentas quedan a nombre del proveedor o si no te entregan documentación. Lo barato sale caro cuando hay que rehacer el proyecto.

## ¿Y en tu caso?

Cuéntanos qué quieres construir, para quién y en qué plazo. Te respondemos con una estimación de alcance, tecnología y presupuesto, sin compromiso.`,
    category: 'guias',
    relatedService: 'desarrollo-web',
    coverImage: '/service-consulting.jpg',
    author: {
      name: 'BKLN Software',
      avatar: '',
      bio: 'Equipo de desarrollo de BKLN Software & Systems.',
    },
    publishedAt: '2026-10-09',
    readTime: 5,
    tags: ['Presupuesto', 'Desarrollo web', 'Apps móviles', 'Guinea Ecuatorial'],
  },
  {
    id: '5',
    slug: 'digitalizar-gestion-colegio-guinea-ecuatorial',
    title: 'Cómo digitalizar la gestión de un colegio en Guinea Ecuatorial',
    excerpt: 'Del cuaderno y el Excel a un sistema que todo el personal pueda usar: por dónde empezar, qué decidir antes (nube o sin internet, quién accede a qué) y cómo hacer el cambio sin perder el curso.',
    content: `## El punto de partida de muchos colegios

Alumnos en una hoja de Excel, pagos de matrícula apuntados en un cuaderno, boletines rellenados a mano al final de cada trimestre. Funciona mientras el colegio es pequeño y una misma persona lo sabe todo. Cuando crece, empiezan los problemas: datos repetidos en varios archivos, pagos que nadie sabe si se cobraron, boletines que tardan semanas y listas de aula que hay que rehacer cada vez que alguien cambia de grupo.

Digitalizar no es comprar ordenadores. Es conseguir que la información de cada alumno esté en un solo sitio, que cada persona vea lo que necesita y que los documentos salgan solos.

## Qué conviene digitalizar primero

No hace falta hacerlo todo a la vez. Este orden suele funcionar:

1. **La ficha del alumno.** Datos personales, tutor o tutora, contacto de emergencia y observaciones médicas. Es la base de todo lo demás.
2. **Matrículas y pagos.** Qué ha pagado cada familia, qué debe y desde cuándo. Es lo que más tiempo ahorra a secretaría y lo que más discusiones evita.
3. **Aulas, grados y profesores.** Quién está en qué grupo y quién imparte cada materia.
4. **Notas y boletines.** Con lo anterior en orden, el boletín trimestral se genera a partir de las notas en lugar de escribirse a mano.
5. **Comunicaciones.** Circulares y avisos para el personal y las familias.

## Una decisión clave: en la nube o sin internet

Un sistema en la nube se usa desde cualquier sitio, pero depende de que la conexión funcione justo cuando la secretaria tiene a una familia delante. Un sistema instalado en la red local del colegio funciona aunque no haya internet: el servidor está en la oficina y los demás ordenadores del centro entran desde el navegador.

Ninguna opción gana en todos los casos. Si la conexión de tu colegio es estable y quieres consultar datos desde casa, la nube tiene sentido. Si la conexión falla a menudo, un sistema local da tranquilidad. En ese caso pregunta siempre cómo se hacen las copias de seguridad, porque los datos están en un solo equipo.

## Quién puede ver qué

En un colegio se manejan datos delicados: información médica, situación de pagos y notas de menores. No todo el personal necesita verlo todo.

- La **dirección o administración** necesita la visión completa.
- **Secretaría** gestiona alumnos, matrículas y documentos.
- El **profesorado**, si usa el sistema, solo debería ver y editar las notas de sus grupos.

Pide que cada persona entre con su propio usuario y contraseña, nunca con una cuenta compartida. Así se sabe quién hizo cada cambio.

## Los documentos que deberían salir solos

Un buen sistema escolar ahorra horas de papeleo. Comprueba que puede generar, listos para imprimir:

- Carnets de estudiante.
- Listas de alumnos por aula.
- Boletines de notas por trimestre.
- El historial de pagos de cada familia.

## Cómo hacer el cambio sin perder el curso

- **Elige bien el momento.** Lo ideal es arrancar antes del inicio del curso o entre trimestres, nunca en plena época de exámenes.
- **Pregunta cómo se pasan los datos que ya tienes.** Volver a escribir a cada alumno uno a uno es la parte más pesada del cambio; conviene saber desde el principio quién la hace y cómo.
- **Forma al personal.** Una o dos sesiones prácticas con quien va a usar el sistema cada día valen más que cualquier manual.
- **Mantén el método antiguo unas semanas.** Durante el primer mes conviene poder comparar con el Excel por si algo no cuadra.
- **Nombra a un responsable.** Alguien del colegio que conozca bien la herramienta y sea el contacto con el proveedor.

## Cuánto cuesta

Hay dos modelos habituales: pagar una licencia de una vez o pagar una cuota periódica. Con la licencia el gasto es mayor al principio; con la cuota es menor al principio, pero continuo. En los dos casos pregunta qué incluye: instalación, formación, actualizaciones y qué pasa cuando algo falla. Si quieres entender qué mueve el precio de un proyecto de software, lee nuestra guía [¿Cuánto cuesta una web o una app en Guinea Ecuatorial?](/blog/cuanto-cuesta-web-app-guinea-ecuatorial).

## Cómo lo resolvemos en BKLN

GestEscolar es el sistema de gestión escolar que hemos desarrollado para colegios. Funciona sin internet en la red local del centro, se instala en un ordenador con Windows y cubre alumnos, matrículas con seguimiento de pagos, notas por trimestre, profesores, aulas y circulares. Genera carnets, listas de aula, boletines e historial de pagos listos para imprimir, e incluye la instalación, un manual y dos días de formación del personal.

Si quieres verlo funcionando, pídenos una demostración.`,
    category: 'guias',
    relatedProduct: 'gestescolar',
    coverImage: '/Screenshot2.png',
    author: {
      name: 'BKLN Software',
      avatar: '',
      bio: 'Equipo de desarrollo de BKLN Software & Systems.',
    },
    publishedAt: '2026-10-09',
    readTime: 4,
    tags: ['Educación', 'Gestión escolar', 'Digitalización', 'Guinea Ecuatorial'],
  },
  {
    id: '6',
    slug: 'web-o-redes-sociales-negocio',
    title: '¿Tu negocio necesita una web o te basta con WhatsApp y las redes?',
    excerpt: 'Muchos negocios venden solo por WhatsApp, Facebook e Instagram, y les funciona. Cuándo es suficiente, cuándo empieza a quedarse corto y cómo combinar redes, web y WhatsApp sin gastar de más.',
    content: `## Las redes funcionan (hasta cierto punto)

Muchos negocios venden solo por WhatsApp, Facebook e Instagram, y les va bien. Tiene sentido: es gratis, tus clientes ya están ahí todos los días y puedes empezar hoy mismo. Nadie debería pagar una web solo porque "hay que tenerla".

La pregunta útil no es si necesitas una web, sino en qué momento las redes empiezan a quedarse cortas para lo que quieres conseguir.

## Cuándo te basta con WhatsApp y redes

Probablemente no necesitas una web todavía si:

- Vendes pocos productos o servicios y cambian poco.
- Tus clientes ya te conocen o llegan por recomendación.
- Puedes contestar tú mismo todos los mensajes del día.
- No te preocupa que alguien que no te conoce te encuentre buscando en Google.

En ese caso, saca todo el partido a lo que ya tienes. Pásate a **WhatsApp Business**, que es gratuito: te permite mostrar un catálogo con fotos y precios, dejar mensajes automáticos de bienvenida y de fuera de horario, guardar respuestas rápidas y etiquetar a cada cliente según en qué punto está su pedido.

## Señales de que se te está quedando corto

- **Contestas las mismas preguntas veinte veces al día.** Precio, horario, dónde estáis, si hacéis envíos. Cada una de esas respuestas es tiempo que no dedicas a vender.
- **Te buscan y no te encuentran.** Alguien escribe en Google lo que vendes y tu ciudad, y aparecen otros.
- **Empresas o instituciones te piden más.** Para trabajar como proveedor, presentarte a un concurso o simplemente dar confianza, una web y un correo con tu propio nombre (info@tunegocio.com) pesan mucho más que un número de teléfono.
- **Tu catálogo se pierde entre publicaciones.** Si tienes muchos productos o cambian a menudo, en las redes se hunden bajo las publicaciones nuevas y nadie los vuelve a ver.
- **Dependes de algo que no controlas.** Si te bloquean la cuenta o la plataforma cambia sus reglas, pierdes de golpe tu escaparate y tus contactos.
- **Quieres recibir pedidos o reservas mientras duermes.** Las redes no toman pedidos por sí solas; una web con un formulario o una tienda, sí.

## Lo que aporta una web propia

- **Te encuentran en Google** cuando alguien busca lo que vendes cerca de él.
- **Una dirección que es tuya**: tu propio dominio y tu propio correo, que no dependen de ninguna red social.
- **Toda la información ordenada en un solo sitio**: qué vendes, precios, horario, ubicación con mapa y cómo pedir.
- **Credibilidad** ante empresas, instituciones y clientes de fuera del país.
- **Un sitio al que enlazar** desde tus redes, tu WhatsApp, tus tarjetas y tu local.

## No es una cosa o la otra

Lo que mejor funciona es combinar las tres piezas, cada una con su papel:

1. **Las redes atraen.** Publicas, la gente te descubre.
2. **La web informa.** Quien quiere saber más encuentra todo ordenado, sin tener que preguntarlo.
3. **WhatsApp cierra.** Un botón visible en la web lleva directamente a la conversación para pedir o reservar.

Así no tienes que elegir. Las redes y WhatsApp siguen siendo tu día a día; la web es la base que lo ordena todo.

## Cómo empezar sin gastar de más

- **Empieza sencillo.** Una web de una o pocas páginas con quién eres, qué ofreces, dónde estás y cómo contactarte ya resuelve la mayoría de los problemas de arriba.
- **Botón de WhatsApp en todas las páginas.** Es la forma más natural de que tus clientes te escriban.
- **Fotos reales.** De tu local, tus productos y tu equipo. Las imágenes genéricas de internet no generan confianza.
- **Pensada para el móvil.** La mayoría de tus visitas llegarán desde un teléfono, a veces con poca cobertura: la web tiene que cargar rápido.
- **Crea tu perfil de empresa en Google.** Es gratuito y te ayuda a aparecer en Google Maps cuando alguien busca negocios como el tuyo cerca.
- **Mantenla al día.** Una web con precios o un horario de hace dos años resta más de lo que suma.

## Test rápido

Responde con sinceridad:

1. ¿Me preguntan lo mismo muchas veces al día?
2. ¿Quiero que me encuentren clientes que todavía no me conocen?
3. ¿Trabajo, o quiero trabajar, con empresas o instituciones?
4. ¿Tengo más productos o servicios de los que caben en unas cuantas publicaciones?

Si has contestado que sí a dos o más, una web te va a ayudar. Si quieres saber qué influye en el precio, lo explicamos en [¿Cuánto cuesta una web o una app en Guinea Ecuatorial?](/blog/cuanto-cuesta-web-app-guinea-ecuatorial).

## Cómo lo hacemos en BKLN

Diseñamos webs para negocios pensadas primero para el móvil y para conexiones lentas, con botón de WhatsApp y, si lo necesitas, un panel para que tú mismo cambies precios, fotos y horarios sin depender de nadie. Cuéntanos qué vendes y te decimos qué necesitas, y también qué no.`,
    category: 'guias',
    relatedService: 'desarrollo-web',
    coverImage: '/blog-tutorials.jpg',
    author: {
      name: 'BKLN Software',
      avatar: '',
      bio: 'Equipo de desarrollo de BKLN Software & Systems.',
    },
    publishedAt: '2026-10-09',
    readTime: 4,
    tags: ['Desarrollo web', 'WhatsApp', 'Redes sociales', 'Pequeños negocios'],
  },
  {
    id: '2',
    slug: 'python-automatizacion-casos-reales',
    title: 'Python para automatización: casos reales que hemos resuelto',
    excerpt: 'Sin teoría: ejemplos concretos de scripts de Python que usamos en producción. Extracción de datos que aguanta los errores, informes que se hacen solos y un monitor que avisa sin que nadie lo vigile.',
    content: `## Por qué Python para automatizar

Hay una razón por la que Python es el lenguaje de automatización por excelencia: la distancia entre "tengo una idea" y "esto funciona" es extraordinariamente corta.

En BKLN hemos resuelto con Python tareas que antes costaban horas de trabajo manual. Aquí van tres casos reales.

## Caso 1: Extracción de datos con tolerancia a fallos

El primer script que construimos para un cliente era un extractor de datos de portales web. El problema clásico de scraping no es obtener los datos, sino que el script falle a las 2 de la mañana porque una página tardó demasiado o cambió su estructura.

La solución fue un extractor con reintentos automáticos y logging detallado:

\`\`\`python
import requests
from bs4 import BeautifulSoup
import time
import logging

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('scraper.log'),
        logging.StreamHandler()
    ]
)

def fetch_with_retry(url, max_retries=3, delay=2):
    for attempt in range(max_retries):
        try:
            response = requests.get(url, timeout=10)
            response.raise_for_status()
            return response
        except requests.RequestException as e:
            logging.warning(f"Intento {attempt + 1} fallido: {e}")
            if attempt < max_retries - 1:
                time.sleep(delay * 2 ** attempt)  # 2 s, 4 s, 8 s...
    logging.error(f"Todos los intentos fallaron para {url}")
    return None
\`\`\`

Con este patrón, el script no muere al primer error. Reintenta con una espera que se duplica en cada intento, registra todo en un archivo de log y continúa con el siguiente elemento. El cliente lo ejecuta cada noche con \`cron\` y a la mañana tiene los datos listos.

## Caso 2: Generación automática de informes en PDF

Un cliente necesitaba un informe semanal de ventas que antes preparaba a mano en Excel: dos horas de trabajo cada lunes. Lo automatizamos con Python y \`reportlab\`.

La clave fue separar la lógica de datos de la lógica de presentación:

\`\`\`python
from io import BytesIO
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table

def generar_informe(datos, periodo):
    buffer = BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=A4)
    elementos = []

    # Título
    estilos = getSampleStyleSheet()
    elementos.append(Paragraph(f"Informe de ventas: {periodo}", estilos['Title']))
    elementos.append(Spacer(1, 20))

    # Tabla de datos
    tabla_datos = [['Producto', 'Unidades', 'Total XAF']]
    for fila in datos:
        tabla_datos.append([fila['producto'], str(fila['unidades']), f"{fila['total']:,}"])

    tabla = Table(tabla_datos, colWidths=[200, 80, 100])
    tabla.setStyle(tabla_estilo())  # colores y bordes, definidos aparte
    elementos.append(tabla)

    doc.build(elementos)
    return buffer.getvalue()
\`\`\`

El script se ejecuta los lunes a las 7:00 y envía el PDF por correo. El cliente no toca nada.

## Caso 3: Monitor de disponibilidad con alertas

Para otro cliente construimos un monitor que comprueba cada 5 minutos si su aplicación responde correctamente y envía un mensaje de WhatsApp si detecta un problema.

\`\`\`python
import logging
import time

import requests
import schedule

# alertar() envía el aviso por WhatsApp; aquí lo omitimos.

def comprobar_servicio(url, umbral_ms=2000):
    try:
        inicio = time.time()
        r = requests.get(url, timeout=10)
        duracion_ms = (time.time() - inicio) * 1000

        if r.status_code != 200:
            alertar(f"⚠️ {url} devuelve {r.status_code}")
        elif duracion_ms > umbral_ms:
            alertar(f"🐢 {url} tarda {duracion_ms:.0f}ms (umbral: {umbral_ms}ms)")
        else:
            logging.info(f"✓ {url} — {duracion_ms:.0f}ms")

    except requests.RequestException as e:
        alertar(f"🔴 {url} no responde: {e}")

schedule.every(5).minutes.do(lambda: comprobar_servicio("https://tu-app.com"))

while True:
    schedule.run_pending()
    time.sleep(1)
\`\`\`

Simple y efectivo: dos librerías muy conocidas (requests y schedule) y nada más.

## Lo que tienen en común estos scripts

Los tres comparten el mismo principio: **hacen una sola cosa y la hacen bien**. No intentan ser frameworks. No tienen configuración XML ni YAML. Son scripts Python directos que cualquier desarrollador puede leer, modificar y mantener.

La automatización no tiene que ser compleja para ser valiosa. A veces el mayor impacto viene de la tarea más aburrida que alguien estaba haciendo a mano.`,
    category: 'taller',
    relatedService: 'ia-y-automatizacion',
    coverImage: '/course-python.jpg',
    author: {
      name: 'BKLN Software',
      avatar: '',
      bio: 'Equipo de desarrollo de BKLN Software & Systems.',
    },
    publishedAt: '2025-04-10',
    updatedAt: '2026-12-09',
    readTime: 10,
    tags: ['Python', 'Automatización', 'Scraping', 'Scripts'],
  },
  {
    id: '3',
    slug: 'supabase-en-produccion-lo-que-nadie-cuenta',
    title: 'Supabase en producción: lo que nadie te cuenta',
    excerpt: 'Usamos Supabase en varios proyectos en marcha. Esto es lo que hemos aprendido: RLS bien hecho, Realtime sin fugas de memoria, varios métodos de acceso con una sola sesión y los límites reales del plan gratuito.',
    content: `## Por qué usamos Supabase

En BKLN usamos Supabase en varios proyectos distintos: el sistema de gestión de un despacho de abogados, BrookAI (nuestro asistente con IA), Pasa (nuestro sistema de entradas con QR), BKLN Marketplace y los formularios de esta web. No es una elección casual: es la herramienta que mejor equilibra productividad, control y coste para el tipo de proyectos que construimos.

Pero Supabase tiene matices que la documentación no siempre cubre. Aquí va lo que hemos aprendido.

## Row Level Security: hazlo bien desde el principio

RLS es la característica que más confunde a los equipos que vienen de Firebase. En Firebase el control de acceso está en reglas de seguridad separadas del esquema. En Supabase vive directamente en PostgreSQL.

La tentación cuando estás en desarrollo es deshabilitar RLS para ir más rápido. **No lo hagas.** Es mucho más difícil añadirlo después que diseñarlo desde el principio.

El patrón que usamos en todos nuestros proyectos:

\`\`\`sql
-- Habilitar RLS en todas las tablas de usuario
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Los usuarios solo ven sus propios mensajes
CREATE POLICY "usuarios_ven_sus_mensajes"
ON messages FOR SELECT
TO authenticated
USING (
  (SELECT auth.uid()) = sender_id OR
  (SELECT auth.uid()) = receiver_id
);

-- Solo el emisor puede insertar
CREATE POLICY "usuarios_insertan_sus_mensajes"
ON messages FOR INSERT
TO authenticated
WITH CHECK ((SELECT auth.uid()) = sender_id);
\`\`\`

Dos detalles que marcan la diferencia. \`TO authenticated\` hace que la política ni se evalúe para quien no ha iniciado sesión. Y escribir \`(SELECT auth.uid())\` en lugar de \`auth.uid()\` a secas hace que PostgreSQL calcule el usuario una sola vez por consulta y no una vez por fila: en tablas grandes, la diferencia de velocidad es enorme. El asesor de rendimiento del panel de Supabase avisa si se te olvida.

El error más común: olvidar que RLS se aplica también a las suscripciones de Realtime. Si tienes una política restrictiva en SELECT, tu canal de Realtime solo recibirá los cambios que esa política permite. Esto es bueno para seguridad, pero puede crear confusión si no lo sabes.

## Realtime sin fugas de memoria

Supabase Realtime es potente pero requiere gestión manual de suscripciones. Si abres canales sin cerrarlos, acumulas conexiones que consumen recursos en cliente y servidor.

En JavaScript puro (sin React hooks para hacer cleanup automático), el patrón que seguimos:

\`\`\`javascript
let activeChannel = null

function suscribirseAConversacion(conversationId) {
  // Limpiar canal anterior si existe
  if (activeChannel) {
    supabase.removeChannel(activeChannel)
    activeChannel = null
  }

  activeChannel = supabase
    .channel(\`conv:\${conversationId}\`)
    .on('postgres_changes', {
      event: 'INSERT',
      schema: 'public',
      table: 'messages',
      filter: \`conversation_id=eq.\${conversationId}\`
    }, handleNuevoMensaje)
    .subscribe()
}

// Al salir de la vista
function limpiar() {
  if (activeChannel) {
    supabase.removeChannel(activeChannel)
    activeChannel = null
  }
}
\`\`\`

La regla: por cada \`channel()\` que abres, tienes que tener un \`removeChannel()\` cuando ya no lo necesitas.

## Varios métodos de acceso, una sola sesión

Supabase Auth admite correo y contraseña, enlace mágico, OAuth (Google, GitHub, etc.) y código por SMS. El truco es que todos comparten la misma sesión: no tienes que gestionar varios sistemas de autenticación.

Lo que sí tienes que gestionar: el flujo de onboarding tras el primer login. Con OAuth, el usuario llega con email pero sin los datos de perfil que necesitas. El patrón que usamos es un trigger en PostgreSQL:

\`\`\`sql
CREATE OR REPLACE FUNCTION public.crear_perfil_usuario()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  INSERT INTO public.perfiles (id, email, creado_en)
  VALUES (NEW.id, NEW.email, NOW())
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

CREATE TRIGGER al_crear_usuario
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.crear_perfil_usuario();
\`\`\`

Así, entre por donde entre el usuario, siempre tiene su perfil desde el primer momento.

Ojo con \`SET search_path = ''\`. Una función \`SECURITY DEFINER\` se ejecuta con los permisos de quien la creó, no con los del usuario. Si no fijas la ruta de búsqueda, alguien podría engañarla creando una tabla con el mismo nombre en otro esquema. Con la ruta vacía, cada tabla se escribe con su esquema (\`public.perfiles\`) y no hay confusión posible. El asesor de seguridad de Supabase marca las funciones que no lo hacen.

## Los límites reales del plan gratuito

El plan gratuito de Supabase es generoso para desarrollo y proyectos pequeños, pero tiene límites que conviene conocer antes de lanzar. Estos son los de diciembre de 2026:

- **500 MB de base de datos por proyecto.** Suficiente para empezar; se queda corto si guardas archivos o registros en la base de datos.
- **5 GB de transferencia al mes**, sumando la base de datos y los archivos, para toda la organización. Es el límite más fácil de alcanzar si sirves imágenes desde Supabase Storage.
- **50.000 usuarios activos al mes.** Difícilmente un problema al principio.
- **Dos proyectos activos como máximo.**
- **Los proyectos se pausan tras una semana sin actividad.** Esto sí es molesto en desarrollo.

Para proyectos en producción con tráfico real, el plan Pro (desde 25 $ al mes) es la opción correcta: los proyectos no se pausan y la transferencia sube a 250 GB. Pero para una primera versión, el plan gratuito da para mucho más de lo que parece. Supabase cambia sus límites de vez en cuando, así que antes de decidir comprueba su [página de precios](https://supabase.com/pricing).

## Nuestra valoración después de varios proyectos

Supabase es la mejor opción que conocemos para proyectos donde quieres una base de datos PostgreSQL real (con todas sus capacidades: funciones, triggers, índices, full-text search) sin gestionar infraestructura.

La curva de aprendizaje de RLS es real, pero vale la pena. Una vez que lo entiendes, te da un nivel de control sobre quién accede a qué que Firebase simplemente no tiene.

¿Lo usaríamos para un proyecto de millones de usuarios? Dependería del caso. Para los proyectos que construimos (aplicaciones de negocio, plataformas de nicho, sistemas de gestión), es exactamente la herramienta que necesitamos.`,
    category: 'taller',
    relatedService: 'desarrollo-web',
    coverImage: '/course-sql.jpg',
    author: {
      name: 'BKLN Software',
      avatar: '',
      bio: 'Equipo de desarrollo de BKLN Software & Systems.',
    },
    publishedAt: '2025-05-12',
    updatedAt: '2026-12-09',
    readTime: 12,
    tags: ['Supabase', 'PostgreSQL', 'RLS', 'Realtime', 'Auth'],
  },
]

// Más recientes primero; los borradores solo aparecen en desarrollo.
export const visiblePosts = blogPosts
  .filter((p) => showDrafts || !p.draft)
  .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

export const testimonials: Testimonial[] = []
