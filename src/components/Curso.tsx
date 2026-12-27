import {
  curso,
  facilidadesPago,
  horarios,
  mensajes,
  modulos,
  negocio,
  pesos,
  precios,
  fechaInicio,
  proximoInicio,
} from '../data/vya'
import type { Modulo } from '../data/vya'
import { CheckIcon, ClockIcon } from './Icons'
import WhatsAppButton from './WhatsAppButton'

// Componente pequeño solo para esta sección: recibe un módulo por "props" y lo dibuja
// como una parada en la línea de tiempo del curso (los módulos van uno tras otro).
function ModuloEtapa({ modulo, desde, hasta }: { modulo: Modulo; desde: number; hasta: number }) {
  return (
    <li className="relative border-l-2 border-neon/60 pb-2 pl-6 md:border-t-2 md:border-l-0 md:pt-8 md:pb-0 md:pl-0">
      {/* Punto de la línea de tiempo */}
      <span
        aria-hidden="true"
        className="absolute top-0 -left-[7px] h-3 w-3 rounded-full bg-neon shadow-glow md:-top-[7px] md:left-0"
      />
      <p className="rotulo">
        Meses {desde} a {hasta}
      </p>
      <h3 className="mt-1 font-display text-4xl leading-none tracking-wide text-white">
        <span className="text-neon">Módulo {modulo.numero}.</span> {modulo.titulo}
      </h3>

      <ul className="mt-5 space-y-2">
        {modulo.temas.map((tema) => (
          <li key={tema} className="flex items-start gap-2">
            <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-neon" />
            <span>{tema}</span>
          </li>
        ))}
      </ul>

      <p className="rotulo mt-5">Complementarias</p>
      <p className="mt-1 text-sm text-neutral-300">{modulo.complementarias.join(', ')}</p>

      <dl className="mt-5 flex gap-8">
        <div>
          <dt className="rotulo">Prácticas</dt>
          <dd className="font-display text-3xl text-white">{modulo.practicas} h</dd>
        </div>
        <div>
          <dt className="rotulo">En total</dt>
          <dd className="font-display text-3xl text-white">{modulo.horasTotales} h</dd>
        </div>
      </dl>
    </li>
  )
}

// Calcula en qué meses cae cada módulo: el 1 va del mes 1 al 8, el 2 del 9 al 14, etc.
let mesesAcumulados = 0
const etapas = modulos.map((modulo) => {
  const desde = mesesAcumulados + 1
  mesesAcumulados += modulo.meses
  return { modulo, desde, hasta: mesesAcumulados }
})

function Precio({ etiqueta, monto }: { etiqueta: string; monto: number }) {
  return (
    <div>
      <p className="text-sm text-neutral-400">{etiqueta}</p>
      <p className="font-display text-5xl text-white">{pesos(monto)}</p>
    </div>
  )
}

/** Datos clave del curso, en una franja de cuatro. */
const datosClave = [
  { etiqueta: 'Duración', valor: curso.duracion },
  { etiqueta: 'Grupos', valor: `Máximo ${curso.cupoMaximo} personas` },
  { etiqueta: 'Certificado', valor: 'CONOCER-SEP' },
  { etiqueta: 'Inicio de clases', valor: fechaInicio ?? 'Pregúntanos' },
]

export default function Curso() {
  return (
    <section id="cursos" className="section">
      <div className="max-w-2xl">
        <p className="eyebrow">{curso.nombre}</p>
        <h2 className="heading mt-3">{curso.nombreFlyer}</h2>
        <p className="eyebrow">{curso.lema}</p>
        <p className="mt-4 text-neutral-300">
          3 módulos, de lo básico al estudio de grabación: empiezas con el tronco común y te especializas en audio en
          vivo y grabación. Cada módulo incluye horas de prácticas profesionales. {curso.certificado}
        </p>
      </div>

      <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
        {datosClave.map((dato) => (
          <div key={dato.etiqueta} className="bg-ink-soft p-5">
            <dt className="rotulo">{dato.etiqueta}</dt>
            <dd className="mt-1 font-display text-2xl tracking-wide text-white md:text-3xl">{dato.valor}</dd>
          </div>
        ))}
      </dl>

      <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
        {etapas.map(({ modulo, desde, hasta }) => (
          <ModuloEtapa key={modulo.numero} modulo={modulo} desde={desde} hasta={hasta} />
        ))}
      </ol>

      <div className="mt-16 grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h3 className="flex items-center gap-2 font-display text-3xl tracking-wide text-white">
            <ClockIcon className="h-6 w-6 text-neon" /> Horarios disponibles
          </h3>
          <ul className="mt-5 divide-y divide-line">
            {horarios.map((h) => (
              <li key={`${h.dias} ${h.hora}`} className="flex flex-wrap justify-between gap-x-4 py-3">
                <span>{h.dias}</span>
                <span className="font-semibold text-white">{h.hora}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-neon">{proximoInicio}</p>
        </div>

        <div className="card relative overflow-hidden border-neon/50 shadow-glow-sm">
          <div aria-hidden="true" className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-neon/20 blur-3xl" />
          <span className="relative inline-block rounded-full bg-neon px-3 py-1 text-sm font-bold text-white">
            Promoción
          </span>
          <div className="relative mt-5 grid gap-6 sm:grid-cols-2">
            <Precio etiqueta="Inscripción" monto={precios.inscripcion} />
            <Precio etiqueta="Mensualidad" monto={precios.mensualidad} />
          </div>
          <ul className="relative mt-6 space-y-2 text-sm">
            {facilidadesPago.map((facilidad) => (
              <li key={facilidad} className="flex items-start gap-2">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-neon" />
                <span>{facilidad}</span>
              </li>
            ))}
          </ul>
          <WhatsAppButton
            numero={negocio.whatsapp.cursos}
            mensaje={mensajes.cursos}
            className="relative mt-8 w-full sm:w-auto"
          >
            Aparta tu lugar
          </WhatsAppButton>
        </div>
      </div>
    </section>
  )
}
