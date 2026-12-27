// Única fuente de verdad con los datos del negocio.
// Si el cliente cambia un precio, horario o teléfono, solo se edita aquí.

/** Arma un link de WhatsApp con mensaje prellenado. */
export function whatsappLink(numero: string, mensaje: string): string {
  return `https://wa.me/52${numero}?text=${encodeURIComponent(mensaje)}`
}

/** Formatea un número de 10 dígitos como "228 603 8086". */
export function formatoTelefono(numero: string): string {
  return numero.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3')
}

export const negocio = {
  nombre: 'VYA',
  subtitulo: 'Training · Show · Shop',
  ciudad: 'Xalapa, Veracruz',
  direccion: {
    calle: 'C. Gob. Antonio Nava 58',
    colonia: 'Col. Juan de la Luz Enríquez',
    cp: '91140 Xalapa-Enríquez, Ver.',
  },
  mapaEmbed:
    'https://www.google.com/maps?q=C.+Gob.+Antonio+Nava+58,+Juan+de+la+Luz+Enr%C3%ADquez,+91140+Xalapa-Enr%C3%ADquez,+Ver.&output=embed',
  mapaLink:
    'https://www.google.com/maps/search/?api=1&query=C.+Gob.+Antonio+Nava+58,+Juan+de+la+Luz+Enr%C3%ADquez,+91140+Xalapa-Enr%C3%ADquez,+Ver.',
  whatsapp: {
    cursos: '2286038086',
    renta: '2282340094',
  },
  redes: {
    instagram: { usuario: '@vya.training', url: 'https://www.instagram.com/vya.training/' },
    facebook: { usuario: 'vyatrainingxalapa', url: 'https://www.facebook.com/vyatrainingxalapa' },
  },
  google: { calificacion: 4.5, resenas: 10 },
  distintivos: ['Se identifica como mujer empresaria', 'Amigable con LGBTQ+'],
} as const

export const mensajes = {
  cursos: 'Hola VYA Training, quiero información para inscribirme a sus cursos.',
  certificacion: 'Hola VYA Training, quiero información sobre la certificación EC1202.',
  renta: 'Hola VYA Show, quiero cotizar renta de equipo para mi evento.',
  sala: 'Hola VYA Show, quiero información sobre la sala de ensayos.',
  shop: 'Hola VYA Shop, me gustaría recibir asesoría gratuita para elegir equipo.',
  instalacion: 'Hola VYA Shop, quiero información para el proyecto o la instalación de mi estudio.',
}

/** Lo que enseña VYA Training. Se usa en el Hero y en la página de Training. */
export const especialidades = 'ingeniería en audio, producción musical y producción de música electrónica'

// --- Divisiones de VYA ---
// El orden es el del Hero: izquierda, centro y derecha.

export type DivisionId = 'show' | 'training' | 'shop'

export interface Division {
  id: DivisionId
  nombre: string
  ruta: string
  etiqueta: string
  descripcion: string
  accion: string
  whatsapp: string
  mensaje: string
}

export const divisiones: Division[] = [
  {
    id: 'show',
    nombre: 'VYA Show',
    ruta: '/show',
    etiqueta: 'Renta de equipo',
    descripcion: 'Equipo con personal que lo instala y lo opera.',
    accion: 'Ver renta',
    whatsapp: negocio.whatsapp.renta,
    mensaje: mensajes.renta,
  },
  {
    id: 'training',
    nombre: 'VYA Training',
    ruta: '/training',
    etiqueta: 'Cursos y certificación',
    descripcion: `Escuela de ${especialidades}.`,
    accion: 'Conoce los cursos',
    whatsapp: negocio.whatsapp.cursos,
    mensaje: mensajes.cursos,
  },
  {
    id: 'shop',
    nombre: 'VYA Shop',
    ruta: '/shop',
    etiqueta: 'Venta de equipo',
    descripcion: 'Te asesoramos gratis antes de que compres tu equipo.',
    accion: 'Conoce más',
    // Pendiente: confirmar si la tienda tendrá su propio número.
    whatsapp: negocio.whatsapp.cursos,
    mensaje: mensajes.shop,
  },
]

