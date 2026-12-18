import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { formatPrice, getAvailabilityLabel } from '../utils/productUtils';

export function ProductCard({ product }) {
  const { cart, favorites, addToCart, toggleFavorite } = useShop();
  const isFavorite = favorites.includes(Number(product.id));
  const cartEntry = cart.find((item) => Number(item.productId) === Number(product.id));

  return (
    <article className={`device-card${!product.inStock ? ' device-card--out' : ''}`}>
      <Link
        className="device-card__media"
        to={`/catalog/${product.id}`}
        aria-label={`Открыть страницу товара ${product.name}`}
      >
        <img
          className="device-card__img"
          src={product.image}
          alt={product.imageAlt || product.name}
          width={800}
          height={533}
          loading="lazy"
        />
      </Link>

      <div className="device-card__body">
        <div className="device-card__top">
          <span className={`badge-pill badge-pill--${product.badgeTone || 'violet'}`}>
            {product.badge}
          </span>
          <button
            type="button"
            className={`fav-heart-btn${isFavorite ? ' is-active' : ''}`}
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? `Убрать из избранного: ${product.name}`
                : `Добавить в избранное: ${product.name}`
            }
            onClick={() => toggleFavorite(product.id)}
          >
            {isFavorite ? '♥' : '♡'}
          </button>
        </div>

        <p className="device-card__cat">
          <Link to={`/category/${product.category}`}>{product.categoryLabel}</Link> · ★ {product.rating.toFixed(1)}
        </p>

        <h3 className="device-card__title">
          <Link to={`/catalog/${product.id}`}>{product.name}</Link>
        </h3>

        <p className="device-card__desc">{product.summary}</p>

        <p className={`stock-status${product.inStock ? ' stock-status--in' : ' stock-status--out'}`}>
          {getAvailabilityLabel(product)}
        </p>

        <div className="device-card__price-row">
          <span className="device-card__price">{formatPrice(product.price)}</span>
          {product.oldPrice && <s className="device-card__old">{formatPrice(product.oldPrice)}</s>}
        </div>

        <div className="device-card__actions">
          <Link className="btn-volt btn-volt--outline btn-volt--sm" to={`/catalog/${product.id}`}>
            Подробнее
          </Link>

          {product.inStock ? (
            <button
              type="button"
              className="btn-volt btn-volt--primary btn-volt--sm"
              onClick={() => addToCart(product.id, 1)}
            >
              {cartEntry ? `В корзине (${cartEntry.qty})` : 'В корзину'}
            </button>
          ) : (
            <button type="button" className="btn-volt btn-volt--disabled btn-volt--sm" disabled>
              Нет в наличии
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
