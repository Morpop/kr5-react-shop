import { assetUrl } from '../utils/assetUrl';

const SIMULATED_DELAY_MS = 280;

function wait(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function normalizeProduct(item) {
  return {
    ...item,
    image: assetUrl(item.image),
    imageLarge: assetUrl(item.imageLarge || item.image),
  };
}

export async function getProducts(options = {}) {
  const { simulateError = false, signal } = options;
  await wait(SIMULATED_DELAY_MS);

  if (simulateError) {
    throw new Error('Не удалось загрузить каталог товаров (демо-ошибка API). Попробуйте повторить загрузку.');
  }

  const response = await fetch(assetUrl('products.json'), {
    signal,
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`Ошибка сервера при получении каталога (HTTP ${response.status}).`);
  }

  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Некорректный формат данных каталога.');
  }

  return data.map(normalizeProduct);
}

export async function getProductById(productId, options = {}) {
  const products = await getProducts(options);
  const normalized = String(productId ?? '').trim().toLowerCase();
  const found = products.find(
    (item) => String(item.id) === normalized || String(item.slug || '').toLowerCase() === normalized
  );
  return found || null;
}

export async function submitOrderRequest(payload) {
  await wait(450);

  if (!payload || !payload.name || !payload.email || !payload.phone) {
    throw new Error('Заполните обязательные поля формы заявки.');
  }

  return {
    id: `GB-${Math.floor(100000 + Math.random() * 900000)}`,
    createdAt: new Date().toLocaleString('ru-RU'),
    status: 'Заявка подготовлена и принята в обработку',
    ...payload,
  };
}
