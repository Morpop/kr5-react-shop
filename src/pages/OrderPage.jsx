import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { submitOrderRequest } from '../api/productsApi';
import { useShop } from '../context/ShopContext';
import { FormField } from '../components/FormField';
import { validateOrderForm } from '../utils/formValidation';
import { formatPrice } from '../utils/productUtils';

const DRAFT_KEY = 'kr5-goldanabalke-order-draft';

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  topic: '',
  comment: '',
  consent: false,
};

function readDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return EMPTY_FORM;
    const parsed = JSON.parse(raw);
    return {
      name: String(parsed.name || ''),
      email: String(parsed.email || ''),
      phone: String(parsed.phone || ''),
      topic: String(parsed.topic || ''),
      comment: String(parsed.comment || ''),
      consent: Boolean(parsed.consent),
    };
  } catch {
    return EMPTY_FORM;
  }
}

export function OrderPage() {
  const { products, cartTotals, orders, recordOrder, clearCart } = useShop();
  const [searchParams] = useSearchParams();
  const preselectedProduct = searchParams.get('product') || '';

  const [form, setForm] = useState(() => {
    const draft = readDraft();
    return preselectedProduct ? { ...draft, topic: preselectedProduct } : draft;
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedOrder, setSubmittedOrder] = useState(null);

  useEffect(() => {
    if (preselectedProduct) {
      setForm((prev) => ({ ...prev, topic: preselectedProduct }));
    }
  }, [preselectedProduct]);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
    } catch {
      // ignore storage errors
    }
  }, [form]);

  const topicOptions = useMemo(() => {
    const base = [
      { value: '', label: '— Выберите устройство или тему заявки —' },
      { value: 'Заказ из корзины', label: `Заказ из корзины (${cartTotals.totalQty} шт. · ${formatPrice(cartTotals.total)})` },
      { value: 'Консультация по сборке сетапа', label: 'Консультация по сборке рабочего сетапа' },
    ];
    const productOpts = products.map((p) => ({
      value: p.name,
      label: `${p.name} — ${formatPrice(p.price)}`,
    }));
    return [...base, ...productOpts];
  }, [products, cartTotals.totalQty, cartTotals.total]);

  function handleFieldChange(field) {
    return (event) => {
      const nextValue = field === 'consent' ? event.target.checked : event.target.value;
      setForm((prev) => ({ ...prev, [field]: nextValue }));
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    };
  }

  function handleClearDraft() {
    setForm(EMPTY_FORM);
    setErrors({});
    setSubmitError('');
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // ignore
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError('');

    const validationErrors = validateOrderForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const created = await submitOrderRequest({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        topic: form.topic,
        comment: form.comment.trim(),
        cartTotal: cartTotals.total,
      });
      setSubmittedOrder(created);
      recordOrder(created);
      if (form.topic === 'Заказ из корзины' && cartTotals.items.length > 0) {
        clearCart();
      }
      setForm(EMPTY_FORM);
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {
        // ignore
      }
    } catch (err) {
      setSubmitError(err.message || 'Не удалось отправить заявку. Попробуйте снова.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="container section-block section-block--last" aria-labelledby="order-title">
      <div className="order-two-col">
        <div className="order-info-col">
          <span className="eyebrow-tag">Онлайн-заявка · Controlled Form</span>
          <h1 className="page-h1" id="order-title">
            Оформление заявки на покупку
          </h1>
          <p className="lead-paragraph">
            Укажите контактные данные и интересующее устройство. Черновик автоматически сохраняется в{' '}
            <code>localStorage</code> и очищается после успешной отправки.
          </p>

          <div className="surface-card order-contact-card">
            <h2 className="section-h3">Магазин и пункт выдачи</h2>
            <p className="muted-note">📍 г. Москва, пр-т Вернадского, 78</p>
            <p className="muted-note">📞 +7 (495) 215-07-78 · Ежедневно 09:00–21:00</p>
            <Link className="btn-volt btn-volt--outline btn-volt--sm" to="/cart">
              Корзина ({cartTotals.totalQty} шт. · {formatPrice(cartTotals.total)})
            </Link>
          </div>

          {orders.length > 0 && (
            <div className="surface-card order-history-card">
              <h2 className="section-h3">Последние заявки ({orders.length})</h2>
              <ul className="order-history-list">
                {orders.slice(0, 4).map((ord) => (
                  <li key={ord.id}>
                    <strong>{ord.id}</strong> · {ord.topic}
                    <small>{ord.createdAt}</small>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <form className="surface-card order-form" onSubmit={handleSubmit} noValidate>
          <FormField
            id="order-name"
            label="Имя и фамилия"
            value={form.name}
            onChange={handleFieldChange('name')}
            error={errors.name}
            placeholder="Дмитрий Явдощук"
            required
          />

          <FormField
            id="order-email"
            label="Электронная почта"
            type="email"
            value={form.email}
            onChange={handleFieldChange('email')}
            error={errors.email}
            placeholder="student@example.ru"
            required
          />

          <FormField
            id="order-phone"
            label="Телефон"
            type="tel"
            value={form.phone}
            onChange={handleFieldChange('phone')}
            error={errors.phone}
            placeholder="+7 (999) 123-45-67"
            required
          />

          <FormField
            id="order-topic"
            label="Товар или тема заявки"
            as="select"
            value={form.topic}
            onChange={handleFieldChange('topic')}
            error={errors.topic}
            options={topicOptions}
            required
          />

          <div className="order-form__wide">
            <FormField
              id="order-comment"
              label="Комментарий к заявке"
              as="textarea"
              rows={4}
              value={form.comment}
              onChange={handleFieldChange('comment')}
              error={errors.comment}
              placeholder="Укажите желаемое время самовывоза, адрес доставки или вопросы по совместимости..."
            />
          </div>

          <div className="order-form__wide">
            <label className="check-row" htmlFor="order-consent">
              <input
                id="order-consent"
                type="checkbox"
                checked={form.consent}
                onChange={handleFieldChange('consent')}
              />
              <span>Я согласен на обработку персональных данных для оформления заявки *</span>
            </label>
            {errors.consent && (
              <span className="field-error" role="alert">
                {errors.consent}
              </span>
            )}
          </div>

          {submitError && (
            <div className="order-form__wide">
              <p className="status-banner status-banner--error" role="alert">
                {submitError}
              </p>
            </div>
          )}

          {submittedOrder && (
            <div className="order-form__wide">
              <div className="status-banner status-banner--success" role="status">
                <strong>Заявка {submittedOrder.id} успешно подготовлена!</strong>
                <p>
                  {submittedOrder.name}, мы получили заявку по теме «{submittedOrder.topic}» и свяжемся по номеру{' '}
                  {submittedOrder.phone}.
                </p>
              </div>
            </div>
          )}

          <div className="order-form__wide modal-actions-row">
            <button type="submit" className="btn-volt btn-volt--primary" disabled={submitting}>
              {submitting ? 'Отправка заявки...' : 'Отправить заявку'}
            </button>
            <button
              type="button"
              className="btn-volt btn-volt--ghost"
              onClick={handleClearDraft}
              disabled={submitting}
            >
              Очистить черновик
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
