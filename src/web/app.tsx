import './styles.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Sobre from './components/Sobre';
import Produtos from './components/Produtos';
import Galeria from './components/Galeria';
import Avaliacoes from './components/Avaliacoes';
import Contato from './components/Contato';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  useScrollReveal();

  return (
    <div>
      <Navbar />
      <Hero />
      <Sobre />
      <Produtos />
      <Galeria />
      <Avaliacoes />
      <Contato />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
