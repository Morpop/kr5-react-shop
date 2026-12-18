import { useState } from 'react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/assetUrl';

const REVIEWS = [
  {
    id: 'r1',
    score: '5,0',
    author: 'Максим Р., Москва',
    meta: 'Клавиатура Key Pro 75% + мышь Pulse Air · ноябрь 2026',
    quote:
      'Заехал в магазин на проспекте Вернадского, вживую сравнил ход клавиш на демо-стенде и сразу забрал комплект. Сборка монолитная, звук клавиш очень тихий и приятный.',
  },
  {
    id: 'r2',
    score: '5,0',
    author: 'Екатерина М., продуктовый дизайнер',
    meta: 'Монитор 27" Clarity 4K USB-C · октябрь 2026',
    quote:
      'Подключила рабочий ноутбук одним кабелем USB-C — и картинка 4K идеально чёткая, и питание 90 Вт сразу идёт. При выдаче в магазине бесплатно проверили матрицу.',
  },
  {
    id: 'r3',
    score: '4,9',
    author: 'Даниил В., автор подкастов',
    meta: 'Наушники Studio ANC Max + микрофон Broadcast Cast · сентябрь 2026',
    quote:
      'Динамический микрофон отлично подошёл для домашнего кабинета без акустической подготовки: голос звучит плотно и чисто, без комнатного эха и фонового шума.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Можно ли протестировать клавиатуры, мыши и наушники перед покупкой?',
    a: 'Да! В нашем флагманском магазине GOLDAnaBAlKE на проспекте Вернадского, 78 открыта демо-зона со стендами переключателей, мышей, микрофонов и 4K-мониторов.',
  },
  {
    q: 'Как работают промокоды и скидка в Конфигураторе сетапа?',
    a: 'При сборке комплекта из 2 и более устройств автоматически начисляется выгода 10%, а в корзине можно дополнительно применить коды GOLD10, TECH15 или SETUP3000.',
  },
  {
    q: 'Как работает официальная гарантия от магазина?',
    a: 'При любом заводском браке в течение гарантийного срока (от 24 до 36 месяцев) мы бесплатно меняем устройство на новое или проводим экспресс-диагностику за 24 часа в собственном сервисном центре.',
  },
  {
    q: 'Как быстро можно забрать заказ самовывозом?',
    a: 'Интернет-заказ готов к выдаче в магазине на проспекте Вернадского, 78 уже через 30 минут после подтверждения.',
  },
];

