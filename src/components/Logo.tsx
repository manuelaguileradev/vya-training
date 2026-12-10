import logoShop from '../assets/logos/shop.webp'
import logoShow from '../assets/logos/show.webp'
import logoTraining from '../assets/logos/training.svg'
import type { DivisionId } from '../data/vya'

// Al importar una imagen, Vite nos da su dirección final y la incluye en el build.
const logos: Record<DivisionId, string> = {
  show: logoShow,
  training: logoTraining,
  shop: logoShop,
}

interface LogoProps {
  division: DivisionId
  className?: string
  /** Vacío cuando el nombre ya está escrito junto al logo, para que no se lea dos veces. */
  alt?: string
}

/** Logo oficial de cada división de VYA. */
export default function Logo({ division, className = 'h-12 w-12', alt = '' }: LogoProps) {
  return <img src={logos[division]} alt={alt} width={720} height={720} className={`object-contain ${className}`} />
}
