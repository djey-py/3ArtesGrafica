import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Expositores from './components/Expositores'
import Veiculos from './components/Veiculos'
import Bandeiras from './components/Bandeiras'
import CartõesPVC from './components/CartõesPVC'
import Produtos from './components/Produtos'
import IdentidadeVisual from './components/IdentidadeVisual'
import Portfolio from './components/Portfolio'
import Sobre from './components/Sobre'
import Contactos from './components/Contactos'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Expositores />
        <Veiculos />
        <Bandeiras />
        <CartõesPVC />
        <Produtos />
        <IdentidadeVisual />
        <Portfolio />
        <Sobre />
        <Contactos />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