export function AboutPage() {
  const [slide, setSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const currentReview = REVIEWS[slide] || REVIEWS[0];

  return (
    <>
      <section className="container section-block" aria-labelledby="about-title">
        <div className="product-hero-grid">
          <div>
            <span className="eyebrow-tag">История и стандарты GOLDAnaBAlKE</span>
            <h1 className="page-h1" id="about-title">
              Магазин техники, созданный вокруг удобного рабочего места
            </h1>
            <p className="lead-paragraph">
              Мы отбираем только те клавиатуры, мыши, мониторы и аудиоустройства, которыми пользуемся
              сами в ежедневной работе. Каждая партия проходит ручную предпродажную проверку в нашем
              магазине в Москве.
            </p>
            <div className="hero-cta-row">
              <Link className="btn-volt btn-volt--primary" to="/catalog">
                Смотреть устройства
              </Link>
              <Link className="btn-volt btn-volt--outline" to="/contacts">
                Адреса магазинов
              </Link>
            </div>
          </div>

          <figure className="framed-figure">
            <img
              src={assetUrl('images/store-showroom-800.jpg')}
              alt="Команда специалистов GOLDAnaBAlKE тестирует ноутбуки и компьютерную периферию в зале магазина"
              width={800}
              height={533}
            />
            <figcaption>
              Демо-зона и стенд проверки техники GOLDAnaBAlKE на пр-те Вернадского, 78
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="container section-block" aria-labelledby="stats-title">
        <h2 className="visually-hidden" id="stats-title">
          Ключевые показатели магазина
        </h2>
        <div className="stats-four-grid">
          <div className="stat-tile">
            <strong>2 400+</strong>
            <span>собранных рабочих и игровых комплектов для наших клиентов</span>
          </div>
          <div className="stat-tile">
            <strong>24–36 мес.</strong>
            <span>прямой гарантии с экспресс-заменой в собственном сервисе</span>
          </div>
          <div className="stat-tile">
            <strong>30 минут</strong>
            <span>готовность интернет-заказа к выдаче в магазине без очереди</span>
          </div>
          <div className="stat-tile">
            <strong>0 битых пикселей</strong>
            <span>бесплатная проверка матриц мониторов и ноутбуков при покупке</span>
          </div>
        </div>
      </section>

      <section className="container section-block" aria-labelledby="why-title">
        <div className="section-header-split">
          <div>
            <span className="eyebrow-tag">Преимущества сервиса</span>
            <h2 className="section-h2" id="why-title">
              Почему покупатели выбирают GOLDAnaBAlKE
            </h2>
          </div>
          <Link className="text-arrow-link" to="/order">
            Перейти к оформлению заказа
          </Link>
        </div>

        <div className="pillars-grid">
          <article className="pillar-card">
            <h3>Открытая демо-зона</h3>
            <p>
              Сравните тактильный отклик переключателей, посадку наушников и вес мышей вживую в зале
              магазина перед покупкой.
            </p>
          </article>
          <article className="pillar-card">
            <h3>Честная прямая гарантия</h3>
            <p>
              Сервисное обслуживание от 2 до 3 лет без сложных бюрократических проверок и с быстрой
              подменой устройства.
            </p>
          </article>
          <article className="pillar-card">
            <h3>Инженерная экспертиза</h3>
            <p>
              Специалисты магазина помогают подобрать совместимый кабель USB-C, док-станцию или
              настольный кронштейн под ваши задачи.
            </p>
          </article>
        </div>
      </section>

      <section
        className="container section-block section-block--last"
        aria-label="Отзывы и частые вопросы"
      >
        <div className="about-interactive-stack">
          <div className="surface-card reviews-carousel">
            <div className="section-header-split">
              <div>
                <span className="eyebrow-tag">Проверенные покупки</span>
                <h2 className="section-h2">Отзывы наших покупателей</h2>
              </div>
              <span className="badge-pill badge-pill--amber">Средняя оценка 4,9 из 5</span>
            </div>

            <article className="review-card-body" aria-live="polite">
              <span className="badge-pill badge-pill--violet">★ {currentReview.score} / 5,0</span>
              <blockquote className="review-quote">«{currentReview.quote}»</blockquote>
              <p className="review-author">
                <strong>{currentReview.author}</strong>
                <span> · {currentReview.meta}</span>
              </p>
            </article>

            <div className="carousel-controls-row">
              <div className="carousel-dots" role="group" aria-label="Переключение отзывов">
                {REVIEWS.map((r, idx) => (
                  <button
                    key={r.id}
                    type="button"
                    className={`carousel-dot${idx === slide ? ' is-active' : ''}`}
                    aria-label={`Отзыв ${idx + 1}`}
                    onClick={() => setSlide(idx)}
                  />
                ))}
              </div>
              <div className="modal-actions-row">
                <button
                  type="button"
                  className="btn-volt btn-volt--outline btn-volt--sm"
                  onClick={() => setSlide((slide - 1 + REVIEWS.length) % REVIEWS.length)}
                >
                  Предыдущий
                </button>
                <button
                  type="button"
                  className="btn-volt btn-volt--primary btn-volt--sm"
                  onClick={() => setSlide((slide + 1) % REVIEWS.length)}
                >
                  Следующий
                </button>
              </div>
            </div>
          </div>

          <div className="surface-card">
            <span className="eyebrow-tag">Ответы на вопросы</span>
            <h2 className="section-h2">Частые вопросы о магазине и гарантии</h2>
            <div className="faq-accordion">
              {FAQ_ITEMS.map((faq, idx) => {
                const expanded = openFaq === idx;
                return (
                  <div key={faq.q} className={`faq-card${expanded ? ' is-open' : ''}`}>
                    <button
                      type="button"
                      className="faq-card__trigger"
                      aria-expanded={expanded}
                      onClick={() => setOpenFaq(expanded ? -1 : idx)}
                    >
                      <span>{faq.q}</span>
                      <span className="faq-card__sign" aria-hidden="true">
                        {expanded ? '−' : '+'}
                      </span>
                    </button>
                    {expanded && <p className="faq-card__answer">{faq.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
