import type { ReactNode } from 'react'

interface PortadaProps {
  etiqueta: string
  titulo: ReactNode
  children: ReactNode
  /** Contenido opcional a la derecha; solo se ve en escritorio. */
  lateral?: ReactNode
}

/** Encabezado que comparten las páginas de Training, Show y Shop. */
export default function Portada({ etiqueta, titulo, children, lateral }: PortadaProps) {
  return (
    <section className="relative overflow-hidden pt-16">
      {/* Fondo decorativo: brillos rosas tipo luces de escenario */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-neon/20 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-12 px-5 py-16 md:py-24">
        <div className="max-w-2xl">
          <p className="eyebrow">{etiqueta}</p>
          <h1 className="mt-3 font-display text-6xl leading-[0.9] tracking-wide text-white sm:text-7xl lg:text-8xl">
            {titulo}
          </h1>
          <div className="mt-6 text-lg text-neutral-300">{children}</div>
        </div>
        {lateral && <div className="hidden shrink-0 md:block">{lateral}</div>}
      </div>
    </section>
  )
}
