import { certificacion, mensajes, negocio } from '../data/vya'
import { CheckIcon, ShieldIcon } from './Icons'
import WhatsAppButton from './WhatsAppButton'

export default function Certificacion() {
  return (
    <section id="certificacion" className="relative overflow-hidden border-y border-line bg-ink-soft">
      <div
        aria-hidden="true"
        className="absolute top-1/2 -left-32 h-96 w-96 -translate-y-1/2 rounded-full bg-neon/15 blur-3xl"
      />

      <div className="section relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Certificación oficial {certificacion.aval}</p>
          <h2 className="heading mt-3">¿Te dedicas al audio? {certificacion.gancho}</h2>
          <p className="mt-5 text-neutral-300">
            Obtén el estándar de competencia <strong className="text-white">{certificacion.clave}</strong>,{' '}
            {certificacion.nombre.toLowerCase()}, con el aval de {certificacion.aval}. Un papel que respalda lo que ya
            sabes hacer.
          </p>
          <p className="mt-3 text-neutral-300">{certificacion.abierta}</p>
          <WhatsAppButton numero={negocio.whatsapp.cursos} mensaje={mensajes.certificacion} className="mt-8">
            Quiero certificarme
          </WhatsAppButton>
        </div>

        {/* Una sola placa: la clave del estándar arriba y sus beneficios abajo (no son pasos, por eso no van numerados) */}
        <div className="rounded-2xl border border-neon/50 bg-ink shadow-glow-sm">
          <div className="flex items-center gap-4 border-b border-line p-6">
            <ShieldIcon className="h-12 w-12 shrink-0 text-neon" />
            <div>
              <p className="font-display text-5xl leading-none tracking-wide text-white">{certificacion.clave}</p>
              <p className="text-sm text-neutral-400">{certificacion.nombre}</p>
            </div>
          </div>
          <ul className="divide-y divide-line px-6">
            {certificacion.beneficios.map((b) => (
              <li key={b.titulo} className="flex gap-3 py-5">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-neon" />
                <div>
                  <h3 className="font-semibold text-white">{b.titulo}</h3>
                  <p className="text-sm text-neutral-400">{b.texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