export const avales = [
  { siglas: 'SEP', nombre: 'Secretaría de Educación Pública', detalle: 'Validez oficial' },
  { siglas: 'CONOCER', nombre: 'Centro Evaluador', detalle: 'CE0161-ECE089-12' },
  { siglas: 'STPS', nombre: 'Agente Capacitador Externo', detalle: 'VTR 120321EQ0-0013' },
]

/** "SEP, CONOCER y STPS": las siglas en una frase, para textos cortos. */
export const listaAvales = new Intl.ListFormat('es', { type: 'conjunction' }).format(avales.map((a) => a.siglas))

/** Enlaces a las páginas del sitio (menú y pie de página). */
export const navegacion = [
  { label: 'Inicio', ruta: '/' },
  ...divisiones.map(({ nombre, ruta }) => ({ label: nombre, ruta })),
]

// --- VYA Training: la escuela ---

export const escuela = {
  desde: 2010,
  historia:
    'VYA Training nació en 2010, cuando nuestros clientes nos empezaron a pedir que les enseñáramos audio profesional. Desde entonces formamos ingenieros que aprenden haciendo.',
}

/** Lo que nos distingue de otras escuelas de audio. */
export const diferenciadores = [
  {
    titulo: 'Prácticas en eventos reales',
    texto: 'Practicas en eventos de verdad, con público, artistas y operadores profesionales.',
  },
  {
    titulo: 'Rodeado del mundo profesional',
    texto: 'Trabajamos con artistas, así que desde el principio convives con la industria.',
  },
  {
    titulo: 'Empiezas desde cero',
    texto:
      'No necesitas conocimientos previos: vas de las conexiones de un escenario a mezclar un concierto o una grabación.',
  },
  {
    titulo: 'Modelo híbrido',
    texto: 'Clases en línea y presenciales, con fechas para practicar con el equipo de nuestras instalaciones.',
  },
]

/** Oferta educativa. Los textos de cada programa están pendientes de validar con el cliente. */
export const programas = [
  {
    titulo: 'Ingeniería en Audio',
    texto: 'Audio en vivo y grabación, desde lo básico hasta la operación de sistemas grandes.',
    // Este programa ya tiene su plan completo en la página: el enlace lleva ahí en vez de a WhatsApp.
    ancla: '#cursos',
  },
  { titulo: 'Producción Musical', texto: 'Aprende a producir música de principio a fin.' },
  { titulo: 'Producción de Música Electrónica', texto: 'Crea y produce tus propios tracks de música electrónica.' },
  { titulo: 'Cursos personalizados', texto: '¿Necesitas aprender algo en específico? Armamos un curso a tu medida.' },
  {
    titulo: 'Master classes',
    texto: 'Clases con ingenieros muy reconocidos de la industria musical en México y el mundo.',
  },
]

export const campoLaboral = [
  'Estudios de grabación',
  'Estudios de televisión',
  'Cabinas de radio',
  'Conciertos y eventos masivos',
]

export const facilidadesPago = ['Becas si ya trabajas en el audio profesional', 'Meses sin intereses']

export const inscripcion = {
  pago: 'Paga la inscripción y la primera mensualidad.',
  documentos: [
    'INE',
    'Comprobante de domicilio',
    'Comprobante de tu último grado de estudios (secundaria o preparatoria)',
  ],
}

// --- Ingeniería en Audio (en los flyers: "Curso de Audio Profesional") ---

export const curso = {
  nombre: 'Ingeniería en Audio',
  nombreFlyer: 'Curso de Audio Profesional',
  lema: '¡Aprende de verdad, trabaja como profesional!',
  duracion: '1 año 8 meses',
  cupoMaximo: 6,
  certificado: 'Al terminar recibes un certificado con validez oficial de CONOCER-SEP.',
}

