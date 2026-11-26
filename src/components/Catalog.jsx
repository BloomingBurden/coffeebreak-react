import CatalogControls from './CatalogControls.jsx';
import ProductCard from './ProductCard.jsx';
import '../styles/catalog.css';

export default function Catalog() {
  return (
    <section className="catalog page-width" id="catalog" aria-labelledby="catalog-title">
      <h2 className="catalog__title" id="catalog-title" data-catalog-title>Каталог кофе</h2>
      <CatalogControls />

      <section className="catalog__group" id="espresso" aria-labelledby="espresso-title">
        <div className="catalog__group-header">
          <h3 className="catalog__heading" id="espresso-title">Для эспрессо</h3>
          <span className="catalog__rule" data-catalog-rule aria-hidden="true" />
        </div>

        <ul className="catalog__grid">
          <ProductCard id="brazil" tone="blue" name="Бразилия Серра" notes="Фундук, какао, карамель" process="Натуральная обработка" price="790" image="/roast/brazil.webp" />
          <ProductCard id="colombia" tone="coral" name="Колумбия Каука" notes="Красное яблоко, какао, тростниковый сахар" process="Мытая обработка" price="890" image="/roast/colombia.webp" />
          <ProductCard id="guatemala" tone="yellow" name="Гватемала Атитлан" notes="Миндаль, апельсин, молочный шоколад" process="Мытая обработка" price="860" image="/roast/guatemala.webp" />
          <ProductCard id="house" tone="pine" name="Домашняя смесь" notes="Печенье, нуга, шоколад" process="Смесь сортов" price="760" image="/roast/house.webp" />
        </ul>
      </section>

      <section className="catalog__group" id="filter" aria-labelledby="filter-title">
        <div className="catalog__group-header">
          <h3 className="catalog__heading" id="filter-title">Для фильтра</h3>
          <span className="catalog__rule" data-catalog-rule aria-hidden="true" />
        </div>

        <ul className="catalog__grid">
          <ProductCard id="ethiopia" tone="sky" name="Эфиопия Гуджи" notes="Персик, бергамот, жасмин" process="Натуральная обработка" price="960" image="/roast/ethiopia.webp" />
          <ProductCard id="kenya" tone="pink" name="Кения Ньери" notes="Чёрная смородина, грейпфрут" process="Мытая обработка" price="1 050" image="/roast/kenya.webp" />
          <ProductCard id="costa-rica" tone="green" name="Коста-Рика Таррасу" notes="Лайм, мёд, зелёное яблоко" process="Обработка хани" price="980" image="/roast/costa-rica.webp" />
          <ProductCard id="peru" tone="apricot" name="Перу Хаэн" notes="Абрикос, чёрный чай, какао" process="Мытая обработка" price="930" image="/roast/peru.webp" />
        </ul>
      </section>
    </section>
  );
}
