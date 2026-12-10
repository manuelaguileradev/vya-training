import { useLocation } from 'react-router'
import { divisiones } from '../data/vya'

/**
 * Devuelve la división de la página abierta, para que los botones generales
 * de WhatsApp manden al número correcto. En Inicio usa VYA Training.
 */
export function useDivisionActual() {
  const { pathname } = useLocation()
  const porRuta = divisiones.find((d) => pathname.startsWith(d.ruta))
  return porRuta ?? divisiones.find((d) => d.id === 'training')!
}