export interface Modulo {
  numero: number
  titulo: string
  temas: string[]
  complementarias: string[]
  practicas: number
  meses: number
  horasTotales: number
}

export const modulos: Modulo[] = [
  {
    numero: 1,
    titulo: 'Tronco común',
    temas: ['Audio básico', 'Micrófonos', 'Procesadores', 'Amplificadores y bocinas'],
    complementarias: ['MIDI', 'Audio digital', 'Lenguaje', 'Electricidad'],
    practicas: 40,
    meses: 8,
    horasTotales: 192,
  },
  {
    numero: 2,
    titulo: 'Audio en vivo',
    temas: ['Mezcladoras analógicas y digitales', 'Diseño de sistemas', 'Sonorización'],
    complementarias: ['Super Rack Performer de Waves', 'Optimización 1', 'Optimización 2'],
    practicas: 30,
    meses: 6,
    horasTotales: 144,
  },
  {
    numero: 3,
    titulo: 'Grabación',
    temas: ['Grabación', 'Técnicas de mezcla', 'Mastering'],
    complementarias: ['Pro Tools 1', 'Pro Tools 2', 'DAWs for mastering'],
    practicas: 30,
    meses: 6,
    horasTotales: 144,
  },
]

/** Precios de promoción del grupo que inicia el 18 de enero de 2027. */
export const precios = {
  inscripcion: 2200,
  mensualidad: 2300,
}

export const horarios = [
  { dias: 'Lunes, martes y miércoles', hora: '10:00 – 12:00' },
  { dias: 'Lunes, martes y miércoles', hora: '16:00 – 18:00' },
  { dias: 'Sábados', hora: '9:00 – 14:00' },
]

// --- Próximo inicio de clases ---
// El texto cambia solo según la fecha de quien visita el sitio; no hace falta volver a publicar.
// Para un grupo nuevo, solo cambia INICIO_CLASES (y los precios si cambian).

const INICIO_CLASES = new Date(2027, 0, 18) // Ojo: en JavaScript los meses empiezan en 0, así que 0 = enero.
const DIAS_PARA_INCORPORARSE = 14 // Se aceptan alumnos hasta dos semanas después del inicio.

const fechaLimite = new Date(INICIO_CLASES)
fechaLimite.setDate(fechaLimite.getDate() + DIAS_PARA_INCORPORARSE)

const hoy = new Date()
const fechaInicioTexto = INICIO_CLASES.toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })

/** Fecha de inicio mientras todavía hay lugar para inscribirse; null cuando ya pasó el plazo. */
export const fechaInicio: string | null = hoy < fechaLimite ? fechaInicioTexto : null

/** Aviso del próximo inicio: antes, durante las dos semanas de gracia y después. */
export const proximoInicio =
  hoy < INICIO_CLASES
    ? `Inicio de clases: ${fechaInicioTexto}`
    : hoy < fechaLimite
      ? `Las clases empezaron el ${fechaInicioTexto}: aún puedes incorporarte`
      : 'Próximo inicio: pregúntanos por WhatsApp'

// --- Certificación ---

export const certificacion = {
  clave: 'EC1202',
  nombre: 'Operación de estudios de grabación y transmisión',
  aval: 'SEP / CONOCER',
  gancho: 'Certifícate en solo 2 días',
  abierta:
    'Cualquier persona con conocimientos de estudios de grabación y transmisión puede certificarse, aunque no haya estudiado con nosotros.',
  beneficios: [
    { titulo: 'Avala tu experiencia', texto: 'Convierte años de trabajo en un documento oficial.' },
    { titulo: 'Abre más oportunidades', texto: 'Un respaldo oficial que te distingue al buscar trabajo o clientes.' },
    { titulo: 'Dale validez a tu talento', texto: 'Demuestra tu conocimiento con el aval de SEP y CONOCER.' },
  ],
}

