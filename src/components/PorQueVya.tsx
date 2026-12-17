import { diferenciadores, escuela } from '../data/vya'

/** Historia de la escuela y lo que la hace diferente. */
export default function PorQueVya() {
  return (
    <section className="section">
      <div className="max-w-2xl">
        <p className="eyebrow">Desde {escuela.desde}</p>
        <h2 className="heading mt-3">
          Aprende audio donde <span className="text-neon text-glow">pasa de verdad</span>
        </h2>
        <p className="mt-4 text-neutral-300">{escuela.historia}</p>
      </div>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {diferenciadores.map((d) => (
          <li key={d.titulo} className="card border-t-2 border-t-neon">
            <h3 className="font-display text-3xl leading-none tracking-wide text-white">{d.titulo}</h3>
            <p className="mt-3 text-neutral-400">{d.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
