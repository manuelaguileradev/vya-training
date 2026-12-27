import { shop } from '../data/vya'

/** Garantías del equipo que vende VYA Shop: con la tienda y con el fabricante. */
export default function GarantiaShop() {
  return (
    <section className="border-t border-line bg-ink-soft">
      <div className="section grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="heading">Tu compra tiene garantía</h2>
          <p className="mt-4 text-neutral-300">{shop.garantia.nota}</p>
        </div>

        <dl className="divide-y divide-line border-y border-line">
          {shop.garantia.plazos.map((plazo) => (
            <div key={plazo.tiempo} className="grid gap-2 py-6 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-6">
              <dt className="font-display text-4xl leading-none tracking-wide text-white">{plazo.tiempo}</dt>
              <dd className="text-neutral-300">{plazo.texto}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
