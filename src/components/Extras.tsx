import { negocio, whatsappLink } from '../data/vya'
import type { Servicio } from '../data/vya'

/** Tarjetas cortas de servicios. Cada página decide cuáles mostrar. */
export default function Extras({ servicios }: { servicios: Servicio[] }) {
  return (
    <section aria-labelledby="extras-titulo" className="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
      <h2 id="extras-titulo" className="sr-only">
        Otros servicios
      </h2>
      <div className={`grid gap-6 ${servicios.length > 1 ? 'md:grid-cols-2' : ''}`}>
        {servicios.map((servicio) => (
          <article key={servicio.titulo} className="card flex flex-col">
            <h3 className="font-display text-4xl tracking-wide text-white">{servicio.titulo}</h3>
            <p className="mt-2 text-neutral-400">{servicio.texto}</p>
            <a
              href={whatsappLink(negocio.whatsapp.cursos, servicio.mensaje)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 self-start font-semibold text-neon underline-offset-4 hover:underline"
            >
              Pregunta por WhatsApp →
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
