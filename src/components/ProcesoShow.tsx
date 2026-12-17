import { show } from '../data/vya'

/** Hasta dónde llega VYA Show y cómo trabaja, del scouting a la operación. */
export default function ProcesoShow() {
  return (
    <section className="border-y border-line bg-ink-soft">
      <div className="section">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow">Te acompañamos de principio a fin</p>
            <h2 className="heading mt-3">
              Del lugar vacío <span className="text-neon text-glow">al show en marcha</span>
            </h2>
          </div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            <div className="bg-ink p-5">
              <dt className="text-xs font-semibold tracking-widest text-neutral-400 uppercase">Desde</dt>
              <dd className="mt-1 font-display text-2xl tracking-wide text-white md:text-3xl">
                {show.capacidad.desde}
              </dd>
            </div>
            <div className="bg-ink p-5">
              <dt className="text-xs font-semibold tracking-widest text-neutral-400 uppercase">Hasta</dt>
              <dd className="mt-1 font-display text-2xl tracking-wide text-neon md:text-3xl">{show.capacidad.hasta}</dd>
            </div>
          </dl>
        </div>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {show.proceso.map((paso, i) => (
            <li key={paso.titulo} className="card bg-ink">
              <span className="font-display text-4xl leading-none text-neon">0{i + 1}</span>
              <h3 className="mt-3 font-display text-3xl leading-none tracking-wide text-white">{paso.titulo}</h3>
              <p className="mt-3 text-neutral-400">{paso.texto}</p>
            </li>
          ))}
        </ol>

        <p className="mt-8 text-neutral-300">
          <strong className="text-white">Cotización a la medida:</strong> armamos la solución según tu evento, tu
          público y lo que pide tu rider.
        </p>
      </div>
    </section>
  )
}
