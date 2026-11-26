import { ChevronDown, RotateCcw, Search } from 'lucide-react';
import '../styles/catalog-controls.css';

export default function CatalogControls() {
  return (
    <div className="catalog-controls" role="search" aria-label="Поиск и фильтры каталога">
      <label className="catalog-controls__field catalog-controls__field--query">
        <span className="catalog-controls__label">Поиск по каталогу</span>
        <span className="catalog-controls__input-wrap">
          <Search className="catalog-controls__search-icon" size={18} aria-hidden="true" />
          <input
            className="catalog-controls__input"
            type="search"
            name="q"
            placeholder="Например, жасмин"
          />
        </span>
      </label>

      <label className="catalog-controls__field">
        <span className="catalog-controls__label">Способ заваривания</span>
        <span className="catalog-controls__select-wrap">
          <select className="catalog-controls__select" name="brew">
            <option value="">Любой способ</option>
            <option value="espresso">Эспрессо</option>
            <option value="filter">Фильтр</option>
          </select>
          <ChevronDown className="catalog-controls__chevron" size={16} aria-hidden="true" />
        </span>
      </label>

      <label className="catalog-controls__field">
        <span className="catalog-controls__label">Вкусовая группа</span>
        <span className="catalog-controls__select-wrap">
          <select className="catalog-controls__select" name="flavor">
            <option value="">Любой вкус</option>
            <option value="chocolate">Шоколадный</option>
            <option value="nutty">Ореховый</option>
            <option value="berry">Ягодный</option>
            <option value="citrus">Цитрусовый</option>
            <option value="floral">Цветочный</option>
          </select>
          <ChevronDown className="catalog-controls__chevron" size={16} aria-hidden="true" />
        </span>
      </label>

      <button className="catalog-controls__reset" type="button">
        <RotateCcw size={16} aria-hidden="true" />
        Сбросить
      </button>
    </div>
  );
}
