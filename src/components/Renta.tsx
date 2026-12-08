import type { ComponentType, SVGProps } from 'react'
import { mensajes, negocio, renta } from '../data/vya'
import type { IconoRenta } from '../data/vya'
import { GearIcon, LightIcon, ScreenIcon, SpeakerIcon } from './Icons'
import WhatsAppButton from './WhatsAppButton'

// "Record" de TypeScript: relaciona cada nombre de ícono del archivo de datos con su componente.
const iconos: Record<IconoRenta, ComponentType<SVGProps<SVGSVGElement>>> = {
  sonido: SpeakerIcon,
  iluminacion: LightIcon,
  pantalla: ScreenIcon,
  equipo: GearIcon,
}

export default function Renta() {
  return (
    <section id="renta" className="section">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-end">
        <div>
          <p className="eyebrow">Renta de equipo audiovisual</p>
          <h2 className="heading mt-3">
            Eventos que se ven <span className="text-neon text-glow">y se escuchan increíbles</span>
          </h2>
        </div>
        <p className="text-neutral-300">
          Sonido, iluminación, pantallas LED y equipo profesional para tu evento.{' '}
          <strong className="text-white">{renta.incluye}.</strong>
        </p>
      </div>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {renta.equipos.map((equipo) => {
          const Icono = iconos[equipo.icono]
          return (
            <li key={equipo.titulo} className="card group transition-colors hover:border-neon/60">
              <span className="inline-flex rounded-xl border border-neon/40 p-3 text-neon transition-shadow group-hover:shadow-glow-sm">
                <Icono className="h-7 w-7" />
              </span>
              <h3 className="mt-4 font-display text-3xl tracking-wide text-white">{equipo.titulo}</h3>
              <p className="mt-1 text-sm text-neutral-400">{equipo.texto}</p>
            </li>
          )
        })}
      </ul>

      <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-neon/50 bg-gradient-to-r from-neon/20 via-ink-soft to-ink-soft p-6 md:flex-row md:items-center md:p-8">
        <div>
          <p className="font-display text-4xl tracking-wide text-white">{renta.lema}</p>
          <p className="mt-2 text-sm text-neutral-300">Ideal para: {renta.eventos.join(' · ')}</p>
        </div>
        <WhatsAppButton numero={negocio.whatsapp.renta} mensaje={mensajes.renta} className="shrink-0">
          Cotiza ahora
        </WhatsAppButton>
      </div>
    </section>
  )
}
