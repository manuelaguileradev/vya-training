import { certificacion, mensajes, negocio } from '../data/vya'
import { ShieldIcon } from './Icons'
import WhatsAppButton from './WhatsAppButton'

export default function Certificacion() {
  return (
    <section id="certificacion" className="relative overflow-hidden border-y border-line bg-ink-soft">
      <div aria-hidden="true" className="absolute top-1/2 -left-32 h-96 w-96 -translate-y-1/2 rounded-full bg-neon/15 blur-3xl" />

      <div className="section relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Certificación oficial · {certificacion.aval}</p>
          <h2 className="heading mt-3">
            ¿Te dedicas al audio? <span className="text-neon text-glow">{certificacion.gancho}</span>
          </h2>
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

        <div>
          <div className="mb-6 flex items-center gap-4 rounded-2xl border border-neon/50 bg-ink p-5 shadow-glow-sm">
            <ShieldIcon className="h-12 w-12 shrink-0 text-neon" />
            <div>
              <p className="font-display text-4xl leading-none tracking-wide text-white">{certificacion.clave}</p>
              <p className="text-sm text-neutral-400">{certificacion.nombre}</p>
            </div>
          </div>
          <ul className="grid gap-4">
            {certificacion.beneficios.map((b, i) => (
              <li key={b.titulo} className="card flex gap-4 bg-ink">
                <span className="font-display text-4xl leading-none text-neon">0{i + 1}</span>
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
