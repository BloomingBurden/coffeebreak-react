import { ArrowDown, ArrowDownRight } from 'lucide-react';
import '../styles/hero.css';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title" data-hero>
      <div className="hero__scene" aria-hidden="true">
        <picture className="hero__pour" data-pour>
          <source media="(max-width: 760px)" srcSet="/roast/espresso-small.webp" />
          <img src="/roast/espresso.webp" width="1440" height="960" alt="" decoding="async" />
        </picture>

        <div className="hero__bean-space">
          <div className="hero__bean-travel" data-bean-travel>
            <div className="hero__bean-entrance" data-bean-entrance>
              <img
                className="hero__bean"
                src="/roast/bean.webp"
                srcSet="/roast/bean-small.webp 565w, /roast/bean.webp 1050w"
                sizes="(max-width: 760px) 88vw, 64vw"
                width="1050"
                height="960"
                alt=""
                fetchPriority="high"
                data-bean-pointer
              />
            </div>
          </div>
        </div>
      </div>

      <div className="hero__layout page-width">
        <h1 className="hero__title" id="hero-title" aria-label="Кофе в зёрнах">
          <span aria-hidden="true" className="hero__line"><span data-hero-word>Кофе</span></span>
          <span aria-hidden="true" className="hero__line hero__line--accent"><span data-hero-word>в зёрнах</span></span>
        </h1>

        <div className="hero__bottom">
          <div className="hero__shop">
            <p>Восемь сортов для эспрессо и фильтра. <span>Пачки по 250 г.</span></p>
            <a className="button button--ink" href="#catalog">
              Выбрать кофе <ArrowDownRight size={21} aria-hidden="true" />
            </a>
          </div>

          <div className="hero__cue" aria-hidden="true">
            <span>Зерно</span>
            <span className="hero__track"><span data-hero-progress /></span>
            <span>Эспрессо <ArrowDown size={15} /></span>
          </div>
        </div>
      </div>
    </section>
  );
}
