import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Christmas2026 from './components/christmas/Christmas2026.jsx'
import Bags from './components/Bags.jsx'
import SchoolPrinting from './components/SchoolPrinting.jsx'
import Books from './components/Books.jsx'
import About from './components/About.jsx'
import Gallery from './components/Gallery.jsx'
import Contacts from './components/Contacts.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'

export default function App() {
  return (
    <>
      <a href="#conteudo" className="skip-link">Saltar para o conteúdo</a>
      <Navbar />
      <main id="conteudo">
        <Hero />
        <Services />
        <Christmas2026 />
        <Bags />
        <SchoolPrinting />
        <Books />
        <About />
        <Gallery />
        <Contacts />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
