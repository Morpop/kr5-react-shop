import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/assetUrl';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-three-col">
          <div className="footer-col footer-col--brand">
            <Link className="footer-logo-row" to="/">
              <img
                className="footer-logo-row__graphic"
                src={assetUrl('images/dexter-stencil.png')}
                alt="Логотип магазина GOLDAnaBAlKE"
                width={48}
                height={48}
              />
              <span className="footer-logo-row__wordmark">GOLDAnaBAlKE</span>
            </Link>
            <p className="footer-slogan">
              Надёжная компьютерная техника и периферия для продуктивной работы, творчества и ярких побед.
            </p>
          </div>

          <nav className="footer-col footer-col--nav" aria-label="Разделы сайта в подвале">
            <h2 className="footer-heading">Разделы сайта</h2>
            <ul className="footer-nav-list">
              <li>
                <Link className="footer-nav-link" to="/">
                  Главная
                </Link>
              </li>
              <li>
                <Link className="footer-nav-link" to="/catalog">
                  Каталог техники
                </Link>
              </li>
              <li>
                <Link className="footer-nav-link" to="/favorites">
                  Избранное
                </Link>
              </li>
              <li>
                <Link className="footer-nav-link" to="/order">
                  Оформление заявки
                </Link>
              </li>
              <li>
                <Link className="footer-nav-link" to="/cart">
                  Корзина
                </Link>
              </li>
            </ul>
          </nav>

          <div className="footer-col footer-col--contacts">
            <h2 className="footer-heading">Контактные данные</h2>
            <address className="footer-address">
              <ul className="footer-contacts-list">
                <li>
                  <span>📍 г. Москва, пр-т Вернадского, 78</span>
                </li>
                <li>
                  <a href="tel:+74952150778">📞 +7 (495) 215-07-78</a>
                </li>
                <li>
                  <span>🕒 Ежедневно с 09:00 до 21:00</span>
                </li>
                <li>
                  <a href="mailto:hello@goldanabalke.ru">✉ hello@goldanabalke.ru</a>
                </li>
              </ul>
            </address>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">© 2026 Все права защищены · GOLDAnaBAlKE (КР №5 React SPA)</p>
        </div>
      </div>
    </footer>
  );
}
