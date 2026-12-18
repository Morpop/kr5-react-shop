export function SkeletonGrid({ count = 6 }) {
  return (
    <div className="products-grid" aria-label="Загрузка товаров" aria-busy="true">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="device-card skeleton-card">
          <div className="skeleton-box skeleton-card__img" />
          <div className="device-card__body">
            <div className="skeleton-box skeleton-line skeleton-line--short" />
            <div className="skeleton-box skeleton-line skeleton-line--title" />
            <div className="skeleton-box skeleton-line" />
            <div className="skeleton-box skeleton-line skeleton-line--price" />
          </div>
        </div>
      ))}
    </div>
  );
}
