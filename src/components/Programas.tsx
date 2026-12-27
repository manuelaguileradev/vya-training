import { negocio, programas, whatsappLink } from '../data/vya'

/**
 * Oferta educativa de VYA Training. Ingeniería en Audio (el programa con plan de estudios) va destacado;
 * los demás, en una lista que abre WhatsApp preguntando por cada uno.
 */
export default function Programas() {
  // Separamos el programa principal (el que tiene "ancla" a su plan de estudios) del resto.
  const principal = programas.find((p) => p.ancla)
  const otros = programas.filter((p) => !p.ancla)

  return (
    <section id="oferta" className="border-y border-line bg-ink-soft">
      <div className="section grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <div>
          <p className="eyebrow">Oferta educativa</p>
          <h2 className="heading mt-3">¿Qué quieres aprender?</h2>

          {principal && (
            <a
              href={principal.ancla}
              className="group mt-10 block rounded-2xl border border-neon/50 bg-ink p-6 shadow-glow-sm transition-colors hover:border-neon md:p-8"
            >
              <h3 className="font-display text-5xl leading-none tracking-wide text-white">{principal.titulo}</h3>
              <p className="mt-3 text-neutral-300">{principal.texto}</p>
              <span className="mt-6 inline-block font-semibold text-neon underline-offset-4 group-hover:underline">
                Ver plan de estudios ↓
              </span>
            </a>
          )}
        </div>

        <ul className="divide-y divide-line border-y border-line lg:self-end">
          {otros.map((programa) => (
            <li
              key={programa.titulo}
              className="flex flex-col gap-3 py-6 sm:flex-row sm:items-start sm:justify-between sm:gap-8"
            >
              <div>
                <h3 className="font-display text-3xl leading-none tracking-wide text-white">{programa.titulo}</h3>
                <p className="mt-2 text-neutral-400">{programa.texto}</p>
              </div>
              <a
                href={whatsappLink(
                  negocio.whatsapp.cursos,
                  `Hola VYA Training, quiero información sobre ${programa.titulo}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 self-start rounded-full border border-line px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-neon hover:text-neon"
              >
                Pide informes
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
