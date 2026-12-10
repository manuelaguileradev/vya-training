import { avales } from '../data/vya'
import { ShieldIcon } from './Icons'

/** Franja con los avales oficiales: el mayor argumento de venta. */
export default function Avales() {
  return (
    <section aria-label="Avales oficiales" className="border-y border-line bg-ink-soft">
      <ul className="mx-auto grid max-w-6xl sm:grid-cols-3">
        {avales.map((aval) => (
          <li key={aval.siglas} className="flex items-center gap-4 px-5 py-5">
            <ShieldIcon className="h-9 w-9 shrink-0 text-neon" />
            <div>
              <p className="font-display text-2xl leading-none tracking-wide text-white">{aval.siglas}</p>
              <p className="text-sm text-neutral-400">
                {aval.nombre} · <span className="text-neutral-300">{aval.detalle}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
