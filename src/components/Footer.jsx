import { ArrowUpRight, Bean } from 'lucide-react';
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner page-width">
        <div className="site-footer__close">
          <p className="site-footer__name">Coffee Break<em>.</em></p>
          <a className="site-footer__next" href="#catalog">
            Выбрать кофе <ArrowUpRight size={23} aria-hidden="true" />
          </a>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__note">Учебная витрина. Фото зерна, эспрессо и упаковок созданы в ImageGen.</p>
          <a className="site-footer__link" href="#top">
            <Bean size={16} aria-hidden="true" /> В начало <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
