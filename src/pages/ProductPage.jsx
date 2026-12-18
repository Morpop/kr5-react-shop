import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { formatPrice, getAvailabilityLabel } from '../utils/productUtils';

export function ProductPage() {
  const { productId } = useParams();
  const { products, cart, favorites, addToCart, toggleFavorite } = useShop();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryToken, setRetryToken] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function fetchOne() {
      setLoading(true);
      setError('');
      try {
        const found = await getProductById(productId, { signal: controller.signal });
        if (active) {
          setProduct(found);
        }
      } catch (err) {
        if (err.name === 'AbortError' || !active) return;
        setError(err.message || 'Не удалось загрузить карточку товара.');
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchOne();

    return () => {
      active = false;
      controller.abort();
    };
  }, [productId, retryToken]);

  if (loading) {
    return (
      <section className="container section-block section-block--last" aria-busy="true">
        <div className="surface-card">
          <div className="skeleton-box skeleton-line skeleton-line--short" />
          <div className="skeleton-box skeleton-line skeleton-line--title" />
          <div className="skeleton-box skeleton-hero" />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="container section-block section-block--last">
        <div className="state-card state-card--error" role="alert">
          <h1>Ошибка загрузки товара</h1>
          <p>{error}</p>
          <div className="modal-actions-row">
            <button
              type="button"
              className="btn-volt btn-volt--primary"
              onClick={() => setRetryToken((n) => n + 1)}
            >
              Повторить загрузку
            </button>
            <Link className="btn-volt btn-volt--outline" to="/catalog">
              Вернуться в каталог
            </Link>
          </div>
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="container section-block section-block--last">
        <div className="state-card">
          <span className="eyebrow-tag">Код товара: {productId}</span>
          <h1 className="page-h1">Товар не найден</h1>
          <p className="lead-paragraph">
            Устройство с идентификатором «{productId}» отсутствует в каталоге или было снято с продажи.
          </p>
          <div className="modal-actions-row">
            <Link className="btn-volt btn-volt--primary" to="/catalog">
              Вернуться в каталог
            </Link>
            <Link className="btn-volt btn-volt--outline" to="/">
              На главную
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const isFavorite = favorites.includes(Number(product.id));
  const cartEntry = cart.find((item) => Number(item.productId) === Number(product.id));
  const related = products.filter((p) => Number(p.id) !== Number(product.id)).slice(0, 4);

  return (
    <section className="container section-block section-block--last">
      <div className="product-page-flow">
        <nav className="breadcrumbs-bar" aria-label="Хлебные крошки">
          <Link to="/">Главная</Link>
          <span aria-hidden="true"> / </span>
          <Link to="/catalog">Каталог</Link>
          <span aria-hidden="true"> / </span>
          <Link to={`/category/${product.category}`}>{product.categoryLabel}</Link>
          <span aria-hidden="true"> / </span>
          <span aria-current="page">{product.shortName}</span>
        </nav>

        <div className="product-hero-grid">
          <div className="product-media-card">
            <img
              className="product-media-card__img"
              src={product.imageLarge || product.image}
              alt={product.imageAlt || product.name}
              width={1200}
              height={800}
            />
          </div>

          <div className="product-summary-panel">
            <div className="device-card__top">
              <span className={`badge-pill badge-pill--${product.badgeTone || 'violet'}`}>
                {product.badge}
              </span>
              <button
                type="button"
                className={`fav-heart-btn${isFavorite ? ' is-active' : ''}`}
                aria-pressed={isFavorite}
                aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
                onClick={() => toggleFavorite(product.id)}
              >
                {isFavorite ? '♥' : '♡'}
              </button>
            </div>

            <h1 className="page-h1">{product.name}</h1>
            <p className="lead-paragraph">{product.description}</p>

            <div className="specs-mini-grid">
              <div className="specs-mini-card">
                <span>Категория</span>
                <strong>{product.categoryLabel}</strong>
              </div>
              <div className="specs-mini-card">
                <span>Рейтинг покупателей</span>
                <strong>★ {product.rating.toFixed(1)} / 5.0</strong>
              </div>
              <div className="specs-mini-card">
                <span>Статус наличия</span>
                <strong>{getAvailabilityLabel(product)}</strong>
              </div>
              <div className="specs-mini-card">
                <span>Официальная гарантия</span>
                <strong>{product.warranty}</strong>
              </div>
            </div>

            <div className="product-buy-bar">
              <div>
                <span className="product-buy-bar__price">{formatPrice(product.price)}</span>
                {product.oldPrice && (
                  <s className="device-card__old">{formatPrice(product.oldPrice)}</s>
                )}
              </div>

              <div className="product-buy-bar__btns">
                {product.inStock ? (
                  <button
                    type="button"
                    className="btn-volt btn-volt--primary"
                    onClick={() => addToCart(product.id, 1)}
                  >
                    {cartEntry ? `В корзине (${cartEntry.qty}) · +1` : 'Добавить в корзину'}
                  </button>
                ) : (
                  <button type="button" className="btn-volt btn-volt--disabled" disabled>
                    Нет в наличии
                  </button>
                )}

                <Link
                  className="btn-volt btn-volt--outline"
                  to={`/order?product=${encodeURIComponent(product.name)}`}
                >
                  Оформить заявку
                </Link>

                <Link className="btn-volt btn-volt--ghost" to="/catalog">
                  ← Назад в каталог
                </Link>
              </div>
            </div>
          </div>
        </div>

        {Array.isArray(product.specs) && product.specs.length > 0 && (
          <div className="surface-card">
            <h2 className="section-h2">Технические характеристики</h2>
            <div className="table-wrapper" tabIndex={0}>
              <table className="product-table">
                <thead>
                  <tr>
                    <th scope="col">Параметр</th>
                    <th scope="col">Значение</th>
                  </tr>
                </thead>
                <tbody>
                  {product.specs.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {related.length > 0 && (
          <section aria-labelledby="related-title">
            <div className="section-header-split">
              <div>
                <span className="eyebrow-tag">Смотрите также</span>
                <h2 className="section-h2" id="related-title">
                  Другие товары каталога
                </h2>
              </div>
              <Link className="btn-volt btn-volt--outline" to="/catalog">
                Весь каталог
              </Link>
            </div>
            <div className="products-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}
