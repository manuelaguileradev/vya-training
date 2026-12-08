import { useId } from 'react'

interface LogoProps {
  className?: string
}

/**
 * Recreación en SVG del logo circular de VYA.
 * Pendiente: reemplazar por el logo vectorial oficial cuando el cliente lo envíe.
 */
export default function Logo({ className = 'h-12 w-12' }: LogoProps) {
  // useId genera un id único por cada logo en pantalla; así no se repiten los id del SVG.
  const id = useId()
  const arriba = `${id}-arriba`
  const abajo = `${id}-abajo`

  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Logo de VYA Training Center Audio Video">
      <defs>
        {/* Trayectorias circulares para que el texto siga la curva */}
        <path id={arriba} d="M 30 100 A 70 70 0 0 1 170 100" />
        <path id={abajo} d="M 21 100 A 79 79 0 0 0 179 100" />
      </defs>
      <circle cx="100" cy="100" r="96" fill="#0a0a0a" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="#ff2d95" strokeWidth="5" />
      <circle cx="100" cy="100" r="60" fill="none" stroke="#ff2d95" strokeWidth="1.5" opacity="0.5" />
      <text fill="#ff2d95" fontSize="15" fontWeight="700" letterSpacing="3" fontFamily="Inter, sans-serif">
        <textPath href={`#${arriba}`} startOffset="50%" textAnchor="middle">
          TRAINING CENTER
        </textPath>
      </text>
      <text fill="#ff2d95" fontSize="15" fontWeight="700" letterSpacing="3" fontFamily="Inter, sans-serif">
        <textPath href={`#${abajo}`} startOffset="50%" textAnchor="middle">
          · AUDIO · VIDEO ·
        </textPath>
      </text>
      <text
        x="100"
        y="122"
        textAnchor="middle"
        fill="#ff2d95"
        fontSize="62"
        fontFamily="'Bebas Neue', Impact, sans-serif"
        letterSpacing="2"
      >
        VYA
      </text>
    </svg>
  )
}
