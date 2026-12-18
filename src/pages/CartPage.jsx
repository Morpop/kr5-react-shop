import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { PROMO_CODES, formatPrice } from '../utils/productUtils';

export function CartPage() {
  const {
    loading,
    cartTotals,
    promoCode,
    setPromoCode,
    updateCartQty,
    removeFromCart,
    clearCart,
  } = useShop();

  const [promoInput, setPromoInput] = useState(promoCode || '');
  const [promoMessage, setPromoMessage] = useState('');

  function handleApplyPromo(event) {
    event.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) {
      setPromoCode('');
      setPromoMessage('Промокод сброшен.');
      return;
    }
    if (PROMO_CODES[cleaned]) {
      setPromoCode(cleaned);
      setPromoMessage(`Применён промокод: ${PROMO_CODES[cleaned].label}`);
    } else {
      setPromoCode('');
      setPromoMessage('Промокод не найден. Попробуйте GOLD10, TECH15 или SETUP3000.');
    }
  }

  return (
    <section className="container section-block section-block--last" aria-labelledby="cart-title">
      <div className="section-header-split">
        <div>
          <span className="eyebrow-tag">Состояние корзины · localStorage</span>
          <h1 className="page-h1" id="cart-title">
            Корзина покупок ({cartTotals.totalQty})
          </h1>
          <p className="lead-paragraph">
            Управляйте количеством товаров, получайте автоматическую скидку −10% за комплект из 2+ позиций и применяйте промокоды.
          </p>
        </div>
        <Link className="btn-volt btn-volt--outline" to="/catalog">
          ← Продолжить покупки
        </Link>
      </div>

      {loading ? (
        <div className="surface-card">Загрузка корзины...</div>
      ) : cartTotals.items.length === 0 ? (
        <div className="state-card">
          <h2>Ваша корзина пуста</h2>
          <p className="muted-note">
            Добавьте устройства из каталога — выбранные позиции автоматически сохранятся в браузере.
          </p>
          <Link className="btn-volt btn-volt--primary" to="/catalog">
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items-col">
            {cartTotals.items.map(({ product, qty, lineTotal }) => (
              <article key={product.id} className="cart-item-card">
                <img
                  className="cart-item-card__img"
                  src={product.image}
                  alt={product.imageAlt || product.name}
                  width={120}
                  height={80}
                />

                <div className="cart-item-card__info">
                  <Link className="cart-item-card__title" to={`/catalog/${product.id}`}>
                    {product.name}
                  </Link>
                  <p className="muted-note">
                    {product.categoryLabel} · {formatPrice(product.price)} / шт.
                  </p>
                </div>

                <div className="qty-stepper" role="group" aria-label={`Количество: ${product.shortName}`}>
                  <button
                    type="button"
                    className="qty-stepper__btn"
                    aria-label="Уменьшить количество"
                    onClick={() => updateCartQty(product.id, -1)}
                  >
                    −
                  </button>
                  <span className="qty-stepper__val">{qty}</span>
                  <button
                    type="button"
                    className="qty-stepper__btn"
                    aria-label="Увеличить количество"
                    onClick={() => updateCartQty(product.id, 1)}
                  >
                    +
                  </button>
                </div>

                <strong className="cart-item-card__sum">{formatPrice(lineTotal)}</strong>

                <button
                  type="button"
                  className="btn-volt btn-volt--ghost btn-volt--sm"
                  aria-label={`Удалить ${product.shortName} из корзины`}
                  onClick={() => removeFromCart(product.id)}
                >
                  Удалить
                </button>
              </article>
            ))}

            <div className="modal-actions-row">
              <button type="button" className="btn-volt btn-volt--ghost" onClick={clearCart}>
                Очистить корзину
              </button>
            </div>
          </div>

          <aside className="cart-summary-col">
            <form className="surface-card promo-card" onSubmit={handleApplyPromo}>
              <label className="field-label" htmlFor="cart-promo-input">
                Промокод на скидку
              </label>
              <div className="promo-inline-row">
                <input
                  id="cart-promo-input"
                  className="field-input"
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="GOLD10, TECH15, SETUP3000"
                />
                <button type="submit" className="btn-volt btn-volt--outline">
                  Применить
                </button>
              </div>
              <small className="promo-hint" aria-live="polite">
                {promoMessage ||
                  (cartTotals.promoApplied
                    ? `Активен: ${cartTotals.promoApplied.label}`
                    : 'Доступные промокоды: GOLD10 (−10%), TECH15 (−15%), SETUP3000 (−3 000 ₽)')}
              </small>
            </form>

            <div className="calc-box">
              <h2 className="calc-box__heading">Итог заказа</h2>
              <div className="calc-box__row">
                <span>Товары ({cartTotals.totalQty} шт.):</span>
                <strong>{formatPrice(cartTotals.subtotal)}</strong>
              </div>
              {cartTotals.bundleDiscount > 0 && (
                <div className="calc-box__row calc-box__row--discount">
                  <span>Скидка за комплект (2+ товара):</span>
                  <strong>−{formatPrice(cartTotals.bundleDiscount)}</strong>
                </div>
              )}
              {cartTotals.promoDiscount > 0 && (
                <div className="calc-box__row calc-box__row--discount">
                  <span>Промокод ({cartTotals.promoApplied?.code}):</span>
                  <strong>−{formatPrice(cartTotals.promoDiscount)}</strong>
                </div>
              )}
              <div className="calc-box__total">
                <span>Итого к оплате:</span>
                <strong className="calc-box__sum">{formatPrice(cartTotals.total)}</strong>
              </div>
              <Link
                className="btn-volt btn-volt--light btn-volt--full"
                to={`/order?product=${encodeURIComponent('Заказ из корзины')}`}
              >
                Перейти к оформлению заявки
              </Link>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
