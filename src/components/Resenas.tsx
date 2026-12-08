import { negocio, resenas } from '../data/vya'
import { StarIcon } from './Icons'

/** Dibuja 5 estrellas, rellenando según la calificación (acepta medias). */
function Estrellas({ valor }: { valor: number }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`${valor} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((n) => {
        const relleno = Math.max(0, Math.min(1, valor - (n - 1))) * 100
        return (
          <span key={n} className="relative h-6 w-6">
            <StarIcon className="absolute inset-0 h-6 w-6 text-neutral-700" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${relleno}%` }}>
              <StarIcon className="h-6 w-6 text-neon" />
            </span>
          </span>
        )
      })}
    </div>
  )
}

export default function Resenas() {
  const { calificacion, resenas: total } = negocio.google

  return (
    <section id="resenas" className="border-y border-line bg-ink-soft">
      <div className="section grid gap-12 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="eyebrow">Reseñas en Google</p>
          <p className="mt-3 font-display text-8xl leading-none text-white">{calificacion}</p>
          <div className="mt-3">
            <Estrellas valor={calificacion} />
          </div>
          <p className="mt-2 text-sm text-neutral-400">Basado en {total} reseñas de Google</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {negocio.distintivos.map((d) => (
              <li key={d} className="rounded-full border border-line px-3 py-1 text-xs text-neutral-300">
                {d}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {resenas.map((r) => (
            <figure key={r.autor} className="card flex flex-col bg-ink">
              <span aria-hidden="true" className="font-display text-6xl leading-none text-neon">
                “
              </span>
              <blockquote className="mt-2 flex-1 text-neutral-200">{r.texto}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-neon/20 font-semibold text-neon">
                  {r.autor.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold text-white">{r.autor}</span>
                  <span className="text-xs text-neutral-400">Reseña en Google</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
