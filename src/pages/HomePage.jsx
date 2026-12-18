import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ProductList } from '../components/ProductList';
import { CATEGORIES } from '../utils/productUtils';
import { assetUrl } from '../utils/assetUrl';

export function HomePage() {
  const { products, loading, error, reloadProducts } = useShop();
  const featured = products.slice(0, 4);

  return (
    <>
      <section className="hero-band" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow-tag">КР №5 · React + Vite SPA</span>
            <h1 className="hero-title" id="hero-title">
              Собери свой продуктивный сетап в GOLDAnaBAlKE
            </h1>
            <p className="hero-lead">
              Механические клавиатуры Hot-Swap, ультралёгкие мыши, студийные наушники с ANC и 4K-мониторы
              с проверкой в магазине и официальной гарантией до 3 лет.
            </p>
            <div className="hero-cta-row">
              <Link className="btn-volt btn-volt--primary btn-volt--lg" to="/catalog">
                Открыть каталог
              </Link>
              <Link className="btn-volt btn-volt--ghost-light btn-volt--lg" to="/order">
                Оформить заявку
              </Link>
            </div>
          </div>

          <div className="hero-showcase-card">
            <p className="hero-showcase-card__tag">GOLDAnaBAlKE · Хит недели</p>
            <img
              className="hero-showcase-card__img"
              src={assetUrl('images/hero-setup-800.jpg')}
              alt="Современное рабочее место с 4K-монитором, механической клавиатурой, беспроводной мышью и наушниками"
              width={800}
              height={533}
            />
            <div className="hero-showcase-card__foot">
              <div>
                <span className="badge-pill badge-pill--violet">Официальная гарантия до 3 лет</span>
                <p className="hero-showcase-card__sub">Самовывоз за 30 минут · пр-т Вернадского, 78</p>
              </div>
              <p className="hero-showcase-card__price">от 5 400 ₽</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container section-block" aria-labelledby="categories-title">
        <div className="section-header-split">
          <div>
            <span className="eyebrow-tag">Направления каталога</span>
            <h2 className="section-h2" id="categories-title">
              Техника под любую задачу
            </h2>
          </div>
          <Link className="text-arrow-link" to="/catalog">
            Смотреть все {products.length || 8} устройств
          </Link>
        </div>

        <div className="pillars-grid">
          {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
            <article key={cat.id} className="pillar-card">
              <span className="badge-pill badge-pill--violet">Категория</span>
              <h3>{cat.label}</h3>
              <p>{cat.description}</p>
              <Link className="text-arrow-link" to={`/category/${cat.id}`}>
                Перейти в раздел →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="container section-block" aria-labelledby="featured-title">
        <div className="section-header-split">
          <div>
            <span className="eyebrow-tag">Популярные устройства</span>
            <h2 className="section-h2" id="featured-title">
              Лидеры продаж недели
            </h2>
          </div>
          <Link className="btn-volt btn-volt--outline" to="/catalog">
            Весь каталог
          </Link>
        </div>

        <ProductList
          products={featured}
          loading={loading}
          error={error}
          onRetry={() => reloadProducts()}
        />
      </section>

      <section className="container section-block section-block--last" aria-labelledby="promo-title">
        <div className="cta-strip">
          <div>
            <h2 className="section-h2" id="promo-title">
              Промокоды и скидка 10% за комплект в корзине
            </h2>
            <p className="muted-note">
              Добавьте 2+ товара в корзину для автоматической скидки −10% и примените коды{' '}
              <code>GOLD10</code>, <code>TECH15</code> или <code>SETUP3000</code>.
            </p>
          </div>
          <div className="cta-strip__btns">
            <Link className="btn-volt btn-volt--primary" to="/cart">
              Перейти в корзину
            </Link>
            <Link className="btn-volt btn-volt--outline" to="/order">
              Оставить заявку
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
