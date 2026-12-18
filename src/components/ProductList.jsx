import { ProductCard } from './ProductCard';
import { SkeletonGrid } from './SkeletonGrid';

export function ProductList({
  products,
  loading,
  error,
  onRetry,
  onResetFilters,
  emptyTitle = 'По вашему запросу ничего не найдено',
  emptyDescription = 'Попробуйте изменить поисковый запрос, категорию или сбросить фильтры.',
}) {
  if (loading) {
    return <SkeletonGrid count={6} />;
  }

  if (error) {
    return (
      <div className="state-card state-card--error" role="alert">
        <h3>Ошибка загрузки данных</h3>
        <p>{error}</p>
        {onRetry && (
          <button type="button" className="btn-volt btn-volt--primary" onClick={onRetry}>
            Повторить загрузку
          </button>
        )}
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="state-card">
        <h3>{emptyTitle}</h3>
        <p className="muted-note">{emptyDescription}</p>
        {onResetFilters && (
          <button type="button" className="btn-volt btn-volt--primary" onClick={onResetFilters}>
            Сбросить фильтры
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
