import { CATEGORIES } from '../utils/productUtils';

export function CatalogControls({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  sortBy,
  onSortChange,
  onlyInStock,
  onOnlyInStockChange,
  minPrice,
  onMinPriceChange,
  maxPrice,
  onMaxPriceChange,
  totalFound,
  onReset,
  onSimulateError,
  onReload,
}) {
  return (
    <>
      <div className="catalog-sticky-bar">
        <div className="filter-pills" role="group" aria-label="Категории каталога">
          {CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                className={`filter-pill${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => onCategoryChange(cat.id)}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="catalog-top-controls">
        <div className="search-sort-bar">
          <div className="field-box">
            <label className="field-label" htmlFor="catalog-search">
              Поиск по названию и описанию
            </label>
            <input
              id="catalog-search"
              className="field-input"
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Например: клавиатура, мышь, 4K, ANC..."
            />
          </div>

          <div className="field-box">
            <label className="field-label" htmlFor="catalog-sort">
              Сортировка
            </label>
            <select
              id="catalog-sort"
              className="field-input"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
            >
              <option value="popular">По умолчанию</option>
              <option value="price-asc">Сначала дешевле</option>
              <option value="price-desc">Сначала дороже</option>
              <option value="name-asc">По названию (А–Я)</option>
              <option value="rating-desc">По рейтингу</option>
            </select>
          </div>
        </div>

        <div className="filters-inline-bar">
          <div className="field-box">
            <label className="field-label" htmlFor="price-min">
              Цена от, ₽
            </label>
            <input
              id="price-min"
              className="field-input"
              type="number"
              min="0"
              placeholder="0"
              value={minPrice}
              onChange={(e) => onMinPriceChange(e.target.value)}
            />
          </div>

          <div className="field-box">
            <label className="field-label" htmlFor="price-max">
              Цена до, ₽
            </label>
            <input
              id="price-max"
              className="field-input"
              type="number"
              min="0"
              placeholder="80000"
              value={maxPrice}
              onChange={(e) => onMaxPriceChange(e.target.value)}
            />
          </div>

          <label className="check-row" htmlFor="only-in-stock">
            <input
              id="only-in-stock"
              type="checkbox"
              checked={onlyInStock}
              onChange={(e) => onOnlyInStockChange(e.target.checked)}
            />
            <span>Только в наличии</span>
          </label>

          <div className="catalog-meta-actions">
            <span className="catalog-count" aria-live="polite">
              Найдено: <strong>{totalFound}</strong>
            </span>
            <button type="button" className="btn-volt btn-volt--outline btn-volt--sm" onClick={onReset}>
              Сбросить
            </button>
            <button type="button" className="btn-volt btn-volt--ghost btn-volt--sm" onClick={onReload}>
              Обновить API
            </button>
            <button
              type="button"
              className="btn-volt btn-volt--ghost btn-volt--sm"
              onClick={onSimulateError}
            >
              Тест ошибки
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
