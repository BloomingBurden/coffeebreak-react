import { Plus } from 'lucide-react';

export default function ProductCard({ id, tone, name, notes, process, price, image }) {
  return (
    <li className="coffee-card" data-tone={tone}>
      <article className="coffee-card__article" aria-labelledby={`${id}-title`}>
        <div className="coffee-card__art">
          <div className="coffee-card__ticket" aria-hidden="true">
            <span>Во вкусе</span>
            <p>{notes}</p>
          </div>

          <img
            className="coffee-card__image"
            src={image}
            alt={`Пачка Coffee Break «${name}»`}
            width="345"
            height="520"
            loading="lazy"
            decoding="async"
          />
          <span className="coffee-card__weight">250 г</span>
        </div>

        <div className="coffee-card__body">
          <p className="coffee-card__process">{process}</p>
          <h4 className="coffee-card__name" id={`${id}-title`}>{name}</h4>
          <p className="coffee-card__notes">{notes}</p>
          <div className="coffee-card__purchase">
            <strong className="coffee-card__price">{price} ₽</strong>
            <button className="coffee-card__add" type="button" aria-label={`Добавить в корзину: ${name}`}>
              <span className="coffee-card__add-label">В корзину</span>
              <Plus size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    </li>
  );
}
