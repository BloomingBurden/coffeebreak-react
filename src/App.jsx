import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Catalog from './components/Catalog.jsx';
import Cart from './components/Cart.jsx';
import Footer from './components/Footer.jsx';
import mountMotion from './presentation/motion.js';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#catalog">К каталогу</a>
      <Header />
      <main ref={mountMotion}>
        <Hero />
        <Catalog />
      </main>
      <Footer />
      <Cart />
    </>
  );
}
