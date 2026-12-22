import Navbar from './components/Navbar';
import AlienMascot from './components/AlienMascot';

import {
  ArrowRight,
  Star,
  MapPin,
  Clock,
  Sparkles
} from 'lucide-react';

interface Product {
  name: string;
  description: string;
  price: string;
  image: string;
  tag: string;
  color: 'pink' | 'mint' | 'lavender';
}

const products: Product[] = [
  {
    name: 'Galaxy Latte',
    description: 'Espresso, leite cremoso e baunilha.',
    price: 'R$ 16,90',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700',
    tag: 'Favorito da casa',
    color: 'pink'
  },
  {
    name: 'Moon Donut',
    description: 'Donut artesanal com cobertura de morango.',
    price: 'R$ 12,00',
    image: 'https://images.unsplash.com/photo-1551024506-0f2b4f8b9b6b?w=700',
    tag: 'Doce especial',
    color: 'mint'
  },
  {
    name: 'Cosmic Cake',
    description: 'Bolo de chocolate com recheio cremoso.',
    price: 'R$ 18,00',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700',
    tag: 'Edição especial',
    color: 'lavender'
  }
];

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <article className={`product-card ${product.color}`}>
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <span className="product-tag">{product.tag}</span>
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>
        <p>{product.description}</p>

        <div className="product-bottom">
          <strong>{product.price}</strong>
        </div>
      </div>
    </article>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">
              <Sparkles size={15} />
              A LITTLE TASTE OF THE UNIVERSE
            </span>

            <h1>
              Coffee from
              <br />
              <span>another</span>
              <br />
              galaxy!
            </h1>

            <p>
              Uma pequena cafeteria, um universo de sabores.
              Venha experimentar uma experiência verdadeiramente
              intergaláctica.
            </p>

            <div className="hero-actions">
              <a href="#menu" className="primary-button">
                Conheça o cardápio
                <ArrowRight size={19} />
              </a>

              <a href="#about" className="secondary-button">
                Nossa história
              </a>
            </div>

            <div className="hero-rating">
              <div className="rating-stars">
                <Star fill="currentColor" size={15} />
                <Star fill="currentColor" size={15} />
                <Star fill="currentColor" size={15} />
                <Star fill="currentColor" size={15} />
                <Star fill="currentColor" size={15} />
              </div>
              <span>Made with love from another planet</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>

            <span className="floating-star star-one">✦</span>
            <span className="floating-star star-two">✧</span>
            <span className="floating-star star-three">✦</span>

            <div className="mascot-card">
              <div className="mascot-label">
                <span>MEET YOUR BARISTA</span>
                <span>✦</span>
              </div>

              <AlienMascot />

              <div className="mascot-caption">
                <span>001 / THE LITTLE BARISTA</span>
                <strong>Cosmo says hello!</strong>
              </div>
            </div>

            <div className="ufo-decoration">
              🛸
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="marquee">
          <div className="marquee-track">
            {Array.from({ length: 2 }).map((_, index) => (
              <span key={index}>
                GOOD COFFEE <b>✦</b> GOOD VIBRATIONS <b>✦</b>
                OUT OF THIS WORLD <b>✦</b> MADE WITH LOVE <b>✦</b>
              </span>
            ))}
          </div>
        </div>

        {/* MENU */}
        <section className="menu-section section-padding" id="menu">
          <div className="section-heading">
            <div>
              <span className="eyebrow">OUR LITTLE UNIVERSE</span>
              <h2>
                Out of this world,
                <br />
                <span>into your cup.</span>
              </h2>
            </div>

            <a href="#contact" className="text-link">
              Ver todos os produtos <ArrowRight size={17} />
            </a>
          </div>

          <div className="products-grid">
            {products.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section className="about-section section-padding" id="about">
          <div className="about-illustration">
            <div className="about-sticker">
              <span>100%</span>
              <small>INTERGALACTIC</small>
            </div>

            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900"
                alt="Café artesanal sendo preparado"
              />
            </div>
          </div>

          <div className="about-content">
            <span className="eyebrow">A STORY FROM SPACE</span>

            <h2>
              Not your
              <br />
              ordinary
              <br />
              <span>coffee shop.</span>
            </h2>

            <p>
              Diz a lenda que Cosmo, um pequeno alienígena
              apaixonado por café, aterrissou na Terra em busca
              da bebida perfeita.
            </p>

            <p>
              Depois de muitas aventuras, decidiu abrir um
              pequeno refúgio onde humanos e extraterrestres
              poderiam compartilhar uma boa xícara de café.
            </p>

            <a href="#contact" className="primary-button">
              Conheça nosso universo
              <ArrowRight size={19} />
            </a>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <span className="eyebrow">YOUR NEXT FAVORITE STOP</span>
          <h2>
            The universe is better
            <br />
            <span>with coffee.</span>
          </h2>
          <p>Seu próximo café favorito está a apenas uma órbita de distância.</p>
          <a href="#menu" className="primary-button">
            Vamos tomar um café? <ArrowRight size={19} />
          </a>
          <span className="cta-star">✦</span>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer" id="contact">
        <div className="footer-brand">
          <span className="brand-icon"><span>✦</span></span>
          <div>
            <strong>Galaxy Cafeteria</strong>
            <small>INTERGALACTIC COFFEE</small>
          </div>
        </div>

        <p>Café Bom. Universo Estranho. Pessoas Felizes.</p>

        <div className="footer-details">
          <span><MapPin size={16} /> Somewhere in the universe</span>
          <span><Clock size={16} /> Every day, 9 AM – 8 PM</span>
          <a href="https://instagram.com/" target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Galaxy Café. All rights reserved.</span>
          <span>Made on Earth, inspired by space. 🛸</span>
        </div>
      </footer>
    </>
  );
}

export default App;
