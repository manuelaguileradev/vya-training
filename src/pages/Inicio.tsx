import Avales from '../components/Avales'
import Certificacion from '../components/Certificacion'
import Curso from '../components/Curso'
import Extras from '../components/Extras'
import Hero from '../components/Hero'
import Renta from '../components/Renta'
import Resenas from '../components/Resenas'
import { salaEnsayos, ventaEquipo } from '../data/vya'
import { useTitulo } from '../hooks/useTitulo'

export default function Inicio() {
  useTitulo('VYA | Escuela de audio, renta y venta de equipo en Xalapa')

  return (
    <>
      <Hero />
      <Avales />
      <Curso />
      <Certificacion />
      <Renta />
      <Extras servicios={[salaEnsayos, ventaEquipo]} />
      <Resenas />
    </>
  )
}
