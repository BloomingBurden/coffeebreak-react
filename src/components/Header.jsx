import { Bean, ShoppingBag } from 'lucide-react';
import '../styles/header.css';

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner page-width">
        <a className="wordmark" href="#top" aria-label="Coffee Break, начало страницы">
          <Bean className="wordmark__mark" size={25} strokeWidth={1.6} aria-hidden="true" />
          <span className="wordmark__name">Coffee<br />Break<span>.</span></span>
        </a>

        <nav className="site-header__nav" aria-label="Категории кофе">
          <a className="site-header__link" href="#espresso">Эспрессо</a>
          <a className="site-header__link" href="#filter">Фильтр</a>
        </nav>

        <button className="site-header__cart" type="button" popoverTarget="cart">
          <ShoppingBag className="site-header__bag" size={19} aria-hidden="true" />
          <span className="site-header__cart-label">Корзина</span>
          <span className="site-header__count">3</span>
        </button>
      </div>
    </header>
  );
}
