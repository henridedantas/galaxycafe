import { Menu, ShoppingBag } from 'lucide-react';
import alienImage from '../assets/images (4).png';

export default function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="brand">
        <span className="brand-icon">
          <img src={alienImage} alt="Mascote Órbita Café" />
        </span>

        <span>
          GALAXY
          <small>INTERGALACTIC COFFEE</small>
        </span>
      </a>

      <nav className="nav-links">
        <a href="#home">Início</a>
        <a href="#menu">Cardápio</a>
        <a href="#about">Nossa história</a>
        <a href="#contact">Contato</a>
      </nav>

      <a href="#menu" className="nav-button">
        <ShoppingBag size={17} />
        Explorar menu
      </a>

      <a href="#menu" className="mobile-menu" aria-label="Ir para o cardápio">
        <Menu size={25} />
      </a>
    </header>
  );
}