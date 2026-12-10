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
  cursos: 'Hola VYA Training, me interesa el Curso Profesional de Audio. ¿Cuándo es el próximo inicio?',
  certificacion: 'Hola VYA Training, quiero información sobre la certificación EC1202.',
  renta: 'Hola VYA Show, quiero cotizar renta de equipo para mi evento.',
  sala: 'Hola VYA Show, quiero información sobre la sala de ensayos.',
  shop: 'Hola VYA Shop, me gustaría recibir asesoría gratuita para elegir equipo.',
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
  { siglas: 'STPS', nombre: 'Registro STPS', detalle: 'VTR 120321EQ0-0013' },
]

/** Enlaces a las páginas del sitio (menú y pie de página). */
export const navegacion = [
  { label: 'Inicio', ruta: '/' },
  ...divisiones.map(({ nombre, ruta }) => ({ label: nombre, ruta })),
]

// --- Curso Profesional de Audio ---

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

export const precios = {
  inscripcion: { promo: 2000, antes: 3000 },
  mensualidad: { promo: 2300, antes: 2800 },
}

export const horarios = [
  { dias: 'Lunes, miércoles y viernes', hora: '12:00 – 14:00' },
  { dias: 'Martes, miércoles y jueves', hora: '16:00 – 18:00' },
  { dias: 'Sábados', hora: '9:00 – 14:00' },
]

export const proximoInicio = 'Próximo inicio: pregúntanos por WhatsApp'

// --- Certificación ---

export const certificacion = {
  clave: 'EC1202',
  nombre: 'Operación de estudio de grabación y transmisión',
  aval: 'SEP / CONOCER',
  gancho: 'Certifícate en solo 2 días',
  beneficios: [
    { titulo: 'Avala tu experiencia', texto: 'Convierte años de trabajo en un documento oficial.' },
    { titulo: 'Abre más oportunidades', texto: 'Un respaldo oficial que te distingue al buscar trabajo o clientes.' },
    { titulo: 'Dale validez a tu talento', texto: 'Demuestra tu conocimiento con el aval de SEP y CONOCER.' },
  ],
}

// --- Renta de equipo ---

export const renta = {
  lema: 'Tu evento, nuestro compromiso',
  incluye: 'Entrega, instalación y soporte técnico incluidos',
  equipos: [
    { icono: 'sonido', titulo: 'Sonido', texto: 'Potencia y claridad para cualquier espacio.' },
    { icono: 'iluminacion', titulo: 'Iluminación', texto: 'Ambientes impactantes que transforman tu evento.' },
    { icono: 'pantalla', titulo: 'Pantallas LED', texto: 'Imágenes nítidas para mayor impacto visual.' },
    { icono: 'equipo', titulo: 'Equipo profesional', texto: 'Tecnología de calidad y personal capacitado.' },
  ],
  eventos: ['Conciertos', 'Eventos corporativos', 'Fiestas', 'Graduaciones', 'Conferencias'],
} as const

export type IconoRenta = (typeof renta.equipos)[number]['icono']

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
  texto: 'Equipo de audio para tu proyecto o estudio. Pregunta por el catálogo disponible.',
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
