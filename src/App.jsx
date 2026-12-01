import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Products from './components/Products.jsx';
import Customize from './components/Customize.jsx';
import Occasions from './components/Occasions.jsx';
import WhyUs from './components/WhyUs.jsx';
import FreeDelivery from './components/FreeDelivery.jsx';
import Gallery from './components/Gallery.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppFab from './components/WhatsAppFab.jsx';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#inicio">
        Saltar para o conteúdo
      </a>
      <Header />
      <main id="inicio">
        <Hero />
        <Products />
        <Customize />
        <Occasions />
        <WhyUs />
        <FreeDelivery />
        <Gallery />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
