import { useState } from 'react';
import { Link } from 'react-router-dom';

export function ContactsPage() {
  const [question, setQuestion] = useState('');
  const [sentMessage, setSentMessage] = useState('');

  function handleSendQuestion(event) {
    event.preventDefault();
    const cleaned = question.trim();
    if (cleaned.length < 4) {
      setSentMessage('Пожалуйста, напишите ваш вопрос (минимум 4 символа).');
      return;
    }
    setSentMessage('Спасибо! Вопрос передан консультанту магазина — ответим в ближайшее время.');
    setQuestion('');
  }

  return (
    <>
      <section className="container section-block" aria-labelledby="contacts-page-title">
        <div className="section-header-split">
          <div>
            <span className="eyebrow-tag">Магазины, пункты выдачи и сервис</span>
            <h1 className="page-h1" id="contacts-page-title">
              Контакты GOLDAnaBAlKE
            </h1>
            <p className="lead-paragraph">
              Заходите протестировать устройства в наши розничные магазины в Москве рядом со станциями
              метро или свяжитесь с отделом продаж удобным способом.
            </p>
          </div>
          <Link className="btn-volt btn-volt--primary" to="/order">
            Оформить самовывоз
          </Link>
        </div>
      </section>

      <section className="container section-block" aria-labelledby="channels-title">
        <h2 className="visually-hidden" id="channels-title">
          Адреса и способы связи
        </h2>
        <div className="pillars-grid">
          <article className="surface-card info-list-card">
            <div className="device-card__top">
              <h3>Магазины в Москве</h3>
              <span className="badge-pill badge-pill--violet">Демо-зона</span>
            </div>
            <ul className="keyval-list">
              <li>
                <span>Пр-т Вернадского, 78</span>
                <strong>09:00–21:00</strong>
              </li>
              <li>
                <span>Ул. Стромынка, 20</span>
                <strong>10:00–20:00</strong>
              </li>
              <li>
                <span>Малая Пироговская, 1</span>
                <strong>10:00–20:00</strong>
              </li>
            </ul>
          </article>

          <article className="surface-card info-list-card">
            <div className="device-card__top">
              <h3>Прямая связь</h3>
              <span className="badge-pill badge-pill--mint">Без выходных</span>
            </div>
            <ul className="keyval-list">
              <li>
                <span>Телефон</span>
                <strong>
                  <a href="tel:+74952150778">+7 (495) 215-07-78</a>
                </strong>
              </li>
              <li>
                <span>Почта заказов</span>
                <strong>
                  <a href="mailto:hello@goldanabalke.ru">hello@goldanabalke.ru</a>
                </strong>
              </li>
              <li>
                <span>Сервисный отдел</span>
                <strong>
                  <a href="mailto:service@goldanabalke.ru">service@goldanabalke.ru</a>
                </strong>
              </li>
            </ul>
          </article>

          <article className="surface-card info-list-card">
            <div className="device-card__top">
              <h3>Доставка и выдача</h3>
              <span className="badge-pill badge-pill--coral">Быстро</span>
            </div>
            <ul className="keyval-list">
              <li>
                <span>Самовывоз из магазина</span>
                <strong>0 ₽ · 30 мин</strong>
              </li>
              <li>
                <span>Экспресс по Москве</span>
                <strong>890 ₽ · 2 часа</strong>
              </li>
              <li>
                <span>Бесплатная доставка</span>
                <strong>от 10 000 ₽</strong>
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section className="container section-block" aria-labelledby="map-section-title">
        <div className="map-split-grid">
          <div className="visit-card">
            <div>
              <span className="eyebrow-tag">Флагманский магазин</span>
              <h2 className="section-h2" id="map-section-title">
                Как нас найти у м. Юго-Западная
              </h2>
              <p className="visit-card__lead">
                Пять минут пешком от метро: открытый стенд переключателей, зона прослушивания
                наушников и выдача интернет-заказов.
              </p>
            </div>
            <address className="visit-card__addr">
              <strong>г. Москва, проспект Вернадского, 78</strong>
              <span>Ежедневно с 09:00 до 21:00 без перерывов</span>
              <a href="tel:+74952150778">+7 (495) 215-07-78</a>
            </address>
            <a
              className="btn-volt btn-volt--light"
              href="https://yandex.ru/maps/?ll=37.480000%2C55.669900&mode=routes&rtext=~55.669900%2C37.480000&rtt=auto&z=16"
              target="_blank"
              rel="noopener noreferrer"
            >
              Построить маршрут на карте
            </a>
          </div>

          <div className="map-embed-card">
            <iframe
              src="https://yandex.ru/map-widget/v1/?ll=37.480000%2C55.669900&z=16&pt=37.480000%2C55.669900%2Cpm2rdm"
              width={960}
              height={460}
              loading="lazy"
              title="Флагманский магазин GOLDAnaBAlKE на карте Москвы"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section
        className="container section-block section-block--last"
        aria-labelledby="contacts-feedback-title"
      >
        <div className="surface-card contacts-feedback-box">
          <div>
            <span className="eyebrow-tag">Прямая связь с консультантом</span>
            <h2 className="section-h2" id="contacts-feedback-title">
              Остались вопросы по наличию или совместимости?
            </h2>
            <p className="muted-note">
              Напишите вопрос ниже — специалист магазина подскажет наличие в зале и совместимость с
              вашей техникой.
            </p>
          </div>
          <form className="promo-inline-row" onSubmit={handleSendQuestion}>
            <label className="visually-hidden" htmlFor="contacts-question">
              Ваш вопрос консультанту
            </label>
            <input
              id="contacts-question"
              className="field-input"
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Например: есть ли Key Pro 75% в наличии на Вернадского?"
            />
            <button type="submit" className="btn-volt btn-volt--primary">
              Отправить вопрос
            </button>
          </form>
          {sentMessage && (
            <p className="status-banner status-banner--success" role="status">
              {sentMessage}
            </p>
          )}
        </div>
      </section>
    </>
  );
}
