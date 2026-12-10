import { avales } from '../data/vya'
import { ShieldIcon } from './Icons'

/** Insignia pequeña: "Avalados por SEP · CONOCER · STPS". */
export default function SelloAvales() {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-neon/50 bg-neon/10 px-3 py-1 text-xs font-semibold text-white">
      <ShieldIcon className="h-4 w-4 shrink-0 text-neon" />
      Avalados por {avales.map((a) => a.siglas).join(' · ')}
    </p>
  )
}
