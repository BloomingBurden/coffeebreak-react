import { ArrowRight, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import '../styles/cart.css';

function CartItem({ name, detail, image, quantity, total }) {
  return (
    <li className="cart-item">
      <img className="cart-item__image" src={image} alt="" width="56" height="56" loading="lazy" />
      <div className="cart-item__info">
        <p className="cart-item__name">{name}</p>
        <span className="cart-item__detail">{detail}</span>
      </div>
      <button className="cart-item__remove" type="button" aria-label={`Убрать из корзины: ${name}`}>
        <Trash2 size={16} aria-hidden="true" />
      </button>
      <div className="cart-item__quantity" role="group" aria-label={`Количество: ${name}`}>
        <button className="cart-item__adjust" type="button" aria-label={`Уменьшить количество: ${name}`}>
          <Minus size={16} aria-hidden="true" />
        </button>
        <span>{quantity}</span>
        <button className="cart-item__adjust" type="button" aria-label={`Увеличить количество: ${name}`}>
          <Plus size={16} aria-hidden="true" />
        </button>
      </div>
      <strong className="cart-item__price">{total} ₽</strong>
    </li>
  );
}

export function CartEmpty() {
  return (
    <div className="cart__empty">
      <ShoppingBag size={30} aria-hidden="true" />
      <p>Корзина пуста</p>
      <span>Выберите сорт в каталоге кофе.</span>
    </div>
  );
}

export function CartConfirmation() {
  return (
    <div className="cart__empty" role="status">
      <CheckCircle2 size={30} aria-hidden="true" />
      <p>Заказ оформлен</p>
      <span>Ваш выбор сохранён в демонстрационной витрине.</span>
    </div>
  );
}
export default function Cart() {
  return (
    <aside className="cart" id="cart" popover="auto" data-lenis-prevent aria-labelledby="cart-title">
      <div className="cart__header">
        <h3 className="cart__title" id="cart-title">Корзина</h3>
        <span className="cart__count">3 пачки</span>
        <button className="cart__close" type="button" popoverTarget="cart" popoverTargetAction="hide" aria-label="Закрыть корзину">
          <X size={22} aria-hidden="true" />
        </button>
      </div>

      <ul className="cart__items">
        <CartItem name="Бразилия Серра" detail="250 г · для эспрессо" image="/roast/brazil.webp" quantity="1" total="790" />
        <CartItem name="Эфиопия Гуджи" detail="250 г · для фильтра" image="/roast/ethiopia.webp" quantity="2" total="1 920" />
      </ul>

      <div className="cart__summary">
        <div className="cart__total"><span>Итого</span><strong>2 710 ₽</strong></div>
        <button className="button button--paper cart__checkout" type="button">
          Оформить заказ <ArrowRight size={20} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
