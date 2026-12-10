import { useEffect } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router'
import Footer from './Footer'
import Header from './Header'
import Ubicacion from './Ubicacion'
import WhatsAppFlotante from './WhatsAppFlotante'

/** Al cambiar de página React no recarga el navegador, así que hay que subir el scroll a mano. */
function useScrollAlNavegar() {
  const { pathname, hash } = useLocation()
  const tipo = useNavigationType()

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else if (tipo !== 'POP') {
      // POP = botón atrás/adelante: ahí el navegador recupera la posición anterior.
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash, tipo])
}

/** Lo que se repite en todas las páginas. <Outlet /> es el hueco donde entra cada una. */
export default function Layout() {
  useScrollAlNavegar()

  return (
    <>
      <Header />
      <main>
        <Outlet />
        <Ubicacion />
      </main>
      <Footer />
      <WhatsAppFlotante />
    </>
  )
}
