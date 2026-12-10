import type { ReactNode } from 'react'
import type { DivisionId } from '../data/vya'
import { SpeakerIcon } from './Icons'

// Fondos decorativos de cada panel del Hero.
// Pendiente: cambiarlos por fotos reales cuando el cliente las envíe.

/** Luces de escenario que bajan desde arriba. */
function ArteShow() {
  const luces = [
    { x: 60, hasta: 10, opacidad: 0.35 },
    { x: 150, hasta: 160, opacidad: 0.5 },
    { x: 240, hasta: 310, opacidad: 0.35 },
  ]
  return (
    <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMin slice" className="h-full w-full">
      <defs>
        <linearGradient id="luz-show" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff2d95" />
          <stop offset="1" stopColor="#ff2d95" stopOpacity="0" />
        </linearGradient>
      </defs>
      {luces.map(({ x, hasta, opacidad }) => (
        <g key={x}>
          <polygon
            points={`${x - 6},22 ${x + 6},22 ${hasta + 70},380 ${hasta - 70},380`}
            fill="url(#luz-show)"
            opacity={opacidad}
          />
          <rect x={x - 11} y="8" width="22" height="16" rx="4" fill="#262626" stroke="#ff2d95" />
        </g>
      ))}
      <path d="M0 8h300" stroke="#404040" strokeWidth="4" />
    </svg>
  )
}

/** Ecualizador animado. */
function ArteTraining() {
  const alturas = [35, 55, 80, 60, 95, 70, 100, 75, 90, 55, 85, 60, 40]
  return (
    <div className="flex h-full items-end justify-center gap-[3%] px-[6%]">
      {alturas.map((altura, i) => (
        <span
          key={i}
          className="flex-1 origin-bottom animate-ecualizador rounded-t bg-gradient-to-t from-neon/20 to-neon/50 motion-reduce:animate-none"
          style={{ height: `${altura * 0.9}%`, animationDelay: `${(i % 5) * -0.4}s` }}
        />
      ))}
    </div>
  )
}

/** Bocina grande en contorno. */
function ArteShop() {
  return (
    <SpeakerIcon
      strokeWidth={0.4}
      className="absolute -top-4 -right-10 h-3/4 rotate-12 text-neon opacity-60 md:top-10 md:-right-16"
    />
  )
}

const artes: Record<DivisionId, () => ReactNode> = {
  show: ArteShow,
  training: ArteTraining,
  shop: ArteShop,
}

export default function ArteDivision({ id }: { id: DivisionId }) {
  const Arte = artes[id]
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 opacity-70 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
    >
      <Arte />
    </div>
  )
}