// --- VYA Show: renta de equipo ---
// Fuente: lo que contó Ceci (dic. 2026) y su rider 2026. Solo una selección del equipo, no la lista completa.

export const renta = {
  lema: 'Tu evento, nuestro compromiso',
  descripcion: 'Audio, video, iluminación y backline profesional para artistas y eventos.',
  incluye: 'Visitamos el lugar, trasladamos, montamos y operamos con nuestro propio personal',
  equipos: [
    { icono: 'sonido', titulo: 'Audio', texto: 'Consolas digitales, line array, monitores y microfonía inalámbrica.' },
    { icono: 'pantalla', titulo: 'Video', texto: 'Pantalla LED, cámaras profesionales, streaming y mapping.' },
    { icono: 'iluminacion', titulo: 'Iluminación', texto: 'Beams, pares y control profesional para tu show.' },
    {
      icono: 'backline',
      titulo: 'Backline',
      texto: 'Batería, amplificadores y percusiones de las marcas que piden los riders.',
    },
  ],
  eventos: ['Artistas y conciertos', 'Eventos sociales', 'Eventos corporativos', 'Conferencias', 'Graduaciones'],
} as const

export const show = {
  cobertura: 'Xalapa, Veracruz y alrededores',
  capacidad: { desde: 'Un café o un bar', hasta: 'Conciertos de hasta 10,000 personas' },
  proceso: [
    { titulo: 'Scouting', texto: 'Visitamos el lugar de tu evento para recomendarte el equipo y el sistema ideales.' },
    { titulo: 'Traslado', texto: 'Llevamos todo el equipo hasta tu evento.' },
    { titulo: 'Montaje', texto: 'Instalamos el sistema y lo dejamos listo antes de que empiece tu evento.' },
    {
      titulo: 'Operación',
      texto: 'Nuestros ingenieros de audio, iluminación y video, con amplia experiencia, operan tu show.',
    },
  ],
  equipo: [
    { categoria: 'Consolas', marcas: ['DiGiCo S21', 'Midas M32 Live', 'Waves eMotion LV1'] },
    {
      categoria: 'Sistema de sonido',
      marcas: ['Line array DAS Event: 12 cajas y 4 subwoofers dobles de 18"', 'Monitores JBL EON y dB Technologies'],
    },
    {
      categoria: 'Inalámbricos',
      marcas: ['Sennheiser EW-DX, EW G4 y EW G3', 'Shure GLXD4', 'Monitoreo personal in-ear Sennheiser'],
    },
    {
      categoria: 'Micrófonos',
      marcas: [
        'Shure SM58, SM57, Beta 52 y Beta 91',
        'Sennheiser serie e600, e835 y e609',
        'Kits de batería Shure, Sennheiser y Beyerdynamic',
      ],
    },
    {
      categoria: 'Video',
      marcas: [
        'Pantalla LED de 6 × 3 m, 2K, con procesador Novastar',
        'Cámaras profesionales y streaming',
        'Proyectores ViewSonic de tiro corto y mapping',
      ],
    },
    { categoria: 'Iluminación', marcas: ['Beams y pares', 'Control de iluminación ChamSys'] },
    {
      categoria: 'Backline',
      marcas: [
        'Batería DW Design Series',
        "Amplificadores Fender '68 Custom Twin Reverb y Hot Rod Deluxe",
        'Amplificadores de bajo Ampeg',
        'Percusiones LP: congas, timbales y bongós',
      ],
    },
    { categoria: 'Escenarios', marcas: ['Tarimas y escenarios a la medida, con escalera o rampa'] },
  ],
}

export type IconoRenta = (typeof renta.equipos)[number]['icono']

// --- VYA Shop (confirmado por Ceci, dic. 2026). Falta el catálogo de productos. ---

