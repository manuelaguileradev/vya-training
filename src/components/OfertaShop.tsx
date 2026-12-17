import { shop } from '../data/vya'

/** Qué vende VYA Shop: instrumentos, audio profesional y proyectos con instalación. */
export default function OfertaShop() {
  return (
    <section className="section">
      <p className="eyebrow">Qué encuentras</p>
      <h2 className="heading mt-3">
        Equipo para tocar, grabar <span className="text-neon text-glow">y transmitir</span>
      </h2>

      <ul className="mt-12 grid gap-6 md:grid-cols-3">
        {shop.oferta.map((item) => (
          <li key={item.titulo} className="card">
            <h3 className="font-display text-3xl leading-none tracking-wide text-white">{item.titulo}</h3>
            <p className="mt-3 text-neutral-400">{item.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
