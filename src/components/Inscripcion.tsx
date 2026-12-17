import { campoLaboral, inscripcion, mensajes, negocio, proximoInicio } from '../data/vya'
import { CheckIcon } from './Icons'
import WhatsAppButton from './WhatsAppButton'

/** Dónde puedes trabajar al egresar y qué necesitas para inscribirte. */
export default function Inscripcion() {
  return (
    <section id="inscripcion" className="section grid gap-6 lg:grid-cols-2">
      <div className="card">
        <p className="eyebrow">Al egresar</p>
        <h2 className="mt-3 font-display text-4xl tracking-wide text-white md:text-5xl">¿Dónde puedes trabajar?</h2>
        <p className="mt-3 text-neutral-400">En cualquier empresa profesional de la industria de la música, como:</p>
        <ul className="mt-5 space-y-3">
          {campoLaboral.map((lugar) => (
            <li key={lugar} className="flex items-start gap-2">
              <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-neon" />
              <span>{lugar}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="card border-neon/50 shadow-glow-sm">
        <p className="eyebrow">Inscripciones</p>
        <h2 className="mt-3 font-display text-4xl tracking-wide text-white md:text-5xl">¿Cómo me inscribo?</h2>
        <ol className="mt-5 space-y-4">
          <li className="flex gap-4">
            <span className="font-display text-3xl leading-none text-neon">01</span>
            <p>{inscripcion.pago}</p>
          </li>
          <li className="flex gap-4">
            <span className="font-display text-3xl leading-none text-neon">02</span>
            <div>
              <p>Envíanos en formato digital:</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-neutral-400 marker:text-neon">
                {inscripcion.documentos.map((doc) => (
                  <li key={doc}>{doc}</li>
                ))}
              </ul>
            </div>
          </li>
        </ol>
        <WhatsAppButton numero={negocio.whatsapp.cursos} mensaje={mensajes.cursos} className="mt-8 w-full sm:w-auto">
          Quiero inscribirme
        </WhatsAppButton>
        <p className="mt-4 text-sm text-neutral-400">{proximoInicio}</p>
      </div>
    </section>
  )
}
