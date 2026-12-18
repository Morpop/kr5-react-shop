import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ProductList } from '../components/ProductList';

export function FavoritesPage() {
  const { products, favorites, loading, error, reloadProducts } = useShop();
  const favProducts = products.filter((p) => favorites.includes(Number(p.id)));

  return (
    <section className="container section-block section-block--last" aria-labelledby="fav-title">
      <div className="section-header-split">
        <div>
          <span className="eyebrow-tag">Сохранённые устройства (localStorage)</span>
          <h1 className="page-h1" id="fav-title">
            Избранное ({favProducts.length})
          </h1>
          <p className="lead-paragraph">
            Товары, отмеченные сердечком в каталоге, сохраняются в браузере и остаются доступны после перезагрузки страницы.
          </p>
        </div>
        <Link className="btn-volt btn-volt--primary" to="/catalog">
          Открыть каталог
        </Link>
      </div>

      <ProductList
        products={favProducts}
        loading={loading}
        error={error}
        onRetry={() => reloadProducts()}
        emptyTitle="В избранном пока пусто"
        emptyDescription="Отмечайте понравившиеся устройства в каталоге кнопкой сердечка, чтобы быстро к ним вернуться."
      />
    </section>
  );
}
