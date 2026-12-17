import { negocio, programas, whatsappLink } from '../data/vya'

const claseEnlace = 'mt-auto self-start pt-5 font-semibold text-neon underline-offset-4 hover:underline'

/** Oferta educativa de VYA Training. Cada tarjeta lleva a su plan de estudios o abre WhatsApp preguntando por él. */
export default function Programas() {
  return (
    <section id="oferta" className="border-y border-line bg-ink-soft">
      <div className="section">
        <div className="max-w-2xl">
          <p className="eyebrow">Oferta educativa</p>
          <h2 className="heading mt-3">¿Qué quieres aprender?</h2>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programas.map((programa) => (
            <li key={programa.titulo} className="card flex flex-col bg-ink transition-shadow hover:shadow-glow-sm">
              <h3 className="font-display text-3xl leading-none tracking-wide text-white">{programa.titulo}</h3>
              <p className="mt-3 text-neutral-400">{programa.texto}</p>
              {programa.ancla ? (
                <a href={programa.ancla} className={claseEnlace}>
                  Ver plan de estudios ↓
                </a>
              ) : (
                <a
                  href={whatsappLink(
                    negocio.whatsapp.cursos,
                    `Hola VYA Training, quiero información sobre ${programa.titulo}.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={claseEnlace}
                >
                  Pide informes →
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
