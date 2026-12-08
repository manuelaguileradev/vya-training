import { extras, mensajes, negocio, whatsappLink } from '../data/vya'

export default function Extras() {
  return (
    <section aria-labelledby="extras-titulo" className="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
      <h2 id="extras-titulo" className="sr-only">
        Otros servicios
      </h2>
      <div className="grid gap-6 md:grid-cols-2">
        {extras.map((extra) => (
          <article key={extra.titulo} className="card flex flex-col">
            <h3 className="font-display text-4xl tracking-wide text-white">{extra.titulo}</h3>
            <p className="mt-2 text-neutral-400">{extra.texto}</p>
            <a
              href={whatsappLink(negocio.whatsapp.cursos, mensajes.extras)}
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
