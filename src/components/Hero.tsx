import { Link } from 'react-router'
import { divisiones, negocio } from '../data/vya'
import type { Division } from '../data/vya'
import ArteDivision from './ArteDivision'
import Logo from './Logo'
import SelloAvales from './SelloAvales'

/** Panel clicable de una división. El de Training es más grande y llamativo. */
function Panel({ division }: { division: Division }) {
  const principal = division.id === 'training'

  return (
    <Link
      to={division.ruta}
      className={`group relative isolate flex flex-col justify-end overflow-hidden p-5 outline-offset-[-4px] md:p-8 ${
        principal
          ? // En celular ocupa todo el ancho y va primero; en escritorio regresa al centro.
            'order-first col-span-2 items-center border-b border-neon/60 bg-neon/10 text-center shadow-glow md:order-none md:col-span-1 md:border-x md:border-b-0'
          : // El espacio extra abajo evita que el botón flotante de WhatsApp tape el enlace en celular.
            'bg-ink-soft pb-22'
      }`}
    >
      <ArteDivision id={division.id} />
      {/* Degradado para que el texto siempre se lea sobre el fondo */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-t to-transparent ${principal ? 'from-ink/90 via-ink/50' : 'from-ink via-ink/70'}`}
      />

      <div className={`relative flex flex-col ${principal ? 'items-center' : 'items-start'}`}>
        <Logo
          division={division.id}
          className={
            principal
              ? 'mb-4 h-22 w-22 rounded-full shadow-glow md:mb-8 md:h-44 md:w-44 lg:h-56 lg:w-56'
              : 'mb-3 h-20 w-20 md:mb-6 md:h-36 md:w-36 lg:h-48 lg:w-48'
          }
        />
        {principal && <SelloAvales />}
        <p className={`text-xs font-semibold text-neon uppercase md:text-sm md:tracking-widest ${principal ? 'mt-4' : ''}`}>
          {division.etiqueta}
        </p>
        <h2
          className={`mt-1 font-display leading-none tracking-wide text-white ${
            // En celular, los paneles laterales solo muestran el logo, que ya trae el nombre.
            principal ? 'text-6xl text-glow lg:text-8xl' : 'text-4xl max-md:sr-only lg:text-6xl'
          }`}
        >
          {division.nombre}
        </h2>
        <p className={`mt-2 text-neutral-300 ${principal ? 'md:text-lg' : 'text-sm md:text-base'}`}>
          {division.descripcion}
        </p>
        <span
          className={`mt-4 inline-flex rounded-full font-semibold transition-colors ${
            principal
              ? 'bg-neon px-6 py-3 text-white shadow-glow group-hover:bg-neon-deep'
              : 'border border-neon px-4 py-2 text-sm text-white group-hover:bg-neon'
          }`}
        >
          {division.accion} →
        </span>
      </div>
    </Link>
  )
}

export default function Hero() {
  return (
    <section className="pt-16">
      {/* Título para buscadores y lectores de pantalla; a la vista ya lo dicen los paneles */}
      <h1 className="sr-only">{negocio.nombre}: escuela de audio, renta y venta de equipo en Xalapa</h1>
      <div className="grid min-h-[calc(100svh-4rem)] grid-cols-2 grid-rows-[1fr_auto] md:min-h-[calc(100svh-9.5rem)] md:grid-cols-[1fr_1.5fr_1fr] md:grid-rows-1">
        {divisiones.map((division) => (
          <Panel key={division.id} division={division} />
        ))}
      </div>
    </section>
  )
}
