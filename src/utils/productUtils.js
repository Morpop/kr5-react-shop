export const CATEGORIES = [
  { id: 'all', label: 'Все товары', description: 'Полный каталог техники GOLDAnaBAlKE' },
  {
    id: 'peripherals',
    label: 'Клавиатуры и мыши',
    description: 'Механические клавиатуры Hot-Swap и ультралёгкие беспроводные мыши',
  },
  {
    id: 'audio',
    label: 'Аудио и стриминг',
    description: 'Наушники с активным шумоподавлением ANC, студийные микрофоны и 4K веб-камеры',
  },
  {
    id: 'workstation',
    label: 'Мониторы и ноутбуки',
    description: 'Откалиброванные 4K IPS-мониторы с USB-C 90 Вт и лёгкие OLED-ультрабуки',
  },
];

export const PROMO_CODES = {
  GOLD10: { code: 'GOLD10', type: 'percent', value: 10, label: 'Скидка −10% по промокоду GOLD10' },
  TECH15: { code: 'TECH15', type: 'percent', value: 15, label: 'Скидка −15% по промокоду TECH15' },
  SETUP3000: { code: 'SETUP3000', type: 'fixed', value: 3000, label: 'Фиксированная скидка −3 000 ₽' },
};

export function formatPrice(amount) {
  const numeric = Math.max(0, Math.round(Number(amount) || 0));
  return `${numeric.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ₽`;
}

export function getAvailabilityLabel(product) {
  if (!product || !product.inStock || Number(product.stockCount) <= 0) {
    return 'Нет в наличии (предзаказ)';
  }
  if (Number(product.stockCount) <= 5) {
    return `Заканчивается (${product.stockCount} шт.)`;
  }
  return `В наличии (${product.stockCount} шт.)`;
}

export function filterAndSortProducts(products, filters) {
  const {
    search = '',
    category = 'all',
    sortBy = 'popular',
    onlyInStock = false,
    minPrice = '',
    maxPrice = '',
  } = filters;

  const query = search.trim().toLowerCase();
  const minVal = minPrice !== '' ? Number(minPrice) : 0;
  const maxVal = maxPrice !== '' ? Number(maxPrice) : Infinity;

  const filtered = products.filter((product) => {
    if (category !== 'all' && product.category !== category) return false;
    if (onlyInStock && !product.inStock) return false;
    if (product.price < minVal || product.price > maxVal) return false;
    if (query) {
      const haystack = `${product.name} ${product.categoryLabel} ${product.summary} ${product.badge}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  if (sortBy === 'price-asc') {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'name-asc') {
    sorted.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
  } else if (sortBy === 'rating-desc') {
    sorted.sort((a, b) => b.rating - a.rating);
  }

  return sorted;
}

export function calculateCartTotals(cartItems, productsById, promoCode) {
  const items = cartItems
    .map((entry) => {
      const product = productsById.get(Number(entry.productId));
      if (!product) return null;
      return {
        product,
        qty: entry.qty,
        lineTotal: product.price * entry.qty,
      };
    })
    .filter(Boolean);

  const subtotal = items.reduce((sum, row) => sum + row.lineTotal, 0);
  const totalQty = items.reduce((sum, row) => sum + row.qty, 0);
  const bundleDiscount = items.length >= 2 || totalQty >= 3 ? Math.round(subtotal * 0.1) : 0;

  let promoDiscount = 0;
  let promoApplied = null;

  if (promoCode) {
    const clean = String(promoCode).trim().toUpperCase();
    const promo = PROMO_CODES[clean] || null;
    if (promo && subtotal > 0) {
      promoApplied = promo;
      promoDiscount =
        promo.type === 'percent'
          ? Math.round((subtotal - bundleDiscount) * (promo.value / 100))
          : promo.value;
    }
  }

  const maxAllowedDiscount = Math.round(subtotal * 0.45);
  const totalDiscount = Math.min(bundleDiscount + promoDiscount, maxAllowedDiscount);
  const total = Math.max(0, subtotal - totalDiscount);

  return {
    items,
    subtotal,
    totalQty,
    bundleDiscount,
    promoDiscount,
    promoApplied,
    totalDiscount,
    total,
  };
}
