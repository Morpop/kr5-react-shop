import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { assetUrl } from '../utils/assetUrl';

export function Header() {
  const { cartCount, favorites, theme, toggleTheme } = useShop();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { to: '/', label: 'Главная', end: true },
    { to: '/catalog', label: 'Каталог' },
    { to: '/about', label: 'О магазине' },
    { to: '/contacts', label: 'Контакты' },
    { to: '/order', label: 'Оформление заказа' },
  ];

  return (
    <header className="site-header-wrap">
      <div className="topbar">
        <div className="container topbar__inner">
          <Link className="brand-link" to="/" onClick={() => setMenuOpen(false)}>
            <img
              className="brand-link__logo"
              src={assetUrl('images/dexter-stencil.png')}
              alt="Логотип магазина GOLDAnaBAlKE"
              width={44}
              height={44}
            />
            <span className="brand-link__text">
              <strong className="brand-link__name">GOLDAnaBAlKE</strong>
              <span className="brand-link__sub">Магазин компьютерной техники и периферии</span>
            </span>
          </Link>
          <p className="topbar__info">г. Москва, пр-т Вернадского, 78 · Ежедневно 09:00–21:00</p>
        </div>
      </div>

      <nav className="main-navbar" aria-label="Основная навигация">
        <div className="container main-navbar__inner">
          <button
            type="button"
            className="burger-btn"
            aria-expanded={menuOpen}
            aria-controls="spa-primary-nav"
            aria-label={menuOpen ? 'Закрыть меню навигации' : 'Открыть меню навигации'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={`burger-btn__lines${menuOpen ? ' is-open' : ''}`} />
          </button>

          <ul id="spa-primary-nav" className={`nav-links${menuOpen ? ' is-open' : ''}`}>
            {navItems.map((item) => (
              <li key={item.to} className="nav-links__item">
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `nav-links__link${isActive ? ' is-active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-action-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
              title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
            >
              {theme === 'dark' ? '☀' : '☾'}
            </button>

            <Link
              to="/favorites"
              className="nav-action-btn"
              aria-label={`Избранное, товаров: ${favorites.length}`}
              title="Избранное"
              onClick={() => setMenuOpen(false)}
            >
              <span aria-hidden="true">♥</span>
              {favorites.length > 0 && (
                <span className="nav-action-btn__badge nav-action-btn__badge--violet">
                  {favorites.length}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              className="nav-action-btn nav-action-btn--cart"
              aria-label={`Корзина, товаров: ${cartCount}`}
              title="Корзина"
              onClick={() => setMenuOpen(false)}
            >
              <span aria-hidden="true">🛒</span>
              {cartCount > 0 && <span className="nav-action-btn__badge">{cartCount}</span>}
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
