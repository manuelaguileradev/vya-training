import { avales } from '../data/vya'

/**
 * Avales oficiales: el mayor argumento de venta, así que es el elemento más llamativo del sitio.
 * Las siglas van en grande y el número de registro abajo, como en una placa.
 */
export default function Avales() {
  return (
    <section aria-labelledby="avales-titulo" className="border-y border-line bg-ink-soft">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:py-16 lg:grid-cols-[15rem_1fr] lg:items-center lg:gap-16">
        <div>
          <h2 id="avales-titulo" className="font-display text-4xl leading-none tracking-wide text-white">
            Validez oficial
          </h2>
          <p className="mt-3 text-neutral-400">Centro Evaluador y Agente Capacitador con registros vigentes.</p>
        </div>

        <ul className="grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {avales.map((aval) => (
            <li key={aval.siglas} className="py-6 first:pt-0 last:pb-0 sm:px-6 sm:py-0 sm:first:pl-0 sm:last:pr-0">
              <p className="font-display text-7xl leading-[0.85] tracking-wide text-neon text-glow">{aval.siglas}</p>
              <p className="mt-4 font-semibold text-white">{aval.nombre}</p>
              <p className="mt-1 text-sm text-neutral-400 tabular-nums">{aval.detalle}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
