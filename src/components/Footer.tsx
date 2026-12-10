import { Link } from 'react-router'
import { avales, formatoTelefono, navegacion, negocio } from '../data/vya'
import { useDivisionActual } from '../hooks/useDivisionActual'
import { FacebookIcon, InstagramIcon } from './Icons'
import Logo from './Logo'

export default function Footer() {
  const { redes, whatsapp } = negocio
  const division = useDivisionActual()

  return (
    <footer className="border-t border-line bg-ink-soft">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Logo division={division.id} className="h-16 w-16" />
            <div>
              <p className="font-display text-2xl tracking-wide text-white">{negocio.nombre}</p>
              <p className="text-xs text-neutral-400">{negocio.subtitulo}</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-neutral-400">
            {avales.map((a) => `${a.siglas} ${a.detalle}`).join(' · ')}
          </p>
        </div>

        <nav aria-label="Pie de página">
          <p className="font-display text-xl tracking-wide text-white">Páginas</p>
          <ul className="mt-3 space-y-2 text-sm">
            {navegacion.map((item) => (
              <li key={item.ruta}>
                <Link to={item.ruta} className="hover:text-neon">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-display text-xl tracking-wide text-white">Contacto</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>Cursos: {formatoTelefono(whatsapp.cursos)}</li>
            <li>Renta: {formatoTelefono(whatsapp.renta)}</li>
          </ul>
          <ul className="mt-4 flex gap-3">
            <li>
              <a
                href={redes.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${redes.instagram.usuario}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line hover:border-neon hover:text-neon"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
            </li>
            <li>
              <a
                href={redes.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Facebook ${redes.facebook.usuario}`}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line hover:border-neon hover:text-neon"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="border-t border-line px-5 py-5 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} {negocio.nombre} · {negocio.ciudad}
      </p>
    </footer>
  )
}
