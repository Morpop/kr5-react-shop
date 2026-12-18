import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getProducts } from '../api/productsApi';
import { calculateCartTotals } from '../utils/productUtils';

const STORAGE_KEYS = {
  cart: 'kr5-goldanabalke-cart',
  favorites: 'kr5-goldanabalke-favorites',
  theme: 'kr5-goldanabalke-theme',
  promo: 'kr5-goldanabalke-promo',
  orders: 'kr5-goldanabalke-orders',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

const ShopContext = createContext(null);

export function ShopProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [cart, setCart] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.cart, [{ productId: 1, qty: 1 }]);
    return Array.isArray(saved) ? saved : [];
  });

  const [favorites, setFavorites] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.favorites, [1]);
    return Array.isArray(saved) ? saved : [];
  });

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.theme) || 'light';
    } catch {
      return 'light';
    }
  });

  const [promoCode, setPromoCode] = useState(() => readStorage(STORAGE_KEYS.promo, ''));
  const [orders, setOrders] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.orders, []);
    return Array.isArray(saved) ? saved : [];
  });

  const loadProducts = useCallback(async (options = {}) => {
    setLoading(true);
    setError('');
    try {
      const list = await getProducts(options);
      setProducts(list);
    } catch (err) {
      if (err.name === 'AbortError') return;
      setError(err.message || 'Ошибка при загрузке списка товаров.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadProducts({ signal: controller.signal });
    return () => controller.abort();
  }, [loadProducts]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.cart, cart);
  }, [cart]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.favorites, favorites);
  }, [favorites]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.promo, promoCode);
  }, [promoCode]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.orders, orders);
  }, [orders]);

  const productsById = useMemo(() => {
    const map = new Map();
    products.forEach((p) => map.set(Number(p.id), p));
    return map;
  }, [products]);

  const addToCart = useCallback((productId, qty = 1) => {
    const id = Number(productId);
    const delta = Math.max(1, Number(qty) || 1);
    setCart((prev) => {
      const existing = prev.find((item) => Number(item.productId) === id);
      if (existing) {
        return prev.map((item) =>
          Number(item.productId) === id
            ? { ...item, qty: Math.min(20, item.qty + delta) }
            : item
        );
      }
      return [...prev, { productId: id, qty: delta }];
    });
  }, []);

  const updateCartQty = useCallback((productId, delta) => {
    const id = Number(productId);
    setCart((prev) =>
      prev
        .map((item) =>
          Number(item.productId) === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeFromCart = useCallback((productId) => {
    const id = Number(productId);
    setCart((prev) => prev.filter((item) => Number(item.productId) !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleFavorite = useCallback((productId) => {
    const id = Number(productId);
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const recordOrder = useCallback((order) => {
    setOrders((prev) => [order, ...prev].slice(0, 20));
  }, []);

  const cartTotals = useMemo(
    () => calculateCartTotals(cart, productsById, promoCode),
    [cart, productsById, promoCode]
  );

  const value = useMemo(
    () => ({
      products,
      productsById,
      loading,
      error,
      reloadProducts: loadProducts,
      cart,
      cartTotals,
      cartCount: cartTotals.totalQty,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      favorites,
      toggleFavorite,
      promoCode,
      setPromoCode,
      theme,
      toggleTheme,
      orders,
      recordOrder,
    }),
    [
      products,
      productsById,
      loading,
      error,
      loadProducts,
      cart,
      cartTotals,
      addToCart,
      updateCartQty,
      removeFromCart,
      clearCart,
      favorites,
      toggleFavorite,
      promoCode,
      theme,
      toggleTheme,
      orders,
      recordOrder,
    ]
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) {
    throw new Error('useShop должен использоваться внутри ShopProvider');
  }
  return ctx;
}
