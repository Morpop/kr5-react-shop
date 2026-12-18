import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ProductList } from '../components/ProductList';
import { SetupBuilder } from '../components/SetupBuilder';
import { assetUrl } from '../utils/assetUrl';

export function HomePage() {
  const { products, loading, error, reloadProducts } = useShop();
  const featured = products.slice(0, 4);

  return (
    <>
      <section className="hero-band" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow-tag">Магазин компьютерной техники и периферии</span>
            <h1 className="hero-title" id="hero-title">
              Собери свой продуктивный сетап
            </h1>
            <p className="hero-lead">
              Механические клавиатуры, ультралёгкие беспроводные мыши, наушники с активным
              шумоподавлением и 4K-мониторы с проверкой в магазине и официальной гарантией до 3 лет.
            </p>
            <div className="hero-cta-row">
              <Link className="btn-volt btn-volt--primary btn-volt--lg" to="/catalog">
                Перейти в каталог
              </Link>
              <Link className="btn-volt btn-volt--ghost-light btn-volt--lg" to="/about">
                О магазине
              </Link>
            </div>
          </div>

          <div className="hero-showcase-card">
            <p className="hero-showcase-card__tag">GOLDAnaBAlKE · хит продаж</p>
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
                <p className="hero-showcase-card__sub">Флагманская сборка · проверка в магазине</p>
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
          <Link className="text-arrow-link" to="/about">
            Подробнее о магазине и гарантии
          </Link>
        </div>

        <div className="pillars-grid">
          <article className="pillar-card">
            <span className="badge-pill badge-pill--violet">Ввод и контроль</span>
            <h3>Клавиатуры и мыши</h3>
            <p>
              Механические клавиатуры с многослойной шумоизоляцией Hot-Swap и беспроводные мыши весом 54 грамма.
            </p>
            <Link className="text-arrow-link" to="/category/peripherals">
              Смотреть периферию
            </Link>
          </article>

          <article className="pillar-card">
            <span className="badge-pill badge-pill--coral">Чистый звук</span>
            <h3>Аудио и стриминг</h3>
            <p>
              Наушники с гибридным ANC до −42 дБ для полной концентрации и студийные USB/XLR-микрофоны для записи и звонков.
            </p>
            <Link className="text-arrow-link" to="/category/audio">
              Выбрать аудио
            </Link>
          </article>

          <article className="pillar-card">
            <span className="badge-pill badge-pill--mint">Рабочая станция</span>
            <h3>Мониторы и ноутбуки</h3>
            <p>
              Откалиброванные 27-дюймовые 4K IPS-мониторы с питанием по USB-C 90 Вт и лёгкие металлические OLED-ультрабуки.
            </p>
            <Link className="text-arrow-link" to="/category/workstation">
              Собрать станцию
            </Link>
          </article>
        </div>
      </section>

      <section className="container section-block" aria-labelledby="featured-title">
        <div className="section-header-split">
          <div>
            <span className="eyebrow-tag">Лидеры продаж</span>
            <h2 className="section-h2" id="featured-title">
              Популярные устройства недели
            </h2>
          </div>
          <Link className="btn-volt btn-volt--outline" to="/catalog">
            Открыть весь каталог
          </Link>
        </div>

        <ProductList
          products={featured}
          loading={loading}
          error={error}
          onRetry={() => reloadProducts()}
        />
      </section>

      <section className="container section-block" aria-labelledby="builder-title">
        <div className="section-header-split">
          <div>
            <span className="eyebrow-tag">Интерактивный конструктор</span>
            <h2 className="section-h2" id="builder-title">
              Конфигуратор рабочего сетапа с выгодой 10%
            </h2>
          </div>
          <Link className="text-arrow-link" to="/catalog">
            Смотреть все устройства
          </Link>
        </div>

        <SetupBuilder />
      </section>

      <section className="container section-block section-block--last" aria-labelledby="promo-title">
        <div className="cta-strip">
          <div>
            <h2 className="section-h2" id="promo-title">
              Промокоды и выгодная комплектация заказа
            </h2>
            <p className="muted-note">
              Используйте коды <code>GOLD10</code> (−10%), <code>TECH15</code> (−15%) или{' '}
              <code>SETUP3000</code> (−3 000 ₽) при оформлении корзины.
            </p>
          </div>
          <div className="cta-strip__btns">
            <Link className="btn-volt btn-volt--primary" to="/order">
              Оформить заказ
            </Link>
            <Link className="btn-volt btn-volt--outline" to="/contacts">
              Адреса магазинов
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
