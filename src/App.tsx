import Certificacion from './components/Certificacion'
import Curso from './components/Curso'
import Extras from './components/Extras'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Renta from './components/Renta'
import Resenas from './components/Resenas'
import Ubicacion from './components/Ubicacion'
import WhatsAppFlotante from './components/WhatsAppFlotante'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Curso />
        <Certificacion />
        <Renta />
        <Extras />
        <Resenas />
        <Ubicacion />
      </main>
      <Footer />
      <WhatsAppFlotante />
    </>
  )
}