export const shop = {
  descripcion: 'Instrumentos musicales y audio profesional, con asesoría gratuita antes de comprar.',
  asesoria: {
    modalidades: 'En persona o por WhatsApp',
    porque:
      'Te asesoramos antes de comprar para que elijas el equipo correcto: así evitas errores de compatibilidad y problemas con la garantía.',
  },
  oferta: [
    {
      titulo: 'Instrumentos musicales',
      texto: 'Para músicos que empiezan y para los que ya tocan en vivo o graban.',
    },
    {
      titulo: 'Audio profesional',
      texto: 'Equipo para sonorizar, grabar y producir, elegido según tu proyecto.',
    },
    {
      titulo: 'Proyectos e instalación',
      texto: 'Recomendaciones e instalación para estudios de grabación, de televisión y cabinas de radio.',
    },
  ],
  proceso: [
    {
      titulo: 'Pide asesoría',
      texto: 'Gratis, en persona o por WhatsApp. Cuéntanos qué necesitas, cómo es tu espacio o tu proyecto.',
    },
    {
      titulo: 'Recibe recomendaciones',
      texto: 'Te sugerimos instrumentos, equipo de audio o la configuración ideal para tu estudio, televisora o radio.',
    },
    {
      titulo: 'Compra con seguridad',
      texto:
        'Te llevas el equipo adecuado para tu proyecto, sin errores de compatibilidad ni sorpresas con la garantía.',
    },
    {
      titulo: 'Instalación y soporte',
      texto: 'Lo instalamos todo nosotros o te entregamos el proyecto para que lo instales con tu equipo de trabajo.',
    },
  ],
  instalacion: {
    cobertura: 'Atendemos principalmente el sureste del país.',
    opciones: [
      {
        titulo: 'Lo instalamos nosotros',
        texto: 'Nos encargamos de todo y te dejamos el espacio funcionando.',
        incluye: ['Proyecto y plano', 'Equipo', 'Cableado y canaletas', 'Instalación completa'],
      },
      {
        titulo: 'Proyecto y equipo',
        texto: 'Diseñamos el proyecto y te vendemos el equipo. La instalación corre por tu cuenta.',
        incluye: ['Proyecto y plano', 'Equipo'],
      },
    ],
  },
  garantia: {
    plazos: [
      { tiempo: '3 meses', texto: 'Garantía general, directo con la tienda.' },
      { tiempo: 'Hasta 1 año', texto: 'En algunas marcas, con el fabricante y a través de nosotros.' },
    ],
    nota: 'La garantía depende de la marca. Antes de comprar te decimos cuál aplica a tu equipo.',
  },
}

// --- Otros servicios ---

export interface Servicio {
  titulo: string
  texto: string
  mensaje: string
}

export const salaEnsayos: Servicio = {
  titulo: 'Sala de ensayos',
  texto: 'Espacio equipado para que tu banda ensaye con buen sonido. Pregunta por disponibilidad y tarifas.',
  mensaje: mensajes.sala,
}

export const ventaEquipo: Servicio = {
  titulo: 'Venta de equipo',
  texto:
    'Instrumentos musicales y audio profesional para tu proyecto o estudio, con asesoría gratuita antes de comprar.',
  mensaje: mensajes.shop,
}

// --- Reseñas reales de Google ---

export const resenas = [
  {
    autor: 'Carlos Pérez',
    texto:
      'El único lugar que hay para aprender audio profesional con gente que realmente sabe, también tienen equipo en renta.',
  },
  {
    autor: 'Atzin Bravo',
    texto:
      'Escuela de audio de buen nivel, tienen buenos profesores y equipo bueno para hacer prácticas... Tienen grabaciones de buen nivel.',
  },
]

/** Formatea un número como precio en pesos: 2000 → "$2,000". */
export function pesos(cantidad: number): string {
  return `$${cantidad.toLocaleString('es-MX')}`
}
