import { Link, useParams } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ProductList } from '../components/ProductList';
import { CATEGORIES } from '../utils/productUtils';

export function CategoryPage() {
  const { categorySlug } = useParams();
  const { products, loading, error, reloadProducts } = useShop();

  const categoryInfo = CATEGORIES.find((c) => c.id === categorySlug && c.id !== 'all');

  if (!categoryInfo) {
    return (
      <section className="container section-block section-block--last">
        <div className="state-card">
          <h1 className="page-h1">Категория не найдена</h1>
          <p className="muted-note">
            Раздел «{categorySlug}» не существует. Выберите категорию из списка ниже или откройте полный каталог.
          </p>
          <div className="modal-actions-row">
            <Link className="btn-volt btn-volt--primary" to="/catalog">
              Перейти в каталог
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const categoryProducts = products.filter((p) => p.category === categoryInfo.id);

  return (
    <section className="container section-block section-block--last" aria-labelledby="cat-page-title">
      <nav className="breadcrumbs-bar" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link>
        <span aria-hidden="true"> / </span>
        <Link to="/catalog">Каталог</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{categoryInfo.label}</span>
      </nav>

      <div className="section-header-split">
        <div>
          <span className="eyebrow-tag">Страница категории</span>
          <h1 className="page-h1" id="cat-page-title">
            {categoryInfo.label}
          </h1>
          <p className="lead-paragraph">{categoryInfo.description}</p>
        </div>
        <Link className="btn-volt btn-volt--outline" to="/catalog">
          ← Все категории
        </Link>
      </div>

      <ProductList
        products={categoryProducts}
        loading={loading}
        error={error}
        onRetry={() => reloadProducts()}
      />
    </section>
  );
}
