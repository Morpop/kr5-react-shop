import { Link, useLocation } from 'react-router-dom';

export function NotFoundPage() {
  const location = useLocation();

  return (
    <section className="container section-block section-block--last">
      <div className="state-card not-found-card">
        <span className="eyebrow-tag">Ошибка 404</span>
        <h1 className="page-h1">Страница не найдена</h1>
        <p className="lead-paragraph">
          Маршрут <code>{location.pathname}</code> не существует в приложении GOLDAnaBAlKE.
        </p>
        <div className="modal-actions-row">
          <Link className="btn-volt btn-volt--primary" to="/">
            На главную
          </Link>
          <Link className="btn-volt btn-volt--outline" to="/catalog">
            Открыть каталог
          </Link>
        </div>
      </div>
    </section>
  );
}
