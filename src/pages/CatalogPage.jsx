import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { CatalogControls } from '../components/CatalogControls';
import { ProductList } from '../components/ProductList';
import { filterAndSortProducts } from '../utils/productUtils';

const ITEMS_PER_PAGE = 6;

export function CatalogPage() {
  const { products, loading, error, reloadProducts } = useShop();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [page, setPage] = useState(1);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        search,
        category,
        sortBy,
        onlyInStock,
        minPrice,
        maxPrice,
      }),
    [products, search, category, sortBy, onlyInStock, minPrice, maxPrice]
  );

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  function resetFilters() {
    setSearch('');
    setCategory('all');
    setSortBy('popular');
    setOnlyInStock(false);
    setMinPrice('');
    setMaxPrice('');
    setPage(1);
  }

  return (
    <section className="container section-block section-block--last" aria-labelledby="catalog-title">
      <div className="section-header-split">
        <div>
          <span className="eyebrow-tag">Проверенные устройства с гарантией</span>
          <h1 className="page-h1" id="catalog-title">
            Каталог техники GOLDAnaBAlKE
          </h1>
          <p className="lead-paragraph">
            Живой поиск по названию, фильтрация по категориям и цене, сортировка, пагинация и
            загрузка данных из API/mock-слоя <code>public/products.json</code>.
          </p>
        </div>
        <Link className="btn-volt btn-volt--primary" to="/order">
          Оформить заявку
        </Link>
      </div>

      <CatalogControls
        search={search}
        onSearchChange={(val) => {
          setSearch(val);
          setPage(1);
        }}
        category={category}
        onCategoryChange={(val) => {
          setCategory(val);
          setPage(1);
        }}
        sortBy={sortBy}
        onSortChange={(val) => {
          setSortBy(val);
          setPage(1);
        }}
        onlyInStock={onlyInStock}
        onOnlyInStockChange={(val) => {
          setOnlyInStock(val);
          setPage(1);
        }}
        minPrice={minPrice}
        onMinPriceChange={(val) => {
          setMinPrice(val);
          setPage(1);
        }}
        maxPrice={maxPrice}
        onMaxPriceChange={(val) => {
          setMaxPrice(val);
          setPage(1);
        }}
        totalFound={filteredProducts.length}
        onReset={resetFilters}
        onReload={() => reloadProducts()}
        onSimulateError={() => reloadProducts({ simulateError: true })}
      />

      <ProductList
        products={paginatedProducts}
        loading={loading}
        error={error}
        onRetry={() => reloadProducts()}
        onResetFilters={resetFilters}
      />

      {!loading && !error && totalPages > 1 && (
        <nav className="pagination-bar" aria-label="Пагинация каталога">
          <button
            type="button"
            className="btn-volt btn-volt--outline btn-volt--sm"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            ← Назад
          </button>

          <div className="pagination-bar__pages">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const num = idx + 1;
              return (
                <button
                  key={num}
                  type="button"
                  className={`filter-pill${safePage === num ? ' is-active' : ''}`}
                  aria-current={safePage === num ? 'page' : undefined}
                  onClick={() => setPage(num)}
                >
                  {num}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="btn-volt btn-volt--outline btn-volt--sm"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Вперёд →
          </button>
        </nav>
      )}
    </section>
  );
}
