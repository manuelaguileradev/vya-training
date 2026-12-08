import { horarios, mensajes, modulos, negocio, pesos, precios, proximoInicio } from '../data/vya'
import type { Modulo } from '../data/vya'
import { CheckIcon, ClockIcon } from './Icons'
import WhatsAppButton from './WhatsAppButton'

// Componente pequeño solo para esta sección: recibe un módulo por "props" y lo dibuja.
function ModuloCard({ modulo }: { modulo: Modulo }) {
  return (
    <article className="card flex flex-col transition-shadow hover:shadow-glow-sm">
      <p className="eyebrow">Módulo {modulo.numero}</p>
      <h3 className="mt-2 font-display text-4xl tracking-wide text-white">{modulo.titulo}</h3>

      <ul className="mt-5 space-y-2">
        {modulo.temas.map((tema) => (
          <li key={tema} className="flex items-start gap-2">
            <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-neon" />
            <span>{tema}</span>
          </li>
        ))}
      </ul>

      <p className="mt-5 text-xs font-semibold tracking-widest text-neutral-400 uppercase">Complementarias</p>
      <p className="mt-1 text-sm text-neutral-300">{modulo.complementarias.join(' · ')}</p>

      <dl className="mt-auto grid grid-cols-3 gap-2 border-t border-line pt-5 text-center">
        <div>
          <dt className="text-xs text-neutral-400">Prácticas</dt>
          <dd className="font-display text-2xl text-white">{modulo.practicas} h</dd>
        </div>
        <div>
          <dt className="text-xs text-neutral-400">Duración</dt>
          <dd className="font-display text-2xl text-white">{modulo.meses} meses</dd>
        </div>
        <div>
          <dt className="text-xs text-neutral-400">Total</dt>
          <dd className="font-display text-2xl text-neon">{modulo.horasTotales} h</dd>
        </div>
      </dl>
    </article>
  )
}

function Precio({ etiqueta, promo, antes }: { etiqueta: string; promo: number; antes: number }) {
  return (
    <div>
      <p className="text-sm text-neutral-400">{etiqueta}</p>
      <p className="flex items-baseline gap-3">
        <span className="font-display text-5xl text-white">{pesos(promo)}</span>
        <s className="text-neutral-500">
          <span className="sr-only">Antes </span>
          {pesos(antes)}
        </s>
      </p>
    </div>
  )
}

export default function Curso() {
  return (
    <section id="cursos" className="section">
      <div className="max-w-2xl">
        <p className="eyebrow">Curso Profesional de Audio</p>
        <h2 className="heading mt-3">3 módulos, de lo básico al estudio de grabación</h2>
        <p className="mt-4 text-neutral-300">
          Avanza a tu ritmo: empieza con el tronco común y especialízate en audio en vivo y grabación. Cada módulo
          incluye horas de prácticas profesionales.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {modulos.map((modulo) => (
          <ModuloCard key={modulo.numero} modulo={modulo} />
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h3 className="flex items-center gap-2 font-display text-3xl tracking-wide text-white">
            <ClockIcon className="h-6 w-6 text-neon" /> Horarios disponibles
          </h3>
          <ul className="mt-5 divide-y divide-line">
            {horarios.map((h) => (
              <li key={h.dias} className="flex flex-wrap justify-between gap-x-4 py-3">
                <span>{h.dias}</span>
                <span className="font-semibold text-white">{h.hora}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-neon">{proximoInicio}</p>
        </div>

        <div className="card relative overflow-hidden border-neon/50 shadow-glow-sm">
          <div aria-hidden="true" className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-neon/20 blur-3xl" />
          <span className="relative inline-block rounded-full bg-neon px-3 py-1 text-xs font-bold tracking-widest text-white uppercase">
            Promoción
          </span>
          <div className="relative mt-5 grid gap-6 sm:grid-cols-2">
            <Precio etiqueta="Inscripción por módulo" {...precios.inscripcion} />
            <Precio etiqueta="Mensualidad" {...precios.mensualidad} />
          </div>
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
